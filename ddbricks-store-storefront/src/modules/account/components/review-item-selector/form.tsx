"use client"

import { useState } from "react"

import { useEffect } from "react"
import { retrieveCustomer } from "../../../../lib/data/customer"
import { HttpTypes } from "@medusajs/types"
import { Button, Input, Label, Textarea, toast, Toaster } from "@medusajs/ui"
import { Star, StarSolid } from "@medusajs/icons"
import { addProductReview } from "../../../../lib/data/products"
import { getOrderProductReviews } from "../../../../lib/data/orders"

type ProductReviewsFormProps = {
    productId: string
    orderId: string
}

export default function ProductReviewsForm({ productId, orderId }: ProductReviewsFormProps) {
    const [customer, setCustomer] = useState<HttpTypes.StoreCustomer | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [showForm, setShowForm] = useState(false)
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [stars, setStars] = useState(0)
    const [isReviewable, setIsReviewable] = useState(false)

    useEffect(() => {
        getOrderProductReviews({
            productId,
            orderId
        }).then((reviews) => {
            setIsReviewable(reviews.reviews.length === 0)
        })
        if (customer) {
            return
        }

        retrieveCustomer().then(setCustomer)
    }, [productId, orderId])

    if (!customer) {
        return <></>
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        if (!content || !stars) {
            toast.error("Error", {
                description: "Please fill in required fields.",
            })
            return
        }

        e.preventDefault()
        setIsLoading(true)
        addProductReview({
            title,
            content,
            stars,
            product_id: productId,
            customer_id: customer.id,
            order_id: orderId
        }).then(() => {
            setShowForm(false)
            setTitle("")
            setContent("")
            setStars(0)
            toast.success("Success", {
                description: "Your review has been submitted",
            })
        }).catch(() => {
            toast.error("Error", {
                description: "An error occurred while submitting your review. Please try again later.",
            })
        }).finally(() => {
            setIsLoading(false)
        })
    }

    // render form
    if (!isReviewable || !customer) {
        return null
    }

    return (
        <div className="order-page-constraint">
            {!showForm && (
                <div className="flex justify-center mt-4">
                    <Button variant="secondary" onClick={() => setShowForm(true)}>Add a review</Button>
                </div>
            )}
            {showForm && (
                <div className="flex flex-col gap-y-4">
                    <div className="flex flex-col gap-y-2">
                        <span className="text-xl-regular text-ui-fg-base">
                            Add a review
                        </span>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-y-4">
                            <div className="flex flex-col gap-y-2">
                                <Label>Title</Label>
                                <Input name="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
                            </div>
                            <div className="flex flex-col gap-y-2">
                                <Label>Content</Label>
                                <Textarea name="content" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" />
                            </div>
                            <div className="flex flex-col gap-y-2">
                                <Label>Rating</Label>
                                <div className="flex gap-x-1">
                                    {Array.from({ length: 5 }).map((_, index) => (
                                        <Button key={index} variant="transparent" onClick={(e) => {
                                            e.preventDefault()
                                            setStars(index + 1)
                                        }} className="p-0">
                                            {stars >= index + 1 ? <StarSolid className="text-ui-tag-orange-icon" /> : <Star />}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                            <Button type="submit" disabled={isLoading} variant="primary">Submit</Button>
                        </form>
                    </div>
                </div>
            )}
            <Toaster />
        </div>
    )
}