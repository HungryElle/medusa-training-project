import { createWorkflow, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import {
    addToCartWorkflow,
    useQueryGraphStep,
} from "@medusajs/medusa/core-flows"

type CustomAddToCartWorkflowInput = {
    item: {
        variant_id: string;
        quantity?: number;
        metadata?: Record<string, any>;
    }
    cart_id: string;
}

export const customAddToCartWorkflow = createWorkflow(
    "custom-add-to-cart",
    (input: CustomAddToCartWorkflowInput) => {
        // 1. Add to Cart
        addToCartWorkflow.runAsStep({
            input: {
                cart_id: input.cart_id,
                items: [{
                    variant_id: input.item.variant_id,
                    quantity: input.item.quantity ?? 1,
                    metadata: input.item.metadata,
                }],
            },
        })

        // 2. Return Cart (Refetch)
        const { data: carts } = useQueryGraphStep({
            entity: "cart",
            fields: ["*", "items.*", "items.files", "region_id"],
            filters: { id: input.cart_id },
        })

        return new WorkflowResponse({
            cart: carts[0],
        })
    }
)