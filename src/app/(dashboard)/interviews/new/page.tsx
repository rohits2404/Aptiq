import { auth } from "@/auth";
import { InterviewConfigForm } from "@/components/interviews/interview-config-form";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import React from "react";

const NewInterviewPage = async () => {
    await connection();
    const session = await auth();
    if (!session?.user) {
        redirect("/login");
    }

    return (
        <div className="mx-auto w-full max-w-lg flex-1 px-4 py-10 sm:px-6 sm:py-14">
            <Card className="border-border/80 shadow-sm">
                <CardHeader className="items-center text-center">
                    <CardTitle>Configure Your Interview</CardTitle>
                    <CardDescription className="text-balance">
                        Pick Role, Experience, And How Long You Have. In The
                        Workspace You Answer Each Question By Typing Or
                        Recording — No Separate Mode To Choose.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <InterviewConfigForm />
                </CardContent>
            </Card>
        </div>
    );
};

export default NewInterviewPage;
