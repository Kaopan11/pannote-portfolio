import { Carousel } from "@/components/Carousel";
import { SocialCard } from "@/components/cards/SocialCard";
import { Container } from "@/components/ui/Container";
import { socials } from "@/data/socials";

// Show the YouTube and TikTok cards on a full-width section.
export function Content() {
  // Keep only the two content profiles.
  const channels = socials.filter((social) => social.name === "YouTube" || social.name === "TikTok");

  return (
    <section id="content" className="scroll-mt-24 bg-page py-16">
      <Container>
        <Carousel
          eyebrow="CONTENT"
          title="ติดตามคอนเทนต์"
          subtitle="คลิปและความรู้ที่ชวนไปดูต่อ และแชร์ต่อได้"
        >
          {channels.map((social) => (
            <SocialCard key={social.name} social={social} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
