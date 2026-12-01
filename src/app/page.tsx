import { ButtonLink } from "@/components/ui/button-link";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    ArrowRight,
    BarChart3,
    GitBranch,
    Mic,
    Settings2,
    Sparkles,
} from "lucide-react";
import Image from "next/image";

const steps = [
    {
        icon: Settings2,
        label: "Step 1",
        title: "Configure Your Session",
        description:
            "Pick The Stack You Are Interviewing For And How Long You Want To Practice.",
        highlights: [
            "Role: Frontend, Backend, Or Full-Stack",
            "Level From Junior To Senior",
            "Text Or Voice Mode",
        ],
    },
    {
        icon: Sparkles,
        label: "Step 2",
        title: "Interview With Adaptive AI",
        description:
            "Answer One Question At A Time While The AI Listens, Scores, And Chooses What To Ask Next.",
        highlights: [
            "Follow-Ups Based On Your Answers",
            "Technical And Communication Scoring",
            "Timed Session Like A Real Loop",
        ],
    },
    {
        icon: BarChart3,
        label: "Step 3",
        title: "Study Your Report",
        description:
            "End With A Breakdown You Can Reopen Anytime—Scores, Gaps, And What To Rehearse Next.",
        highlights: [
            "Per-Question Review",
            "Strengths And Weak Areas",
            "Concrete Improvement Tips",
        ],
    },
] as const;

const benefits = [
    {
        icon: GitBranch,
        title: "Interviews That Branch With You",
        description:
            "Strong Answers Unlock Harder Follow-Ups. Gaps Get Clarifying Questions Instead Of A Fixed Question Bank.",
    },
    {
        icon: BarChart3,
        title: "Scores That Separate Skill From Delivery",
        description:
            "Technical Accuracy And Depth Are Scored Separately From Clarity And Structure—So You Know What To Fix.",
    },
    {
        icon: Mic,
        title: "Practice How You Will Perform",
        description:
            "Use Text For Precision Or Voice For Pacing And Verbal Explanations—With Transcription Before Evaluation.",
    },
    {
        icon: Sparkles,
        title: "Feedback You Can Act On",
        description:
            "Every Session Ends With A Report Tied To Your Actual Answers—Not Generic Interview Advice.",
    },
] as const;

