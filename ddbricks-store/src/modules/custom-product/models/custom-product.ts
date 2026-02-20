import { model } from "@medusajs/framework/utils"
import CustomProductMedia from "./custom-product-media"
import CustomProductOrder from "./custom-product-order"

const CustomProduct = model.define("custom_product", {
    id: model.id().primaryKey(),
    name: model.text(),
    medias: model.hasMany(() => CustomProductMedia, {
        mappedBy: "customProduct",
    }),
    orders: model.manyToMany(() => CustomProductOrder, {
        mappedBy: "products",
    }),
})
    .cascades({
        delete: ["medias"],
    })

export default CustomProduct