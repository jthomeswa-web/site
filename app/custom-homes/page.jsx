import Image from "next/image";
import Hero from "@/components/Hero";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";
import { hero } from "@/lib/photos";

export const metadata = {
  title: "Luxury Custom Home Builder | Seattle & Bellevue",
  description:
    "Build a luxury custom home with JT Homes. A seamless design-and-build process across Seattle, Bellevue & the Eastside. Schedule a free consultation.",
};

const steps = [
  ["Free Consultation", "We learn your vision, lifestyle, timeline, and budget."],
  ["Lot / Property Review", "We assess your lot (or one you’re considering) for feasibility, build potential, and constraints."],
  ["Architecture & Design Coordination", "No plans yet? We connect you with trusted architects; if you have plans, we coordinate seamlessly."],
  ["Budgeting & Permit Planning", "Transparent budgeting plus guidance through permitting and the local approval process."],
  ["Construction", "Expert site management, quality control, and weekly communication."],
  ["Final Walkthrough & Warranty", "A meticulous handover and ongoing support."],
];

const included = [
  "Planning & permit guidance",
  "Architectural coordination",
  "Lot feasibility review",
  "Interior design & curated finishes",
  "Transparent budgeting & fixed-scope contracts",
  "Dedicated project management",
];

const faqs = [
  ["How much does a custom home cost in the Seattle area?", "Costs vary widely with lot, size, and finishes. We build high-end custom homes with premium materials and elevated finishes, and we’ll give you a clear, transparent budget early in the process."],
  ["I don’t have plans or an architect yet — can you still help?", "Yes. We can connect you with trusted architects and design professionals and guide you from the planning stage forward."],
  ["Can you help me understand what I can build on my lot?", "We provide a lot feasibility review of build potential, constraints, and opportunities."],
  ["Do you help with permitting?", "We guide clients through permitting requirements and the approval process. Final approvals are determined by local jurisdictions."],
  ["Do you take on renovations or additions?", "Selectively — major, high-end renovations and additions that fit the brand."],
];

export default function CustomHomesPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Hero
        image={hero.customHomes}
        alt="Luxury custom home built by JT Homes"
        eyebrow="Custom Homes"
        title="Build a Custom Home That’s Entirely Your Own"
        subtitle="From the first sketch to the final walkthrough, we make building a luxury home remarkably clear and refined."
        primary={{ label: "Schedule Free Consultation", href: "/contact" }}
        secondary={{ label: "View Previous Projects", href: "/previous-projects" }}
        focus="center 30%"
      />

      <section className="py-20 md:py-28">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="eyebrow mb-3">Overview</p>
            <h2 className="font-serif text-3xl md:text-4xl text-navy">Designed around how you actually live.</h2>
            <p className="mt-5 text-navy/75 leading-relaxed">
              JT Homes builds modern, contemporary, and timeless luxury homes with premium materials and
              elevated finishes, guiding clients from the earliest planning stage through construction so the
              entire journey feels seamless. Whether you arrive with finished blueprints or only a vision, we manage
              planning, architecture, interiors, and construction as one coordinated process — so nothing
              falls through the cracks.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-beige/60 py-20 md:py-24">
        <Container>
          <Reveal className="mb-12 text-center">
            <p className="eyebrow mb-3">Our Design + Build Process</p>
            <h2 className="font-serif text-3xl md:text-4xl text-navy">From concept to completion.</h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 100}>
                <div className="border-t-2 border-gold pt-4">
                  <div className="text-gold font-serif text-2xl">{i + 1}</div>
                  <h3 className="mt-1 font-serif text-xl text-navy">{t}</h3>
                  <p className="mt-2 text-navy/70 leading-relaxed">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* From vision to build + image */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <Reveal className="relative aspect-[4/3] overflow-hidden">
              <Image src={hero.kitchen} alt="Custom kitchen with large island" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
            </Reveal>
            <Reveal delay={120}>
              <p className="eyebrow mb-3">From Vision to Build</p>
              <h2 className="font-serif text-3xl text-navy">Don’t have plans yet?</h2>
              <p className="mt-4 text-navy/75 leading-relaxed">
                You don’t need finished blueprints, or even an architect, to begin. For clients starting
                from a vision, we connect you with trusted architects and design professionals — and help
                you understand lot potential, feasibility, budgeting, and the path from idea to completed home.
              </p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-navy/80">
                {included.map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <span className="text-gold mt-1">—</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Renovations note */}
      <section className="bg-navy py-16 text-white">
        <Container className="max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow mb-3 text-gold-soft">Renovations &amp; Additions</p>
            <p className="font-serif text-2xl md:text-3xl leading-snug">
              In addition to custom homes, JT Homes selectively takes on major renovations, additions, and
              high-end remodels when the project is the right fit.
            </p>
            <p className="mt-4 text-white/70">
              These are larger, design-led projects held to the same standard as our custom homes.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-24">
        <Container className="max-w-3xl">
          <Reveal className="mb-10 text-center">
            <p className="eyebrow mb-3">FAQ</p>
            <h2 className="font-serif text-3xl md:text-4xl text-navy">Common Questions</h2>
          </Reveal>
          <div className="divide-y divide-navy/10">
            {faqs.map(([q, a]) => (
              <Reveal key={q} as="div" className="py-5">
                <h3 className="font-serif text-xl text-navy">{q}</h3>
                <p className="mt-2 text-navy/70 leading-relaxed">{a}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTABand image={hero.ctaBand} title="Let’s build your custom home." subtitle="Schedule a free consultation to get started." />
    </>
  );
}
