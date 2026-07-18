import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        {
          "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:brightness-110":
            variant === "primary",
          "border border-surface-border bg-surface-elevated text-text-primary hover:border-primary/50 hover:text-primary":
            variant === "secondary",
          "text-text-secondary hover:bg-surface-elevated hover:text-text-primary":
            variant === "ghost",
        },
        {
          "h-9 px-4 text-sm": size === "sm",
          "h-11 px-6 text-sm": size === "md",
          "h-13 px-8 text-base": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
