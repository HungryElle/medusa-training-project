import CustomProductModule from "../modules/custom-product"
import ProductModule from "@medusajs/medusa/product"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
    {
        linkable: CustomProductModule.linkable.customProduct,
        deleteCascade: true,
    },
    ProductModule.linkable.productVariant
)