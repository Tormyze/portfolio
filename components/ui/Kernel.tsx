import { cn } from "@/lib/utils";

type KernelProps = {
  className?: string;
  bodyClassName?: string;
  cutoutClassName?: string;
};

export function Kernel({
  className,
  bodyClassName,
  cutoutClassName,
}: KernelProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      data-node-id="120:1992"
      data-name="Kernel"
      className={cn("block size-16 shrink-0 select-none", className)}
    >
      {/* 4 Losangos externos */}
      <polygon
        points="32,2 35.5,5.5 32,9 28.5,5.5"
        className={cn("fill-surface", bodyClassName)}
      />
      <polygon
        points="32,55 35.5,58.5 32,62 28.5,58.5"
        className={cn("fill-surface", bodyClassName)}
      />
      <polygon
        points="2,32 5.5,28.5 9,32 5.5,35.5"
        className={cn("fill-surface", bodyClassName)}
      />
      <polygon
        points="55,32 58.5,28.5 62,32 58.5,35.5"
        className={cn("fill-surface", bodyClassName)}
      />

      {/* 4 Cantoneiras HUD */}
      <path
        d="M 12 20 L 12 15 A 3 3 0 0 1 15 12 L 20 12 L 20 20 Z"
        className={cn("fill-surface", bodyClassName)}
      />
      <path
        d="M 13.5 18.5 L 13.5 16 A 2.5 2.5 0 0 1 16 13.5 L 18.5 13.5 L 18.5 18.5 Z"
        className={cn("fill-royal", cutoutClassName)}
      />

      <path
        d="M 44 12 L 49 12 A 3 3 0 0 1 52 15 L 52 20 L 44 20 Z"
        className={cn("fill-surface", bodyClassName)}
      />
      <path
        d="M 45.5 13.5 L 48 13.5 A 2.5 2.5 0 0 1 50.5 16 L 50.5 18.5 L 45.5 18.5 Z"
        className={cn("fill-royal", cutoutClassName)}
      />

      <path
        d="M 20 52 L 15 52 A 3 3 0 0 1 12 49 L 12 44 L 20 44 Z"
        className={cn("fill-surface", bodyClassName)}
      />
      <path
        d="M 18.5 50.5 L 16 50.5 A 2.5 2.5 0 0 1 13.5 48 L 13.5 45.5 L 18.5 45.5 Z"
        className={cn("fill-royal", cutoutClassName)}
      />

      <path
        d="M 52 44 L 52 49 A 3 3 0 0 1 49 52 L 44 52 L 44 44 Z"
        className={cn("fill-surface", bodyClassName)}
      />
      <path
        d="M 50.5 45.5 L 50.5 48 A 2.5 2.5 0 0 1 48 50.5 L 45.5 50.5 L 45.5 45.5 Z"
        className={cn("fill-royal", cutoutClassName)}
      />

      {/* Miolo central com os 4 entalhes triangulares */}
      <path
        d="M 21 21 L 28.5 21 L 32 24.5 L 35.5 21 L 43 21 L 43 28.5 L 39.5 32 L 43 35.5 L 43 43 L 35.5 43 L 32 39.5 L 28.5 43 L 21 43 L 21 35.5 L 24.5 32 L 21 28.5 Z"
        className={cn("fill-surface", bodyClassName)}
      />

      {/* Losango central */}
      <polygon
        points="32,28.5 35.5,32 32,35.5 28.5,32"
        className={cn("fill-royal", cutoutClassName)}
      />
    </svg>
  );
}