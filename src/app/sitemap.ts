import type { MetadataRoute } from "next";
import { dishes } from "@/content/dishes";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = nav.map((n) => n.href).filter((href) => !href.includes("#"));
  return ["", ...pages, "/order", ...dishes.map((d) => `/menu/${d.slug}`)].map(
    (path) => ({ url: `${site.url}${path}` }),
  );
}
