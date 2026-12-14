import { Container } from "@/layout/Container";
import { Header } from "@/layout/Header";
import { Hero } from "@/sections/Hero";

export default function Home() {
  return (
    <Container>
      <Header />
      <main className="w-full">
        <Hero />
      </main>
    </Container>
  );
}
