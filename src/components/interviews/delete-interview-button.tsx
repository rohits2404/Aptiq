"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { AlertTriangle, Trash2, X } from "lucide-react";

type DeleteInterviewButtonProps = {
    sessionId: string;
};

export function DeleteInterviewButton({
    sessionId,
}: DeleteInterviewButtonProps) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (!isOpen) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape" && !isLoading) {
                setIsOpen(false);
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, isLoading]);

    async function handleDelete() {
        try {
            setIsLoading(true);

            const response = await fetch(`/api/interviews/${sessionId}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Failed To Delete Interview Session");
            }

            setIsOpen(false);
            router.refresh();
        } catch (error) {
            console.error("Delete Error:", error);
            alert("Something Went Wrong. Please Try Again.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-destructive hover:text-destructive"
                onClick={() => setIsOpen(true)}
            >
                <Trash2 className="mr-1 size-4" />
                Delete
            </Button>

            {isOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget && !isLoading) {
                            setIsOpen(false);
                        }
                    }}
                >
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-title"
                        aria-describedby="delete-description"
                        className="relative w-full max-w-md animate-in fade-in zoom-in-95 duration-200 rounded-2xl border bg-background p-6 shadow-2xl"
                    >
                        {/* Close button */}
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            disabled={isLoading}
                            className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
                            aria-label="Close dialog"
                        >
                            <X className="size-4" />
                        </button>

                        {/* Icon */}
                        <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-destructive/10">
                            <AlertTriangle className="size-7 text-destructive" />
                        </div>

                        {/* Content */}
                        <div className="space-y-2">
                            <h2
                                id="delete-title"
                                className="text-xl font-semibold tracking-tight"
                            >
                                Delete Interview Session?
                            </h2>

                            <p
                                id="delete-description"
                                className="text-sm leading-relaxed text-muted-foreground"
                            >
                                Are You Sure You Want To Delete This Interview
                                Session? This Action Cannot Be Undone. All
                                Associated Interview Data May Be Permanently
                                Lost.
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <Button
                                type="button"
                                variant="outline"
                                className="sm:min-w-24"
                                disabled={isLoading}
                                onClick={() => setIsOpen(false)}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="button"
                                variant="destructive"
                                className="sm:min-w-32"
                                disabled={isLoading}
                                onClick={handleDelete}
                            >
                                <Trash2 className="mr-2 size-4" />
                                {isLoading ? "Deleting..." : "Delete"}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
