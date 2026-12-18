"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Container } from "./Container";
import { cn } from "@/lib/utils";
import { StatusDot } from "@/components/ui/StatusDot";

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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY.current;

      setIsScrolled(currentScrollY > 16);

      if (currentScrollY <= 80) {
        setIsVisible(true);
      } else if (diff > 6) {
        setIsVisible(false);
        setIsMenuOpen(false);
      } else if (diff < -6) {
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

  // Fecha o dropdown ao clicar fora ou apertar Esc
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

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
          className="relative flex h-16 w-full animate-down items-center justify-between pr-4 pl-5 min-[1200px]:px-0"
        >
          <a
            href="#inicio"
            aria-label="Tormyze - início"
            onClick={() => {
              setActiveItem("Início");
              setIsMenuOpen(false);
            }}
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

          {/* Navegação Desktop */}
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

          {/* Menu Mobile + Dropdown */}
          <div ref={menuContainerRef} className="relative md:hidden">
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-dropdown"
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              className="flex size-10 items-center justify-center rounded-xs border border-slate-200 bg-surface text-dark transition-all duration-150 hover:border-royal hover:text-royal active:scale-95 focus-visible:ring-2 focus-visible:ring-royal focus-visible:outline-none"
            >
              {isMenuOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>

            {isMenuOpen && (
              <nav
                id="mobile-nav-dropdown"
                aria-label="Navegação mobile"
                style={{ "--enter-delay": "0ms" } as React.CSSProperties}
                className="animate-down absolute right-0 top-12 z-50 flex w-48 flex-col gap-1 rounded-sm border border-slate-200/90 bg-surface p-2 shadow-[0_12px_32px_-4px_rgba(15,23,42,0.12)] [animation-duration:0.25s]"
              >
                {navigation.map((item) => {
                  const isActive = activeItem === item.label;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => {
                        setActiveItem(item.label);
                        setIsMenuOpen(false);
                      }}
                      className={cn(
                        "flex items-center justify-between rounded-xs px-3 py-2.5 font-mono text-xs font-medium tracking-[0.72px] transition-colors",
                        isActive
                          ? "bg-royal/8 text-royal"
                          : "text-dark hover:bg-canvas hover:text-royal",
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && <StatusDot />}
                    </a>
                  );
                })}
              </nav>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
}