import * as React from "react";
import { cn } from "@/lib/utils";

type SelectCtx = { value?: string; setValue?: (v: string) => void };
const Ctx = React.createContext<SelectCtx>({});

export function Select({
  defaultValue,
  value,
  onValueChange,
  children,
}: {
  defaultValue?: string;
  value?: string;
  onValueChange?: (v: string) => void;
  children: React.ReactNode;
}) {
  const [internal, setInternal] = React.useState<string | undefined>(defaultValue);
  const v = value ?? internal;

  const setValue = (nv: string) => {
    setInternal(nv);
    onValueChange?.(nv);
  };

  return <Ctx.Provider value={{ value: v, setValue }}>{children}</Ctx.Provider>;
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  const { value } = React.useContext(Ctx);
  return <span className="text-sm">{value ?? placeholder ?? ""}</span>;
}

export function SelectContent({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function SelectItem({ value, children }: { value: string; children: React.ReactNode }) {
  return <option value={value}>{children}</option>;
}

export function SelectTrigger({ className, children }: React.HTMLAttributes<HTMLDivElement>) {
  const { value, setValue } = React.useContext(Ctx);

  const options: React.ReactNode[] = [];
  React.Children.forEach(children as any, (child: any) => {
    if (!child) return;
    if (child.type?.name === "SelectContent") {
      React.Children.forEach(child.props.children, (opt: any) => options.push(opt));
    }
  });

  return (
    <select
      value={value}
      onChange={(e) => setValue?.(e.target.value)}
      className={cn(
        "flex h-10 w-full rounded-2xl border border-border bg-background/60 px-3 text-sm outline-none focus:border-foreground/30 focus:bg-background/80",
        className
      )}
    >
      {options}
    </select>
  );
}
