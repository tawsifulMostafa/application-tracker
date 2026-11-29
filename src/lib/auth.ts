"use server"

import { Method } from "@/types"
const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL
export const serverMutation = async<T, B>(path: string, data: B, method: Method = "POST"): Promise<T> => {

    const res = await fetch(`${baseUrl}${path}`, {
        method,
        headers: {
            "Content-Type": "Application/json"
        },
        body: JSON.stringify(data)
    })
    if (!res.ok) {
        throw new Error("Something Went Wrong")
    } else {
        return res.json()
    }

}
export const serverFetch = async <T>(path: string): Promise<T> => {
    const res = await fetch(`${baseUrl}${path}`)
    return res.json()
}