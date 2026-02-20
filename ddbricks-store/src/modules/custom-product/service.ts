import { MedusaService } from "@medusajs/framework/utils"
import CustomProduct from "./models/custom-product"
import CustomProductOrder from "./models/custom-product-order"
import CustomProductMedia from "./models/custom-product-media"

class CustomProductModuleService extends MedusaService({
    CustomProduct,
    CustomProductMedia,
    CustomProductOrder,
}) {

}

export default CustomProductModuleService