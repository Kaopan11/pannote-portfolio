import Image from "next/image";
import { TypedHeroText } from "@/components/sections/TypedHeroText";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";

// Show the name, a short intro, two links, and the PanNote logo.
export function Hero() {
  return (
    <section id="top" className="bg-page">
      <Container className="flex flex-col items-center gap-10 py-16 md:flex-row md:items-center md:justify-between">
        <div className="flex max-w-xl flex-col items-start gap-4">
          <Tag>Tech Generalist · Builder & Creator</Tag>
          <TypedHeroText />
          <div className="flex flex-wrap gap-3">
            <Button href="https://github.com/Kaopan11">GitHub</Button>
            <Button variant="secondary" href="#products">
              Digital Products
            </Button>
          </div>
        </div>
        {/* Flip the logo like a coin. It stays still when motion is reduced. */}
        <div className="shrink-0 perspective-[900px]">
          <div className="animate-coin-flip motion-reduce:animate-none">
            <Image
              src="/images/logo/pan-note-logo.jpg"
              alt="โลโก้ PanNote"
              width={192}
              height={192}
              priority
              unoptimized
              className="size-48 rounded-full"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
