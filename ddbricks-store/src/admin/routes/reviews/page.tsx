import { defineRouteConfig } from "@medusajs/admin-sdk"
import { ChatBubbleLeftRight } from "@medusajs/icons"
import {
    createDataTableColumnHelper,
    Container,
    DataTable,
    useDataTable,
    Heading,
    Toaster,
    DataTablePaginationState,
} from "@medusajs/ui"
import { useQuery } from "@tanstack/react-query"
import { useMemo, useState } from "react"
import { sdk } from "../../lib/sdk"
import { HttpTypes } from "@medusajs/framework/types"
import { Link } from "react-router-dom"

type Review = {
    id: string
    title?: string
    content: string
    stars: number
    product_id: string
    customer_id?: string
    order_id: string
    created_at: Date
    updated_at: Date
    product?: HttpTypes.AdminProduct
    customer?: HttpTypes.AdminCustomer
    order?: HttpTypes.AdminOrder
}


const columnHelper = createDataTableColumnHelper<Review>()

const columns = [
    columnHelper.accessor("id", {
        header: "ID",
    }),
    columnHelper.accessor("title", {
        header: "Title",
    }),
    columnHelper.accessor("stars", {
        header: "Rating",
    }),
    columnHelper.accessor("content", {
        header: "Content",
    }),
    columnHelper.accessor("order", {
        header: "Order",
        cell: ({ row }) => {
            return (
                <Link
                    to={`/orders/${row.original.order_id}`}
                >
                    {row.original.order?.id}
                </Link>
            )
        },
    }),
    columnHelper.accessor("product", {
        header: "Product",
        cell: ({ row }) => {
            return (
                <Link
                    to={`/products/${row.original.product_id}`}
                >
                    {row.original.product?.title}
                </Link>
            )
        },
    }),
]

const limit = 15

const ReviewsPage = () => {
    const [pagination, setPagination] = useState<DataTablePaginationState>({
        pageSize: limit,
        pageIndex: 0,
    })

    const offset = useMemo(() => {
        return pagination.pageIndex * limit
    }, [pagination])

    const { data, isLoading, refetch } = useQuery<{
        reviews: Review[]
        count: number
        limit: number
        offset: number
    }>({
        queryKey: ["review", offset, limit],
        queryFn: () => sdk.client.fetch("/admin/review", {
            query: {
                offset: pagination.pageIndex * pagination.pageSize,
                limit: pagination.pageSize,
                order: "-created_at",
            },
        }),
    })

    const table = useDataTable({
        columns,
        data: data?.reviews || [],
        rowCount: data?.count || 0,
        isLoading,
        pagination: {
            state: pagination,
            onPaginationChange: setPagination,
        },
        getRowId: (row) => row.id,
    })

    return (
        <Container>
            <DataTable instance={table}>
                <DataTable.Toolbar className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
                    <Heading>
                        Reviews
                    </Heading>
                </DataTable.Toolbar>
                <DataTable.Table />
                <DataTable.Pagination />
            </DataTable>
            <Toaster />
        </Container>
    )
}

export const config = defineRouteConfig({
    label: "Reviews",
    icon: ChatBubbleLeftRight,
})

export default ReviewsPage