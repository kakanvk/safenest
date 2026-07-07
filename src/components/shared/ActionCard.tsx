import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ActionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick?: () => void;
  href?: string;
  variant?: "default" | "outline";
  className?: string;
}

export function ActionCard({
  icon: Icon,
  title,
  description,
  onClick,
  href,
  variant = "default",
  className,
}: ActionCardProps) {
  const content = (
    <div
      className={cn(
        "group relative flex flex-col gap-3 rounded-xl p-5 transition-all duration-200",
        "hover:shadow-md hover:-translate-y-0.5",
        variant === "default"
          ? "bg-card border border-border/50"
          : "border-2 border-dashed border-border hover:border-primary/50",
        className
      )}
    >
      {/* Icon */}
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1">
        <h3 className="font-heading font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>

      {/* Arrow indicator */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100">
        <ArrowRight className="h-4 w-4 text-muted-foreground" />
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block cursor-pointer">
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className="text-left w-full cursor-pointer">
      {content}
    </button>
  );
}
