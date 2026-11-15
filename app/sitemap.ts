import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";
const routes = [
  "",
  "/school",
  "/home-learning",
  "/games",
  "/projects",
  "/airs",
  "/agents",
  "/agents/misu",
  "/agents/kyla",
  "/agents/amina",
  "/agents/neo",
  "/agents/nyles",
  "/agents/kai",
  "/how-flowst-adapts",
  "/blog",
  "/articles",
  ...ARTICLES.map(({ slug }) => `/articles/${slug}`),
  "/updates",
  "/about",
  "/partnerships",
  "/support/faq",
  "/support/contact",
  "/support/request-feature",
  "/privacy",
  "/terms",
  "/sitemap",
];
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
