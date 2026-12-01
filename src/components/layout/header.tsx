import Link from "next/link";
import { ButtonLink } from "../ui/button-link";
import { connection } from "next/server";
import { auth } from "@/auth";
import { HeaderActions } from "./header-actions";

export async function Header() {
    await connection();
    const session = await auth();

    return (
        <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
                <Link
                    href={session ? "/dashboard" : "/"}
                    className="font-heading text-lg font-bold tracking-tight text-foreground"
                >
                    Aptiq - InterviewAI
                </Link>
                <nav className="flex items-center gap-2 sm:gap-3">
                    {session?.user ? (
                        <HeaderActions
                            userName={
                                session.user.name ??
                                session.user.email ??
                                "Account"
                            }
                        />
                    ) : (
                        <>
                            <ButtonLink href="/login" variant="ghost" size="sm">
                                Log In
                            </ButtonLink>
                            <ButtonLink href="/register" size="sm">
                                Sign Up
                            </ButtonLink>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}
