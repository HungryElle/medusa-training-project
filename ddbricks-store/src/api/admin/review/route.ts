import {
    MedusaRequest,
    MedusaResponse,
} from "@medusajs/framework/http"
import {
    createReviewWorkflow,
} from "../../../workflows/create-review"

import { z } from "@medusajs/framework/zod"
import { PostAdminCreateReview } from "./validators"

type PostAdminCreateReviewType = z.infer<typeof PostAdminCreateReview>

export const POST = async (
    req: MedusaRequest<PostAdminCreateReviewType>,
    res: MedusaResponse
) => {
    const { result } = await createReviewWorkflow(req.scope)
        .run({
            input: req.validatedBody,
        })

    res.json({ review: result })
}

import { createFindParams } from "@medusajs/medusa/api/utils/validators"

export const GetAdminReviewsSchema = createFindParams().extend({
    product_id: z.string().optional(),
    order_id: z.string().optional(),
})

export const GET = async (
    req: MedusaRequest<z.infer<typeof GetAdminReviewsSchema>>,
    res: MedusaResponse
) => {
    const query = req.scope.resolve("query")

    const validatedQuery = req.validatedQuery as any

    const {
        data: reviews,
        metadata: { count, take, skip } = {
            count: 0,
            take: 20,
            skip: 0,
        },
    } = await query.graph({
        entity: "review",
        ...req.queryConfig,
        filters: {
            product_id: validatedQuery.product_id,
            order_id: validatedQuery.order_id,
        },
    })

    res.json({
        reviews,
        count,
        limit: take,
        offset: skip,
    })
}