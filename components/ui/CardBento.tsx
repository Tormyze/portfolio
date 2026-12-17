import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardBentoProps = {
  children: ReactNode;
  variant?: "surface" | "dark";
  className?: string;
  as?: "article" | "div";
};

export function CardBento({
  children,
  variant = "surface",
  className,
}: CardBentoProps) {
  return (
    <article
      className={cn(
        "relative flex flex-col justify-between rounded-sm p-7 transition-shadow duration-300",
        variant === "surface" &&
          "border border-slate-200/80 bg-surface shadow-[0_4px_16px_0_rgba(15,23,42,0.05)]",
        variant === "dark" &&
          "bg-dark shadow-[0_4px_16px_0_rgba(15,23,42,0.12)]",
        className
      )}
    >
      {children}
    </article>
  );
}