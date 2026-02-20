import CustomProductModuleService from "./service"
import { Module } from "@medusajs/framework/utils"

export const CUSTOM_PRODUCT_MODULE = "customProductModuleService"

export default Module(CUSTOM_PRODUCT_MODULE, {
    service: CustomProductModuleService,
})