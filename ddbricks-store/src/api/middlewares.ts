import {
    defineMiddlewares,
    validateAndTransformBody,
} from "@medusajs/framework/http"
import { PostAdminCreateReview } from "./admin/review/validators"

import {
    validateAndTransformQuery,
    authenticate,
} from "@medusajs/framework/http"
import { GetAdminReviewsSchema } from "./admin/review/route"
import { PostAdminUpdateReviewsSchema } from "./admin/review/update/route"
import { PostStoreReviewSchema, GetStoreReviewsSchema } from "./store/review/validators"
import { GetCustomProductsSchema, createCustomProductsSchema } from "./admin/custom-products/validators"

import { MiddlewaresConfig } from "@medusajs/framework/http"
import multer from "multer"
import { json } from "express"

const upload = multer({ storage: multer.memoryStorage() })

export const config: MiddlewaresConfig = {
    routes: [
        {
            matcher: "/store/carts/*/line-items-custom-upload",
            method: "POST",
            // bodyParser: false is KEY here. It prevents Medusa from 
            // consuming the stream before Multer gets it.
            bodyParser: false,
            middlewares: [
                upload.array("files"),
            ],
        },
    ],
}

export default defineMiddlewares({
    routes: [
        {
            matcher: "/admin/review",
            method: "POST",
            middlewares: [
                validateAndTransformBody(PostAdminCreateReview),
            ],
        },
        {
            matcher: "/admin/review",
            method: ["GET"],
            middlewares: [
                validateAndTransformQuery(GetAdminReviewsSchema, {
                    isList: true,
                    defaults: [
                        "id",
                        "title",
                        "content",
                        "stars",
                        "product_id",
                        "customer_id",
                        "order_id",
                        "created_at",
                        "updated_at"
                    ],
                }),
            ],
        },
        {
            matcher: "/admin/review/update",
            method: ["POST"],
            middlewares: [
                validateAndTransformBody(PostAdminUpdateReviewsSchema),
            ],
        },

        {
            method: ["POST"],
            matcher: "/store/review",
            middlewares: [
                authenticate("customer", ["session", "bearer"]),
                validateAndTransformBody(PostStoreReviewSchema),
            ],
        },
        {
            method: ["GET"],
            matcher: "/store/review",
            middlewares: [
                validateAndTransformQuery(GetStoreReviewsSchema, {
                    isList: true,
                    defaults: [
                        "id",
                        "title",
                        "content",
                        "stars",
                        "product_id",
                        "customer_id",
                        "order_id",
                        "created_at",
                        "updated_at"
                    ],
                }),
            ],
        },
        {
            matcher: "/admin/custom-products",
            method: "GET",
            middlewares: [
                validateAndTransformQuery(
                    GetCustomProductsSchema,
                    {
                        defaults: [
                            "id",
                            "name",
                            "created_at",
                            "updated_at",
                            "deleted_at",
                            "medias.*",
                            "product_variant.*",
                        ],
                        isList: true,
                    }
                ),
            ],
        },
        {
            matcher: "/admin/custom-products/upload**",
            method: "POST",
            middlewares: [
                upload.array("files"),
            ],
        },
        {
            matcher: "/admin/custom-products",
            method: "POST",
            middlewares: [
                validateAndTransformBody(createCustomProductsSchema),
            ],
        },

        {
            matcher: "/store/custom-products/upload",
            method: "POST",
            middlewares: [
                upload.array("files"),
            ],
        },

        {
            // custom route to add item + upload file
            matcher: "/store/carts/:id/line-items-custom-upload",
            method: "POST",
            bodyParser: false,
            middlewares: [
                // @ts-ignore
                // upload.array("files"), // field name "files"
                json({ limit: "50mb" }),
                upload.array("files"),
                // multer({ storage: multer.memoryStorage() }).array("files"),
            ],
        },




    ],
})