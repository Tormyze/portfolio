"use client";

import { useEffect, useRef, useState } from "react";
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
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const descRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = descRef.current;
    if (!el) return;

    const measure = () => {
      if (isExpanded) return;
      // Com line-clamp-2 ativo, scrollHeight > clientHeight indica que houve corte real
      setHasOverflow(el.scrollHeight - el.clientHeight > 2);
    };

    const rafId = requestAnimationFrame(measure);
    document.fonts?.ready.then(measure);

    const observer = new ResizeObserver(measure);
    observer.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [description, isExpanded]);

  const showToggle = hasOverflow || isExpanded;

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
        <div
          onClick={showToggle ? () => setIsExpanded((prev) => !prev) : undefined}
          role={showToggle ? "button" : undefined}
          tabIndex={showToggle ? 0 : undefined}
          aria-expanded={showToggle ? isExpanded : undefined}
          onKeyDown={
            showToggle
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setIsExpanded((prev) => !prev);
                  }
                }
              : undefined
          }
          className={`flex w-full flex-col items-start gap-1 text-left ${
            showToggle
              ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
              : ""
          }`}
        >
          <p
            ref={descRef}
            className={`w-full text-sm leading-normal text-dark ${
              isExpanded ? "" : "line-clamp-2"
            }`}
          >
            {description}
          </p>

          {showToggle && (
            <span className="inline-flex items-center gap-0.5 font-mono text-[10px] font-medium text-dark/50 transition-colors">
              {isExpanded ? "MENOS" : "LER MAIS"}
            </span>
          )}
        </div>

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