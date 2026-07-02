import { site, serviceAreas } from "@/lib/site";

// Site-wide LocalBusiness JSON-LD (rendered once in the root layout).
export default function Schema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/jt-homes-logo.png`,
    image: `${site.url}/jt-homes-logo.png`,
    email: site.email,
    telephone: site.phones.primary.tel,
    slogan: site.tagline,
    sameAs: [site.instagram],
    areaServed: serviceAreas,
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      addressRegion: "WA",
      addressLocality: "Greater Seattle Area",
      addressCountry: "US",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
