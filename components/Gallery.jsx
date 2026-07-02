"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { gallery } from "@/lib/photos";

export default function Gallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [
      // ~5s rotation, pauses on hover, resumes on leave.
      Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true }),
      Fade(), // smooth crossfade between slides
    ]
  );

  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState([]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i) => emblaApi && emblaApi.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setSnaps(emblaApi.scrollSnapList());
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {gallery.map((item, i) => (
            <div className="relative flex-[0_0_100%] min-w-0" key={item.src}>
              <div className="relative aspect-[3/2] w-full bg-navy/5">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Arrows */}
      <button
        type="button"
        onClick={scrollPrev}
        aria-label="Previous photo"
        className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 grid place-items-center
                   bg-white/85 text-navy hover:bg-gold hover:text-white transition-colors"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={scrollNext}
        aria-label="Next photo"
        className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 grid place-items-center
                   bg-white/85 text-navy hover:bg-gold hover:text-white transition-colors"
      >
        ›
      </button>

      {/* Dots */}
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {snaps.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to photo ${i + 1}`}
            onClick={() => scrollTo(i)}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              i === selected ? "bg-gold" : "bg-navy/25 hover:bg-navy/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