function StepCard({ step }: { step: (typeof steps)[number] }) {
    const Icon = step.icon;

    return (
        <Card className="h-full border-border/70 bg-background shadow-none ring-1 ring-foreground/8">
            <CardHeader className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
                        {step.label}
                    </span>
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border/80 bg-muted/40">
                        <Icon className="size-4 text-foreground" aria-hidden />
                    </div>
                </div>
                <div className="space-y-2">
                    <CardTitle className="text-xl font-bold leading-snug">
                        {step.title}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed text-muted-foreground">
                        {step.description}
                    </CardDescription>
                </div>
            </CardHeader>
            <CardContent className="pt-0">
                <ul className="space-y-2 border-t border-border/60 pt-4">
                    {step.highlights.map((item) => (
                        <li
                            key={item}
                            className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                        >
                            <span
                                className="mt-2 size-1 shrink-0 rounded-full bg-foreground/40"
                                aria-hidden
                            />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}

export default function HomePage() {
    return (
        <main className="flex flex-1 flex-col">
            <section className="border-b border-border/60 bg-linear-to-b from-muted/40 to-background">
                <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 px-4 py-16 text-center sm:px-6 sm:py-20 lg:gap-12 lg:py-24">
                    <div className="flex max-w-3xl flex-col items-center gap-8">
                        <p className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                            AI-Powered Interview Practice
                        </p>
                        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
                            Sharpen Your Technical Interviews Before The Real
                            Hiring Loop
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            Aptiq - InterviewAI Simulates a Technical Interview
                            With Adaptive Questions, Structured Scoring, And a
                            Detailed Final Report — So You Know What To Improve
                            Before Your Next Onsite.
                        </p>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <ButtonLink href="/register" size="lg">
                                Get Started
                            </ButtonLink>
                            <ButtonLink
                                href="/login"
                                variant="outline"
                                size="lg"
                            >
                                Log In
                            </ButtonLink>
                        </div>
                    </div>

                    <div className="w-full min-w-0">
                        <div className="overflow-hidden rounded-2xl border border-border/70 bg-background p-2 shadow-xl ring-1 ring-foreground/8 sm:rounded-3xl sm:p-2.5">
                            <Image
                                src="/screenshot-2.png"
                                alt="Interview Report With Overall Scores And a Performance Summary"
                                width={1231}
                                height={774}
                                className="h-auto w-full rounded-xl sm:rounded-2xl"
                                priority
                                sizes="100vw"
                            />
                        </div>
                        <p className="mt-4 text-sm text-muted-foreground">
                            Reports With Per - Skill Scores And Actionable
                            Feedback
                        </p>
                    </div>
                </div>
            </section>

            <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                        The Workflow
                    </p>
                    <h2 className="mb-3 text-2xl font-bold sm:text-3xl">
                        How It Works
                    </h2>
                    <p className="text-pretty text-muted-foreground leading-relaxed">
                        One Focused Flow From Setup To Report—No Question Banks
                        To Browse, No Scripts To Memorize. You Show Up, Answer,
                        And Learn.
                    </p>
                </div>

                <div className="hidden flex-wrap items-center justify-center gap-2 pb-8 md:flex">
                    {steps.map((step, index) => (
                        <div
                            key={step.label}
                            className="flex items-center gap-2"
                        >
                            <span className="max-w-44 text-center text-sm font-medium text-foreground">
                                {step.title}
                            </span>
                            {index < steps.length - 1 ? (
                                <ArrowRight
                                    className="size-4 shrink-0 text-muted-foreground/50"
                                    aria-hidden
                                />
                            ) : null}
                        </div>
                    ))}
                </div>

                <ol className="grid list-none gap-6 md:grid-cols-3 md:gap-5">
                    {steps.map((step) => (
                        <li key={step.label}>
                            <StepCard step={step} />
                        </li>
                    ))}
                </ol>
            </section>

            <section className="border-y border-border/60 bg-muted/25">
                <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
                    <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
                        <div className="lg:col-span-4">
                            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                                Why Us
                            </p>
                            <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
                                Why Aptiq - InterviewAI
                            </h2>
                            <p className="text-pretty text-muted-foreground leading-relaxed">
                                Built To Mirror How Hiring Loops Actually Feel:
                                One Question Leads To The Next, Time Is Limited,
                                And Feedback Should Reflect What You Said — Not
                                a Template.
                            </p>
                            <p className="mt-4 text-pretty text-sm text-muted-foreground leading-relaxed">
                                Practice Privately, Repeat As Often As You Need,
                                And Compare Reports As Your Explanations
                                Improve.
                            </p>
                        </div>

                        <ul className="grid list-none gap-4 sm:grid-cols-2 lg:col-span-8">
                            {benefits.map(
                                ({ icon: Icon, title, description }) => (
                                    <li key={title}>
                                        <div className="flex h-full flex-col rounded-xl border border-border/70 bg-background p-5 ring-1 ring-foreground/5 transition-colors hover:bg-muted/15">
                                            <div className="mb-4 flex size-9 items-center justify-center rounded-lg border border-border/80 bg-muted/30">
                                                <Icon
                                                    className="size-4 text-foreground"
                                                    aria-hidden
                                                />
                                            </div>
                                            <h3 className="mb-2 font-heading text-base font-bold leading-snug">
                                                {title}
                                            </h3>
                                            <p className="text-sm leading-relaxed text-muted-foreground">
                                                {description}
                                            </p>
                                        </div>
                                    </li>
                                ),
                            )}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 sm:py-20">
                <h2 className="text-2xl font-bold">Ready To Practice?</h2>
                <p className="max-w-lg text-muted-foreground">
                    Create a Free Account To Save Sessions, Track Scores Over
                    Time, And Open Detailed Reports After Every Interview.
                </p>
                <ButtonLink href="/register" size="lg">
                    Start Practicing
                </ButtonLink>
            </section>
        </main>
    );
}
