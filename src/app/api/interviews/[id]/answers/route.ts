import { auth } from "@/auth";
import { submitAnswerSchema } from "@/lib/validations/answer";
import { submitInterviewAnswer } from "@/services/interview-workspace.service";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

type RouteContext = {
    params: Promise<{ id: string }>;
};

export async function POST(request: Request, context: RouteContext) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { error: "Invalid JSON Body" },
            { status: 400 },
        );
    }

    let input;
    try {
        input = submitAnswerSchema.parse(body);
    } catch (error) {
        if (error instanceof ZodError) {
            return NextResponse.json(
                { error: "Validation Failed", details: error.flatten() },
                { status: 400 },
            );
        }
        return NextResponse.json(
            { error: "Validation Failed" },
            { status: 400 },
        );
    }

    const { id } = await context.params;
    const result = await submitInterviewAnswer(id, session.user.id, input);

    if (result.error === "not_found") {
        return NextResponse.json({ error: "Not Found" }, { status: 404 });
    }

    if (result.error === "invalid_status") {
        return NextResponse.json(
            { error: "Interview Is Not In Progress" },
            { status: 400 },
        );
    }

    if (result.error === "time_expired") {
        return NextResponse.json(
            { error: "Interview Time Has Ended" },
            { status: 410 },
        );
    }

    if (result.error === "question_not_found") {
        return NextResponse.json(
            { error: "Question Not Found" },
            { status: 404 },
        );
    }

    if (result.error === "already_answered") {
        return NextResponse.json(
            { error: "This Question Was Already Answered" },
            { status: 409 },
        );
    }

    const status = result.evaluationError ? 207 : 200;

    return NextResponse.json(
        {
            answerId: result.answer.id,
            miniFeedback: result.miniFeedback,
            evaluationError: result.evaluationError,
            remainingSeconds: result.remainingSeconds,
            completed: result.completed,
        },
        { status },
    );
}
