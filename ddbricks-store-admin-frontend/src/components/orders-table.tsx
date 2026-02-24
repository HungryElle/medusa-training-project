"use client"

import { logout } from "@/app/actions/auth"

export default function OrdersTable({ orders }: { orders: any[] }) {
    console.log("Orders received in Client Component:", orders)

    if (orders.length > 0) {
        console.log("Image", orders[0].image)
    }

    return (
        <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Uploaded Image</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {orders.length > 0 ? (
                    orders.map((order) => {
                        // Log individual order metadata for debugging in the browser
                        console.log(`Order ${order.display_id} Metadata:`, order.rawMetadata)

                        return (
                            <tr key={order.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{order.display_id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.date}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.customer}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {order.image !== "N/A" ? (
                                        <a href={order.image_url} target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-900">View Image</a>
                                    ) : (
                                        "None"
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                        {order.status}
                                    </span>
                                </td>
                            </tr>
                        )
                    })
                ) : (
                    <tr>
                        <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">
                            No orders found.
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    )
}
