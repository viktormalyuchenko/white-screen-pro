import { COLOR_SCREENS } from "@/lib/colors";
import { CATEGORIES } from "@/lib/colors";
import ToolContent from "./ToolContent";
import { Metadata } from "next";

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

  const titles: Record<string, any> = {
    ru: {
      "white-screen": "Белый экран онлайн",
      matrix: "Эффект Матрицы",
      dvd: "Летающий DVD",
      "hacker-typer": "Типограф Хакера",
      insects: "Насекомые",
      "windows-11-update": "Симулятор обновления Windows 11 онлайн",
      "windows-10-update": "Симулятор обновления Windows 10 онлайн",
      "macos-update": "Экран обновления macOS онлайн",
      "ubuntu-update": "Симулятор обновления Ubuntu",
      "white-noise": "Белый шум",
    },
    en: {
      "white-screen": "White Screen Online",
      matrix: "Matrix Rain Effect",
      dvd: "DVD Bouncing Logo",
      "hacker-typer": "Hacker Typer",
      insects: "Insects",
      "windows-update": "Windows Update",
      "white-noise": "White Noise",
      "windows-11-update": "Fake Windows 11 Update Screen",
      "windows-10-update": "Fake Windows 10 Update Screen",
      "macos-update": "Fake macOS Update Screen",
      "ubuntu-update": "Fake Ubuntu Update Screen",
    },
    es: {
      "white-screen": "Pantalla Blanca en Línea",
      matrix: "Efecto Lluvia de Matrix",
      dvd: "Logo DVD Rebotando",
      "hacker-typer": "Escritor Hacker",
      insects: "Insectos",
      "windows-update": "Actualización de Windows",
      "white-noise": "Ruido Blanco",
      "windows-11-update": "Simulador de Actualización de Windows 11",
      "windows-10-update": "Simulador de Actualización de Windows 10",
      "macos-update": "Simulador de Actualización de macOS",
      "ubuntu-update": "Simulador de Actualización de Ubuntu",
    },
  };

  return {
    title: titles[locale]?.[slug] || `${slug} - Screen Tool`,
    description: `Professional full-screen utility for ${slug}. Free, no registration.`,
  };
}

// 3. Сама страница (Server Component)
export default async function Page({ params }: Props) {
  const { slug, locale } = await params;

  return <ToolContent slug={slug} locale={locale} />;
}
