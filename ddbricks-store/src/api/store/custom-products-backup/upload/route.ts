import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { MedusaError } from "@medusajs/framework/utils"
import { uploadFilesWorkflow } from "@medusajs/medusa/core-flows"

type FileInput = {
    filename: string
    mimeType: string
    content: string
    access: "private" | "public"
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
    let filesInput: FileInput[] = []

    // 1. Check for multipart/form-data files (from multer)
    if (req.files && Array.isArray(req.files) && req.files.length > 0) {
        filesInput = (req.files as Express.Multer.File[]).map((f) => ({
            filename: f.originalname,
            mimeType: f.mimetype,
            content: f.buffer.toString("base64"),
            access: "private" as const,
        }))
    }
    // 2. Check for JSON body (base64)
    else if (req.body && Array.isArray(req.body)) {
        filesInput = req.body.map((f: any) => ({
            filename: f.filename,
            mimeType: f.mimeType,
            content: f.content,
            access: f.access || "private",
        }))
    }

    if (!filesInput.length) {
        throw new MedusaError(
            MedusaError.Types.INVALID_DATA,
            "No files were uploaded"
        )
    }

    const { result } = await uploadFilesWorkflow(req.scope).run({
        input: {
            files: filesInput,
        },
    })

    res.status(200).json({ files: result })
}