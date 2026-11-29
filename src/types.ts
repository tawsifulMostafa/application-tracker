export type Status = "Applied" | "Wishlist" | "Interview" | "Offer" | "Rejected"
export type Method = "PUT" | "PATCH" | "DELETE" | "POST"
export interface Application {
    _id: string;
    name: string;
    role: string;
    url: string;
    source: string;
    status: Status;
    notes?: string;
    createdAt: string;
}
export type Applications = Omit<Application, "createdAt">
