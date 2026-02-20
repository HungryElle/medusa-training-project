// src/workflows/steps/send-admin-order-notification.ts
import { Modules } from "@medusajs/framework/utils"
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import type { CreateNotificationDTO } from "@medusajs/framework/types"

export const sendAdminOrderNotificationStep = createStep(
    "send-admin-order-notification",
    async (data: CreateNotificationDTO[], { container }) => {
        const notificationModuleService = container.resolve(Modules.NOTIFICATION)

        const notification =
            await notificationModuleService.createNotifications(data)

        return new StepResponse(notification)
    }
)