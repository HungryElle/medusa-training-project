import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { createReviewStep } from "./steps/create-review"

type CreateReviewWorkflowInput = {
    stars: number
    title: string
    content: string
    product_id: string
    customer_id: string
    order_id: string
}

export const createReviewWorkflow = createWorkflow(
    "create-review",
    (input: CreateReviewWorkflowInput) => {
        const review = createReviewStep(input)

        return new WorkflowResponse(review)
    }
)