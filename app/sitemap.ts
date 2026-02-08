import type { MetadataRoute } from "next";

const routes = ["", "/about", "/hotel-lodging", "/dining", "/events", "/reviews", "/contact", "/reserve"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://dcalabashhotel.com${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
