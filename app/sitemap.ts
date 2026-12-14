import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: `${site.url}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/llms.txt`, changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${site.url}/profile.json`, changeFrequency: "monthly" as const, priority: 0.3 },
    {
      url: `${site.url}/ajay-piparva-resume.pdf`,
      changeFrequency: "yearly" as const,
      priority: 0.4,
    },
  ];
}
