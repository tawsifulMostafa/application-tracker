"use client"
import { serverMutation } from "@/lib/auth";
import { Application } from "@/types";
import {
    Button,
    Checkbox, FieldError, Form, Input, Label, TextField
} from "@heroui/react";

const AddApplicationPage = () => {
    const handlePostApplication = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget);
        const applicationData = Object.fromEntries(formData.entries()) as Application
        console.log(applicationData);
        const postApplication = await serverMutation("/post/application", { applicationData })
        console.log(postApplication);
    }
    return (
        <Form className="flex w-96 flex-col gap-4 justify-center mx-auto border border-black p-10  rounded-2xl" onSubmit={handlePostApplication}>
            <TextField
                name="name"
                isRequired
            >
                <Label>Company Name</Label>
                <Input placeholder="Company Name" />
                <FieldError />
            </TextField>
            <TextField
                name="role"
                isRequired
            >
                <Label>Role</Label>
                <Input placeholder="Enter your password" />
                <FieldError />
            </TextField>
            <TextField
                name="url"
                isRequired
            >
                <Label>Job Url</Label>
                <Input placeholder="Job url ...." />
                <FieldError />
            </TextField>
            <select

                id="specialty"
                name="status"
                required
                defaultValue=""
                className="h-12 w-full rounded-xl border border-default-300 bg-background px-3 text-sm text-foreground outline-none transition focus:border-purple-600"
            >
                <option value="" disabled>
                    Select Status
                </option>
                <option value="Applied">Applied</option>
                <option value="Rejected">Rejected</option>
                <option value="Offer">Offer</option>
                <option value="Interview">
                    Interview
                </option>
                <option value="wishlist">wishlist</option>
            </select>
            <TextField
                name="source"
                isRequired
            >
                <Label>Source Url</Label>
                <Input placeholder="Source URl" />
                <FieldError />
            </TextField>
            <TextField
                name="notes"
            >
                <Label>Notes</Label>
                <Input placeholder="Any Special Notes...?" />
                <FieldError />
            </TextField>
            <div className="flex gap-2">
                <Button type="submit">
                    <Checkbox />
                    Submit
                </Button>
                <Button type="reset" variant="secondary">
                    Reset
                </Button>
            </div>
        </Form>
    );
};

export default AddApplicationPage;

// company
// role
// status 
// applydate
// jobUrl 
// source url 
// notes 
// createdAt
// updatedAt