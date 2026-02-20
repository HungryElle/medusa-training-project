import type {
    MedusaRequest,
    MedusaResponse,
} from "@medusajs/framework/http"
import { updateReviewWorkflow } from "../../../../workflows/update-review"
import { z } from "@medusajs/framework/zod"

export const PostAdminUpdateReviewsSchema = z.object({
    id: z.string(),
    stars: z.number(),
    title: z.string(),
    content: z.string(),
})

export async function POST(
    req: MedusaRequest<z.infer<typeof PostAdminUpdateReviewsSchema>>,
    res: MedusaResponse
) {
    const { id, stars, title, content } = req.validatedBody

    const { result } = await updateReviewWorkflow(req.scope).run({
        input: [{
            id,
            stars,
            title,
            content,
        }],
    })

    res.json(result)
}