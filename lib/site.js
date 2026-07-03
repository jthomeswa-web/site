// Central site configuration — edit values here once and they update everywhere.

// Rendered height (px) of the fixed header — Wordmark (h-14 = 56px) + py-4
// (16px top/bottom). Shared by Nav (to size itself) and Hero (so hero images
// start below the header instead of hiding behind it). Keep these in sync if
// the header's vertical padding or logo size ever changes.
export const HEADER_HEIGHT = 88;

export const site = {
  name: "JT Homes",
  legalName: "JT Custom Homes LLC",
  tagline: "Built to Last",
  email: "jthomeswa@gmail.com",
  url: "https://www.jthomeswa.com", // update once the domain is connected
  instagram: "https://www.instagram.com/jthomeswa",
  area: "Greater Seattle Area",
  phones: {
    // Primary line shown in the header and used for schema/GBP.
    primary: { label: "Custom Homes / Remodeling", display: "(206) 902-0708", tel: "+12069020708" },
    land: { label: "Land / Real Estate Inquiries", display: "(206) 480-9395", tel: "+12064809395" },
  },
};

// Main navigation (top bar)
export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Custom Homes", href: "/custom-homes" },
  { label: "Previous Projects", href: "/previous-projects" },
  { label: "Sell Your Home", href: "/sell-your-home" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Footer-only links
export const footerLinks = [
  { label: "We Buy Land", href: "/we-buy-land" },
  { label: "Areas We Serve", href: "/areas-we-serve" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export const serviceAreas = [
  "Seattle",
  "Bellevue",
  "Mercer Island",
  "Kirkland",
  "Sammamish",
  "Issaquah",
  "Newcastle",
  "Redmond",
  "Renton",
  "Kent",
];

// Service Needed dropdown options for the consultation form
export const serviceOptions = [
  "Build a Custom Home",
  "Remodel / Renovation",
  "Sell My Home or Land",
  "General Question",
];

export const CONSULT_SUCCESS =
  "Thank you — we received your request and will be in touch shortly.";
