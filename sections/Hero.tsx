import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { VoxelCube } from "@/components/VoxelCube";
import { Container } from "@/layout/Container";

const portraitMaskClass =
  "mask-[linear-gradient(180deg,white_0%,white_63.4615%,rgb(255_255_255_/_0.96)_72.1154%,rgb(255_255_255_/_0.68)_84.1346%,rgb(255_255_255_/_0.2)_96%,transparent_100%)] mask-no-repeat";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative w-full bg-canvas"
    >
      <Container className="relative items-start gap-9 px-5 py-12 lg:flex-row lg:items-center lg:gap-17 lg:pr-5 lg:pl-0 xl:h-144">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-0 z-0 hidden h-144 w-115 overflow-hidden xl:block"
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

        <div className="relative z-20 flex w-full max-w-153 shrink-0 flex-col gap-6 lg:w-153">
          <StatusBadge />

          <h1
            id="hero-title"
            className="max-w-145 font-display text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-dark lg:text-5xl xl:text-[56px]"
          >
            Transformando ideias em{" "}
            <span className="text-royal">produtos digitais</span> de alto
            impacto.
          </h1>

          <p className="max-w-153 text-base leading-relaxed text-dark">
            Sou Paulo Júnior (@tormyze), Desenvolvedor Full Stack focado em
            interfaces limpas, arquitetura sólida e entrega de valor real para o
            seu negócio.
          </p>

          <div className="flex flex-wrap items-start gap-3">
            <Button href="#projetos">Ver Projetos</Button>
            <Button href="#contato" variant="outline">
              <FaWhatsapp aria-hidden="true" className="size-6 text-royal" />
              Solicitar Orçamento
            </Button>
          </div>
        </div>

        <div className="relative h-90 w-full max-w-125 shrink-0 lg:h-120 lg:min-w-0 lg:max-w-none lg:flex-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-90 w-67.5 -translate-x-1/2 -translate-y-1/2 lg:h-120 lg:w-90 xl:hidden"
          >
            <div
              className={`relative h-full w-full ${portraitMaskClass} mask-center mask-contain`}
            >
              <Image
                src="/images/tormy_hero.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 360px, 270px"
                className="object-cover"
              />
            </div>
          </div>

          <VoxelCube variant="36" className="left-0 top-17.5 xl:-left-2.75" />
          <VoxelCube
            variant="52"
            className="right-0 -top-3 xl:left-103.75 xl:right-auto xl:-top-9.75"
          />
          <VoxelCube
            variant="24-cyan"
            className="right-0 top-26.75 xl:left-128.75 xl:right-auto"
          />
          <VoxelCube
            variant="24-blue"
            className="left-0 top-69 xl:-left-8.75"
          />
          <VoxelCube
            variant="52"
            className="bottom-0 left-1.75 xl:top-107 xl:bottom-auto"
          />
          <VoxelCube
            variant="36"
            className="right-0 bottom-10 xl:top-97.75 xl:right-auto xl:bottom-auto xl:left-125"
          />
        </div>
      </Container>
    </section>
  );
}
