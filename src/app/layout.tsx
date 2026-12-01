import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import { HeaderFallback } from "@/components/layout/header-fallback";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
    variable: "--font-body",
    subsets: ["latin"],
    display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
    variable: "--font-heading-family",
    subsets: ["latin"],
    weight: ["500", "600", "700", "800"],
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    variable: "--font-mono-family",
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Aptiq - Technical Interview Practice",
    description:
        "An AI-Powered Technical Interview Simulator That Helps Developers Sharpen Their Interview Skills Through Adaptive Questions, Real-Time Voice And Text Responses, Instant AI Evaluation, And Personalized Performance Reports.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
        >
            <body
                suppressHydrationWarning
                className="flex min-h-full flex-col font-sans text-base leading-relaxed"
            >
                <Suspense fallback={<HeaderFallback />}>
                    <Header />
                </Suspense>
                <div className="flex flex-1 flex-col">{children}</div>
                <Footer />
            </body>
        </html>
    );
}
