import Hero from "@/components/Hero";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";
import { hero } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata = {
  title: "Sell Your Home in the Seattle Area",
  description:
    "Thinking about selling your home before building or making your next move? JT Homes offers professional guidance across the Greater Seattle Area.",
};

const help = [
  "Honest guidance on pricing and current Seattle-area market conditions.",
  "A coordinated plan if you’re selling and building at the same time.",
  "A network and process to help your sale go smoothly.",
  "A single point of contact for your move and your new build.",
];

export default function SellYourHomePage() {
  return (
    <>
      <Hero
        image={hero.sellYourHome}
        alt="Sell your home in the Greater Seattle Area"
        eyebrow="Sell Your Home"
        title="Considering Selling Your Home?"
        subtitle="Professional guidance for your next move in the Greater Seattle Area."
        primary={{ label: "Discuss Selling Your Home", href: "/contact" }}
        height="h-[62vh] min-h-[420px]"
        focus="center 35%"
      />

      <section className="py-20 md:py-24">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="text-navy/75 leading-relaxed">
              Many of our custom home clients are also selling their current home. We can provide
              professional guidance on selling — whether you’re downsizing, upsizing, or building new with
              JT Homes.
            </p>
          </Reveal>
          <Reveal className="mt-10">
            <h2 className="font-serif text-2xl text-navy mb-4">How We Can Help</h2>
            <ul className="space-y-3 text-navy/80">
              {help.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <span className="text-gold mt-1">—</span><span>{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="mt-10">
            <h2 className="font-serif text-2xl text-navy mb-3">Selling and Building Together</h2>
            <p className="text-navy/75 leading-relaxed">
              Selling your home and building a custom one don’t have to be two stressful, disconnected
              projects. We can help sequence the timing so you’re never caught between homes.
            </p>
          </Reveal>
          <Reveal className="mt-10 border-t border-navy/10 pt-6">
            <p className="text-sm text-navy/55 leading-relaxed">
              Real estate services, where applicable, are provided through the appropriate licensed
              brokerage. Required disclosures will be provided before any real estate transaction. For
              land or real estate inquiries, call {site.phones.land.display}.
            </p>
          </Reveal>
        </Container>
      </section>

      <CTABand image={hero.ctaBand} title="Let’s talk about your move." />
    </>
  );
}
