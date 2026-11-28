export type Status = "Applied" | "Wishlist" | "Interview" | "Offer" | "Rejected"
export type Method = "PUT" | "PATCH" | "DELETE" | "POST"
export type Application = {
    name: string,
    role: string,
    status: Status,
    url: string,
    notes?: string,
    source: string
}