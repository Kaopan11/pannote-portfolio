import { Content } from "@/components/sections/Content";
import { Hero } from "@/components/sections/Hero";
import { Notes } from "@/components/sections/Notes";
import { Products } from "@/components/sections/Products";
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
        <Products />
        <Content />
        <section id="contact" className="scroll-mt-24 bg-section py-16">
          <Container>
            <h2 className="text-2xl font-semibold text-text">มาคุยกันได้เลย</h2>
          </Container>
        </section>
      </main>
    </>
  );
}
