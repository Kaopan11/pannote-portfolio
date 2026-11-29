"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { CarouselDot } from "@/components/ui/CarouselDot";
import { SectionHeader } from "@/components/ui/SectionHeader";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

// Scroll a row of cards with the header arrows and the dots below.
export function Carousel({ eyebrow, title, subtitle, children }: Props) {
  // Start the carousel at the first card.
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  // Read which arrow is usable and which dot is current.
  const readPosition = useCallback(() => {
    if (!emblaApi) {
      return;
    }
    setCanGoBack(emblaApi.canScrollPrev());
    setCanGoForward(emblaApi.canScrollNext());
    setSelected(emblaApi.selectedScrollSnap());
    setSnapCount(emblaApi.scrollSnapList().length);
  }, [emblaApi]);

  // Keep the arrows and dots in step with the scroll position.
  useEffect(() => {
    if (!emblaApi) {
      return;
    }
    emblaApi.on("select", readPosition);
    emblaApi.on("reInit", readPosition);
    // Read the first position after paint, so state is not set inside this effect.
    const frame = requestAnimationFrame(readPosition);
    return () => {
      cancelAnimationFrame(frame);
      emblaApi.off("select", readPosition);
      emblaApi.off("reInit", readPosition);
    };
  }, [emblaApi, readPosition]);

  return (
    <>
      <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle}>
        <div className="flex gap-2">
          {/* Move back one card. */}
          <ArrowButton
            direction="left"
            label="เลื่อนไปทางซ้าย"
            disabled={!canGoBack}
            onClick={() => emblaApi?.scrollPrev()}
          />
          {/* Move forward one card. */}
          <ArrowButton
            direction="right"
            label="เลื่อนไปทางขวา"
            disabled={!canGoForward}
            onClick={() => emblaApi?.scrollNext()}
          />
        </div>
      </SectionHeader>
      {/* Hide the native scrollbar. The arrows move this row. */}
      <div className="mt-8 min-w-0 overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">{children}</div>
      </div>
      {/* Jump to a card when its dot is pressed. */}
      <div className="mt-6 flex justify-center gap-2">
        {Array.from({ length: snapCount }, (_, index) => (
          <CarouselDot
            key={index}
            active={index === selected}
            label={`แผ่นที่ ${index + 1}`}
            onClick={() => emblaApi?.scrollTo(index)}
          />
        ))}
      </div>
    </>
  );
}
