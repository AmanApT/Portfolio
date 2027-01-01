import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE.url }, ...PROJECTS.map(({ slug }) => ({ url: `${SITE.url}/project/${slug}` }))];
}
