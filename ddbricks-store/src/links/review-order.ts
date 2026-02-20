import { defineLink } from "@medusajs/framework/utils"
import ReviewsModule from "../modules/review"
import OrderModule from "@medusajs/medusa/order"

export default defineLink(
    {
        linkable: ReviewsModule.linkable.review,
        field: "order_id",
        isList: false,
    },
    OrderModule.linkable.order,
    {
        readOnly: true,
    }
)
