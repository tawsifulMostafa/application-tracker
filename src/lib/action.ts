"use server"
import { Applications, DeletePost, UpdateApplicationResponse } from "@/types";
import { serverMutation } from "./auth";
import { updateTag } from "next/cache";

export const deleteApplication = async (applicationId: string) => {
    const res = await serverMutation<DeletePost, Record<string, never>>(`/api/delete/application/${applicationId}`, {}, "DELETE")
    if (res.deletedCount > 0) {
        updateTag("applications")
    }
    return res;
}

export const editApplication = async (applicationId: string, applicationData: Applications) => {
    const result = await serverMutation<UpdateApplicationResponse, { applicationData: Applications }>(`/api/edit/application/${applicationId}`, { applicationData }, "PATCH");
    if (result.matchedCount > 0) {
        updateTag("applications")
    }

    return result
}