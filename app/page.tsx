import { Header } from "@/layout/Header";
import { About } from "@/sections/About";
import { CTA } from "@/sections/CTA";
import { Hero } from "@/sections/Hero";
import { Projects } from "@/sections/Projects";
import { StackCarousel } from "@/sections/StackCarousel";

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
    </>
  );
}
