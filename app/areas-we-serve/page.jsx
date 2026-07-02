import Hero from "@/components/Hero";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";
import { hero } from "@/lib/photos";
import { serviceAreas } from "@/lib/site";

export const metadata = {
  title: "Areas We Serve | Greater Seattle Area",
  description:
    "JT Homes builds luxury homes in Seattle, Bellevue, Mercer Island, Kirkland, Sammamish, Issaquah, Newcastle, Redmond, Renton & surrounding areas.",
};

export default function AreasWeServePage() {
  return (
    <>
      <Hero
        image={hero.areas}
        alt="Building luxury custom homes across the Greater Seattle Area"
        eyebrow="Areas We Serve"
        title="Building Luxury Custom Homes Across the Greater Seattle Area"
        subtitle="Local expertise in the region’s most sought-after communities."
        height="h-[60vh] min-h-[400px]"
        focus="center 35%"
      />

      <section className="py-20 md:py-24">
        <Container className="max-w-4xl text-center">
          <Reveal>
            <p className="text-navy/75 leading-relaxed max-w-2xl mx-auto">
              We know these communities — their lots, their architecture, and what it takes to build well
              in each. We design and build throughout the Greater Seattle Area.
            </p>
          </Reveal>
          <Reveal className="mt-10">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-navy/10 border border-navy/10">
              {serviceAreas.map((c) => (
                <div key={c} className="bg-white py-6 font-serif text-xl text-navy">{c}</div>
              ))}
              <div className="bg-white py-6 text-navy/60 col-span-2 sm:col-span-3">
                &amp; surrounding Greater Seattle communities
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTABand image={hero.ctaBand} title="Don’t see your community? We likely serve it too." />
    </>
  );
}
