import ApplicationAction from "@/Components/ApplicationAction";
import { serverFetch } from "@/lib/auth";
import { Application } from "@/types";
import { cacheTag } from "next/cache";

const statusStyles: Record<string, string> = {
    Applied: "bg-blue-50 text-blue-600 border-blue-100",
    Interview: "bg-amber-50 text-amber-600 border-amber-100",
    Offer: "bg-green-50 text-green-600 border-green-100",
    Rejected: "bg-red-50 text-red-600 border-red-100",
    wishlist: "bg-purple-50 text-purple-600 border-purple-100",
};

const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

const AllApplication = async () => {
    "use cache"
    cacheTag("applications")
    const allApplication = await serverFetch<Application[]>("/api/application");

    return (
        <div className="min-h-screen bg-linear-to-b from-purple-50/60 to-white px-4 py-12">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8">
                    <h1 className="text-xl font-semibold text-gray-800">All Applications</h1>
                    <p className="mt-1 text-sm text-gray-400">
                        {allApplication?.length ?? 0} total
                    </p>
                </div>

                {!allApplication?.length ? (
                    <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center text-sm text-gray-400">
                        No applications yet.
                    </div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {allApplication.map((app) => (
                            <div
                                key={app._id}
                                className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <h2 className="truncate font-semibold text-gray-800">
                                            {app.name}
                                        </h2>
                                        <p className="truncate text-sm text-gray-500">{app.role}</p>
                                    </div>
                                    <span
                                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[app.status] ?? "bg-gray-50 text-gray-600 border-gray-100"
                                            }`}
                                    >
                                        {app.status}
                                    </span>
                                </div>

                                {app.notes && (
                                    <p className="line-clamp-3 text-sm text-gray-400">{app.notes}</p>
                                )}

                                {/* Time  */}
                                <div className="mt-auto flex items-center justify-around border-t border-gray-100 pt-3 text-xs">
                                    <span className="text-gray-400">{formatDate(app.createdAt)}</span>
                                    <div className="flex gap-3">
                                        <div>
                                            <ApplicationAction application={app} />
                                        </div>
                                        <a
                                            href={app.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-purple-600 hover:underline"
                                        >
                                            Job
                                        </a>
                                        <a
                                            href={app.source}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-500 hover:underline"
                                        >
                                            Source
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AllApplication;