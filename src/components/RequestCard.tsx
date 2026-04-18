import { Link } from "react-router-dom";
import { Clock, Users, Tag as TagIcon } from "lucide-react";
import type { HelpRequest } from "@/types";
import { Badge } from "@/components/ui/badge";

const urgencyStyles: Record<string, string> = {
  high: "bg-destructive/15 text-destructive border-destructive/30",
  medium: "bg-warning/15 text-warning border-warning/30",
  low: "bg-success/15 text-success border-success/30",
};

const statusStyles: Record<string, string> = {
  open: "bg-primary/15 text-primary-glow border-primary/30",
  "in-progress": "bg-accent/15 text-accent border-accent/30",
  solved: "bg-success/15 text-success border-success/30",
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

export const RequestCard = ({ req }: { req: HelpRequest }) => (
  <Link
    to={`/request/${req.id}`}
    className="group block rounded-xl border border-border/60 bg-gradient-card p-5 shadow-card transition-smooth hover:border-primary/40 hover:shadow-elegant hover:-translate-y-0.5"
  >
    <div className="flex items-start justify-between gap-3 mb-3">
      <h3 className="font-display font-semibold text-base leading-tight group-hover:text-primary-glow transition-smooth">
        {req.title}
      </h3>
      <Badge className={`${urgencyStyles[req.urgency]} border capitalize shrink-0`} variant="outline">
        {req.urgency}
      </Badge>
    </div>

    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{req.description}</p>

    <div className="flex flex-wrap gap-1.5 mb-4">
      <Badge variant="secondary" className="text-xs">{req.category}</Badge>
      {req.tags.slice(0, 3).map((t) => (
        <span key={t} className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <TagIcon className="h-3 w-3" />
          {t}
        </span>
      ))}
    </div>

    <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border/50">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" /> {timeAgo(req.createdAt)}
        </span>
        <span className="flex items-center gap-1">
          <Users className="h-3 w-3" /> {req.helpers.length}
        </span>
      </div>
      <Badge className={`${statusStyles[req.status]} border capitalize`} variant="outline">
        {req.status}
      </Badge>
    </div>
  </Link>
);
