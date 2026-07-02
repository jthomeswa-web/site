import Image from "next/image";
import Link from "next/link";
import Container from "./Container";

// Full-width call-to-action band over a photo with a navy overlay.
export default function CTABand({
  image,
  title = "Let’s build something extraordinary.",
  subtitle,
  buttonLabel = "Schedule Free Consultation",
  buttonHref = "/contact",
  focus = "center 25%",
}) {
  return (
    <section className="relative w-full py-24 md:py-32">
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: focus }}
        />
      ) : null}
      <div className="absolute inset-0 bg-navy/85" />
      <Container className="relative z-10 text-center text-white">
        <h2 className="font-serif text-3xl md:text-5xl">{title}</h2>
        {subtitle ? <p className="mt-4 text-white/85 max-w-2xl mx-auto">{subtitle}</p> : null}
        <div className="mt-8">
          <Link href={buttonHref} className="btn-gold">
            {buttonLabel}
          </Link>
        </div>
      </Container>
    </section>
  );
}
