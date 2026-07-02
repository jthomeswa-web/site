import Link from "next/link";
import Wordmark from "./Wordmark";
import Container from "./Container";
import { site, footerLinks } from "@/lib/site";

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-deep text-white/80">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Wordmark light className="h-20 w-auto" />
            <p className="mt-4 text-sm text-white/60 max-w-xs">
              Luxury custom homes across the {site.area}. Built to last.
            </p>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="JT Homes on Instagram"
              className="mt-5 inline-flex items-center gap-2 text-white/70 hover:text-gold transition-colors"
            >
              <InstagramIcon />
              <span className="text-sm">@jthomeswa</span>
            </a>
          </div>

          {/* Contact */}
          <div>
            <h3 className="eyebrow mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a>
              </li>
              <li className="pt-2 text-white/55 text-xs uppercase tracking-wide">{site.phones.primary.label}</li>
              <li>
                <a href={`tel:${site.phones.primary.tel}`} className="hover:text-gold">{site.phones.primary.display}</a>
              </li>
              <li className="pt-2 text-white/55 text-xs uppercase tracking-wide">{site.phones.land.label}</li>
              <li>
                <a href={`tel:${site.phones.land.tel}`} className="hover:text-gold">{site.phones.land.display}</a>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="eyebrow mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-gold">{l.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="hover:text-gold">Schedule Free Consultation</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/45 space-y-2">
          <p>
            Real estate services, where applicable, are provided through the appropriate licensed
            brokerage. Required disclosures will be provided before any real estate transaction.
          </p>
          <p>© {year} {site.legalName}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
