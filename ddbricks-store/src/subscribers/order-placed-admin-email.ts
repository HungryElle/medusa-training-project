// src/subscribers/order-placed-admin-email.ts
import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import { Modules } from "@medusajs/framework/utils"

export default async function orderPlacedHandler({
    event: { data },
    container,
}: SubscriberArgs<{ id: string }>) {
    const orderModuleService = container.resolve(Modules.ORDER)
    const notificationModuleService = container.resolve(Modules.NOTIFICATION)

    const order = await orderModuleService.retrieveOrder(data.id, {
        relations: ["items"],
    })

    // Build a simple summary including any design metadata
    const items = order.items?.map((item) => ({
        title: item.title,
        quantity: item.quantity,
        design_file_id: item.metadata?.design_file_id,
        design_preview_url: item.metadata?.design_preview_url,
    }))

    await notificationModuleService.createNotifications({
        to: "admin@yourstore.com", // admin email
        channel: "email",
        template: "admin-order-designs", // depends on your provider
        data: {
            order_id: order.id,
            items,
        },
    })
}

export const config: SubscriberConfig = {
    event: "order.placed",
}