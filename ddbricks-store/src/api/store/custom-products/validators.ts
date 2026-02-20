import { createFindParams } from "@medusajs/medusa/api/utils/validators"

export const GetCustomProductsSchema = createFindParams()

import {
    AdminCreateProduct,
} from "@medusajs/medusa/api/admin/products/validators"
import { z } from "@medusajs/framework/zod"
import { MediaType } from "../../../modules/custom-product/types"

export const createCustomProductsSchema = z.object({
    name: z.string(),
    medias: z.array(z.object({
        type: z.nativeEnum(MediaType),
        file_id: z.string(),
        mime_type: z.string(),
    })),
    product: AdminCreateProduct(),
})