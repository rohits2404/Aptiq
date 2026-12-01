import { auth } from "@/auth";
import { AuthDivider } from "@/components/auth/auth-divider";
import { GithubSignInButton } from "@/components/auth/github-sign-in-button";
import { LoginForm } from "@/components/auth/login-form";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import React, { Suspense } from "react";

const LoginPage = async () => {
    await connection();
    const session = await auth();
    if (session) {
        redirect("/dashboard");
    }

    return (
        <div className="flex flex-1 items-center justify-center px-4 py-16">
            <Card className="w-full max-w-md shadow-sm">
                <CardHeader>
                    <CardTitle>Log In</CardTitle>
                    <CardDescription>
                        Use Github Or Your Email And Password To Access Your
                        Dashboard.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <Suspense
                        fallback={
                            <p className="text-sm text-muted-foreground">
                                Loading Form…
                            </p>
                        }
                    >
                        <GithubSignInButton />
                    </Suspense>
                    <AuthDivider />
                    <Suspense
                        fallback={
                            <p className="text-sm text-muted-foreground">
                                Loading Form…
                            </p>
                        }
                    >
                        <LoginForm />
                    </Suspense>
                    <p className="text-center text-sm text-muted-foreground">
                        No Account Yet?{" "}
                        <Link
                            href="/register"
                            className="font-medium text-primary underline-offset-4 hover:underline"
                        >
                            Sign Up
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};

export default LoginPage;
