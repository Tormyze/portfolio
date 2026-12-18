import Image from "next/image";
import endToEndImg from "@/assets/ui/end-to-end.svg";
import figmaLogo from "@/assets/logos/figma-logo.svg";
import gearIcon from "@/assets/ui/gear.png";
import laptopIcon from "@/assets/ui/laptop.png";
import nextLogo from "@/assets/logos/next-logo.svg";
import smartphoneIcon from "@/assets/ui/smartphone.png";
import { BadgeBento } from "@/components/ui/BadgeBento";
import { CardBento } from "@/components/ui/CardBento";
import { Kernel } from "@/components/ui/Kernel";
import { StatusDot } from "@/components/ui/StatusDot";
import { VoxelCube } from "@/components/VoxelCube";
import { Reveal } from "@/hooks/Reveal";
import { StackDock } from "@/hooks/StackDock";
import { Container } from "@/layout/Container";

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-title"
      className="relative mb-8 sm:mb-15 w-full overflow-x-clip bg-canvas py-16 sm:py-24 scroll-mt-15"
    >
      <Container className="relative z-10 gap-8 sm:gap-12 px-5 min-[1200px]:px-0">
        {/* Bloco dos cubos Voxel -> entra subindo com animate-up */}
        <Reveal
          variant="up"
          delay={150}
          className="pointer-events-none absolute inset-0"
        >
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
            delay={1.5}
          />
        </Reveal>

        <header className="w-full">
          <Reveal variant="left" delay={0}>
            <h2
              id="about-title"
              className="font-display text-3xl sm:text-[36px] leading-[1.2] font-bold tracking-[-0.02em] text-dark"
            >
              Engenharia com visão de produto
            </h2>
          </Reveal>
        </header>

        <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {/* Coluna Esquerda */}
          <div className="flex h-full flex-col gap-6">
            {/* Card 1 Coluna 1 -> animate-left */}
            <Reveal variant="left" delay={120}>
              <CardBento className="h-60 shrink-0">
                <div className="relative flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <p className="font-display text-4xl sm:text-5xl leading-14 font-bold tracking-[-0.03em] text-dark">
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
                    sizes="(min-width: 640px) 173px, 128px"
                    style={
                      {
                        "--float-y": "-7px",
                        "--float-rot": "0deg",
                        "--float-duration": "4.5s",
                      } as React.CSSProperties
                    }
                    className="pointer-events-none -mt-1 h-20 w-32 sm:h-23.5 sm:w-43.25 animate-voxel translate-y-1.5 object-contain"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="h-px w-full bg-slate-200/80" />
                  <div className="flex flex-col gap-1.5 pt-2">
                    <h3 className="font-display text-lg leading-6 font-semibold text-dark">
                      Entrega End-to-End
                    </h3>
                    <p className="text-sm leading-5 text-dark/70">
                      Soluções do protótipo ao deploy em produção.
                    </p>
                  </div>
                </div>
              </CardBento>
            </Reveal>

            {/* Card 2 Coluna 1 -> animate-up */}
            <Reveal variant="up" delay={260} className="flex flex-1 flex-col">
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
                  Me chamo Paulo Júnior, sou Desenvolvedor Full Stack e
                  graduando em Engenharia de Software. Atuo construindo
                  sistemas, unindo visão de produto, UI/UX e código limpo com
                  IA.
                </p>

                <div className="mt-auto flex w-full flex-col gap-3">
                  <div className="h-px w-full bg-slate-200/80" />
                  <div className="flex items-center gap-2">
                    <StatusDot />
                    <p className="text-sm leading-5 text-dark/70">
                      Sempre aberto a freelas e oportunidades.
                    </p>
                  </div>
                </div>
              </CardBento>
            </Reveal>
          </div>

          {/* Coluna Central -> animate-up */}
          <Reveal
            variant="up"
            delay={200}
            className="relative flex h-full w-full flex-col pt-16 lg:pt-12"
          >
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

              {/* Badge Figma -> Next.js */}
              <BadgeBento className="top-44 -left-3 items-center gap-2 transition-transform duration-200 hover:scale-105 hover:-rotate-4 sm:-left-8.75 lg:top-14.5">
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

              {/* Badge +10 Projetos */}
              <BadgeBento className="bottom-8 left-6 flex-col items-center justify-center gap-1 transition-transform duration-200 hover:scale-105 hover:-rotate-4 sm:left-15">
                <div className="relative flex size-14 items-center justify-center">
                  {/* Disco branco fixo atrás do texto +10 para dar contraste */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-2 rounded-full bg-surface"
                  />

                  <svg
                    viewBox="0 0 41 41"
                    fill="none"
                    aria-hidden="true"
                    className="absolute inset-0 size-full overflow-visible"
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

                    {/* Onda 1 do radar */}
                    <circle
                      cx="20.5"
                      cy="20.5"
                      r="19"
                      stroke="url(#projects-ring-gradient)"
                      strokeWidth="1.2"
                      className="projects-radar-ring"
                    />

                    {/* Onda 2 nascendo por dentro em contratempo */}
                    <circle
                      cx="20.5"
                      cy="20.5"
                      r="19"
                      stroke="url(#projects-ring-gradient)"
                      strokeWidth="1.2"
                      className="projects-radar-ring-delayed"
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

              {/* Badge Full Stack + IA */}
              <BadgeBento className="top-64 -right-2.5 items-center gap-2 transition-transform duration-200 hover:scale-105 hover:rotate-4 sm:right-2 lg:top-43.5">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-royal"
                />
                <span className="font-display text-xs leading-4 font-semibold text-dark">
                  Full Stack + IA
                </span>
              </BadgeBento>
            </article>
          </Reveal>

          {/* Coluna Direita */}
          <div className="flex h-full flex-col gap-6">
            {/* Card 1 Coluna 3 -> animate-right */}
            <Reveal variant="right" delay={160}>
              <CardBento className="h-48 min-[380px]:h-52 shrink-0 p-5 min-[380px]:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 right-5 min-[380px]:top-7 min-[380px]:right-7 grid grid-cols-2 gap-1.5"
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
                  <h3 className="font-display text-4xl sm:text-5xl leading-14 font-bold tracking-[-0.03em] text-dark">
                    2+ anos
                  </h3>
                  <p className="mt-1 font-mono text-xs leading-5 font-medium tracking-[2.5px] min-[380px]:tracking-[4px] sm:tracking-[5px] text-dark">
                    de Desenvolvimento
                  </p>
                  <div className="mt-3 h-px w-full bg-slate-200/80" />
                </div>

                <StackDock />
              </CardBento>
            </Reveal>

            {/* Card 2 Coluna 3 -> animate-up */}
            <Reveal variant="up" delay={300} className="flex flex-1 flex-col">
              {/* Card 2 Coluna 3 -> animate-up */}
              <Reveal variant="up" delay={300} className="flex flex-1 flex-col">
                <CardBento
                  variant="dark"
                  className="min-h-60 min-[380px]:min-h-64 flex-1 p-5 min-[380px]:p-7"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-5 right-5 min-[380px]:top-7.5 min-[380px]:right-7 grid grid-cols-2 gap-1"
                  >
                    <span className="size-1 bg-support" />
                    <span className="size-1 bg-support" />
                    <span className="size-1" />
                    <span className="size-1 bg-support" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <p className="font-mono text-xs leading-4 font-medium tracking-tight text-support">
                      CÓDIGO / SOLUÇÃO
                    </p>
                    <h3 className="font-display text-xl leading-6 font-semibold text-canvas">
                      O que construo
                    </h3>
                  </div>

                  <div className="relative grid w-full grid-cols-3 gap-1.5 min-[380px]:gap-2.5 sm:gap-3">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 min-[380px]:inset-x-6 top-1/2 h-px -translate-y-1/2 bg-support"
                    />

                    {[
                      {
                        title: "Sistemas Web",
                        icon: laptopIcon,
                        width: 49,
                        height: 48,
                        imgClass: "size-9 min-[380px]:size-12",
                      },
                      {
                        title: "Landing Pages",
                        icon: smartphoneIcon,
                        width: 36,
                        height: 47,
                        imgClass: "h-9 w-7 min-[380px]:h-12 min-[380px]:w-9",
                      },
                      {
                        title: "Integrações",
                        icon: gearIcon,
                        width: 36,
                        height: 48,
                        imgClass: "h-9 w-7 min-[380px]:h-12 min-[380px]:w-9",
                      },
                    ].map(({ title, icon, width, height, imgClass }) => (
                      <div
                        key={title}
                        className="relative z-10 flex h-28 min-[380px]:h-32 flex-col items-center justify-center gap-2 min-[380px]:gap-2.5 overflow-hidden rounded-sm border border-support bg-dark bg-[radial-gradient(circle,rgba(6,145,212,0.20)_0%,rgba(0,0,0,0.10)_100%)] px-1 min-[380px]:px-1.5 sm:px-2 py-2.5 min-[380px]:py-3 shadow-[0_2px_0_0_var(--color-support)]"
                      >
                        <Image
                          src={icon}
                          alt=""
                          width={width}
                          height={height}
                          className={`${imgClass} object-contain`}
                        />
                        <p className="text-center font-mono text-[8.5px] min-[380px]:text-[10px] leading-3.5 min-[380px]:leading-4 sm:leading-5 font-medium tracking-tighter min-[380px]:tracking-normal text-surface">
                          {title}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardBento>
              </Reveal>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
