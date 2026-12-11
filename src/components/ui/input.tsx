import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "border-wine/20 text-ink caret-wine selection:bg-primary selection:text-primary-foreground placeholder:text-muted hover:border-wine/45 hover:bg-white/90 focus-visible:border-wine focus-visible:bg-white focus-visible:ring-pink/50 aria-invalid:border-destructive aria-invalid:bg-white aria-invalid:ring-2 aria-invalid:ring-destructive/20 h-12 w-full min-w-0 rounded-xl border bg-white/70 px-4 py-2 text-base transition-colors outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
