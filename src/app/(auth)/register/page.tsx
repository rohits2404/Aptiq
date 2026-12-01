import { auth } from "@/auth";
import { AuthDivider } from "@/components/auth/auth-divider";
import { GithubSignInButton } from "@/components/auth/github-sign-in-button";
import { RegisterForm } from "@/components/auth/register-form";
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

const RegisterPage = async () => {
    await connection();
    const session = await auth();
    if (session) {
        redirect("/dashboard");
    }

    return (
        <div className="flex flex-1 items-center justify-center px-4 py-16">
            <Card className="w-full max-w-md shadow-sm">
                <CardHeader>
                    <CardTitle>Create Your Account</CardTitle>
                    <CardDescription>
                        Sign Up With Github Or Create An Account With Email And
                        Password.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <Suspense
                        fallback={
                            <p className="text-sm text-muted-foreground">
                                Loading…
                            </p>
                        }
                    >
                        <GithubSignInButton />
                    </Suspense>
                    <AuthDivider />
                    <RegisterForm />
                    <p className="text-center text-sm text-muted-foreground">
                        Already Have An Account?{" "}
                        <Link
                            href="/login"
                            className="font-medium text-primary underline-offset-4 hover:underline"
                        >
                            Log In
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};

export default RegisterPage;
