import { Hero } from "@/components/sections/Hero";
import { Notes } from "@/components/sections/Notes";
import { Projects } from "@/components/sections/Projects";
import { Container } from "@/components/ui/Container";

// Show the hero and the section targets for the navbar.
export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Projects />
        <Notes />
        <section id="products" className="scroll-mt-24 bg-section py-16">
          <Container>
            <h2 className="text-2xl font-semibold text-text">ของดีจาก PanNote</h2>
          </Container>
        </section>
        <section id="content" className="scroll-mt-24 bg-page py-16">
          <Container>
            <h2 className="text-2xl font-semibold text-text">ติดตามคอนเทนต์</h2>
          </Container>
        </section>
        <section id="contact" className="scroll-mt-24 bg-section py-16">
          <Container>
            <h2 className="text-2xl font-semibold text-text">มาคุยกันได้เลย</h2>
          </Container>
        </section>
      </main>
    </>
  );
}
