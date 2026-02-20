import { model } from "@medusajs/framework/utils"
import { OrderStatus } from "../types"
import CustomProduct from "./custom-product"

const CustomProductOrder = model.define("custom_product_order", {
    id: model.id().primaryKey(),
    status: model.enum(OrderStatus),
    products: model.manyToMany(() => CustomProduct, {
        mappedBy: "orders",
        pivotTable: "customproduct_customproductorders",
    }),
})

export default CustomProductOrder