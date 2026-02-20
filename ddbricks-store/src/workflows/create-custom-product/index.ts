import {
    createWorkflow,
    transform,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import {
    CreateProductWorkflowInputDTO,
} from "@medusajs/framework/types"
import {
    createProductsWorkflow,
    createRemoteLinkStep,
} from "@medusajs/medusa/core-flows"
import {
    Modules,
} from "@medusajs/framework/utils"
import createCustomProductStep, {
    CreateCustomProductStepInput,
} from "./steps/create-custom-product"
import createCustomProductMediasStep, {
    CreateCustomProductMediaInput,
} from "./steps/create-custom-product-medias"
import { CUSTOM_PRODUCT_MODULE } from "../../modules/custom-product"

type CreateCustomProductWorkflowInput = {
    custom_product: CreateCustomProductStepInput & {
        medias: Omit<CreateCustomProductMediaInput, "custom_product_id">[]
    }
    product: CreateProductWorkflowInputDTO
}

const createCustomProductWorkflow = createWorkflow(
    "create-custom-product",
    (input: CreateCustomProductWorkflowInput) => {
        const product = createProductsWorkflow.runAsStep({
            input: {
                products: [input.product],
            },
        })

        const customProductData = transform(
            input,
            (data) => ({
                name: data.custom_product.name,
            })
        )

        const { custom_product } = createCustomProductStep(
            customProductData
        )

        const { custom_product_medias } = createCustomProductMediasStep(
            transform({
                custom_product,
                input,
            },
                (data) => ({
                    medias: data.input.custom_product.medias.map((media) => ({
                        ...media,
                        custom_product_id: data.custom_product.id,
                    })),
                })
            )
        )

        createRemoteLinkStep([{
            [CUSTOM_PRODUCT_MODULE]: {
                custom_product_id: custom_product.id,
            },
            [Modules.PRODUCT]: {
                product_variant_id: product[0].variants[0].id,
            },
        }])

        const returnData = transform(
            {
                custom_product,
                custom_product_medias,
            },
            (data) => ({
                custom_product: {
                    ...data.custom_product,
                    medias: data.custom_product_medias,
                },
            })
        )

        return new WorkflowResponse(returnData)
    }
)

export default createCustomProductWorkflow