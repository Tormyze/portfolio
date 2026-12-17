"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "./Container";
import { cn } from "@/lib/utils";

type NavItemProps = {
  active?: boolean;
  href: string;
  label: string;
  onSelect: () => void;
  tone?: "default" | "green";
};

function NavItem({
  active = false,
  href,
  label,
  onSelect,
  tone = "default",
}: NavItemProps) {
  return (
    <a
      href={href}
      onClick={onSelect}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex shrink-0 flex-col items-center justify-center gap-1 p-1 font-mono text-xs leading-4.5 font-medium tracking-[0.72px] whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 focus-visible:outline-none",
        active
          ? "text-royal"
          : tone === "green"
            ? "text-green-600 hover:text-green-700"
            : "text-dark hover:text-royal",
      )}
    >
      <span>{label}</span>
      {active && <span aria-hidden="true" className="h-0.5 w-full bg-royal" />}
    </a>
  );
}

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Projetos", href: "#projetos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export function Header() {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;

    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY.current;

      setIsScrolled(currentScrollY > 16);

      if (currentScrollY <= 80) {
        setIsVisible(true);
      } else if (diff > 6) {
        // Rolando para baixo: esconde o header
        setIsVisible(false);
      } else if (diff < -6) {
        // Rolando para cima: mostra o header
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full bg-canvas transition-transform duration-300 ease-out",
        isVisible ? "translate-y-0" : "-translate-y-full",
        isScrolled && "border-b border-slate-200/80",
      )}
    >
      <Container>
        <div
          style={{ "--enter-delay": "0ms" } as React.CSSProperties}
          className="flex h-16 w-full animate-down items-center justify-between pr-4 pl-5 min-[1200px]:px-0"
        >
          <a
            href="#inicio"
            aria-label="Tormyze - início"
            onClick={() => setActiveItem("Início")}
            className="flex h-8 w-34 shrink-0 items-center"
          >
            <Image
              src="/logo/tormyze-full.png"
              alt=""
              width={857}
              height={201}
              preload
              className="h-8 w-34 object-contain"
            />
          </a>

          <nav
            aria-label="Navegação principal"
            className="ml-auto hidden h-full shrink-0 items-center gap-6 px-2 md:flex"
          >
            {navigation.map((item) => (
              <NavItem
                key={item.label}
                {...item}
                active={activeItem === item.label}
                onSelect={() => setActiveItem(item.label)}
              />
            ))}
          </nav>
        </div>
      </Container>
    </header>
  );
}