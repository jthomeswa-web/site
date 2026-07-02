import Container from "@/components/Container";
import { site } from "@/lib/site";

export const metadata = {
  title: "Terms",
  description: "Terms of use for the JT Homes website, including real estate disclosure.",
};

export default function TermsPage() {
  return (
    <>
      <div className="bg-navy pt-32 pb-12">
        <Container>
          <p className="eyebrow mb-2 text-gold-soft">Legal</p>
          <h1 className="font-serif text-4xl text-white">Terms</h1>
        </Container>
      </div>
      <section className="py-14">
        <Container className="max-w-3xl space-y-5 text-navy/75 leading-relaxed">
          <p><em>This is a starting template — please have it reviewed before launch.</em></p>
          <p>
            By using this website you agree to these terms. Content on this site is provided for general
            information about {site.name} ({site.legalName}) and is not a contract or an offer.
          </p>
          <h2 className="font-serif text-2xl text-navy pt-2">Estimates &amp; Information</h2>
          <p>
            Project details, timelines, and budgets described on this site are illustrative. Final scope,
            pricing, and schedules are defined in a signed agreement. Permit approvals are determined by
            local jurisdictions.
          </p>
          <h2 className="font-serif text-2xl text-navy pt-2">Real Estate Disclosure</h2>
          <p>
            Real estate services, where applicable, are provided through the appropriate licensed
            brokerage. Required disclosures will be provided before any real estate transaction.
          </p>
          <h2 className="font-serif text-2xl text-navy pt-2">Contact</h2>
          <p>Questions? Email {site.email}.</p>
        </Container>
      </section>
    </>
  );
}
