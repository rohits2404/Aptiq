import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getInterviewReport } from "@/services/report.service";
import { NextResponse } from "next/server";

type RouteContext = {
    params: Promise<{ id: string }>;
};

export async function POST(_request: Request, context: RouteContext) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const userId = session.user.id;

    const interview = await prisma.interviewSession.findFirst({
        where: { id, userId },
        select: { id: true, status: true },
    });

    if (!interview) {
        return NextResponse.json({ error: "Not Found" }, { status: 404 });
    }

    if (interview.status !== "completed") {
        return NextResponse.json(
            { error: "Interview Is Not Completed Yet" },
            { status: 400 },
        );
    }

    await prisma.interviewReport.deleteMany({
        where: { sessionId: id },
    });

    const result = await getInterviewReport(id, userId);

    if ("error" in result && result.error) {
        if (result.error === "not_found") {
            return NextResponse.json({ error: "Not Found" }, { status: 404 });
        }
        if (result.error === "not_completed") {
            return NextResponse.json(
                { error: "Interview Is Not Completed Yet" },
                { status: 400 },
            );
        }
        return NextResponse.json(
            { error: "Could Not Regenerate Report" },
            { status: 502 },
        );
    }

    return NextResponse.json({ report: result.report, generated: true });
}
