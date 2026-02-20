import { model } from "@medusajs/framework/utils"
import { MediaType } from "../types"
import CustomProduct from "./custom-product"

const CustomProductMedia = model.define("custom_product_media", {
    id: model.id().primaryKey(),
    type: model.enum(MediaType),
    fileId: model.text(),
    mimeType: model.text(),
    customProduct: model.belongsTo(() => CustomProduct, {
        mappedBy: "medias",
    }),
})

export default CustomProductMedia