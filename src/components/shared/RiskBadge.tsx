import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ShieldCheck, AlertTriangle, AlertOctagon } from "lucide-react";

export type RiskLevel = "low" | "medium" | "high";

const riskBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-colors",
  {
    variants: {
      variant: {
        low: "bg-risk-safe/10 text-risk-safe border-risk-safe/20",
        medium: "bg-risk-caution/10 text-risk-caution border-risk-caution/20",
        high: "bg-risk-danger/10 text-risk-danger border-risk-danger/20",
      },
    },
    defaultVariants: {
      variant: "low",
    },
  }
);

interface RiskBadgeProps extends VariantProps<typeof riskBadgeVariants> {
  level: RiskLevel;
  showLabel?: boolean;
  className?: string;
}

const riskConfig = {
  low: {
    label: "Nguy cơ thấp",
    icon: ShieldCheck,
  },
  medium: {
    label: "Nguy cơ trung bình",
    icon: AlertTriangle,
  },
  high: {
    label: "Nguy cơ cao",
    icon: AlertOctagon,
  },
};

export function RiskBadge({ level, showLabel = true, className }: RiskBadgeProps) {
  const config = riskConfig[level];
  const Icon = config.icon;

  return (
    <span className={cn(riskBadgeVariants({ variant: level }), className)}>
      <Icon className="h-3.5 w-3.5" />
      {showLabel && <span>{config.label}</span>}
    </span>
  );
}
