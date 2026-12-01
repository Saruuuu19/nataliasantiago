import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "focus-visible:outline-ring inline-flex items-center justify-center gap-2 rounded-full border font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "from-primary text-primary-foreground border-primary hover:from-ink-inverted bg-linear-to-r to-[color-mix(in_srgb,var(--color-pink),var(--color-pink-strong)_22%)]",
        outline:
          "border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "min-h-10 px-4 text-sm",
        lg: "min-h-12 px-4 text-base min-[360px]:px-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = VariantProps<typeof buttonVariants> &
  (
    | (ComponentProps<"a"> & { href: string })
    | (ComponentProps<"button"> & { href?: never })
  );

function Button({
  variant = "default",
  size = "default",
  className,
  ...props
}: ButtonProps) {
  const attributes = {
    "data-slot": "button",
    "data-variant": variant,
    "data-size": size,
    className: cn(buttonVariants({ variant, size }), className),
  };

  if (props.href !== undefined) {
    return <a {...attributes} {...props} />;
  }

  return <button type="button" {...attributes} {...props} />;
}

export { Button, buttonVariants };
