"use client";
import { useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import ScreenWrapper from "@/components/ScreenWrapper";
import CustomColorPicker from "@/components/CustomColorPicker";
import { Maximize2, Download, ChevronRight, Monitor } from "lucide-react";
import { Link } from "@/i18n/routing";
import { COLOR_SCREENS, CATEGORIES } from "@/lib/colors";
import { useTranslations } from "next-intl";

// Эффекты
import MatrixRain from "@/components/effects/MatrixRain";
import BrokenScreen from "@/components/effects/BrokenScreen";
import DvdLogo from "@/components/effects/DvdLogo";
import HackerTyper from "@/components/effects/HackerTyper";
import Insects from "@/components/effects/Insects";
import SystemUpdate from "@/components/effects/SystemUpdate";
import WhiteNoise from "@/components/effects/WhiteNoise";
import Bsod from "@/components/effects/Bsod";
import ClockScreen from "@/components/effects/ClockScreen";
import VirusScreen from "@/components/effects/VirusScreen";

const PreviewWrapper = ({ children }: { children: React.ReactNode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        setScale(containerWidth / 1920);
      }
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative overflow-hidden bg-black rounded-[2rem]"
    >
      <div
        style={{
          width: "1920px",
          height: "1080px",
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        className="absolute top-0 left-0"
      >
        {children}
      </div>
    </div>
  );
};

// --- ВСПОМОГАТЕЛЬНЫЕ КОМПОНЕНТЫ ---

const HowToSection = ({ slug, t }: { slug: string; t: any }) => (
  <section className="mt-24 border-t border-slate-100 pt-20">
    <h2 className="text-3xl font-black mb-12 text-center text-slate-800">
      {t("Seo.howToTitle")}
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[1, 2, 3].map((i) => {
        const useCaseKey = `Seo.${slug}.useCase${i}`;
        const useCaseTitle = t.has(useCaseKey) ? t(useCaseKey) : `Step ${i}`;

        return (
          <div
            key={i}
            className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all"
          >
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-black text-2xl mb-8">
              {i}
            </div>
            <h3 className="text-xl font-extrabold mb-4 text-slate-800">
              {useCaseTitle}
            </h3>
            <p className="text-slate-500 leading-relaxed text-sm">
              {t("Seo.stepDescription")}
            </p>
          </div>
        );
      })}
    </div>
  </section>
);

const AllToolsGrid = ({
  currentSlug,
  currentCat,
  t,
}: {
  currentSlug: string;
  currentCat: string;
  t: any;
}) => {
  return (
    <section className="mt-32 pb-20 space-y-20">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">
          {t("ToolPage.exploreTitle")}
        </h2>
        <p className="text-slate-500 max-w-xl mx-auto italic">
          {t("ToolPage.exploreSubtitle")}
        </p>
      </div>

      {Object.entries(CATEGORIES).map(([catKey, items]) => {
        // Исключаем текущую категорию из нижнего списка
        if (catKey === currentCat) return null;

        return (
          <div key={catKey} className="space-y-8">
            <div className="flex items-center gap-4 px-2">
              <h3 className="text-xl font-black uppercase tracking-widest text-slate-800 whitespace-nowrap">
                {t.has(`Navigation.${catKey}`)
                  ? t(`Navigation.${catKey}`)
                  : catKey}
              </h3>
              <div className="h-px w-full bg-slate-100" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {items.map((item) => {
                const isColor = item in COLOR_SCREENS;
                return (
                  <Link
                    key={item}
                    href={`/${item}`}
                    className="group flex flex-col gap-4"
                  >
                    <div className="relative aspect-[16/11] rounded-[2.5rem] border-4 border-white shadow-sm overflow-hidden group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500">
                      {isColor ? (
                        <div
                          className="w-full h-full"
                          style={{
                            backgroundColor:
                              COLOR_SCREENS[item as keyof typeof COLOR_SCREENS]
                                .hex,
                          }}
                        />
                      ) : (
                        <img
                          src={`/previews/${item}.png`}
                          alt={item}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display =
                              "none";
                          }}
                        />
                      )}
                    </div>
                    <div className="space-y-1 px-4">
                      <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors block leading-tight">
                        {t.has(`Tools.${item}`)
                          ? t(`Tools.${item}`)
                          : item.replace(/-/g, " ")}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default function ToolContent({
  slug,
  locale,
}: {
  slug: string;
  locale: string;
}) {
  const t = useTranslations();
  const [isFullscreen, setIsFullscreen] = useState(false);

  // --- 1. ОПРЕДЕЛЕНИЕ КАТЕГОРИИ И ДАННЫХ ---
  const colorData = COLOR_SCREENS[slug as keyof typeof COLOR_SCREENS];
  const currentCat = (Object.keys(CATEGORIES).find((key) =>
    CATEGORIES[key as keyof typeof CATEGORIES].includes(slug),
  ) || "colors") as keyof typeof CATEGORIES;

  // --- 2. СОСТОЯНИЯ (STATES) ---
  const [bgColor, setBgColor] = useState(colorData?.hex || "#ffffff");
  const [effectColor, setEffectColor] = useState("#15ff00");
  const [res, setRes] = useState("1080p");
  const [speed, setSpeed] = useState(3);
  const [progress, setProgress] = useState(0);
  const [brokenType, setBrokenType] = useState("glass-1");
  const [brokenIntensity, setBrokenIntensity] = useState(0.5);
  const [hackerLang, setHackerLang] = useState("js");
  const [hackerSpeed, setHackerSpeed] = useState(4);
  const [autoScroll, setAutoScroll] = useState(true);
  const [fontSize, setFontSize] = useState(14);
  const [hackerColor, setHackerColor] = useState("#4AF626");
  const [insectsCount, setInsectsCount] = useState(15);
  const [bsodType, setBsodType] = useState("win11");
  const [bsodProgress, setBsodProgress] = useState(0);
  const [noiseOpacity, setNoiseOpacity] = useState(0.6);
  const [dvdSpeed, setDvdSpeed] = useState(3);
  const [dvdSize, setDvdSize] = useState(200);
  const [showSeconds, setShowSeconds] = useState(true);
  const [is24h, setIs24h] = useState(true);
  const [updateDuration, setUpdateDuration] = useState(0);

  // СИНХРОНИЗАЦИЯ ЦВЕТА ПРИ СМЕНЕ SLUG (Исправляет белый цвет в превью)
  useEffect(() => {
    if (colorData) setBgColor(colorData.hex);
  }, [slug, colorData]);

  // Названия и SEO тексты
  const toolName = t.has(`Tools.${slug}`)
    ? t(`Tools.${slug}`)
    : slug.replace(/-/g, " ");
  const seoDescription = t.has(`Seo.${slug}.text`)
    ? t(`Seo.${slug}.text`)
    : t("Seo.defaultText");

  const handleEnterFullscreen = () => {
    document.documentElement
      .requestFullscreen()
      .then(() => setIsFullscreen(true));
  };

  const renderTool = () => {
    switch (slug) {
      case "matrix":
        return <MatrixRain color={effectColor} speed={speed / 2} />;
      case "broken-screen":
        return <BrokenScreen type={brokenType} intensity={brokenIntensity} />;
      case "dvd":
        return <DvdLogo speed={dvdSpeed} size={dvdSize} />;
      case "hacker-typer":
        return (
          <HackerTyper
            color={hackerColor}
            speed={hackerSpeed}
            fontSize={fontSize}
            autoScroll={autoScroll}
            language={hackerLang}
          />
        );
      case "insects":
        return (
          <div className="w-full h-full" style={{ backgroundColor: bgColor }}>
            <Insects count={insectsCount} />
          </div>
        );
      case "windows-11-update":
      case "windows-10-update":
      case "macos-update":
      case "ubuntu-update":
        return (
          <SystemUpdate
            type={slug}
            initialProgress={progress}
            speed={updateDuration}
            locale={locale}
          />
        );
      case "white-noise":
        return <WhiteNoise opacity={noiseOpacity} />;
      case "bsod":
        return <Bsod type={bsodType} progress={bsodProgress} locale={locale} />;
      case "clock":
        return (
          <ClockScreen
            color={effectColor}
            showSeconds={showSeconds}
            is24h={is24h}
          />
        );
      case "virus":
        return <VirusScreen />;
      default:
        return (
          <div
            className="w-full h-full transition-colors duration-300"
            style={{ backgroundColor: bgColor }}
          />
        );
    }
  };

  const downloadImage = () => {
    const resolutions: Record<string, { w: number; h: number }> = {
      "1080p": { w: 1920, h: 1080 },
      "2k": { w: 2560, h: 1440 },
      "4k": { w: 3840, h: 2160 },
    };
    const { w, h } = resolutions[res] || resolutions["1080p"];
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, w, h);
      const link = document.createElement("a");
      link.download = `${slug}-${res}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
  };

  if (isFullscreen)
    return (
      <ScreenWrapper onExit={() => setIsFullscreen(false)}>
        {renderTool()}
      </ScreenWrapper>
    );

  return (
    <div className="min-h-screen bg-[#F9F9FE] text-slate-900 pb-20">
      <Header />
      <main className="pt-28 max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-extrabold text-center mb-12 text-[#1E293B] capitalize">
          {toolName}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* --- САЙДБАР --- */}
          <div className="lg:col-span-2 hidden lg:block">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 px-3">
              {currentCat === "colors"
                ? t("ToolPage.sidebarPalette")
                : t("ToolPage.sidebarSimilar")}
            </h3>
            <div className="space-y-1">
              {CATEGORIES[currentCat].map((item) => (
                <Link
                  key={item}
                  href={`/${item}`}
                  className={`flex items-center gap-3 p-2 rounded-2xl transition-all group ${slug === item ? "bg-white shadow-md text-blue-600 ring-1 ring-slate-100" : "hover:bg-white/60 text-slate-500"}`}
                >
                  <div className="relative w-12 h-10 rounded-xl overflow-hidden bg-slate-200 shrink-0">
                    {item in COLOR_SCREENS ? (
                      <div
                        className="w-full h-full"
                        style={{
                          backgroundColor:
                            COLOR_SCREENS[item as keyof typeof COLOR_SCREENS]
                              .hex,
                        }}
                      />
                    ) : (
                      <img
                        src={`/previews/${item}.png`}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <span className="text-xs font-bold truncate pr-2">
                    {t.has(`Tools.${item}`)
                      ? t(`Tools.${item}`)
                      : item.replace(/-/g, " ")}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* --- ПРЕВЬЮ --- */}
          <div className="lg:col-span-7">
            <div className="relative aspect-video bg-white rounded-[2.5rem] shadow-2xl shadow-blue-100/50 border-8 border-white overflow-hidden group">
              <div className="w-full h-full pointer-events-none">
                <PreviewWrapper>{renderTool()}</PreviewWrapper>
              </div>
              <button
                onClick={handleEnterFullscreen}
                className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/5 transition-all"
              >
                <div className="bg-white px-8 py-4 rounded-2xl flex items-center gap-3 font-bold shadow-2xl opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all text-lg">
                  <Maximize2 size={24} className="text-blue-600" />
                  {t("ToolPage.fullscreenBtn")}
                </div>
              </button>
            </div>
          </div>

          {/* --- НАСТРОЙКИ (КОНФИГУРАЦИЯ) --- */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-28">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">
                {t("ToolPage.configTitle")}
              </h3>
              <div className="space-y-8">
                {/* 1. Выбор цвета (Динамический) */}
                {(currentCat === "colors" ||
                  slug === "matrix" ||
                  slug === "hacker-typer" ||
                  slug === "clock" ||
                  slug === "insects") && (
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">
                      {slug === "hacker-typer" ||
                      slug === "matrix" ||
                      slug === "clock"
                        ? t("ToolPage.labels.color")
                        : t("ToolPage.labels.color")}
                    </label>
                    <CustomColorPicker
                      color={
                        slug === "hacker-typer" ||
                        slug === "matrix" ||
                        slug === "clock"
                          ? hackerColor
                          : bgColor
                      }
                      onChange={(c) =>
                        slug === "hacker-typer" ||
                        slug === "matrix" ||
                        slug === "clock"
                          ? setHackerColor(c)
                          : setBgColor(c)
                      }
                    />
                  </div>
                )}

                {/* 2. Специфичные настройки по Slug */}
                {slug === "matrix" && (
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-slate-500 uppercase">
                      {t("ToolPage.labels.speed")}: {speed}
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={speed}
                      onChange={(e) => setSpeed(Number(e.target.value))}
                      className="w-full accent-orange-500"
                    />
                  </div>
                )}

                {slug === "hacker-typer" && (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase">
                        {t("ToolPage.labels.speed")}: {hackerSpeed}
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="15"
                        value={hackerSpeed}
                        onChange={(e) => setHackerSpeed(Number(e.target.value))}
                        className="w-full accent-blue-600"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-700">
                        Auto Scroll
                      </span>
                      <button
                        onClick={() => setAutoScroll(!autoScroll)}
                        className={`w-12 h-6 rounded-full transition-colors relative ${autoScroll ? "bg-green-500" : "bg-slate-200"}`}
                      >
                        <div
                          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${autoScroll ? "translate-x-6" : ""}`}
                        />
                      </button>
                    </div>
                  </div>
                )}

                {slug === "insects" && (
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-slate-500 uppercase">
                      {t("ToolPage.labels.count")}: {insectsCount}
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="100"
                      value={insectsCount}
                      onChange={(e) => setInsectsCount(Number(e.target.value))}
                      className="w-full accent-orange-600"
                    />
                  </div>
                )}

                {currentCat === "updates" && (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase">
                        {t("ToolPage.labels.progress")}: {progress}%
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={progress}
                        onChange={(e) => setProgress(Number(e.target.value))}
                        className="w-full accent-blue-600"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">
                        {t("ToolPage.labels.duration")}
                      </label>
                      <select
                        value={updateDuration}
                        onChange={(e) =>
                          setUpdateDuration(Number(e.target.value))
                        }
                        className="w-full bg-slate-50 p-3 rounded-xl border border-slate-100 text-sm"
                      >
                        <option value={0}>Manual</option>
                        <option value={1}>1 min</option>
                        <option value={5}>5 min</option>
                        <option value={20}>20 min</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* 3. Скачивание (Только для цветов) */}
                {currentCat === "colors" && (
                  <div className="pt-4 border-t border-slate-50 space-y-4">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">
                      {t("ToolPage.labels.resolution")}
                    </label>
                    <select
                      value={res}
                      onChange={(e) => setRes(e.target.value)}
                      className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-100 text-sm"
                    >
                      <option value="1080p">1920 × 1080 (Full HD)</option>
                      <option value="2k">2560 × 1440 (2K)</option>
                      <option value="4k">3840 × 2160 (4K)</option>
                    </select>
                    <button
                      onClick={downloadImage}
                      className="w-full py-5 bg-[#FF7A1A] hover:bg-[#E66D17] text-white font-bold rounded-[1.5rem] shadow-xl shadow-orange-200 flex items-center justify-center active:scale-95 transition-all"
                    >
                      <Download size={24} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* --- SEO БЛОКИ --- */}
        <div className="max-w-[1000px] mx-auto mt-32">
          <article className="mt-40 border-t border-slate-100 pt-24">
            <div className="max-w-4xl">
              <div className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] mb-6">
                Professional Utility
              </div>
              <h2 className="text-5xl md:text-7xl font-[1000] tracking-tighter text-slate-900 mb-10 leading-[0.9] uppercase">
                {toolName} <span className="text-slate-200">/</span> <br />
                <span className="text-blue-600">
                  {t("ToolPage.onlineTool")}
                </span>
              </h2>

              <div className="relative mb-16">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-600 rounded-full" />
                <p className="text-xl md:text-3xl text-slate-500 leading-relaxed font-medium pl-10 italic tracking-tight">
                  {seoDescription}
                </p>
              </div>

              {/* Дополнительный текст из JSON */}
              <div className="pl-10 text-lg text-slate-400 leading-relaxed max-w-2xl font-medium">
                {t("Seo.additionalInfo")}
              </div>
            </div>
          </article>

          <HowToSection slug={slug} t={t} />

          <div className="mt-32 bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white overflow-hidden relative">
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">
                  {t("ToolPage.allDevicesTitle")}
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  {t("ToolPage.allDevicesText")}
                </p>
                <div className="flex gap-4">
                  <div className="px-4 py-2 bg-white/10 rounded-xl text-xs font-bold uppercase tracking-widest">
                    {t("ToolPage.noAds")}
                  </div>
                  <div className="px-4 py-2 bg-white/10 rounded-xl text-xs font-bold uppercase tracking-widest">
                    {t("ToolPage.noLogin")}
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 aspect-video rounded-[2rem] shadow-2xl flex items-center justify-center">
                <Maximize2 size={64} className="animate-pulse" />
              </div>
            </div>
            <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-20" />
          </div>

          <section className="mt-32">
            <h2 className="text-3xl font-black mb-12 text-center text-slate-800 underline decoration-blue-500 underline-offset-8">
              {t("Seo.faqTitle")}
            </h2>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <details
                  key={i}
                  className="group bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300"
                >
                  <summary className="p-8 cursor-pointer list-none flex justify-between items-center font-bold text-slate-700 hover:bg-slate-50 transition">
                    {t.has(`Faq.q${i}`) ? t(`Faq.q${i}`) : `Q${i}`}
                    <ChevronRight
                      className="group-open:rotate-90 transition-transform text-slate-400"
                      size={20}
                    />
                  </summary>
                  <div className="px-8 pb-8 text-slate-500 leading-relaxed italic">
                    {t.has(`Faq.a${i}`) ? t(`Faq.a${i}`) : `A${i}`}
                  </div>
                </details>
              ))}
            </div>
          </section>

          <AllToolsGrid currentSlug={slug} currentCat={currentCat} t={t} />
        </div>
      </main>
    </div>
  );
}
