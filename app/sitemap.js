import { site } from "@/lib/site";

export default function sitemap() {
  const base = site.url;
  const routes = [
    "",
    "/custom-homes",
    "/previous-projects",
    "/sell-your-home",
    "/about",
    "/contact",
    "/we-buy-land",
    "/areas-we-serve",
    "/privacy",
    "/terms",
  ];
  const now = new Date();
  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
