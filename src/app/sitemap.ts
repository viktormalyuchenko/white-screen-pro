import { MetadataRoute } from "next";
import { COLOR_SCREENS } from "@/lib/colors";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://screen.viktoor.ru";
  const locales = ["ru", "en", "es"];
  const otherSlugs = [
    "matrix",
    "broken-screen",
    "dvd",
    "hacker-typer",
    "insects",
    "windows-update",
    "white-noise",
    "bsod",
    "flip-clock",
  ];
  const colorSlugs = Object.keys(COLOR_SCREENS);
  const allSlugs = [...colorSlugs, ...otherSlugs];

  const routes = locales.flatMap((locale) =>
    allSlugs.map((slug) => ({
      url: `${baseUrl}/${locale}/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  );

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...routes,
  ];
}
