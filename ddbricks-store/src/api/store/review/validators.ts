import { z } from "@medusajs/framework/zod"
import { createFindParams } from "@medusajs/medusa/api/utils/validators"

export const PostStoreReviewSchema = z.object({
    title: z.string(),
    content: z.string(),
    stars: z.preprocess(
        (val) => {
            if (val && typeof val === "string") {
                return parseInt(val)
            }
            return val
        },
        z.number().min(1).max(5)
    ),
    product_id: z.string(),
    order_id: z.string(),
    customer_id: z.string(),
})

export const GetStoreReviewsSchema = createFindParams().extend({
    product_id: z.string().optional(),
    order_id: z.string().optional(),
})
