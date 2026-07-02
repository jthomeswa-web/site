import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";
import { hero, featured } from "@/lib/photos";
import { serviceAreas } from "@/lib/site";

const pillars = [
  { t: "Two Decades of Craftsmanship", d: "A family construction legacy in high-end new construction." },
  { t: "From Vision to Build", d: "We guide you from the earliest planning stage through construction — architecture, lot feasibility, and permit planning." },
  { t: "Greater Seattle Expertise", d: "Deep knowledge of local lots, permitting, and the region’s luxury markets." },
];

const process = [
  "Free Consultation",
  "Lot / Property Review",
  "Architecture & Design",
  "Budgeting & Permits",
  "Construction",
  "Final Walkthrough",
];

const cards = [
  { t: "Build a Custom Home", d: "Design and build a one-of-a-kind luxury home.", href: "/custom-homes" },
  { t: "Sell Your Home", d: "Professional guidance for your next move.", href: "/sell-your-home" },
  { t: "We Buy Land", d: "Buildable lots, teardowns & development sites.", href: "/we-buy-land" },
];

export default function HomePage() {
  return (
    <>
      <Hero
        image={hero.homeMain}
        alt="Luxury custom home in the Greater Seattle Area"
        eyebrow="Luxury Custom Homes · Greater Seattle Area"
        title="Luxury Custom Homes, Built for the Way You Live"
        subtitle="Designing and building exceptional custom homes across Seattle, Bellevue, and the Eastside. Built to Last."
        primary={{ label: "Schedule Free Consultation", href: "/contact" }}
        secondary={{ label: "View Previous Projects", href: "/previous-projects" }}
        focus="center 88%"
      />

      {/* Intro */}
      <section className="py-20 md:py-28">
        <Container className="max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow mb-4">Welcome to JT Homes</p>
            <h2 className="font-serif text-3xl md:text-4xl text-navy">
              A builder defined by craftsmanship, transparency, and a relentless standard of quality.
            </h2>
            <p className="mt-6 text-navy/75 leading-relaxed">
              Backed by over two decades of family construction experience, JT Homes builds luxury custom
              homes throughout the Greater Seattle Area. We partner with a select number of clients each
              year to design and build homes defined by craftsmanship, quality, and elevated finishes —
              and built to last.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Pillars */}
      <section className="bg-beige/60 py-20 md:py-24">
        <Container>
          <div className="grid gap-10 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.t} delay={i * 120}>
                <div className="text-center md:text-left">
                  <div className="text-gold font-serif text-3xl">0{i + 1}</div>
                  <h3 className="mt-3 font-serif text-2xl text-navy">{p.t}</h3>
                  <p className="mt-3 text-navy/70 leading-relaxed">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured band */}
      <section className="py-20 md:py-28">
        <Container>
          <Reveal className="mb-10 text-center">
            <p className="eyebrow mb-3">Selected Work</p>
            <h2 className="font-serif text-3xl md:text-4xl text-navy">A Portfolio of Exceptional Homes</h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {featured.map((img, i) => (
              <Reveal key={img.src} delay={i * 80} className="relative aspect-[3/4] overflow-hidden">
                <Image src={img.src} alt={img.alt} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover transition-transform duration-700 hover:scale-105" />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/previous-projects" className="btn-outline-navy">View Previous Projects</Link>
          </div>
        </Container>
      </section>

      {/* Concept to completion */}
      <section className="relative py-24 md:py-32">
        <Image
          src={hero.sectionBreak}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 35%" }}
        />
        <div className="absolute inset-0 bg-navy/80" />
        <Container className="relative z-10 text-center text-white max-w-3xl">
          <Reveal>
            <p className="eyebrow mb-3 text-gold-soft">Guidance From Concept to Completion</p>
            <h2 className="font-serif text-3xl md:text-4xl">We’re with you from the first idea to the finished home.</h2>
            <p className="mt-5 text-white/85 leading-relaxed">
              Don’t have plans yet? We can connect you with trusted architects and design professionals,
              and help you understand lot potential, permitting, feasibility, and budgeting.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm tracking-wide text-white/80">
              <span>Planning &amp; Permit Guidance</span><span className="text-gold">·</span>
              <span>Architectural Coordination</span><span className="text-gold">·</span>
              <span>Lot Feasibility Review</span>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Service cards */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {cards.map((c, i) => (
              <Reveal key={c.href} delay={i * 100}>
                <Link href={c.href} className="group block h-full border border-navy/15 p-8 hover:border-gold transition-colors">
                  <h3 className="font-serif text-2xl text-navy group-hover:text-gold transition-colors">{c.t}</h3>
                  <p className="mt-3 text-navy/70">{c.d}</p>
                  <span className="mt-5 inline-block text-sm uppercase tracking-[0.16em] text-gold">Learn More →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Process snapshot */}
      <section className="bg-navy py-20 md:py-24 text-white">
        <Container>
          <Reveal className="text-center mb-12">
            <p className="eyebrow mb-3 text-gold-soft">Our Process</p>
            <h2 className="font-serif text-3xl md:text-4xl">From Concept to Completion</h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 text-center">
            {process.map((step, i) => (
              <Reveal key={step} delay={i * 70}>
                <div className="text-gold font-serif text-2xl">{i + 1}</div>
                <div className="mt-2 text-sm text-white/85">{step}</div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Areas */}
      <section className="py-16 md:py-20">
        <Container className="text-center max-w-3xl">
          <Reveal>
            <p className="eyebrow mb-3">Areas We Serve</p>
            <p className="text-navy/75 leading-relaxed">
              Building across {serviceAreas.join(", ")}, and surrounding communities.{" "}
              <Link href="/areas-we-serve" className="text-gold underline-offset-4 hover:underline">See areas we serve</Link>.
            </p>
          </Reveal>
        </Container>
      </section>

      <CTABand image={hero.ctaBand} subtitle="Tell us about your project and we’ll be in touch shortly." />
    </>
  );
}
