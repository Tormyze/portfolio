import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export type Project = {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  liveUrl: string;
  repoUrl: string;
};

type ProjectCardProps = Partial<Project>;

export function ProjectCard({
  id = "01",
  title = "Nome do projeto",
  description = "Descrição do projeto de exemplo.",
  coverImage = "/images/cheffe.png",
  liveUrl = "#",
  repoUrl = "#",
}: ProjectCardProps) {
  return (
    <article className="group w-full max-w-145 overflow-hidden rounded border-4 border-canvas bg-dark transition-transform duration-300">
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir projeto ${title} online`}
        className="relative block h-59.5 w-full overflow-hidden hover:cursor-pointer"
      >
        <Image
          src={coverImage}
          alt={`Prévia do projeto ${title}`}
          fill
          sizes="(max-width: 580px) 100vw, 580px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <h3 className="absolute bottom-0 left-0 max-w-full rounded-tr bg-surface px-4 py-2 font-display text-xl font-semibold leading-6 text-dark">
          {title}
        </h3>
      </a>

      <div className="flex min-h-25.5 flex-col justify-between gap-3 bg-surface px-5 py-4">
        <p className="line-clamp-2 text-sm leading-normal text-dark">
          {description}
        </p>

        <div className="flex items-center justify-between gap-4 font-mono font-medium leading-3.5">
          <span className="shrink-0 text-[10px] text-green">SYS // {id}</span>

          <div className="flex shrink-0 items-center gap-4 text-[11px]">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-green transition-opacity hover:opacity-75"
            >
              VER ONLINE
              <ArrowUpRight aria-hidden="true" className="size-3" />
            </a>

            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-royal transition-opacity hover:opacity-75"
            >
              CÓDIGO
              <ArrowUpRight aria-hidden="true" className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}