import {
    AuthenticatedMedusaRequest,
    MedusaResponse,
} from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { z } from "@medusajs/framework/zod"
import { createCustomProductsSchema } from "./validators"
import { CreateCustomProductMediaInput } from "../../../workflows/create-custom-product/steps/create-custom-product-medias"
import createCustomProductWorkflow from "../../../workflows/create-custom-product/index"

export const GET = async (
    req: AuthenticatedMedusaRequest,
    res: MedusaResponse
) => {
    const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)

    const {
        data: customProducts,
        metadata: { count, take, skip } = {},
    } = await query.graph({
        entity: "custom_product",
        ...req.queryConfig,
    })

    res.json({
        custom_products: customProducts,
        count,
        limit: take,
        offset: skip,
    })
}


type CreateRequestBody = z.infer<
    typeof createCustomProductsSchema
>

export const POST = async (
    req: AuthenticatedMedusaRequest<CreateRequestBody>,
    res: MedusaResponse
) => {
    const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
    const { data: [shippingProfile] } = await query.graph({
        entity: "shipping_profile",
        fields: ["id"],
    })

    const { result } = await createCustomProductWorkflow(
        req.scope
    ).run({
        input: {
            custom_product: {
                name: req.validatedBody.name,
                medias: req.validatedBody.medias.map((media) => ({
                    fileId: media.file_id,
                    mimeType: media.mime_type,
                    type: media.type,
                })) as Omit<CreateCustomProductMediaInput, "custom_product_id">[],
            },
            product: {
                ...req.validatedBody.product,
                shipping_profile_id: shippingProfile.id,
            },
        },
    })

    res.json({
        custom_product: result.custom_product,
    })
}