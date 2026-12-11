import { pageTitle, site } from "@/data/site";

export function seoHead(title: string | undefined, description: string) {
  const full = pageTitle(title);
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { name: "author", content: site.legalName },
      { name: "robots", content: "index, follow" },
      { name: "theme-color", content: "#060606" },
      { name: "apple-mobile-web-app-title", content: site.brand },
    ],
  };
}
