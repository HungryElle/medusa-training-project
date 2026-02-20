import {
    createStep,
    StepResponse,
} from "@medusajs/framework/workflows-sdk"
import CustomProductModuleService from "../../../modules/custom-product/service"
import { CUSTOM_PRODUCT_MODULE } from "../../../modules/custom-product"

export type CreateCustomProductStepInput = {
    name: string
}

const createCustomProductStep = createStep(
    "create-custom-product-step",
    async (data: CreateCustomProductStepInput, { container }) => {
        const customProductModuleService: CustomProductModuleService =
            container.resolve(CUSTOM_PRODUCT_MODULE)

        const customProduct = await customProductModuleService
            .createCustomProducts(data)

        return new StepResponse({
            custom_product: customProduct,
        }, {
            custom_product: customProduct,
        })
    },
    async (data, { container }) => {
        if (!data) {
            return
        }
        const customProductModuleService: CustomProductModuleService =
            container.resolve(CUSTOM_PRODUCT_MODULE)

        await customProductModuleService.deleteCustomProducts(
            data.custom_product.id
        )
    }
)

export default createCustomProductStep