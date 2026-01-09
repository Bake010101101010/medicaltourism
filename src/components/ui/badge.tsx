import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const v = variant === "secondary" ? "bg-muted text-foreground" : "bg-foreground text-background";
  return <span className={cn("inline-flex items-center rounded-2xl px-3 py-1 text-xs font-medium", v, className)} {...props} />;
}
