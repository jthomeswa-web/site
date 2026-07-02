import Hero from "@/components/Hero";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import CTABand from "@/components/CTABand";
import { hero } from "@/lib/photos";

export const metadata = {
  title: "Previous Projects | Luxury Custom Home Portfolio",
  description:
    "Explore JT Homes’ portfolio of luxury custom homes across the Greater Seattle Area — kitchens, primary suites, spa baths, outdoor living and more.",
};

export default function PreviousProjectsPage() {
  return (
    <>
      <Hero
        image={hero.previousProjects}
        alt="JT Homes luxury custom home portfolio"
        eyebrow="Previous Projects"
        title="A Portfolio of Exceptional Homes"
        subtitle="A look at the craftsmanship and detail behind JT Homes."
        height="h-[62vh] min-h-[420px]"
        focus="center 35%"
      />

      <section className="py-16 md:py-24">
        <Container>
          <Reveal className="mb-10 text-center max-w-2xl mx-auto">
            <p className="eyebrow mb-3">Selected Work</p>
            <h2 className="font-serif text-3xl md:text-4xl text-navy">The Work, Beautifully Presented</h2>
            <p className="mt-4 text-navy/70">
              A rotating look at our homes — exteriors, kitchens, living spaces, suites, and outdoor living.
            </p>
          </Reveal>

          <Reveal>
            <Gallery />
          </Reveal>
        </Container>
      </section>

      <CTABand image={hero.ctaBand} title="Imagine what we could build for you." />
    </>
  );
}
