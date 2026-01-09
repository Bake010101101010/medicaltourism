import * as React from "react";
import { cn } from "@/lib/utils";

export function Accordion({
  className,
  children,
}: {
  type?: "single" | "multiple";
  collapsible?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("w-full", className)}>{children}</div>;
}

export function AccordionItem({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
}) {
  let trigger: React.ReactNode = null;
  let content: React.ReactNode = null;

  React.Children.forEach(children as any, (child: any) => {
    if (!child) return;
    if (child.type?.name === "AccordionTrigger") trigger = child.props.children;
    if (child.type?.name === "AccordionContent") content = child.props.children;
  });

  return (
    <div className={cn("border-b border-border", className)} data-value={value}>
      <details className="group py-2">
        <summary className="cursor-pointer list-none rounded-2xl px-2 py-2 text-sm font-medium hover:bg-muted/40">
          {trigger}
        </summary>
        <div className="px-2 pb-3 pt-2 text-sm text-muted-foreground">{content}</div>
      </details>
    </div>
  );
}

export function AccordionTrigger({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function AccordionContent({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
