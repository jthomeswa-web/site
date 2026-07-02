import "./globals.css";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Schema from "@/components/Schema";
import { site } from "@/lib/site";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "JT Homes | Luxury Custom Home Builder — Greater Seattle Area",
    template: "%s | JT Homes",
  },
  description:
    "JT Homes builds luxury custom homes across the Greater Seattle Area. 20+ years of family craftsmanship. Built to Last. Schedule a free consultation.",
  openGraph: {
    title: "JT Homes | Luxury Custom Home Builder — Greater Seattle Area",
    description:
      "Luxury custom homes across the Greater Seattle Area. 20+ years of family craftsmanship. Built to Last.",
    url: site.url,
    siteName: "JT Homes",
    type: "website",
    images: ["/jt-homes-logo.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Schema />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
