import { Contact } from "@/components/sections/Contact";
import { Content } from "@/components/sections/Content";
import { Hero } from "@/components/sections/Hero";
import { Notes } from "@/components/sections/Notes";
import { Products } from "@/components/sections/Products";
import { Projects } from "@/components/sections/Projects";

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
        <Contact />
      </main>
    </>
  );
}
