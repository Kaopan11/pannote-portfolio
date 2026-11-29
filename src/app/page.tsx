import { Hero } from "@/components/sections/Hero";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Button } from "@/components/ui/Button";
import { CarouselDot } from "@/components/ui/CarouselDot";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";

// Show the hero and the section targets for the navbar.
export default function Home() {
  return (
    <>
      <Hero />
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 bg-page px-6 py-10 text-text">
        <section id="projects" className="scroll-mt-24">
          <SectionHeader eyebrow="PROJECTS" title="ผลงานที่ภูมิใจ" subtitle="ตัวอย่างหัวข้อ">
            <div className="flex gap-2">
              <ArrowButton direction="left" label="เลื่อนไปทางซ้าย" disabled />
              <ArrowButton direction="right" label="เลื่อนไปทางขวา" />
            </div>
          </SectionHeader>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Tag>Web App</Tag>
            <Button href="https://github.com/Kaopan11">GitHub</Button>
            <Button variant="secondary" href="#products">
              ของดี
            </Button>
          </div>
          <div className="mt-4 flex justify-center gap-2">
            <CarouselDot active label="แผ่นที่ 1" />
            <CarouselDot label="แผ่นที่ 2" />
          </div>
        </section>
        <section id="notes" className="scroll-mt-24">
          <h2 className="text-xl font-semibold">โน้ต</h2>
        </section>
        <section id="products" className="scroll-mt-24">
          <h2 className="text-xl font-semibold">ของดี</h2>
        </section>
        <section id="content" className="scroll-mt-24">
          <h2 className="text-xl font-semibold">คอนเทนต์</h2>
        </section>
        <section id="contact" className="scroll-mt-24">
          <h2 className="text-xl font-semibold">ติดต่อ</h2>
        </section>
      </main>
    </>
  );
}
