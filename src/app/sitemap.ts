import type { MetadataRoute } from "next";
import { restaurant } from "@/lib/restaurant";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: restaurant.domain,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${restaurant.domain}/gizlilik`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
