import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = PropsWithChildren<{
  className?: string;
}>;

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-300 flex-col items-center gap-2",
        className,
      )}
    >
      {children}
    </div>
  );
}
