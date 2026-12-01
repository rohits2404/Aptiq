import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";
import { ensureOAuthUser } from "@/lib/auth/ensure-oauth-user";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validations/auth";

const githubClientId = process.env.GITHUB_CLIENT_ID;
const githubClientSecret = process.env.GITHUB_CLIENT_SECRET;

export const { handlers, auth, signIn, signOut } = NextAuth({
    ...authConfig,
    providers: [
        ...(githubClientId && githubClientSecret
            ? [
                  GitHub({
                      clientId: githubClientId,
                      clientSecret: githubClientSecret,
                  }),
              ]
            : []),
        Credentials({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                const parsed = loginSchema.safeParse(credentials);
                if (!parsed.success) {
                    return null;
                }

                const user = await prisma.user.findUnique({
                    where: { email: parsed.data.email.toLowerCase() },
                });

                if (!user?.passwordHash) {
                    return null;
                }

                const passwordValid = await bcrypt.compare(
                    parsed.data.password,
                    user.passwordHash,
                );

                if (!passwordValid) {
                    return null;
                }

                return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                };
            },
        }),
    ],
    callbacks: {
        ...authConfig.callbacks,
        async signIn({ user, account }) {
            if (account?.provider === "github") {
                const email = user.email?.toLowerCase();

                if (!email) {
                    return false;
                }

                const dbUser = await ensureOAuthUser(
                    email,
                    user.name ?? email.split("@")[0] ?? "User",
                );

                user.id = dbUser.id;
                user.name = dbUser.name;
                user.email = dbUser.email;
            }

            return true;
        },
        jwt({ token, user }) {
            if (user?.id) {
                token.sub = user.id;
            }
            return token;
        },
        session({ session, token }) {
            if (session.user && token.sub) {
                session.user.id = token.sub;
            }
            return session;
        },
    },
});
