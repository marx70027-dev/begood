import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://begoodfasade.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/fasade-zagreb", "/moleraj-zagreb", "/keramicarski-radovi-zagreb", "/uredenje-kupaonice-zagreb", "/dekorativna-zbuka-zagreb", "/lijepljenje-plocica-preko-stare-podloge", "/cjenik", "/faq", "/galerija", "/impresum", "/privatnost"];
  return routes.map((route) => ({
    url: `${BASE_URL}${route}/`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
