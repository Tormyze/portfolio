import Image from "next/image";
import {
  SiFigma,
  SiGit,
  SiGithub,
  SiNextdotjs,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { VoxelCube } from "@/components/VoxelCube";
import { Container } from "@/layout/Container";
import { CardBento } from "@/components/ui/CardBento";
import endToEndImg from "@/assets/ui/end-to-end.svg";
import { BadgeBento } from "@/components/ui/BadgeBento";
import { Kernel } from "@/components/ui/Kernel";
import figmaLogo from "@/assets/logos/figma-logo.svg";
import nextLogo from "@/assets/logos/next-logo.svg";
import laptopIcon from "@/assets/ui/laptop.png";
import smartphoneIcon from "@/assets/ui/smartphone.png";
import gearIcon from "@/assets/ui/gear.png";

const stackIcons = [
  { label: "Figma", Icon: SiFigma },
  { label: "Next.js", Icon: SiNextdotjs },
  { label: "React", Icon: SiReact },
  { label: "TypeScript", Icon: SiTypescript },
  { label: "GitHub", Icon: SiGithub },
  { label: "Git", Icon: SiGit },
];

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-title"
      className="relative w-full overflow-x-clip bg-canvas py-24 mb-15"
    >
      <Container className="relative z-10 gap-12 px-5 min-[1200px]:px-0">
        <VoxelCube
          variant="24-cyan"
          className="left-224.25 -top-6 hidden lg:block"
        />
        <VoxelCube
          variant="52"
          className="left-293.5 -top-12.5 hidden xl:block"
        />
        <VoxelCube
          variant="36"
          className="left-311 top-49.75 hidden xl:block"
        />
        <VoxelCube
          variant="52"
          className="-left-36.5 top-82.5 hidden xl:block"
        />
        <VoxelCube
          variant="36"
          className="-left-18 top-146.75 hidden xl:block"
        />
        <VoxelCube
          variant="36"
          className="left-311 top-146.75 hidden xl:block"
        />
        <VoxelCube
          variant="52"
          className="left-82.5 -bottom-25 hidden lg:block"
        />
        <VoxelCube
          variant="52"
          className="right-82.5 -bottom-25 hidden lg:block"
        />
        <header className="w-full">
          <h2
            id="about-title"
            className="font-display text-[36px] leading-[1.2] font-bold tracking-[-0.02em] text-dark"
          >
            Engenharia com visão de produto
          </h2>
        </header>

        <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {/* Coluna Esquerda */}
          <div className="flex h-full flex-col gap-6">
            <CardBento className="h-60 shrink-0">
              <div className="relative flex items-start justify-between">
                <div className="flex items-start gap-2">
                  <p className="font-display text-5xl leading-14 font-bold tracking-[-0.03em] text-dark">
                    100%
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-2 shrink-0 bg-royal"
                  />
                </div>

                <Image
                  src={endToEndImg}
                  alt="Ilustração cliente e servidor conectados"
                  width={173}
                  height={94}
                  sizes="173px"
                  className="pointer-events-none -mt-1 h-23.5 w-43.25 object-contain"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="h-px w-full bg-slate-200/80" />
                <div className="flex flex-col gap-1.5 pt-2">
                  <h3 className="font-display text-lg leading-6 font-semibold text-dark">
                    Entrega End-to-End
                  </h3>
                  <p className="text-sm leading-5 text-dark/70">
                    Solução completa visando o seu negócio.
                  </p>
                </div>
              </div>
            </CardBento>

            <CardBento className="min-h-52 flex-1 justify-start gap-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-7 right-7 grid grid-cols-2 gap-1"
              >
                <span className="size-1" />
                <span className="size-1 bg-royal" />
                <span className="size-1 bg-royal" />
                <span className="size-1 bg-royal" />
              </div>

              <h3 className="font-display text-xl leading-7 font-semibold text-dark">
                Sobre o Dev
              </h3>

              <p className="text-sm leading-5 text-dark/70">
                Desenvolvedor Full Stack focado em interfaces limpas,
                arquitetura sólida e produtos digitais orientados a entrega de
                valor.
              </p>

              <div className="mt-auto flex w-full flex-col gap-3">
                <div className="h-px w-full bg-slate-200/80" />
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-royal"
                  />
                  <p className="text-sm leading-5 text-dark/70">
                    Sempre pronto para o próximo projeto.
                  </p>
                </div>
              </div>
            </CardBento>
          </div>

          {/* Coluna Central */}
          <div className="relative flex h-full w-full flex-col pt-12">
            <article className="relative min-h-109 w-full flex-1 overflow-visible rounded-sm bg-royal shadow-[0_4px_16px_0_rgba(15,23,42,0.05)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 border-r border-surface opacity-35"
              >
                <div className="size-full bg-[linear-gradient(to_right,var(--color-surface)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-surface)_1px,transparent_1px)] bg-size-[24px_24px]" />
              </div>

              <div className="pointer-events-none absolute inset-x-0 -top-30 bottom-0 overflow-hidden rounded-b-sm">
                <Image
                  src="/images/tormy-bento.png"
                  alt="Paulo Júnior (@tormyze) vestindo moletom branco com logo Tormyze"
                  fill
                  sizes="(min-width: 1024px) 384px, 100vw"
                  className="object-cover object-top"
                />
              </div>

              <BadgeBento className="top-14.5 -left-4 items-center gap-2 sm:-left-8.75">
                <Image
                  src={figmaLogo}
                  alt="Figma"
                  width={48}
                  height={27}
                  className="h-6.75 w-12 object-contain"
                />
                <span className="font-mono text-xs leading-4 font-medium text-dark">
                  →
                </span>
                <Image
                  src={nextLogo}
                  alt="Next.js"
                  width={40}
                  height={40}
                  className="size-10 object-contain"
                />
              </BadgeBento>

              <BadgeBento className="bottom-8 left-6 flex-col items-center justify-center gap-1 sm:left-15">
                <div className="relative flex size-14 items-center justify-center">
                  <svg
                    viewBox="0 0 41 41"
                    fill="none"
                    aria-hidden="true"
                    className="absolute inset-0 size-full"
                  >
                    <defs>
                      <linearGradient
                        id="projects-ring-gradient"
                        x1="0"
                        y1="0"
                        x2="41"
                        y2="41"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="var(--color-royal)" />
                        <stop offset="100%" stopColor="var(--color-support)" />
                      </linearGradient>
                    </defs>

                    <circle
                      cx="20.5"
                      cy="20.5"
                      r="20"
                      stroke="url(#projects-ring-gradient)"
                      strokeWidth="1"
                    />

                    <circle
                      cx="20.5"
                      cy="20.5"
                      r="18"
                      fill="var(--color-surface)"
                      stroke="url(#projects-ring-gradient)"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                  </svg>

                  <span className="relative z-10 font-display text-[14px] leading-none font-semibold text-royal">
                    +10
                  </span>
                </div>

                <span className="font-display text-[12px] leading-6 font-semibold text-royal">
                  Projetos
                </span>
              </BadgeBento>

              <BadgeBento className="top-43.5 -right-3 items-center gap-2 sm:right-2">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-royal"
                />
                <span className="font-display text-xs leading-4 font-semibold text-dark">
                  Full Stack + IA
                </span>
              </BadgeBento>
            </article>
          </div>

          {/* Coluna Direita */}
          <div className="flex h-full flex-col gap-6">
            <CardBento className="h-52 shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-7 right-7 grid grid-cols-2 gap-1.5"
              >
                <Kernel
                  className="size-3.5"
                  bodyClassName="fill-dark"
                  cutoutClassName="fill-surface"
                />
                <Kernel
                  className="size-3.5"
                  bodyClassName="fill-royal"
                  cutoutClassName="fill-surface"
                />
                <span className="size-3.5" />
                <Kernel
                  className="size-3.5"
                  bodyClassName="fill-dark"
                  cutoutClassName="fill-surface"
                />
              </div>

              <div className="flex w-full flex-col">
                <h3 className="font-display text-5xl leading-14 font-bold tracking-[-0.03em] text-dark">
                  2+ anos
                </h3>
                <p className="mt-1 font-mono text-xs leading-5 font-medium tracking-[5px] text-dark">
                  de Desenvolvimento
                </p>
                <div className="mt-3 h-px w-full bg-slate-200/80" />
              </div>

              <div className="flex w-full items-center justify-between gap-2">
                {stackIcons.map(({ Icon, label }) => (
                  <span
                    key={label}
                    role="img"
                    aria-label={label}
                    title={label}
                    className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-slate-500/60 bg-canvas transition-colors duration-200 hover:border-royal"
                  >
                    <Icon aria-hidden="true" className="size-4 text-dark" />
                  </span>
                ))}
              </div>
            </CardBento>

            {/* Card Inferior Direito — Dark ("O que construo") */}
            <CardBento variant="dark" className="min-h-64 flex-1">
              {/* Detalhe Voxel de 3 pixels em L invertido no canto superior direito */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-7.5 right-7 grid grid-cols-2 gap-1"
              >
                <span className="size-1 bg-support" />
                <span className="size-1 bg-support" />
                <span className="size-1" />
                <span className="size-1 bg-support" />
              </div>

              {/* Cabeçalho */}
              <div className="flex flex-col gap-2">
                <p className="font-mono text-xs leading-4 font-medium tracking-tight text-support">
                  CÓDIGO / SOLUÇÃO
                </p>
                <h3 className="font-display text-xl leading-6 font-semibold text-canvas">
                  O que construo
                </h3>
              </div>

              {/* 3 Sub-cards conectados pela linha horizontal em Support Blue */}
              <div className="relative grid w-full grid-cols-3 gap-3">
                {/* Linha horizontal passando atrás dos sub-cards */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-1/2 h-px -translate-y-1/2 bg-support"
                />

                {[
                  {
                    title: "Sistemas Web",
                    icon: laptopIcon,
                    width: 49,
                    height: 48,
                    imgClass: "size-12",
                  },
                  {
                    title: "Landing Pages",
                    icon: smartphoneIcon,
                    width: 36,
                    height: 47,
                    imgClass: "h-12 w-9",
                  },
                  {
                    title: "Manutenção",
                    icon: gearIcon,
                    width: 36,
                    height: 48,
                    imgClass: "h-12 w-9",
                  },
                ].map(({ title, icon, width, height, imgClass }) => (
                  <div
                    key={title}
                    className="relative z-10 flex h-32 flex-col items-center justify-center gap-2.5 overflow-hidden rounded-sm border border-support bg-dark bg-[radial-gradient(circle,rgba(6,145,212,0.20)_0%,rgba(0,0,0,0.10)_100%)] px-2 py-3 shadow-[0_2px_0_0_var(--color-support)]"
                  >
                    <Image
                      src={icon}
                      alt=""
                      width={width}
                      height={height}
                      className={`${imgClass} object-contain`}
                    />
                    <p className="text-center font-mono text-[10px] leading-5 font-medium text-surface">
                      {title}
                    </p>
                  </div>
                ))}
              </div>
            </CardBento>
          </div>
        </div>
      </Container>
    </section>
  );
}
