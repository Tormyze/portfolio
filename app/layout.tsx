import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import "lenis/dist/lenis.css";
import { SmoothScroll } from "@/hooks/SmoothScroll";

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
  title: "Paulo Júnior (@tormyze) | Desenvolvedor Full Stack",
  description:
    "Desenvolvedor Full Stack focado em interfaces limpas, arquitetura sólida e produtos digitais de alto impacto.",
  openGraph: {
    title: "Paulo Júnior (@tormyze) | Desenvolvedor Full Stack",
    description:
      "Transformando ideias em produtos digitais escaláveis com foco em UI/UX e engenharia de ponta a ponta.",
    url: "https://tormyze.vercel.app",
    siteName: "Tormyze Dev",
    locale: "pt_BR",
    type: "website",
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
      className={cn(spaceGrotesk.variable, inter.variable, jetbrainsMono.variable, "font-sans")}
    >
      <body className="min-h-screen bg-canvas text-[#0F172A] antialiased selection:bg-royal selection:text-white">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}