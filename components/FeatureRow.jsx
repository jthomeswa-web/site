import Image from "next/image";
import Container from "./Container";
import Reveal from "./Reveal";

// Alternating image + text section.
export default function FeatureRow({ image, alt = "", eyebrow, title, children, flip = false }) {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className={`grid items-center gap-10 md:grid-cols-2 ${flip ? "md:[&>*:first-child]:order-2" : ""}`}>
          <Reveal className="relative aspect-[4/3] w-full overflow-hidden">
            <Image src={image} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </Reveal>
          <Reveal delay={120}>
            {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
            {title ? <h2 className="font-serif text-3xl md:text-4xl text-navy">{title}</h2> : null}
            <div className="mt-4 space-y-4 text-navy/80 leading-relaxed">{children}</div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
