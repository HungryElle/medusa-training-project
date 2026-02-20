import {
    createStep,
    StepResponse,
} from "@medusajs/framework/workflows-sdk"
import { REVIEW_MODULE } from "../../modules/review"
import ReviewModuleService from "../../modules/review/service"

export type CreateReviewStepInput = {
    stars: number
    title: string
    content: string
    product_id: string
    customer_id: string
    order_id: string
}

export const createReviewStep = createStep(
    "create-review-step",
    async (input: CreateReviewStepInput, { container }) => {
        const reviewModuleService: ReviewModuleService = container.resolve(
            REVIEW_MODULE
        )

        const review = await reviewModuleService.createReviews(input)

        return new StepResponse(review, review.id)
    },
    // delete review if interupted
    async (id: string, { container }) => {
        const reviewModuleService: ReviewModuleService = container.resolve(
            REVIEW_MODULE
        )

        await reviewModuleService.deleteReviews(id)
    }

)