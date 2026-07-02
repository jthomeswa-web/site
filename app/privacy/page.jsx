import Container from "@/components/Container";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How JT Homes collects and uses information submitted through this website.",
};

export default function PrivacyPage() {
  return (
    <>
      <div className="bg-navy pt-32 pb-12">
        <Container>
          <p className="eyebrow mb-2 text-gold-soft">Legal</p>
          <h1 className="font-serif text-4xl text-white">Privacy Policy</h1>
        </Container>
      </div>
      <section className="py-14">
        <Container className="max-w-3xl space-y-5 text-navy/75 leading-relaxed">
          <p><em>This is a starting template — please have it reviewed before launch.</em></p>
          <p>
            JT Homes ({site.legalName}) respects your privacy. This page explains what we collect through
            this website and how we use it.
          </p>
          <h2 className="font-serif text-2xl text-navy pt-2">Information We Collect</h2>
          <p>
            When you submit our consultation form, we collect the details you provide — your name, phone
            number, email, service needed, city/property location, and your message, plus any optional
            budget or timeline. We may also collect basic, anonymous analytics about site usage.
          </p>
          <h2 className="font-serif text-2xl text-navy pt-2">How We Use It</h2>
          <p>
            We use your information solely to respond to your inquiry and discuss your project. We do not
            sell your information. Form submissions are delivered to {site.email}.
          </p>
          <h2 className="font-serif text-2xl text-navy pt-2">Analytics &amp; Cookies</h2>
          <p>
            We may use privacy-respecting analytics to understand site traffic. You can control cookies
            through your browser settings.
          </p>
          <h2 className="font-serif text-2xl text-navy pt-2">Contact</h2>
          <p>Questions about this policy? Email {site.email}.</p>
        </Container>
      </section>
    </>
  );
}
