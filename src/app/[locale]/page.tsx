import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { CATEGORIES, COLOR_SCREENS } from "@/lib/colors";
import HomeClient from "./HomeClient"; // Импортируем клиентскую часть

interface Props {
  params: Promise<{ locale: string }>;
}

// 1. СЕРВЕРНАЯ ЧАСТЬ: Мета-теги для Google/Yandex
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Index" });

  return {
    title: `Screen.Viktoor — ${t("heroTitle")}`,
    description: t("heroSubtitle"),
    alternates: {
      canonical: `https://screen.viktoor.ru/${locale}`,
    },
  };
}

// 2. СЕРВЕРНЫЙ КОМПОНЕНТ (Entry Point)
export default async function Page({ params }: Props) {
  return <HomeClient params={params} />;
}
