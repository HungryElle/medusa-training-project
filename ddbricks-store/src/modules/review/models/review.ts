import { model } from "@medusajs/framework/utils"

export const Review = model.define("review", {
  id: model.id().primaryKey(),
  stars: model.number(),
  title: model.text(),
  content: model.text(),
  product_id: model.text(),
  customer_id: model.text(),
  order_id: model.text(),
})