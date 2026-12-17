import { cn } from "@/lib/utils";

type StatusDotProps = {
  className?: string;
};

export function StatusDot({ className }: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-1.5 shrink-0 items-center justify-center",
        className,
      )}
    >
      {/* Onda de radar expandindo centralizada */}
      <span className="absolute inset-0 animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-support/60" />
      {/* Núcleo sólido perfeitamente redondo */}
      <span className="relative block size-1.5 rounded-full bg-support" />

      {/* shadow-[0_0_7px_1px_rgba(6,145,212,0.62)] */}
    </span>
  );
}