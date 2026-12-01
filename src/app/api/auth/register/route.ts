import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations/auth";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    let json: unknown;

    try {
        json = await request.json();
    } catch {
        return NextResponse.json(
            { error: "Invalid Request Body" },
            { status: 400 },
        );
    }

    const parsed = registerSchema.safeParse(json);
    if (!parsed.success) {
        return NextResponse.json(
            {
                error: "Validation Failed",
                issues: parsed.error.flatten().fieldErrors,
            },
            { status: 400 },
        );
    }

    const email = parsed.data.email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        return NextResponse.json(
            { error: "An Account With This Email Already Exists" },
            { status: 409 },
        );
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);

    const user = await prisma.user.create({
        data: {
            name: parsed.data.name,
            email,
            passwordHash,
        },
        select: {
            id: true,
            name: true,
            email: true,
        },
    });

    return NextResponse.json({ user }, { status: 201 });
}
