import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { sdk } from "@/lib/medusa"
import { logout } from "./actions/auth"
import OrdersTable from "@/components/orders-table"

async function getOrders(token: string) {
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

export default async function OrdersPage() {
  const cookieStore = await cookies()
  const token = cookieStore.get("admin_token")?.value

  if (!token) {
    redirect("/login")
  }

  const allOrders = await getOrders(token)

  const displayOrders = allOrders
    .filter((order) =>
      order.items?.some((item: any) => item?.metadata?.design_file_id)
    )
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
        image: uploadedImage,
        image_url: personalizeItem?.metadata?.design_preview_url || "N/A",
      }
    })

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Custom Orders Dashboard</h1>
          <form action={logout}>
            <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Logout</button>
          </form>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <OrdersTable orders={displayOrders} />
        </div>
      </div>
    </div>
  )
}
