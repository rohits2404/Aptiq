export function Footer() {
    return (
        <footer className="border-t border-border/60 bg-muted/30">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-center text-sm text-muted-foreground sm:flex-row sm:text-left">
                <p>
                    &copy; {new Date().getFullYear()} APTIQ. Practice Technical
                    Interviews With Structured AI Feedback.
                </p>
                <p className="text-xs">
                    Built For Developers Preparing For Hiring Loops.
                </p>
            </div>
        </footer>
    );
}
