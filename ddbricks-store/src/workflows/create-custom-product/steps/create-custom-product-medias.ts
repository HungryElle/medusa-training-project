import {
    createStep,
    StepResponse,
} from "@medusajs/framework/workflows-sdk"
import CustomProductModuleService from "../../../modules/custom-product/service"
import { CUSTOM_PRODUCT_MODULE } from "../../../modules/custom-product"
import { MediaType } from "../../../modules/custom-product/types"

export type CreateCustomProductMediaInput = {
    type: MediaType
    fileId: string
    mimeType: string
    custom_product_id: string
}

type CreateCustomProductMediasStepInput = {
    medias: CreateCustomProductMediaInput[]
}

const createCustomProductMediasStep = createStep(
    "create-custom-product-medias",
    async ({
        medias,
    }: CreateCustomProductMediasStepInput, { container }) => {
        const customProductModuleService: CustomProductModuleService =
            container.resolve(CUSTOM_PRODUCT_MODULE)

        const customProductMedias = await customProductModuleService
            .createCustomProductMedias(medias)

        return new StepResponse({
            custom_product_medias: customProductMedias,
        }, {
            custom_product_medias: customProductMedias,
        })
    },
    async (data, { container }) => {
        if (!data) {
            return
        }
        const customProductModuleService: CustomProductModuleService =
            container.resolve(CUSTOM_PRODUCT_MODULE)

        await customProductModuleService.deleteCustomProductMedias(
            data.custom_product_medias.map((media) => media.id)
        )
    }
)

export default createCustomProductMediasStep