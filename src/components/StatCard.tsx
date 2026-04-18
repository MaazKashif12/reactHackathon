import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: string;
  accent?: "primary" | "accent" | "success" | "warning";
}

const accentMap = {
  primary: "from-primary/20 to-primary/5 text-primary-glow",
  accent: "from-accent/20 to-accent/5 text-accent",
  success: "from-success/20 to-success/5 text-success",
  warning: "from-warning/20 to-warning/5 text-warning",
};

export const StatCard = ({ icon: Icon, label, value, trend, accent = "primary" }: StatCardProps) => (
  <div className="rounded-xl border border-border/60 bg-gradient-card p-5 shadow-card">
    <div className="flex items-center justify-between mb-3">
      <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${accentMap[accent]}`}>
        <Icon className="h-5 w-5" />
      </div>
      {trend && <span className="text-xs text-success font-medium">{trend}</span>}
    </div>
    <div className="font-display text-2xl font-bold">{value}</div>
    <div className="text-xs text-muted-foreground mt-1">{label}</div>
  </div>
);
