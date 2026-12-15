"use client";

import { useEffect, useRef } from "react";
import {
  SiDocker,
  SiFigma,
  SiGit,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TechPill } from "@/components/ui/TechPill";
import { Container } from "@/layout/Container";

const technologies = [
  { label: "TypeScript", icon: SiTypescript },
  { label: "React", icon: SiReact },
  { label: "Node.js", icon: SiNodedotjs },
  { label: "TailwindCss", icon: SiTailwindcss },
  { label: "PostgreSQL", icon: SiPostgresql },
  { label: "Prisma", icon: SiPrisma },
  { label: "Docker", icon: SiDocker },
  { label: "Figma", icon: SiFigma },
  { label: "Git", icon: SiGit },
];

export function StackCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;

    if (!track || !firstSet) {
      return;
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let animation: Animation | undefined;

    const startAnimation = () => {
      animation?.cancel();
      animation = undefined;

      if (motionPreference.matches) {
        return;
      }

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
    motionPreference.addEventListener("change", startAnimation);
    startAnimation();

    return () => {
      resizeObserver.disconnect();
      motionPreference.removeEventListener("change", startAnimation);
      animation?.cancel();
    };
  }, []);

  return (
    <section
      aria-label="Tecnologias que utilizo"
      className="w-full bg-canvas py-6"
    >
      <Container>
        <div className="relative flex h-22 w-full items-center overflow-hidden">
          <div
            ref={trackRef}
            className="absolute inset-y-0 left-0 flex w-max items-center"
          >
            <div
              ref={firstSetRef}
              className="flex shrink-0 items-center gap-10 pr-10"
            >
              {technologies.map((technology) => (
                <TechPill
                  key={technology.label}
                  icon={technology.icon}
                  label={technology.label}
                />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-10 pr-10"
            >
              {technologies.map((technology) => (
                <TechPill
                  key={technology.label}
                  icon={technology.icon}
                  label={technology.label}
                />
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-40 bg-linear-to-r from-canvas to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-40 bg-linear-to-l from-canvas to-transparent"
          />
        </div>
      </Container>
    </section>
  );
}
