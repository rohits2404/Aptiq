import { auth } from "@/auth";
import { InterviewHistoryList } from "@/components/interviews/interview-history-list";
import { ButtonLink } from "@/components/ui/button-link";
import { listInterviewSessions } from "@/services/interview.service";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import React from "react";

const InterviewHistoryPage = async () => {
    await connection();
    const session = await auth();
    if (!session?.user?.id) {
        redirect("/login");
    }

    const sessions = await listInterviewSessions(session.user.id);

    return (
        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="font-heading text-3xl font-bold tracking-tight">
                        Interview History
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                        Open a Session To Continue In The Workspace Or Delete
                        Sessions You No Longer Need.
                    </p>
                </div>
                <ButtonLink href="/interviews/new">
                    Start New Interview
                </ButtonLink>
            </div>

            <InterviewHistoryList sessions={sessions} />
        </div>
    );
};

export default InterviewHistoryPage;
