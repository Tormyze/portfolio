"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type FlipWordsProps = {
  words: string[];
  interval?: number;
  className?: string;
};

export function FlipWords({
  words,
  interval = 3200,
  className,
}: FlipWordsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);

  useEffect(() => {
    if (words.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        setPreviousIndex(prev);
        return (prev + 1) % words.length;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className={cn("relative inline-grid align-baseline", className)}>
      {/* Termo anterior saindo para cima */}
      {previousIndex !== null && previousIndex !== currentIndex && (
        <span
          key={`out-${previousIndex}-${currentIndex}`}
          aria-hidden="true"
          className="pointer-events-none col-start-1 row-start-1 inline-block whitespace-nowrap opacity-0 motion-reduce:hidden animate-word-out"
        >
          {words[previousIndex]}
        </span>
      )}

      {/* Termo atual entrando por baixo com flip */}
      <span
        key={`in-${currentIndex}`}
        className={cn(
          "col-start-1 row-start-1 inline-block whitespace-nowrap opacity-100",
          previousIndex !== null && "animate-word-in",
        )}
      >
        {words[currentIndex]}
      </span>
    </span>
  );
}