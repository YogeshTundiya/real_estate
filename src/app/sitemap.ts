import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://eternalrealty.in";
  const routes = [
    "",
    "/how-we-work",
    "/projects",
    "/projects/prayag-elysium",
    "/residential",
    "/commercial",
    "/about",
    "/contact",
    "/schedule-visit",
    "/floor-plans",
    "/gallery",
    "/location",
    "/matchmaker",
    "/privacy-policy",
  ];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority:
      route === "" ? 1 : route === "/projects/prayag-elysium" ? 0.95 : 0.8,
  }));
}
