import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border border-surface-border bg-surface-elevated px-3 py-1 text-xs font-medium text-text-secondary transition-colors hover:border-primary/40 hover:text-primary",
        className
      )}
    >
      {children}
    </span>
  );
}
