import { Header } from "@/layout/Header";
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
      </main>
    </>
  );
}
