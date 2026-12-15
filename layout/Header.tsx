"use client";

import Image from "next/image";
import { Container } from "./Container";
import { useState } from "react";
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
        "flex shrink-0 flex-col items-center justify-center gap-1 p-1 font-mono text-xs font-medium leading-4.5 tracking-[0.72px] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2",
        active
          ? "text-royal"
          : tone === "green"
            ? "text-green-600 hover:text-green-700"
            : "text-dark hover:text-royal",
      )}
    >
      <span>{label}</span>
      {active && (
        <span aria-hidden="true" className="h-0.5 w-full bg-royal" />
      )}
    </a>
  );
}

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Projetos", href: "#projetos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
  // {
  //   label: "Para recrutadores →",
  //   href: "#contato",
  //   tone: "green" as const,
  // },
];

export function Header() {
  const [activeItem, setActiveItem] = useState<string | null>(null);

  return (
    <Container>
      <header className="relative z-30 flex h-16 w-full items-center justify-between bg-canvas pr-4 pl-5 md:pl-0">
        <a
          href="#inicio"
          aria-label="Tormyze - início"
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
      </header>
    </Container>
  );
}
