import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
const routes = ["","/school","/home-learning","/games","/projects","/agents","/agents/miro","/agents/kyla","/agents/amira","/agents/neo","/agents/nyles","/agents/kai","/how-flowst-adapts","/blog","/updates","/about","/partnerships","/support/faq","/support/contact","/support/request-feature","/privacy","/terms","/demo-access"];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map((route) => ({ url: `${SITE_URL}${route}`, changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : .7 })); }

