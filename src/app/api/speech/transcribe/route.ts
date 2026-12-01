import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import {
    isAssemblyAIConfigured,
    transcribeAudio,
} from "@/lib/speech/assemblyai";
import {
    transcribeRequestFieldsSchema,
    validateAudioByteSize,
} from "@/lib/validations/speech";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!isAssemblyAIConfigured()) {
        return NextResponse.json(
            { error: "Speech Transcription Is Not Configured On The Server." },
            { status: 503 },
        );
    }

    const formData = await request.formData();
    const sessionId = formData.get("sessionId");
    const questionId = formData.get("questionId");
    const audio = formData.get("audio");

    const fields = transcribeRequestFieldsSchema.safeParse({
        sessionId,
        questionId,
    });
    if (!fields.success) {
        return NextResponse.json(
            { error: "Invalid Session Or Question" },
            { status: 400 },
        );
    }

    if (!(audio instanceof Blob)) {
        return NextResponse.json(
            { error: "Missing Audio Recording" },
            { status: 400 },
        );
    }

    if (!validateAudioByteSize(audio.size)) {
        return NextResponse.json(
            { error: "Recording Is Empty Or Exceeds 5 MB" },
            { status: 400 },
        );
    }

    const interview = await prisma.interviewSession.findFirst({
        where: {
            id: fields.data.sessionId,
            userId: session.user.id,
            status: "in_progress",
        },
    });

    if (!interview) {
        return NextResponse.json(
            { error: "Interview Not Found Or Not Active" },
            { status: 404 },
        );
    }

    const question = await prisma.interviewQuestion.findFirst({
        where: { id: fields.data.questionId, sessionId: interview.id },
    });

    if (!question) {
        return NextResponse.json(
            { error: "Question Not Found" },
            { status: 404 },
        );
    }

    try {
        const buffer = await audio.arrayBuffer();
        const transcript = await transcribeAudio(buffer);
        return NextResponse.json({ transcript });
    } catch (cause) {
        console.error("Transcription Failed", cause);
        return NextResponse.json(
            { error: "Could Not Transcribe Your Recording. Please Try Again." },
            { status: 502 },
        );
    }
}
