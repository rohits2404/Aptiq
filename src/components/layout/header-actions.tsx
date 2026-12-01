import { signOutAction } from "@/features/authentication/actions";
import { ButtonLink } from "../ui/button-link";
import { Button } from "../ui/button";

type SiteHeaderActionsProps = {
    userName: string;
};

export function HeaderActions({ userName }: SiteHeaderActionsProps) {
    return (
        <>
            <span className="hidden max-w-48 truncate text-sm text-muted-foreground sm:inline">
                {userName}
            </span>
            <ButtonLink href="/dashboard" variant="ghost" size="sm">
                Dashboard
            </ButtonLink>
            <ButtonLink href="/interviews" variant="ghost" size="sm">
                History
            </ButtonLink>
            <form action={signOutAction}>
                <Button type="submit" variant="outline" size="sm">
                    Sign Out
                </Button>
            </form>
        </>
    );
}
