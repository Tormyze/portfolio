import { Container } from "@/layout/Container";
import { Header } from "@/layout/Header";
import { Hero } from "@/sections/Hero";
import { StackCarousel } from "@/sections/StackCarousel";

export default function Home() {
  return (
    <Container>
      <Header />
      <main className="w-full">
        <Hero />
        <StackCarousel />
      </main>
    </Container>
  );
}
