import CustomProductModule from "../modules/custom-product"
import OrderModule from "@medusajs/medusa/order"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
    {
        linkable: CustomProductModule.linkable.customProductOrder,
        deleteCascade: true,
    },
    OrderModule.linkable.order
)