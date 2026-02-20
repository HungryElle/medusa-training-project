import { defineLink } from "@medusajs/framework/utils"
import ReviewsModule from "../modules/review"
import ProductModule from "@medusajs/medusa/product"

export default defineLink(
    {
        linkable: ReviewsModule.linkable.review,
        field: "product_id",
        isList: false,
    },
    ProductModule.linkable.product,
    {
        readOnly: true,
    }
)