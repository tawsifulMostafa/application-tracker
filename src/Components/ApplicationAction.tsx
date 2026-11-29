"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { serverMutation } from "@/lib/auth";
import { Application, Applications, DeletePost, UpdateApplicationResponse } from "@/types";
import {
    AlertDialog,
    Button,
    Dropdown,
    FieldError,
    Form,
    Input,
    Label,
    Modal,
    TextArea,
    TextField,
} from "@heroui/react";
import { toast } from "sonner";

const inputClass =
    "w-full h-11 rounded-lg border border-gray-200 bg-gray-50/60 px-3 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition focus:border-purple-400 focus:bg-white focus:ring-2 focus:ring-purple-100";

const textAreaClass =
    "w-full rounded-lg border border-gray-200 bg-gray-50/60 px-3 py-2 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition focus:border-purple-400 focus:bg-white focus:ring-2 focus:ring-purple-100";

const labelClass = "text-xs font-medium text-gray-500";

const ApplicationAction = ({ application }: { application: Application }) => {
    const router = useRouter();
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isPending, setIsPending] = useState(false);
    const applicationId = application._id
    console.log(applicationId);
    const handleDelete = async () => {
        try {
            setIsPending(true);
            const result = await serverMutation<DeletePost, Record<string, never>>(
                `/api/delete/application/${applicationId}`,
                {},
                "DELETE"
            );
            console.log(result);
            if (result.deletedCount > 0) {
                toast.success("Application Deleted Successfully", {
                    style: {
                        color: "red"
                    }
                })
                setIsDeleteOpen(false);
                router.refresh();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsPending(false);
        }
    };

    const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const applicationData = Object.fromEntries(formData.entries()) as Applications;

        try {
            setIsPending(true);
            const result = await serverMutation<UpdateApplicationResponse, { applicationData: Applications }>(`/api/edit/application/${applicationId}`, { applicationData }, "PATCH");
            if (result.modifiedCount === 1) {
                toast.success("Application Edited successfully")
                setIsEditOpen(false);
                router.refresh();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsPending(false);
        }
    };
    return (
        <div>
            <Dropdown>
                <Button>Actions</Button>
                <Dropdown.Popover>
                    <Dropdown.Menu
                        onAction={(key) => {
                            if (key === "edit") setIsEditOpen(true);
                            if (key === "delete") setIsDeleteOpen(true);
                        }}
                    >
                        <Dropdown.Item id="edit" textValue="Edit">
                            <Label>Edit</Label>
                        </Dropdown.Item>
                        <Dropdown.Item id="delete" textValue="Delete" variant="danger">
                            <Label>Delete</Label>
                        </Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown.Popover>
            </Dropdown>

            {/* Edit Modal */}
            <Modal>
                <Modal.Backdrop isOpen={isEditOpen} onOpenChange={setIsEditOpen}>
                    <Modal.Container>
                        <Modal.Dialog className="sm:max-w-md">
                            <Modal.CloseTrigger />
                            <Form className="flex flex-col gap-5 p-6" onSubmit={handleEdit}>
                                <div>
                                    <h1 className="text-xl font-semibold text-gray-800">
                                        Edit Application
                                    </h1>
                                    <p className="mt-1 text-sm text-gray-400">
                                        Update your job application details
                                    </p>
                                </div>

                                <TextField
                                    name="name"
                                    isRequired
                                    defaultValue={application.name}
                                    className="flex w-full flex-col gap-1.5"
                                >
                                    <Label className={labelClass}>Company Name</Label>
                                    <Input placeholder="e.g. Google" className={inputClass} />
                                    <FieldError />
                                </TextField>

                                <TextField
                                    name="role"
                                    isRequired
                                    defaultValue={application.role}
                                    className="flex w-full flex-col gap-1.5"
                                >
                                    <Label className={labelClass}>Role</Label>
                                    <Input placeholder="e.g. Frontend Developer" className={inputClass} />
                                    <FieldError />
                                </TextField>

                                <TextField
                                    name="url"
                                    type="url"
                                    isRequired
                                    defaultValue={application.url}
                                    className="flex w-full flex-col gap-1.5"
                                >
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
                                        defaultValue={application.status}
                                        className={inputClass}
                                    >
                                        <option value="Applied">Applied</option>
                                        <option value="Interview">Interview</option>
                                        <option value="Offer">Offer</option>
                                        <option value="Rejected">Rejected</option>
                                        <option value="wishlist">Wishlist</option>
                                    </select>
                                </div>

                                <TextField
                                    name="source"
                                    type="url"
                                    isRequired
                                    defaultValue={application.source}
                                    className="flex w-full flex-col gap-1.5"
                                >
                                    <Label className={labelClass}>Source URL</Label>
                                    <Input placeholder="Where did you find it?" className={inputClass} />
                                    <FieldError />
                                </TextField>

                                <TextField
                                    name="notes"
                                    defaultValue={application.notes}
                                    className="flex w-full flex-col gap-1.5"
                                >
                                    <Label className={labelClass}>Notes</Label>
                                    <TextArea rows={4} placeholder="Any notes...?" className={textAreaClass} />
                                    <FieldError />
                                </TextField>

                                <div className="mt-2 flex gap-3">
                                    <Button
                                        type="submit"
                                        isPending={isPending}
                                        className="flex-1 rounded-lg bg-purple-600 text-white hover:bg-purple-700"
                                    >
                                        Save Changes
                                    </Button>
                                    <Button
                                        type="button"
                                        slot="close"
                                        variant="secondary"
                                        className="rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </Form>
                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            </Modal>

            {/* Delete Dialog */}
            <AlertDialog>
                <AlertDialog.Backdrop isOpen={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
                    <AlertDialog.Container>
                        <AlertDialog.Dialog className="sm:max-w-[400px]">
                            <AlertDialog.CloseTrigger />
                            <AlertDialog.Header>
                                <AlertDialog.Icon status="danger" />
                                <AlertDialog.Heading>Delete application?</AlertDialog.Heading>
                            </AlertDialog.Header>
                            <AlertDialog.Body>
                                <p>
                                    This will permanently delete{" "}
                                    <strong>{application.name}</strong> ({application.role}). This
                                    action cannot be undone.
                                </p>
                            </AlertDialog.Body>
                            <AlertDialog.Footer>
                                <Button slot="close" variant="tertiary">
                                    Cancel
                                </Button>
                                <Button variant="danger" isPending={isPending} onPress={handleDelete}>
                                    Delete
                                </Button>
                            </AlertDialog.Footer>
                        </AlertDialog.Dialog>
                    </AlertDialog.Container>
                </AlertDialog.Backdrop>
            </AlertDialog>
        </div>
    );
};

export default ApplicationAction;