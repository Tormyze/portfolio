import Image from "next/image";
import heroFadeMask from "@/assets/hero/hero-fade-mask.svg";
import whatsappIcon from "@/assets/hero/whatsapp.svg";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { VoxelCube } from "@/components/VoxelCube";

const maskStyle = {
  maskImage: `url("${heroFadeMask.src}")`,
  maskRepeat: "no-repeat",
  WebkitMaskImage: `url("${heroFadeMask.src}")`,
  WebkitMaskRepeat: "no-repeat",
};

const responsiveMaskStyle = {
  ...maskStyle,
  maskPosition: "center",
  maskSize: "contain",
  WebkitMaskPosition: "center",
  WebkitMaskSize: "contain",
};

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative w-full bg-canvas"
    >
      <div className="relative flex flex-col items-start gap-9 px-5 py-12 min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-[clamp(32px,5.67vw,68px)] min-[900px]:px-5 min-[1200px]:h-144 min-[1200px]:gap-17 min-[1200px]:pr-5 min-[1200px]:pl-0">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[24.612px] top-0 z-0 hidden h-144 w-[460.788px] overflow-hidden min-[1200px]:block"
        >
          <div
            className="absolute left-0 -top-9.75 h-153.75 w-[460.788px]"
            style={maskStyle}
          >
            <Image
              src="/images/tormy_hero.png"
              alt=""
              fill
              priority
              sizes="461px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="relative z-20 flex w-full max-w-153 shrink-0 flex-col gap-6 min-[900px]:w-[52%] min-[1200px]:w-153">
          <StatusBadge />

          <h1
            id="hero-title"
            className="max-w-145 font-display text-[40px] font-bold leading-[1.1] tracking-[-0.03em] text-dark min-[900px]:text-[clamp(40px,4.67vw,56px)] min-[1200px]:text-[56px]"
          >
            Transformando ideias em{" "}
            <span className="text-royal">produtos digitais</span> de alto
            impacto.
          </h1>

          <p className="max-w-153 text-base leading-[1.6] text-slate-600">
            Sou Paulo Júnior (@tormyze), Desenvolvedor Full Stack focado em
            interfaces limpas, arquitetura sólida e entrega de valor real para
            o seu negócio.
          </p>

          <div className="flex flex-wrap items-start gap-3">
            <Button href="#projetos">Ver Projetos</Button>
            <Button href="#contato" variant="outline">
              <Image
                src={whatsappIcon}
                alt=""
                aria-hidden="true"
                width={20}
                height={20}
              />
              Solicitar Orçamento
            </Button>
          </div>
        </div>

        <div className="relative h-90 w-full max-w-125 shrink-0 min-[900px]:h-120 min-[900px]:min-w-0 min-[900px]:max-w-none min-[900px]:flex-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-90 w-67.5 -translate-x-1/2 -translate-y-1/2 min-[900px]:h-120 min-[900px]:w-90 min-[1200px]:hidden"
          >
            <div
              className="relative h-full w-full"
              style={responsiveMaskStyle}
            >
              <Image
                src="/images/tormy_hero.png"
                alt=""
                fill
                sizes="(min-width: 900px) 360px, 270px"
                className="object-cover"
              />
            </div>
          </div>

          <VoxelCube
            variant="36"
            className="left-0 top-17.5 min-[1200px]:-left-2.75"
          />
          <VoxelCube
            variant="52"
            className="right-0 -top-3 min-[1200px]:left-103.75 min-[1200px]:right-auto min-[1200px]:-top-9.75"
          />
          <VoxelCube
            variant="24-cyan"
            className="right-0 top-26.75 min-[1200px]:left-128.75 min-[1200px]:right-auto"
          />
          <VoxelCube
            variant="24-blue"
            className="left-0 top-69 min-[1200px]:-left-8.75"
          />
          <VoxelCube
            variant="52"
            className="bottom-0 left-1.75 min-[1200px]:top-107 min-[1200px]:bottom-auto"
          />
          <VoxelCube
            variant="36"
            className="right-0 bottom-10 min-[1200px]:top-97.75 min-[1200px]:right-auto min-[1200px]:bottom-auto min-[1200px]:left-125"
          />
        </div>
      </div>
    </section>
  );
}
