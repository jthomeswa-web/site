import Hero from "@/components/Hero";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ConsultationForm from "@/components/ConsultationForm";
import { hero } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata = {
  title: "Schedule a Free Consultation | Contact",
  description:
    "Ready to build? Schedule a free consultation with JT Homes, a luxury custom home builder serving the Greater Seattle Area.",
};

export default function ContactPage() {
  return (
    <>
      <Hero
        image={hero.contact}
        alt="Schedule a free consultation with JT Homes"
        eyebrow="Free Consultation"
        title="Let’s Build Something Extraordinary"
        subtitle="Wherever you are in the process — from finished plans to nothing more than a vision — we’ll help guide you from concept to completion."
        height="h-[58vh] min-h-[400px]"
        focus="center 75%"
      />

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <p className="eyebrow mb-3">Schedule Your Free Consultation</p>
              <h2 className="font-serif text-3xl text-navy mb-6">Tell us about your project</h2>
              <ConsultationForm />
            </Reveal>

            <Reveal delay={120}>
              <div className="bg-beige/60 p-8">
                <h3 className="font-serif text-2xl text-navy">Contact Details</h3>
                <p className="mt-4 text-sm text-navy/70">Email</p>
                <a href={`mailto:${site.email}`} className="text-navy hover:text-gold">{site.email}</a>

                <p className="mt-5 text-sm text-navy/70">{site.phones.primary.label}</p>
                <a href={`tel:${site.phones.primary.tel}`} className="text-navy hover:text-gold">{site.phones.primary.display}</a>

                <p className="mt-5 text-sm text-navy/70">{site.phones.land.label}</p>
                <a href={`tel:${site.phones.land.tel}`} className="text-navy hover:text-gold">{site.phones.land.display}</a>

                <p className="mt-5 text-sm text-navy/70">Service Area</p>
                <p className="text-navy">{site.area}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
