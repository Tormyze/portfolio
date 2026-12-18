"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Check, Copy } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Reveal } from "@/hooks/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/layout/Container";

const email = "paulojroliver@gmail.com";

export function CTA() {
  const [copyStatus, setCopyStatus] = useState<"copied" | "error" | null>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    [],
  );

  async function handleCopyEmail(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (resetTimer.current) clearTimeout(resetTimer.current);

    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch (error) {
      console.error("Não foi possível copiar o e-mail.", error);
      setCopyStatus("error");
    }

    resetTimer.current = setTimeout(() => setCopyStatus(null), 2000);
  }

  const emailButtonClassName =
    copyStatus === "copied"
      ? "border-green/15 bg-green/5 text-green"
      : "border-white/15 bg-white/5 text-canvas";

  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="relative w-full overflow-hidden bg-dark scroll-mt-15"
    >
      {/* Iluminação radial responsiva atrás da coluna dos botões */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_82%,rgba(37,99,235,0.22)_0%,rgba(37,99,235,0.08)_55%,transparent_100%)] min-[1100px]:bg-[radial-gradient(circle_at_77%_50%,rgba(37,99,235,0.20)_0%,rgba(37,99,235,0.10)_56%,transparent_100%)]"
      />

      <Container className="relative z-10 px-5 min-[1200px]:px-0">
        <div className="relative flex min-h-87 w-full flex-col items-start justify-between gap-8 sm:gap-10 py-14 sm:py-16 min-[1100px]:h-87 min-[1100px]:flex-row min-[1100px]:items-center min-[1100px]:px-12 min-[1100px]:py-20">
          {/* Conteúdo da esquerda -> animate-left */}
          <Reveal
            variant="left"
            delay={0}
            className="relative z-10 flex w-full max-w-155 flex-col items-start gap-3.5"
          >
            <h2
              id="contact-title"
              className="max-w-119 font-display text-3xl sm:text-[36px] leading-[1.2] font-bold tracking-[-0.02em] text-canvas"
            >
              Pronto para tirar o seu projeto do papel?
            </h2>
            <p className="text-sm sm:text-base leading-6 text-canvas/60">
              Disponível para projetos freelance sob medida e oportunidades em
              Engenharia de Software. Me chame no canal mais rápido — respondo
              em poucas horas.
            </p>
          </Reveal>

          {/* Coluna dos botões -> animate-right */}
          <Reveal
            variant="right"
            delay={160}
            className="relative z-10 flex w-full flex-col gap-3 min-[1100px]:w-75 min-[1100px]:shrink-0"
          >
            <Button
              href="https://wa.me/553498379824"
              target="_blank"
              rel="noreferrer"
              className="h-14 w-full rounded-lg bg-green px-4 font-sans text-[15px] leading-5 font-semibold text-canvas focus-visible:ring-green"
            >
              <SiWhatsapp aria-hidden="true" className="size-5 shrink-0" />
              Conversar no WhatsApp
            </Button>

            <Button
              href={`mailto:${email}`}
              variant="outline"
              onClick={handleCopyEmail}
              aria-live="polite"
              aria-label={
                copyStatus === "copied"
                  ? "E-mail copiado"
                  : copyStatus === "error"
                    ? "Falha ao copiar o e-mail"
                    : `Copiar o e-mail ${email}`
              }
              className={`h-11 sm:h-10 w-full rounded-lg px-3 font-mono text-xs min-[380px]:text-[13px] leading-4.5 font-medium transition-colors focus-visible:ring-green ${
                copyStatus === "error"
                  ? "border-white/15 bg-white/5 text-canvas"
                  : emailButtonClassName
              }`}
            >
              {copyStatus === "copied" ? (
                <Check aria-hidden="true" className="size-4 shrink-0" />
              ) : (
                <Copy aria-hidden="true" className="size-4 shrink-0" />
              )}
              {copyStatus === "copied"
                ? "Copiado!"
                : copyStatus === "error"
                  ? "Falha ao copiar"
                  : email}
            </Button>
          </Reveal>

          {/* Voxels decorativos nos cantos do Container */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-2 sm:right-4.5 h-8 w-10"
          >
            <span className="absolute top-1 left-0 size-1.5 bg-royal" />
            <span className="absolute top-2.75 left-3.25 size-2 bg-support" />
            <span className="absolute top-0 left-7.5 size-2 bg-royal" />
            <span className="absolute top-6 left-6.25 size-1.5 bg-support" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-2 sm:left-4.25 h-8 w-10 opacity-70 sm:opacity-100"
          >
            <span className="absolute top-5.25 left-0 size-2 bg-royal" />
            <span className="absolute top-2.25 left-3 size-2 bg-support" />
            <span className="absolute top-6 left-5.75 size-1.5 bg-support" />
            <span className="absolute top-3.5 left-7.75 size-1.5 bg-royal" />
          </div>
        </div>
      </Container>
    </section>
  );
}