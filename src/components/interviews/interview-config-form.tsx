"use client";

import {
    CreateInterviewSessionInput,
    createInterviewSessionSchema,
} from "@/lib/validations/interview";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldContent, FieldError, FieldLabel } from "../ui/field";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import {
    EXPERIENCE_LEVELS,
    INTERVIEW_DURATIONS,
    JOB_ROLES,
} from "@/lib/interview/constants";
import { formatExperienceLevel, formatJobRole } from "@/lib/interview/labels";
import { Button } from "../ui/button";

export function InterviewConfigForm() {
    const router = useRouter();
    const [formError, setFormError] = useState<string | null>(null);

    const form = useForm<CreateInterviewSessionInput>({
        resolver: zodResolver(createInterviewSessionSchema),
        defaultValues: {
            jobRole: "frontend",
            experienceLevel: "junior",
            duration: 15,
        },
    });

    async function onSubmit(values: CreateInterviewSessionInput) {
        setFormError(null);

        const response = await fetch("/api/interviews", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
        });

        const payload = (await response.json().catch(() => null)) as {
            interview?: { id: string };
            error?: string;
        } | null;

        if (!response.ok || !payload?.interview?.id) {
            setFormError(
                payload?.error ?? "Could not create the interview session.",
            );
            return;
        }

        router.push(`/interview/${payload.interview.id}`);
        router.refresh();
    }

    const { handleSubmit, control, formState } = form;

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <Field>
                <FieldLabel>Job Role</FieldLabel>
                <FieldContent>
                    <Controller
                        name="jobRole"
                        control={control}
                        render={({ field }) => (
                            <Select
                                value={field.value}
                                onValueChange={field.onChange}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select Role" />
                                </SelectTrigger>
                                <SelectContent>
                                    {JOB_ROLES.map((role) => (
                                        <SelectItem key={role} value={role}>
                                            {formatJobRole(role)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                    <FieldError errors={[formState.errors.jobRole]} />
                </FieldContent>
            </Field>

            <Field>
                <FieldLabel>Experience Level</FieldLabel>
                <FieldContent>
                    <Controller
                        name="experienceLevel"
                        control={control}
                        render={({ field }) => (
                            <Select
                                value={field.value}
                                onValueChange={field.onChange}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select Level" />
                                </SelectTrigger>
                                <SelectContent>
                                    {EXPERIENCE_LEVELS.map((level) => (
                                        <SelectItem key={level} value={level}>
                                            {formatExperienceLevel(level)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                    <FieldError errors={[formState.errors.experienceLevel]} />
                </FieldContent>
            </Field>

            <Field>
                <FieldLabel>Duration</FieldLabel>
                <FieldContent>
                    <Controller
                        name="duration"
                        control={control}
                        render={({ field }) => (
                            <Select
                                value={String(field.value)}
                                onValueChange={(value) =>
                                    field.onChange(Number(value))
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select Duration" />
                                </SelectTrigger>
                                <SelectContent>
                                    {INTERVIEW_DURATIONS.map((minutes) => (
                                        <SelectItem
                                            key={minutes}
                                            value={String(minutes)}
                                        >
                                            {minutes} Minutes
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                    <FieldError errors={[formState.errors.duration]} />
                </FieldContent>
            </Field>

            <p className="rounded-lg border border-border/70 bg-muted/30 px-3 py-2 text-sm text-muted-foreground">
                In The Workspace You Can{" "}
                <span className="font-medium text-foreground">Type</span> Or{" "}
                <span className="font-medium text-foreground">Record</span> Each
                Answer — No Mode To Pick Here.
            </p>

            {formError ? (
                <p className="text-sm text-destructive" role="alert">
                    {formError}
                </p>
            ) : null}

            <Button
                type="submit"
                className="w-full"
                disabled={formState.isSubmitting}
            >
                {formState.isSubmitting
                    ? "Creating Session…"
                    : "Continue To Workspace"}
            </Button>
        </form>
    );
}
