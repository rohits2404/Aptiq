import { auth } from "@/auth";
import { retryAnswerEvaluation } from "@/services/interview-workspace.service";
import { NextResponse } from "next/server";

type RouteContext = {
    params: Promise<{ id: string; answerId: string }>;
};

export async function POST(_request: Request, context: RouteContext) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, answerId } = await context.params;
    const result = await retryAnswerEvaluation(id, session.user.id, answerId);

    if (result.error === "not_found") {
        return NextResponse.json({ error: "Not Found" }, { status: 404 });
    }

    if (result.error === "groq_not_configured") {
        return NextResponse.json(
            { error: "AI Is Not Configured. Add GROQ_API_KEY On The Server." },
            { status: 503 },
        );
    }

    if (result.error === "evaluation_failed") {
        return NextResponse.json(
            { error: "Evaluation Failed. Please Try Again." },
            { status: 502 },
        );
    }

    return NextResponse.json({
        miniFeedback: result.miniFeedback,
        evaluationError: false,
    });
}
