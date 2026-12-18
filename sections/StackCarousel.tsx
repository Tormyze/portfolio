"use client";

import { useEffect, useRef } from "react";
import { TechPill } from "@/components/ui/TechPill";
import { technologies } from "@/data/stack";
import { Reveal } from "@/hooks/Reveal";
import { Container } from "@/layout/Container";

export function StackCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;

    if (!track || !firstSet) {
      return;
    }

    let animation: Animation | undefined;

    const startAnimation = () => {
      animation?.cancel();
      animation = undefined;

      const distance = firstSet.getBoundingClientRect().width;

      if (distance === 0) {
        return;
      }

      animation = track.animate(
        [
          { transform: "translateX(0)" },
          { transform: `translateX(-${distance}px)` },
        ],
        {
          duration: (distance / 45) * 1000,
          easing: "linear",
          iterations: Infinity,
        },
      );
    };

    const resizeObserver = new ResizeObserver(startAnimation);
    resizeObserver.observe(firstSet);
    startAnimation();

    return () => {
      resizeObserver.disconnect();
      animation?.cancel();
    };
  }, []);

  return (
    <section
      aria-label="Tecnologias que utilizo"
      className="w-full bg-canvas py-2 xl:py-6"
    >
      <Container>
        <Reveal
          variant="up"
          delay={150}
          className="relative flex h-22 w-full items-center overflow-hidden"
        >
          <div
            ref={trackRef}
            className="absolute inset-y-0 left-0 flex w-max items-center will-change-transform"
          >
            <div
              ref={firstSetRef}
              className="flex shrink-0 items-center gap-8 sm:gap-10 pr-8 sm:pr-10"
            >
              {technologies.map(({ label, Icon }) => (
                <TechPill key={label} icon={Icon} label={label} />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-8 sm:gap-10 pr-8 sm:pr-10"
            >
              {technologies.map(({ label, Icon }) => (
                <TechPill key={label} icon={Icon} label={label} />
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 lg:w-40 bg-linear-to-r from-canvas to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 lg:w-40 bg-linear-to-l from-canvas to-transparent"
          />
        </Reveal>
      </Container>
    </section>
  );
}
