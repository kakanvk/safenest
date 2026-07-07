import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  className?: string;
}

export function LoadingSkeleton({ className }: LoadingSkeletonProps) {
  return (
    <div className={cn("animate-pulse rounded-lg bg-muted/50", className)} />
  );
}

export function DetectionFormSkeleton() {
  return (
    <div className="space-y-4 p-6 rounded-xl border border-border/50 bg-card">
      <LoadingSkeleton className="h-6 w-32" />
      <LoadingSkeleton className="h-24 w-full" />
      <LoadingSkeleton className="h-10 w-full" />
    </div>
  );
}

export function ChatMessageSkeleton() {
  return (
    <div className="flex gap-3">
      <LoadingSkeleton className="h-8 w-8 rounded-full shrink-0" />
      <div className="space-y-2 flex-1">
        <LoadingSkeleton className="h-4 w-3/4" />
        <LoadingSkeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

export function SupportCardSkeleton() {
  return (
    <div className="p-5 rounded-xl border border-border/50 bg-card space-y-3">
      <LoadingSkeleton className="h-10 w-10 rounded-lg" />
      <LoadingSkeleton className="h-5 w-24" />
      <LoadingSkeleton className="h-4 w-full" />
      <LoadingSkeleton className="h-8 w-20 rounded-full" />
    </div>
  );
}
