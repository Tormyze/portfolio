import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeBentoProps = {
  children: ReactNode;
  className?: string;
};

export function BadgeBento({ children, className }: BadgeBentoProps) {
  return (
    <div
      className={cn(
        "absolute z-20 inline-flex rounded-sm border border-slate-200 bg-surface px-3.5 py-2.5 shadow-[0_4px_16px_0_rgba(15,23,42,0.10)]",
        className
      )}
    >
      {children}
    </div>
  );
}