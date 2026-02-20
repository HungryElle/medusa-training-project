import { ProductVariantDTO } from "@medusajs/framework/types"

export enum MediaType {
    MAIN = "main",
    PREVIEW = "preview"
}

export type CustomProductMedia = {
    id: string
    type: MediaType
    fileId: string
    mimeType: string
    customProducts?: CustomProduct
}

export type CustomProduct = {
    id: string
    name: string
    medias?: CustomProductMedia[]
    product_variant?: ProductVariantDTO
}