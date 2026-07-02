import Hero from "@/components/Hero";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";
import { hero } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata = {
  title: "We Buy Land & Teardown Properties | Seattle & Eastside",
  description:
    "Have land, a lot, or a teardown property in the Greater Seattle Area? JT Homes is interested in buildable lots and development opportunities.",
};

const looking = [
  "Buildable residential lots in Seattle, Bellevue, Kirkland, Mercer Island, and surrounding areas.",
  "Teardown or rebuild candidates on desirable streets.",
  "Larger parcels with subdivision or development potential.",
  "Off-market opportunities from owners exploring a sale.",
];

export default function WeBuyLandPage() {
  return (
    <>
      <Hero
        image={hero.weBuyLand}
        alt="Buildable land and lots in the Greater Seattle Area"
        eyebrow="We Buy Land"
        title="We’re Looking for Land in the Greater Seattle Area"
        subtitle="Buildable lots, teardown properties, and development opportunities."
        primary={{ label: "Sell Us Your Land", href: "/contact" }}
        height="h-[62vh] min-h-[420px]"
        focus="center 25%"
      />

      <section className="py-20 md:py-24">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="text-navy/75 leading-relaxed">
              JT Homes is actively interested in well-located land and lots across Seattle and the Eastside.
              If you own a buildable lot, an older home on a desirable parcel, or land with development
              potential, we’d welcome a conversation — with no obligation.
            </p>
          </Reveal>
          <Reveal className="mt-10">
            <h2 className="font-serif text-2xl text-navy mb-4">What We’re Looking For</h2>
            <ul className="space-y-3 text-navy/80">
              {looking.map((l) => (
                <li key={l} className="flex items-start gap-3"><span className="text-gold mt-1">—</span><span>{l}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="mt-10 bg-beige/60 p-6">
            <p className="text-navy/80">
              Tell us about your property and we’ll review feasibility and value, then follow up. For land
              and real estate inquiries, call{" "}
              <a href={`tel:${site.phones.land.tel}`} className="text-gold hover:underline">{site.phones.land.display}</a>.
            </p>
          </Reveal>
          <Reveal className="mt-8">
            <p className="text-sm text-navy/55 leading-relaxed">
              We review each opportunity individually and can’t guarantee an offer on every property. Any
              transaction would be subject to due diligence and applicable disclosures. This page is an
              expression of interest, not a binding commitment.
            </p>
          </Reveal>
        </Container>
      </section>

      <CTABand image={hero.ctaBand} title="Have land to sell? Let’s talk." buttonLabel="Sell Us Your Land" />
    </>
  );
}
