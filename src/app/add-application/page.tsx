"use client"
import { serverMutation } from "@/lib/auth";
import { Applications, PostResponse } from "@/types";
import {
    Button,
    FieldError,
    Form,
    Input,
    Label,
    TextArea,
    TextField,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const inputClass =
    "w-full h-11 rounded-lg border border-gray-200 bg-gray-50/60 px-3 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition focus:border-purple-400 focus:bg-white focus:ring-2 focus:ring-purple-100";

const labelClass = "text-xs font-medium text-gray-500";

const AddApplicationPage = () => {
    const [loading, setLoading] = useState(false)
    const router = useRouter()
    const handlePostApplication = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true)
        const formData = new FormData(e.currentTarget);
        const applicationData = Object.fromEntries(formData.entries()) as Applications;
        console.log(applicationData);
        const postApplication = await serverMutation<PostResponse, { applicationData: Applications }>("/post/application", { applicationData });
        if (postApplication.insertedId) {
            toast.success("Application Posted Successfully")
            setLoading(false)
            router.push("/all-application")

        } else {
            toast.error("Something went wrong , Please try again")
            setLoading(false)
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-b from-purple-50/60 to-white px-4 py-12">
            <Form
                className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
                onSubmit={handlePostApplication}
            >
                <div className="mb-1">
                    <h1 className="text-xl font-semibold text-gray-800">Add Application</h1>
                    <p className="mt-1 text-sm text-gray-400">Track a new job opportunity</p>
                </div>

                <TextField name="name" isRequired className="flex w-full flex-col gap-1.5">
                    <Label className={labelClass}>Company Name</Label>
                    <Input placeholder="e.g. Google" className={inputClass} />
                    <FieldError />
                </TextField>

                <TextField name="role" isRequired className="flex w-full flex-col gap-1.5">
                    <Label className={labelClass}>Role</Label>
                    <Input placeholder="e.g. Frontend Developer" className={inputClass} />
                    <FieldError />
                </TextField>

                <TextField name="url" type="url" isRequired className="flex w-full flex-col gap-1.5">
                    <Label className={labelClass}>Job URL</Label>
                    <Input placeholder="https://..." className={inputClass} />
                    <FieldError />
                </TextField>

                <div className="flex w-full flex-col gap-1.5">
                    <label htmlFor="status" className={labelClass}>
                        Status
                    </label>
                    <select
                        id="status"
                        name="status"
                        required
                        defaultValue=""
                        className={inputClass}
                    >
                        <option value="" disabled>
                            Select status
                        </option>
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                        <option value="wishlist">Wishlist</option>
                    </select>
                </div>

                <TextField name="source" type="url" isRequired className="flex w-full flex-col gap-1.5">
                    <Label className={labelClass}>Source URL</Label>
                    <Input placeholder="Where did you find it?" className={inputClass} />
                    <FieldError />
                </TextField>

                <TextField name="notes" className="flex w-full flex-col gap-1.5">
                    <Label className={labelClass}>Notes</Label>
                    <TextArea
                        rows={4}
                        required
                        placeholder="Any notes...?"
                        className="w-full rounded-lg border border-gray-200 bg-gray-50/60 px-3 py-2 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition focus:border-purple-400 focus:bg-white focus:ring-2 focus:ring-purple-100"
                    />
                    <FieldError />
                </TextField>

                <div className="mt-2 flex gap-3">
                    <Button
                        type="submit"
                        className="flex-1 rounded-lg bg-purple-600 text-white hover:bg-purple-700"
                    >
                        {loading ? "Submitting..." : "Submit"}
                    </Button>
                    <Button
                        type="reset"
                        variant="secondary"
                        className="rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                    >
                        Reset
                    </Button>
                </div>
            </Form>
        </div>
    );
};

export default AddApplicationPage;