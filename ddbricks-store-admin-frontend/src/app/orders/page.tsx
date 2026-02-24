import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { logout } from "../actions/auth"
import OrdersTable from "@/app/orders/components/orders-table"
import { getOrders, getStoreOrders } from "@/lib/data/orders"

export default async function OrdersPage() {
    const cookieStore = await cookies()
    const token = cookieStore.get("admin_token")?.value

    if (!token) {
        redirect("/login")
    }

    const allOrders = await getOrders(token)
    const filteredOrders = await getStoreOrders(allOrders)

    return (
        <div className="min-h-screen bg-gray-50 p-8 text-black">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Filter Orders By Store</h1>
                    <form action={logout}>
                        <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Logout</button>
                    </form>
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <OrdersTable orders={filteredOrders} />
                </div>
            </div>
        </div>
    )
}
