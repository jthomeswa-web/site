import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import { HEADER_HEIGHT } from "@/lib/site";

// Full-bleed hero image with a subtle dark overlay for text readability.
// The image sits below the fixed (always-solid) header rather than behind
// it. `focus` is a CSS object-position value (e.g. "center 80%") tuned per
// photo so the crop favors the house over empty sky/ceiling — on wide
// desktop/laptop screens the source image overflows vertically and this
// controls which part gets trimmed; on narrow/mobile screens these same
// photos overflow horizontally instead, so `focus`'s vertical bias has
// little to no effect there and mobile framing is unaffected.
export default function Hero({
  image,
  alt = "",
  eyebrow,
  title,
  subtitle,
  primary, // { label, href }
  secondary, // { label, href }
  height = "h-[88vh] min-h-[560px]",
  priority = true,
  focus = "center 65%",
}) {
  return (
    <section className={`relative w-full ${height} flex items-end`}>
      <div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: HEADER_HEIGHT }}>
        <Image
          src={image}
          alt={alt}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: focus }}
        />
        {/* Overlay only as strong as needed for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/30 to-navy/10" />
      </div>
      <Container className="relative z-10 pb-16 md:pb-24">
        <div className="max-w-2xl text-white animate-fadeUp">
          {eyebrow ? <p className="eyebrow mb-4 text-gold-soft">{eyebrow}</p> : null}
          <h1 className="font-serif text-4xl md:text-6xl leading-tight">{title}</h1>
          {subtitle ? (
            <p className="mt-5 text-base md:text-lg text-white/90 max-w-xl">{subtitle}</p>
          ) : null}
          {(primary || secondary) && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {primary ? (
                <Link href={primary.href} className="btn-gold">
                  {primary.label}
                </Link>
              ) : null}
              {secondary ? (
                <Link href={secondary.href} className="btn-outline">
                  {secondary.label}
                </Link>
              ) : null}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
