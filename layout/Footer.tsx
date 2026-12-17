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
    <footer className="w-full bg-canvas pt-12 pb-20">
      <Container className="px-5 min-[1200px]:px-0">
        <div className="flex w-full flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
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
            className="flex items-center gap-6"
          >
            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs leading-4 font-medium text-slate-600 transition-colors hover:text-royal"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}