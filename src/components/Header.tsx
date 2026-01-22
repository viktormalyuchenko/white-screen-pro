"use client";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { Monitor, Menu, X, ChevronDown, Globe } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { CATEGORIES } from "@/lib/colors";

export default function Header() {
  const t = useTranslations("Navigation");
  const locale = useLocale();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: "ru", name: "Русский", flag: "🇷🇺" },
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "es", name: "Español", flag: "🇪🇸" },
  ];

  // Закрытие по клику вне
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node))
        setIsLangOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const navItems = [
    { name: t("colors"), slug: "white-screen", cat: "colors" },
    { name: t("pranks"), slug: "broken-screen", cat: "pranks" },
    { name: t("updates"), slug: "windows-11-update", cat: "updates" },
    { name: t("screensavers"), slug: "matrix", cat: "screensavers" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-b border-slate-100 z-[100] font-sans">
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform">
            <Monitor className="text-white" size={20} />
          </div>
          <span className="font-black text-xl tracking-tighter text-slate-900 uppercase">
            Screen<span className="text-blue-600">.</span>Viktoor
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}`}
              className="px-5 py-2 rounded-full text-sm font-bold text-slate-500 hover:text-slate-900 transition-all uppercase tracking-widest text-[11px]"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Custom Lang Selector */}
        <div className="flex items-center gap-4">
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-2.5 text-[11px] font-black text-slate-600 hover:bg-white transition-all uppercase tracking-widest"
            >
              <Globe size={14} className="text-blue-600" />
              {locale}
              <ChevronDown
                size={12}
                className={`transition-transform ${isLangOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isLangOpen && (
              <div className="absolute top-full mt-2 right-0 w-48 bg-white border border-slate-100 rounded-[1.5rem] shadow-2xl py-2 overflow-hidden animate-in fade-in zoom-in duration-200">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() =>
                      (window.location.href = `/${lang.code}${pathname}`)
                    }
                    className={`w-full flex items-center gap-3 px-5 py-3 text-sm font-bold transition-colors ${locale === lang.code ? "text-blue-600 bg-blue-50/50" : "text-slate-600 hover:bg-slate-50"}`}
                  >
                    <span>{lang.flag}</span>
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
