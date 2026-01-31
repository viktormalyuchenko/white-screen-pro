import { COLOR_SCREENS } from "@/lib/colors";
import { notFound } from "next/navigation";
import { CATEGORIES } from "@/lib/colors";
import ToolContent from "./ToolContent";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

// 1. Генерация путей для статики (SSG)
export async function generateStaticParams() {
  const allSlugs = Object.values(CATEGORIES).flat(); // Это автоматически соберет все slug из всех категорий
  const locales = ["en", "ru", "es"];

  return locales.flatMap((locale) =>
    allSlugs.map((slug) => ({
      locale,
      slug,
    })),
  );
}

// 2. Генерация метатегов (SEO)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params;

  const allAllowedSlugs = Object.values(CATEGORIES).flat();

  if (!allAllowedSlugs.includes(slug)) {
    return { title: "404 - Page Not Found" };
  }

  const t = await getTranslations({ locale });

  const titleKey = `Seo.titles.${slug}`;
  const pageTitle = t.has(titleKey)
    ? t(titleKey)
    : `${t(`Tools.${slug}`)} | Screen.Viktoor`;

  const descSpecificKey = `Seo.descriptions.${slug}`;
  const descAltKey = `Seo.${slug}.text`;

  let pageDesc = t("Seo.defaultText");
  if (t.has(descSpecificKey)) {
    pageDesc = t(descSpecificKey);
  } else if (t.has(descAltKey)) {
    pageDesc = t(descAltKey);
  }

  return {
    metadataBase: new URL("https://screen.viktoor.ru"),

    title: pageTitle,
    description: pageDesc,
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      images: [`/previews/${slug}.png`],
      type: "website",
    },
    alternates: {
      languages: {
        ru: `/ru/${slug}`,
        en: `/en/${slug}`,
        es: `/es/${slug}`,
      },
    },
    verification: {
      google: "Ihz5Cd5vkNkVuh36pZjbyhECtbKBY5oZu7pMs4t5kXU",
      yandex: "637199ed14533600",
    },
  };
}

// 3. Сама страница (Server Component)
export default async function Page({ params }: Props) {
  const { slug, locale } = await params;

  const allAllowedSlugs = Object.values(CATEGORIES).flat();

  // ПРОВЕРКА: Если введённого slug нет в списке — показываем 404
  if (!allAllowedSlugs.includes(slug)) {
    notFound();
  }

  return <ToolContent slug={slug} locale={locale} />;
}
