import Link from "next/link";
import Hero from "@/components/Hero";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";
import { hero } from "@/lib/photos";

export const metadata = {
  title: "About JT Homes | Luxury Home Builder",
  description:
    "JT Homes is a luxury custom home builder backed by 20+ years of family construction experience across the Greater Seattle Area.",
};

const values = [
  ["Craftsmanship", "We build as if we’ll live there ourselves."],
  ["Transparency", "Clear budgets, clear timelines, clear communication."],
  ["Partnership", "We take on a limited number of homes to give each our full attention."],
  ["Longevity", "Homes designed to feel timeless and perform for decades — built to last."],
];

// Featured in the "Areas We Serve" blurb near the bottom of this page (local
// SEO). The dedicated /areas-we-serve page lists a couple of additional
// communities (Mercer Island, Redmond) — this is the shorter highlight set.
const aboutAreas = [
  "Seattle",
  "Bellevue",
  "Kirkland",
  "Renton",
  "Kent",
  "Newcastle",
  "Issaquah",
  "Sammamish",
];

export default function AboutPage() {
  return (
    <>
      <Hero
        image={hero.about}
        alt="Aerial sunset view of a Greater Seattle Area neighborhood built by JT Homes"
        eyebrow="About JT Homes"
        title="Two Decades of Craftsmanship. One New Standard."
        subtitle="The story behind JT Homes — Built to Last."
        height="h-[64vh] min-h-[440px]"
        focus="center"
      />

      <section className="py-20 md:py-24">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="eyebrow mb-3">Our Story</p>
            <p className="text-navy/75 leading-relaxed">
              Backed by over two decades of family construction experience, JT Homes builds luxury custom
              homes throughout the Greater Seattle Area. Our family has spent more than twenty years
              crafting high-end custom homes and premium new construction across the Puget Sound region —
              learning that a great home is the sum of thousands of small decisions made well.
            </p>
            <p className="mt-4 text-navy/75 leading-relaxed">
              That experience shapes everything we do: a refined design sensibility, a transparent process,
              and an unwavering commitment to craftsmanship and quality. Homes designed to feel timeless and
              built to last.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-beige/60 py-20 md:py-24">
        <Container>
          <Reveal className="mb-10 text-center">
            <p className="eyebrow mb-3">Our Values</p>
            <h2 className="font-serif text-3xl md:text-4xl text-navy">What We Stand For</h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-4">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 90}>
                <h3 className="font-serif text-xl text-navy">{t}</h3>
                <p className="mt-2 text-navy/70 leading-relaxed">{d}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Areas We Serve — local SEO, kept subtle, readable, and never hidden */}
      <section className="border-t border-navy/10 py-14 md:py-16">
        <Container className="max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow mb-3">Areas We Serve</p>
            <h2 className="font-serif text-2xl md:text-3xl text-navy">
              A Custom Home Builder Serving the Greater Seattle Area
            </h2>
            <p className="mt-5 text-navy/75 leading-relaxed">
              JT Homes builds luxury custom homes throughout the Greater Seattle Area, including Seattle,
              Bellevue, Kirkland, Renton, Kent, Newcastle, Issaquah, Sammamish, and surrounding Eastside
              communities. Our team brings over two decades of family construction experience to
              high-end new construction, custom homes, and select residential projects across the
              region.
            </p>

            <p className="mt-6 text-sm uppercase tracking-wide text-navy/60">
              {aboutAreas.join("  ·  ")}
            </p>

            <p className="mt-6">
              <Link
                href="/areas-we-serve"
                className="text-sm text-gold transition-colors hover:text-navy underline underline-offset-4"
              >
                View all areas we serve →
              </Link>
            </p>
          </Reveal>
        </Container>
      </section>

      <CTABand image={hero.ctaBand} title="Let’s talk about your home." />
    </>
  );
}
