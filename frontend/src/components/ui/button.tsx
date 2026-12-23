import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const variants = {
  default: "bg-primary text-primary-foreground hover:bg-primary/88",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  outline: "border-2 border-current hover:bg-current/10",
};

const sizes = {
  default: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

type Props = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function buttonClass(variant: keyof typeof variants, size: keyof typeof sizes) {
  return cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-colors",
    "disabled:pointer-events-none disabled:opacity-50",
    "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current",
    variants[variant],
    sizes[size],
  );
}

export function Button({ className, variant = "default", size = "default", ...props }: Props) {
  return <button type="button" className={cn(buttonClass(variant, size), className)} {...props} />;
}
