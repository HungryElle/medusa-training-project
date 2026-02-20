import { defineRouteConfig } from "@medusajs/admin-sdk"
import { PhotoSolid } from "@medusajs/icons"
import { Button, Container, Heading, Table } from "@medusajs/ui"
import { useState } from "react"
import { Link } from "react-router-dom"
import { CustomProduct } from "../../types"
import { useMemo, useEffect } from "react"

import { Drawer } from "@medusajs/ui"
import CreateCustomProductForm from "../../components/create-custom-product-form"


const CustomProductsPage = () => {

    const [open, setOpen] = useState(false)

    const [customProducts, setCustomProducts] = useState<
        CustomProduct[]
    >([])
    // TODO fetch digital products...
    const [currentPage, setCurrentPage] = useState(0)
    const pageLimit = 20
    const [count, setCount] = useState(0)
    const pagesCount = useMemo(() => {
        return count / pageLimit
    }, [count])
    const canNextPage = useMemo(
        () => currentPage < pagesCount - 1,
        [currentPage, pagesCount]
    )
    const canPreviousPage = useMemo(
        () => currentPage > 0,
        [currentPage]
    )

    const nextPage = () => {
        if (canNextPage) {
            setCurrentPage((prev) => prev + 1)
        }
    }

    const previousPage = () => {
        if (canPreviousPage) {
            setCurrentPage((prev) => prev - 1)
        }
    }

    const fetchProducts = () => {
        const query = new URLSearchParams({
            limit: `${pageLimit}`,
            offset: `${pageLimit * currentPage}`,
        })

        fetch(`/admin/custom-products?${query.toString()}`, {
            credentials: "include",
        })
            .then((res) => res.json())
            .then(({
                custom_products: data,
                count,
            }) => {
                setCustomProducts(data)
                setCount(count)
            })
    }

    useEffect(() => {
        fetchProducts()
    }, [currentPage])


    return (

        <Container>
            <div className="flex justify-between items-center mb-4">
                <Heading level="h2">Custom Products</Heading>
                <Drawer open={open} onOpenChange={(openChanged) => setOpen(openChanged)}>
                    <Drawer.Trigger
                        onClick={() => {
                            setOpen(true)
                        }}
                        asChild
                    >
                        <Button>Create</Button>
                    </Drawer.Trigger>
                    <Drawer.Content>
                        <Drawer.Header>
                            <Drawer.Title>Create Product</Drawer.Title>
                        </Drawer.Header>
                        <Drawer.Body>
                            <CreateCustomProductForm onSuccess={() => {
                                setOpen(false)
                                if (currentPage === 0) {
                                    fetchProducts()
                                } else {
                                    setCurrentPage(0)
                                }
                            }} />
                        </Drawer.Body>
                    </Drawer.Content>
                </Drawer>

            </div>

            <Table>
                <Table.Header>
                    <Table.Row>
                        <Table.HeaderCell>Name</Table.HeaderCell>
                        <Table.HeaderCell>Action</Table.HeaderCell>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {customProducts.map((customProduct) => (
                        <Table.Row key={customProduct.id}>
                            <Table.Cell>
                                {customProduct.name}
                            </Table.Cell>
                            <Table.Cell>
                                <Link to={`/products/${customProduct.product_variant?.product_id}`}>
                                    View Product
                                </Link>
                            </Table.Cell>
                        </Table.Row>
                    ))}
                </Table.Body>
            </Table>
            <Table.Pagination
                count={count}
                pageSize={pageLimit}
                pageIndex={currentPage}
                pageCount={pagesCount}
                canPreviousPage={canPreviousPage}
                canNextPage={canNextPage}
                previousPage={previousPage}
                nextPage={nextPage}
            />
        </Container>
    )
}

export const config = defineRouteConfig({
    label: "Custom Products",
    icon: PhotoSolid,
})

export default CustomProductsPage