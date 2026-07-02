import Link from "next/link";
import Container from "@/components/Container";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <div className="bg-navy min-h-[70vh] flex items-center">
      <Container className="text-center text-white">
        <p className="eyebrow mb-3 text-gold-soft">404</p>
        <h1 className="font-serif text-4xl md:text-5xl">This page couldn’t be found.</h1>
        <p className="mt-4 text-white/70">Let’s get you back home.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-gold">Back to Home</Link>
          <Link href="/contact" className="btn-outline">Schedule Free Consultation</Link>
        </div>
      </Container>
    </div>
  );
}
