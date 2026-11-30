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
export type PostResponse = {
    acknowledged: boolean;
    insertedId: string;
};
export type DeletePost = {
    acknowledged: boolean,
    deletedCount: number
}
export type UpdateApplicationResponse = {
    acknowledged: boolean;
    matchedCount: number;
    modifiedCount: number;
};
export type Id = {
    id: string
}
export type Message = {
    message: string
}