"use client";

import type { ComponentPropsWithoutRef, MouseEvent } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline";

type ButtonProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-royal text-white shadow-[0_1px_2px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.18)] active:shadow-none",
  outline:
    "border border-royal bg-surface text-royal shadow-[0_1px_2px_rgba(15,23,42,0.04)] active:shadow-none",
};

export function Button({
  children,
  className,
  onMouseMove,
  variant = "primary",
  ...props
}: ButtonProps) {
  const glowColor =
    variant === "outline"
      ? "rgba(37, 99, 235, 0.14)"
      : "rgba(255, 255, 255, 0.22)";

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--y",
      `${event.clientY - rect.top}px`,
    );
    onMouseMove?.(event);
  }

  return (
    <a
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-md px-4 py-2 font-sans text-sm font-medium leading-6 select-none transition-all duration-150 ease-out active:translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(110px circle at var(--x, 50%) var(--y, 50%), ${glowColor}, transparent 80%)`,
        }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </a>
  );
}