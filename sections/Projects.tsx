import { Kernel } from "@/components/ui/Kernel";
import { ProjectCard } from "@/components/ui/ProjectCard";
import projects from "@/data/projects.json";
import { Container } from "@/layout/Container";

export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="relative w-full overflow-hidden bg-royal py-24"
    >
      <Container className="relative z-10">
        <div className="flex w-full flex-col gap-12 px-5 min-[1200px]:px-0">
          <header className="flex flex-col gap-2 text-canvas">
            <h2
              id="projects-title"
              className="font-display text-4xl font-bold leading-[1.2] tracking-[-0.02em]"
            >
              Projetos em Destaque
            </h2>
            <p className="text-base leading-[1.6]">
              Soluções digitais desenvolvidas com foco em performance,
              experiência do usuário e resultado.
            </p>
          </header>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-24 bg-[linear-gradient(to_right,rgba(255,255,255,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.22)_1px,transparent_1px)] bg-size-[32px_32px] bg-position-[calc(50%+15.5px)_calc(50%+15.5px)] mask-[radial-gradient(circle_380px_at_50%_50%,black_0%,rgba(0,0,0,0.45)_55%,transparent_100%)]"
            />

            <div className="relative z-10 grid grid-cols-1 justify-items-center gap-8 min-[900px]:grid-cols-2 min-[900px]:gap-10">
              {projects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>

            <Kernel className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 min-[900px]:block" />
          </div>
        </div>
      </Container>
    </section>
  );
}
