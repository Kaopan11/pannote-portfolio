import { Carousel } from "@/components/Carousel";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { Container } from "@/components/ui/Container";
import { projects } from "@/data/projects";

// Show the four project cards on a full-width section.
export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-section py-16">
      <Container>
        {/* Scroll the project cards with the shared carousel. */}
        <Carousel
          eyebrow="PROJECTS"
          title="ผลงานที่ภูมิใจ"
          subtitle="Project ล่าสุด-เว็บแอป แดชบอร์ด และงานข้อมูลที่ตั้งใจทำไว้"
        >
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
