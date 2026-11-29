import { Carousel } from "@/components/Carousel";
import { LinkCard } from "@/components/cards/LinkCard";
import { Container } from "@/components/ui/Container";
import { notes } from "@/data/notes";

// Show the three note cards on a full-width section.
export function Notes() {
  return (
    <section id="notes" className="scroll-mt-24 bg-page py-16">
      <Container>
        {/* Scroll the note cards with the shared carousel. */}
        <Carousel
          eyebrow="NOTES & ARTICLES"
          title="โน้ตและบทความ"
          subtitle="สรุปสิ่งที่ได้เรียนรู้จากงาน และที่เขียนเผยแพร่"
        >
          {notes.map((note) => (
            <LinkCard key={note.url} note={note} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
