// src/api/store/carts/[id]/line-items-custom-upload/route.ts
import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { z } from "@medusajs/framework/zod"
import { MedusaError } from "@medusajs/framework/utils"
import { uploadFilesWorkflow } from "@medusajs/medusa/core-flows"
import { customAddToCartWorkflow } from "../../../../../workflows/custom-add-to-cart"
import multer from "multer"
const upload = multer({ storage: multer.memoryStorage() })
const storage = multer.memoryStorage()
const uploadMiddleware = multer({ storage }).array("files")

export const PostAddCustomLineItemWithUploadSchema = z.object({
    variant_id: z.string(),
    quantity: z.number().optional(),
    // You can still allow extra metadata if needed
    metadata: z.record(z.unknown()).optional(),
})

type BodyType = z.infer<typeof PostAddCustomLineItemWithUploadSchema>

export async function POST(
    req: MedusaRequest,
    res: MedusaResponse
) {
    await new Promise((resolve, reject) => {
        uploadMiddleware(req as any, res as any, (err) => {
            if (err) {
                return reject(err)
            }
            resolve(true)
        })
    })

    console.log("Request Body:", req.body)

    const { id: cartId } = req.params

    const { variant_id, quantity, files } = req.body as {
        variant_id: string
        quantity: number
        files: Array<{ name: string; type: string; content: string }>
    }

    console.log("variant_id::", variant_id)
    console.log("quantity:", quantity)
    console.log("Files:", files)

    if (!files?.length) {
        throw new MedusaError(
            MedusaError.Types.INVALID_DATA,
            "No files were uploaded"
        )
    }

    // 1) Upload the file(s)
    const { result: uploadedFiles } = await uploadFilesWorkflow(req.scope).run({
        input: {
            files: files.map((f) => ({
                filename: f.name,
                mimeType: f.type,
                content: f.content, // Already base64 from Server Action
                access: "private",
            })),
        },
    })
    // uploadedFiles: FileDTO[] (each has id, url)[[uploadFilesWorkflow](https://docs.medusajs.com/resources/references/medusa-workflows/uploadFilesWorkflow)]
    const mainFile = uploadedFiles[0]

    // 2) Merge uploaded file into metadata
    const baseMetadata = files || {}
    const metadata = {
        ...baseMetadata,
        design_file_id: mainFile.id,
        design_preview_url: mainFile.url,
    }

    // 3) Call your existing custom add-to-cart workflow
    const { result: { cart } } = await customAddToCartWorkflow(req.scope).run({
        input: {
            item: {
                variant_id,
                quantity,
                metadata: {
                    design_file_id: mainFile.id,
                    design_preview_url: mainFile.url,
                },
            },
            cart_id: cartId,
        },
    }) // pattern from personalized products customAddToCartWorkflow route[[Custom add workflow](https://docs.medusajs.com/resources/recipes/personalized-products/example#b-create-the-add-to-cart-api-route)]

    res.json({ cart })
}