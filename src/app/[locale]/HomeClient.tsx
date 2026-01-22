"use client";

import { use } from "react";
import { useTranslations } from "next-intl";
import Header from "@/components/Header";
import { Link } from "@/i18n/routing";
import { CATEGORIES, COLOR_SCREENS } from "@/lib/colors";
import {
  Maximize2,
  Zap,
  ShieldCheck,
  Monitor,
  ChevronRight,
  Sparkles,
} from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default function HomeClient(props: PageProps) {
  // Разворачиваем параметры для Next.js 15
  const params = use(props.params);
  const locale = params.locale;
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-[#F9F9FE] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Header />

      <main className="pt-32 pb-20 px-6 max-w-[1400px] mx-auto">
        {/* 1. HERO SECTION — Заголовок и главные кнопки */}
        <section className="text-center mb-28 space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em] animate-fade-in">
            <Sparkles size={14} className="animate-pulse" />
            Ultimate Screen Toolkit
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-[100px] font-[1000] tracking-[-0.04em] text-slate-900 leading-[0.85]">
            {t("Index.heroTitle")
              .split(" ")
              .map((word, i) => (
                <span key={i} className={i === 1 ? "text-blue-600" : ""}>
                  {word}{" "}
                </span>
              ))}
          </h1>

          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
            {t("Index.heroSubtitle")}
          </p>

          <div className="flex flex-wrap justify-center gap-5 pt-6">
            <Link
              href="/white-screen"
              className="px-10 py-6 bg-slate-900 text-white font-bold rounded-[2.5rem] hover:bg-blue-600 transition-all shadow-2xl shadow-slate-200 hover:-translate-y-1 flex items-center gap-3 active:scale-95"
            >
              <Maximize2 size={20} />
              {t("Index.startWhite")}
            </Link>
            <Link
              href="/black-screen"
              className="px-10 py-6 bg-white text-slate-900 font-bold rounded-[2.5rem] border border-slate-200 hover:border-slate-900 transition-all shadow-xl shadow-slate-50 hover:-translate-y-1 flex items-center gap-2 active:scale-95"
            >
              {t("Index.startBlack")}
            </Link>
          </div>
        </section>

        {/* 2. QUICK PALETTE — Быстрый выбор цвета (Сплошные цвета) */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
              {t("Index.paletteTitle")}
            </h2>
            <div className="h-px flex-1 bg-slate-100" />
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-6">
            {CATEGORIES.colors.map((slug) => (
              <Link
                key={slug}
                href={`/${slug}`}
                className="group space-y-3 block"
              >
                <div
                  className="aspect-square rounded-[2.5rem] border-[6px] border-white shadow-lg transition-all group-hover:scale-105 group-hover:shadow-2xl"
                  style={{
                    backgroundColor:
                      COLOR_SCREENS[slug as keyof typeof COLOR_SCREENS]?.hex ||
                      "#fff",
                  }}
                />
                <span className="text-[10px] font-black uppercase text-center block text-slate-400 group-hover:text-blue-600 transition-colors tracking-tighter">
                  {t.has(`Tools.${slug}`)
                    ? t(`Tools.${slug}`)
                    : slug.replace("-screen", "")}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. CATEGORIES SHOWCASE — Розыгрыши, Обновления, Заставки */}
        <div className="space-y-40">
          {Object.entries(CATEGORIES).map(([catKey, items]) => {
            if (catKey === "colors") return null;

            return (
              <section key={catKey} className="relative">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-slate-100 pb-10">
                  <div className="space-y-2">
                    <div className="text-blue-600 font-black text-[10px] uppercase tracking-[0.3em]">
                      {t("Index.categoryLabel")}
                    </div>
                    <h2 className="text-4xl md:text-5xl font-[1000] text-slate-900 uppercase tracking-tighter">
                      {t(`Navigation.${catKey}`)}
                    </h2>
                  </div>
                  <div className="px-4 py-2 bg-slate-50 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest border border-slate-100">
                    {items.length} {locale === "ru" ? "инструмента" : "tools"}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {items.map((slug) => (
                    <Link
                      key={slug}
                      href={`/${slug}`}
                      className="group relative bg-white rounded-[3.5rem] p-5 border border-slate-100 shadow-sm hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2"
                    >
                      <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-8 bg-slate-50 border border-slate-50 shadow-inner">
                        <img
                          src={`/previews/${slug}.png`}
                          alt={
                            t.has(`Tools.${slug}`) ? t(`Tools.${slug}`) : slug
                          }
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          onError={(e) => {
                            (e.target as any).src =
                              "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iMzAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjQwIiBoZWldodD0iMzAiIGZpbGw9IiNlMmU4ZjAiLz48L3N2Zz4=";
                          }}
                        />
                        <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors duration-500" />
                      </div>

                      <div className="px-4 pb-4 flex items-center justify-between">
                        <div>
                          <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight leading-none">
                            {t.has(`Tools.${slug}`)
                              ? t(`Tools.${slug}`)
                              : slug.replace(/-/g, " ")}
                          </h3>
                          <div className="flex items-center gap-2 mt-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              {t("Index.readyLabel")}
                            </span>
                          </div>
                        </div>
                        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                          <ChevronRight size={24} />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* 4. SEO & FEATURES BLOCK */}
        <section className="mt-48 pt-24 border-t border-slate-100">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-[1000] tracking-tight text-center mb-16 text-slate-900">
              {t("Index.seoTitle")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
              <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
                <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center">
                  <Monitor size={28} />
                </div>
                <h3 className="text-2xl font-black tracking-tight leading-tight">
                  {t("Index.seoSection.monitorTitle")}
                </h3>
                <p className="text-slate-500 leading-relaxed font-medium">
                  {t("Index.seoSection.monitorText")}
                </p>
              </div>

              <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
                <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
                  <ShieldCheck size={28} />
                </div>
                <h3 className="text-2xl font-black tracking-tight leading-tight">
                  {t("Index.seoSection.privacyTitle")}
                </h3>
                <p className="text-slate-500 leading-relaxed font-medium">
                  {t("Index.seoSection.privacyText")}
                </p>
              </div>
            </div>

            {/* FAQ SECTION */}
            <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm">
              <h3 className="text-2xl font-black mb-10 text-center text-slate-300 font-mono tracking-tighter uppercase">
                {t("Index.faqTitle")}
              </h3>
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="font-bold text-lg text-slate-800">
                    {t("Index.faq.downloadQ")}
                  </div>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    {t("Index.faq.downloadA")}
                  </p>
                </div>
                <div className="h-px bg-slate-50" />
                <div className="space-y-3">
                  <div className="font-bold text-lg text-slate-800">
                    {t("Index.faq.resQ")}
                  </div>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    {t("Index.faq.resA")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
