import { Fragment } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/Button";
import { Kernel } from "@/components/ui/Kernel";
import { ProjectCard } from "@/components/ui/ProjectCard";
import projects from "@/data/projects.json";
import { Reveal } from "@/hooks/Reveal";
import { Container } from "@/layout/Container";

export function Projects() {
  const middleIndex = Math.floor(projects.length / 2) - 1; // Índice 1 (entre Beat Store e Weather App)

  return (
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="relative w-full overflow-hidden bg-royal py-16 sm:py-24 scroll-mt-15"
    >
      <Container className="relative z-10">
        <div className="flex w-full flex-col gap-10 sm:gap-12 px-5 min-[1200px]:px-0">
          <header className="flex flex-col gap-2 text-canvas">
            <Reveal variant="left" delay={0}>
              <h2
                id="projects-title"
                className="font-display text-3xl sm:text-4xl font-bold leading-[1.2] tracking-[-0.02em]"
              >
                Projetos em Destaque
              </h2>
            </Reveal>

            <Reveal variant="left" delay={180}>
              <p className="max-w-2xl text-sm sm:text-base leading-[1.6] text-canvas/90">
                Sistemas web, plataformas e interfaces construídas de ponta a
                ponta — da arquitetura do banco à experiência final do usuário.
              </p>
            </Reveal>
          </header>

          <Reveal variant="up" delay={250} className="relative">
            {/* Grid cartesiano radial (menor no mobile, amplo no desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 sm:-inset-24 bg-[linear-gradient(to_right,rgba(255,255,255,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.22)_1px,transparent_1px)] bg-size-[32px_32px] bg-position-[calc(50%+15.5px)_calc(50%+15.5px)] mask-[radial-gradient(circle_220px_at_50%_50%,black_0%,rgba(0,0,0,0.45)_55%,transparent_100%)] min-[900px]:mask-[radial-gradient(circle_380px_at_50%_50%,black_0%,rgba(0,0,0,0.45)_55%,transparent_100%)]"
            />

            <div className="relative z-10 grid grid-cols-1 justify-items-center gap-7 min-[900px]:grid-cols-2 min-[900px]:gap-10">
              {projects.map((project, index) => (
                <Fragment key={project.id}>
                  <ProjectCard {...project} />

                  {/* Âncora central Mobile: aparece exatamente entre o 2º e o 3º card */}
                  {index === middleIndex && (
                    <div
                      aria-hidden="true"
                      className="flex w-full items-center justify-center py-1 min-[900px]:hidden"
                    >
                      <Kernel className="pointer-events-none" />
                    </div>
                  )}
                </Fragment>
              ))}
            </div>

            {/* Âncora central Desktop (2x2) */}
            <Kernel className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 min-[900px]:block" />
          </Reveal>

          <Reveal variant="up" delay={350} className="flex justify-center pt-2">
            <Button
              href="https://github.com/Tormyze"
              target="_blank"
              rel="noreferrer"
              variant="outline"
              className="w-full sm:w-auto border-white/25 bg-white/10 text-canvas hover:border-white/50 hover:bg-white/15"
            >
              <SiGithub aria-hidden="true" className="size-4" />
              Explorar mais no GitHub
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}