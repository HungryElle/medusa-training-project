import type {
    AuthenticatedMedusaRequest,
    MedusaResponse,
    MedusaRequest,
} from "@medusajs/framework/http"
import { createReviewWorkflow } from "../../../workflows/create-review"
import { z } from "@medusajs/framework/zod"
import { GetStoreReviewsSchema, PostStoreReviewSchema } from "./validators"

export const GET = async (
    req: MedusaRequest<z.infer<typeof GetStoreReviewsSchema>>,
    res: MedusaResponse
) => {
    const query = req.scope.resolve("query")
    const validatedQuery = req.validatedQuery as any

    const {
        data: stars,
        metadata: { count, take, skip } = {
            count: 0,
            take: 20,
            skip: 0,
        },
    } = await query.graph({
        entity: "review",
        ...req.queryConfig,
        fields: [
            ...req.queryConfig.fields,
            "customer.*",
            "order.*",
        ],
        filters: {
            // ...(req as any).filterableFields,
            product_id: validatedQuery.product_id,
            order_id: validatedQuery.order_id,
        },
    })

    // Map stars to rating for storefront compatibility
    // and calculate average rating
    let totalRating = 0
    const mappedReviews = stars.map((review: any) => {
        totalRating += review.stars || 0
        return {
            ...review,
            rating: review.stars,
            first_name: review.customer?.first_name || "Customer",
            last_name: review.customer?.last_name || "",
        }
    })

    const average_rating = stars.length > 0 ? totalRating / stars.length : 0

    res.json({
        reviews: mappedReviews,
        average_rating,
        count,
        limit: take,
        offset: skip,
    })
}

type PostStoreReviewType = z.infer<typeof PostStoreReviewSchema>

export const POST = async (
    req: MedusaRequest<PostStoreReviewType>,
    res: MedusaResponse
) => {
    const { result } = await createReviewWorkflow(req.scope)
        .run({
            input: req.validatedBody,
        })

    res.json({ review: result })
}