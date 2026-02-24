"use server"
import { sdk } from "@/lib/medusa"
import { getStoreId } from "@/app/actions/auth"
import { cookies } from "next/headers"


export async function getOrders(token: string) {
    try {
        const res = await sdk.client.fetch<{ orders: any[] }>(`/admin/orders`, {
            method: "GET",
            query: {
                fields: "id,display_id,created_at,email,customer_id,status,items.*"
            },
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return res.orders
    } catch (error) {
        console.error("Error fetching orders", error)
        return []
    }
}

export async function getStoreOrders(allOrders: any[] | []) {
    //get collection_id by name
    const cookieStore = await cookies()
    const token = cookieStore.get("admin_token")?.value
    if (!token) {
        console.log("No token found")
        return []
    }
    const getUser = await getStoreId(token)
    const storeOrders = allOrders.filter((order) => order.items.some((item: any) => item?.product_collection === getUser.user.metadata["store-id"]))
        .map((order) => {
            const personalizeItem = order.items.find(
                (item: any) => item?.metadata?.design_file_id
            )
            const uploadedImage = personalizeItem?.metadata?.design_file_id || "N/A"

            return {
                id: order.id,
                display_id: order.display_id,
                date: new Date(order.created_at).toLocaleDateString(),
                customer: order.email || order.customer?.email || "Unknown",
                status: order.status,
                items: order.items,
            }
        })
    console.log("storeOrders", storeOrders)

    return storeOrders

}
