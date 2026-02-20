import { z } from "@medusajs/framework/zod"

export const PostAdminCreateReview = z.object({
    stars: z.number(),
    title: z.string(),
    content: z.string(),
    product_id: z.string(),
    customer_id: z.string(),
    order_id: z.string(),
})