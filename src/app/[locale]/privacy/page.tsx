import Header from "@/components/Header";
import { getTranslations } from "next-intl/server";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Privacy" });

  return (
    <div className="min-h-screen bg-[#F9F9FE]">
      <Header />
      <main className="pt-40 pb-20 px-6 max-w-3xl mx-auto">
        <h1 className="text-5xl font-[1000] tracking-tighter text-slate-900 mb-12 uppercase">
          {t("title")}
        </h1>
        <div className="prose prose-slate prose-lg max-w-none">
          <p className="text-xl text-slate-600 leading-relaxed mb-6">
            {t("p1")}
          </p>
          <p className="text-xl text-slate-600 leading-relaxed">{t("p2")}</p>
        </div>
      </main>
    </div>
  );
}
