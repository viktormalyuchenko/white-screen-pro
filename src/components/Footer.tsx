"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-white border-t border-slate-100 py-20 px-6">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-100 pb-20 mb-10">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg">
              S
            </div>
            <span className="font-black tracking-tighter text-slate-900 uppercase text-xl">
              SCREEN.VIKTOOR
            </span>
          </div>
          <p className="text-slate-400 text-sm font-medium max-w-xs leading-relaxed">
            {t("Footer.description")}
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-blue-600 uppercase tracking-widest text-[10px]">
            {t("Footer.sections.links")}
          </h4>
          <ul className="space-y-4 text-slate-500 font-bold text-sm">
            <li>
              <Link
                href="/white-screen"
                className="hover:text-blue-600 transition"
              >
                {t("Navigation.colors")}
              </Link>
            </li>
            <li>
              <Link
                href="/windows-11-update"
                className="hover:text-blue-600 transition"
              >
                {t("Navigation.updates")}
              </Link>
            </li>
            <li>
              <Link
                href="/broken-screen"
                className="hover:text-blue-600 transition"
              >
                {t("Navigation.pranks")}
              </Link>
            </li>
            <li>
              <Link href="/matrix" className="hover:text-blue-600 transition">
                {t("Navigation.screensavers")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-blue-600 uppercase tracking-widest text-[10px]">
            {t("Footer.sections.legal")}
          </h4>
          <ul className="space-y-4 text-slate-500 font-bold text-sm">
            <li>
              <Link href="/about" className="hover:text-blue-600 transition">
                {t("Footer.links.about")}
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-blue-600 transition">
                {t("Footer.links.privacy")}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs font-medium">
        <p>
          © {new Date().getFullYear()} screen.viktoor.ru.{" "}
          {t("Footer.copyright")}
        </p>
        <div className="flex gap-6 opacity-50">
          <span>{t("Footer.links.terms")}</span>
        </div>
      </div>
    </footer>
  );
}
