import { SessionStatus } from "@/lib/interview/constants";
import { Badge } from "../ui/badge";
import { formatSessionStatus } from "@/lib/interview/labels";

const variantByStatus: Record<
    SessionStatus,
    "default" | "secondary" | "outline" | "destructive"
> = {
    pending: "outline",
    in_progress: "default",
    completed: "secondary",
    abandoned: "destructive",
};

export function InterviewStatusBadge({ status }: { status: string }) {
    const key = status as SessionStatus;
    const variant = variantByStatus[key] ?? "outline";

    return <Badge variant={variant}>{formatSessionStatus(status)}</Badge>;
}
