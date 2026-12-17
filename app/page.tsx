import { Header } from "@/layout/Header";
import { Hero } from "@/sections/Hero";
import { StackCarousel } from "@/sections/StackCarousel";
import { Projects } from "@/sections/Projects";
import { About } from "@/sections/About";
import { CTA } from "@/sections/CTA";
import { Footer } from "@/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="w-full">
        <Hero />
        <StackCarousel />
        <Projects />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
