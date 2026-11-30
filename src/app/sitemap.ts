import type { MetadataRoute } from "next";
import { content } from "@/data/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/affiliations", "/experience", "/hackathons", "/projects"];
  const projects = content.projects.map((project) => `/projects/${project.id}`);
  return [...pages, ...projects].map((path) => ({ url: `${SITE_URL}${path}` }));
}
