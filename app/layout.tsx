import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "lenis/dist/lenis.css";
import { SmoothScroll } from "@/hooks/SmoothScroll";
import { cn } from "@/lib/utils";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-delta-virid-61.vercel.app"),
  title: "Paulo Júnior (@tormyze) | Desenvolvedor Full Stack",
  description:
    "Desenvolvedor Full Stack focado em interfaces limpas, arquitetura sólida e produtos digitais de alto impacto.",
  openGraph: {
    title: "Paulo Júnior (@tormyze) | Desenvolvedor Full Stack",
    description:
      "Transformando ideias em produtos digitais escaláveis com foco em UI/UX e engenharia de ponta a ponta.",
    url: "https://portfolio-delta-virid-61.vercel.app",
    siteName: "Tormyze Dev",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Paulo Júnior (@tormyze) — Portfólio Desenvolvedor Full Stack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paulo Júnior (@tormyze) | Desenvolvedor Full Stack",
    description:
      "Transformando ideias em produtos digitais escaláveis com foco em UI/UX e engenharia de ponta a ponta.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={cn(
        spaceGrotesk.variable,
        inter.variable,
        jetbrainsMono.variable,
        "font-sans",
      )}
    >
      <body className="min-h-screen bg-canvas text-[#0F172A] antialiased selection:bg-royal selection:text-white">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}