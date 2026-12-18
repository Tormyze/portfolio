import { ArrowUpRight } from "lucide-react";
import { Container } from "@/layout/Container";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/tormyze",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/paulojr-tormyze/",
  },
];

export function Footer() {
  return (
    <footer className="w-full bg-canvas pt-10 sm:pt-12 pb-14 sm:pb-20">
      <Container className="px-5 min-[1200px]:px-0">
        <div className="flex w-full flex-col items-start justify-between gap-3 sm:gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-display text-base leading-5 font-bold tracking-tight text-dark">
              TORMYZE
            </span>
            <span className="text-xs leading-5 text-slate-500">
              • © 2026 Paulo Júnior
            </span>
          </div>

          <nav
            aria-label="Redes sociais"
            className="flex items-center gap-5 sm:gap-6"
          >
            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 py-1.5 font-mono text-xs leading-4 font-medium text-slate-600 transition-colors hover:text-royal focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span>{label}</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-70" />
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}