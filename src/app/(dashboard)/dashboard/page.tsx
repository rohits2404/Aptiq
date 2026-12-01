import { auth } from "@/auth";
import { InterviewHistoryList } from "@/components/interviews/interview-history-list";
import { ButtonLink } from "@/components/ui/button-link";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { getDashboardSummary } from "@/services/interview.service";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import React from "react";

const DashboardPage = async () => {
    await connection();

    const session = await auth();

    if (!session?.user?.id) {
        redirect("/login");
    }

    const { totalCount, recentSessions, averageOverallScore } =
        await getDashboardSummary(session.user.id);

    return (
        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-sm text-muted-foreground">
                        Welcome Back
                    </p>
                    <h1 className="font-heading text-3xl font-bold tracking-tight">
                        {session.user.name
                            ? `Hi, ${session.user.name}`
                            : "Your Dashboard"}
                    </h1>
                    <p className="mt-2 max-w-2xl text-muted-foreground">
                        Configure a Technical Interview, Track Sessions, And
                        Open Your Workspace When You Are Ready.
                    </p>
                </div>
                <ButtonLink href="/interviews/new">
                    Start New Interview
                </ButtonLink>
            </div>

            <div className="mb-10 grid gap-4 sm:grid-cols-2">
                <Card className="border-border/80 shadow-none">
                    <CardHeader>
                        <CardTitle>Total Interviews</CardTitle>
                        <CardDescription>
                            Sessions You Have Created
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="font-heading text-3xl font-bold">
                            {totalCount}
                        </p>
                    </CardContent>
                </Card>
                <Card className="border-border/80 shadow-none">
                    <CardHeader>
                        <CardTitle>Average Score</CardTitle>
                        <CardDescription>
                            Across Interviews With a Generated Report
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="font-heading text-3xl font-bold">
                            {averageOverallScore != null
                                ? Math.round(averageOverallScore)
                                : "—"}
                        </p>
                    </CardContent>
                </Card>
            </div>

            <section className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="font-heading text-xl font-bold">
                        Recent Interviews
                    </h2>
                    <ButtonLink href="/interviews" variant="ghost" size="sm">
                        View All
                    </ButtonLink>
                </div>
                <InterviewHistoryList sessions={recentSessions} />
            </section>
        </div>
    );
};

export default DashboardPage;
