"use server"

import { cookies } from "next/headers"
import { sdk } from "@/lib/medusa"
import { HttpTypes } from "@medusajs/types"

export async function login(formData: FormData) {
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
        const res = await sdk.auth.login("user", "emailpass", {
            email,
            password,
        })

        const token = typeof res === 'string' ? res : (res as any)?.token


        if (token) {
            // Set a cookie for the admin session
            const cookieStore = await cookies()
            cookieStore.set("admin_token", token, {
                maxAge: 60 * 60 * 24 * 7, // 1 week
                httpOnly: true,
                sameSite: "lax",
                secure: process.env.NODE_ENV === "production",
            })
            return { success: true, token, res }
        }
    } catch (error: any) {
        return { error: error.message || "Invalid credentials." }
    }

    return { error: "Unknown error occurred." }
}

export async function getStoreId(token: string) {

    const res = await sdk.client.fetch<{ user: any }>("/admin/users/me", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    console.log(res)
    const store_id = res.user.metadata?.store_id
    return res
}

export async function logout() {
    const cookieStore = await cookies()
    cookieStore.delete("admin_token")
}
