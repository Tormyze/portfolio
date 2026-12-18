import type { CSSProperties } from "react";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { CardBento } from "@/components/ui/CardBento";
import { StatusDot } from "@/components/ui/StatusDot";
import { VoxelCube } from "@/components/VoxelCube";
import { FlipWords } from "@/hooks/FlipWords";
import { Container } from "@/layout/Container";

const portraitMaskClass =
  "mask-[linear-gradient(180deg,white_0%,white_63.4615%,rgb(255_255_255_/_0.96)_72.1154%,rgb(255_255_255_/_0.68)_84.1346%,rgb(255_255_255_/_0.2)_96%,transparent_100%)] mask-no-repeat";

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative w-full overflow-x-clip bg-canvas"
    >
      <Container className="relative items-start gap-10 px-5 pt-6 pb-12 sm:pt-10 lg:flex-row lg:items-center lg:gap-17 lg:py-12 lg:pr-5 lg:pl-0 xl:h-144">
        {/* Foto Desktop (sobe com fade) */}
        <div
          aria-hidden="true"
          style={delay(300)}
          className="pointer-events-none absolute right-6 top-0 z-0 hidden h-144 w-115 animate-up overflow-hidden xl:block"
        >
          <div
            className={`absolute left-0 -top-9.75 h-153.75 w-115 ${portraitMaskClass}`}
          >
            <Image
              src="/images/tormy-hero.png"
              alt=""
              fill
              priority
              sizes="461px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Coluna Esquerda (cascata da esquerda para a direita) */}
        <div className="relative z-20 flex w-full max-w-153 shrink-0 flex-col gap-5 sm:gap-6 lg:w-153">
          <div style={delay(0)} className="animate-left">
            <CardBento className="inline-flex w-full sm:w-fit flex-row items-center justify-start gap-2 min-[380px]:gap-2.25 rounded-xs border-slate-200 px-2.5 min-[380px]:px-2.75 py-2 shadow-none">
              <StatusDot />
              <span className="font-mono text-[10px] min-[380px]:text-xs font-medium leading-[1.3] tracking-[0.36px] min-[380px]:tracking-[0.48px] text-dark">
                STATUS: DISPONÍVEL PARA PROJETOS & OPORTUNIDADES
              </span>
            </CardBento>
          </div>

          <h1
            id="hero-title"
            style={delay(220)}
            className="max-w-153 animate-left font-display text-[32px] min-[380px]:text-4xl font-bold leading-[1.12] tracking-[-0.03em] text-dark lg:text-5xl xl:text-[56px]"
          >
            Transformando ideias{" "}
            <span className="xl:block">
              em{" "}
              <FlipWords
                words={[
                  "produtos digitais",
                  "sistemas modernos",
                  "interfaces rápidas",
                  "soluções digitais",
                ]}
                className="text-royal"
              />
            </span>{" "}
            de alto impacto.
          </h1>

          <p
            style={delay(440)}
            className="max-w-153 animate-left text-sm sm:text-base leading-relaxed text-dark/85 sm:text-dark"
          >
            Sou Paulo Júnior (@tormyze), Desenvolvedor Full Stack focado em
            interfaces limpas, arquitetura sólida e entrega de valor real para o
            seu negócio.
          </p>

          <div
            style={delay(660)}
            className="flex w-full animate-left flex-col min-[380px]:flex-row flex-wrap items-stretch min-[380px]:items-center gap-3 pt-1"
          >
            <Button href="#projetos" className="w-full min-[380px]:w-auto">
              Ver Projetos
            </Button>
            <Button
              href="https://wa.me/5534998379824"
              target="_blank"
              rel="noreferrer"
              variant="outline"
              className="w-full min-[380px]:w-auto"
            >
              <FaWhatsapp aria-hidden="true" className="size-5 sm:size-6 text-royal" />
              Solicitar Orçamento
            </Button>
          </div>
        </div>

        {/* Coluna Direita (Foto mobile/tablet + Voxels com fade) */}
        <div
          style={delay(550)}
          className="relative mx-auto h-85 min-[380px]:h-90 w-full max-w-125 shrink-0 animate-fade lg:mx-0 lg:h-120 lg:min-w-0 lg:max-w-none lg:flex-1"
        >
          <div
            aria-hidden="true"
            style={delay(180)}
            className="pointer-events-none absolute left-1/2 top-1/2 h-85 min-[380px]:h-90 w-64 min-[380px]:w-67.5 -translate-x-1/2 -translate-y-1/2 animate-up lg:h-120 lg:w-90 xl:hidden"
          >
            <div
              className={`relative h-full w-full ${portraitMaskClass} mask-center mask-contain`}
            >
              <Image
                src="/images/tormy-hero.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 360px, 270px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Superior Esquerdo (Cyan 36px) */}
          <VoxelCube
            variant="36"
            className="left-5 top-14 sm:left-14 xl:-left-2.75 xl:top-17.5"
          />

          {/* Superior Direito (Blue 52px) */}
          <VoxelCube
            variant="52"
            className="right-4 top-2 sm:right-12 xl:left-103.75 xl:right-auto xl:-top-4"
          />

          {/* Meio Direito (Cyan 24px) */}
          <VoxelCube
            variant="24-cyan"
            className="right-6 top-36 sm:right-16 xl:left-128.75 xl:right-auto"
          />

          {/* Meio Esquerdo (Blue 24px) */}
          <VoxelCube
            variant="24-blue"
            className="left-4 top-48 sm:left-14 xl:-left-8.75 xl:top-69"
          />

          {/* Inferior Esquerdo (Blue 52px) */}
          <VoxelCube
            variant="52"
            className="bottom-3 left-6 sm:left-16 xl:top-107 xl:bottom-auto xl:left-1.75"
          />

          {/* Inferior Direito (Cyan 36px) */}
          <VoxelCube
            variant="36"
            className="right-6 bottom-6 sm:right-16 xl:top-97.75 xl:right-auto xl:bottom-auto xl:left-125"
          />
        </div>
      </Container>
    </section>
  );
}