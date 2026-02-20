import Medusa from "@medusajs/js-sdk"

let MEDUSA_BACKEND_URL = "http://localhost:9000"

if (process.env.MEDUSA_BACKEND_URL) {
    MEDUSA_BACKEND_URL = process.env.MEDUSA_BACKEND_URL
}

export const sdk = new Medusa({
    baseUrl: MEDUSA_BACKEND_URL,
    debug: process.env.NODE_ENV === "development",
    auth: {
        type: "session",
    }
})

// Override fetch to avoid Next.js caching issues which cause "fetch failed"
const originalFetch = sdk.client.fetch.bind(sdk.client)

sdk.client.fetch = async <T>(
    input: any,
    init?: any
): Promise<T> => {
    return originalFetch(input, {
        ...init,
        cache: "no-store",
    })
}
