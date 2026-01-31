"use client";
import { Link } from "@/i18n/routing";
import Header from "@/components/Header";
import { MoveLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F9F9FE] flex flex-col items-center justify-center font-sans text-center px-6">
      <Header />

      <div className="space-y-6 max-w-xl">
        <div className="text-[12vw] font-[1000] text-slate-200 leading-none select-none">
          404
        </div>

        <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase">
          Упс! Страница не найдена
        </h1>

        <p className="text-lg text-slate-500 font-medium leading-relaxed">
          Похоже, вы забрели на экран, которого не существует. Но не
          переживайте, у нас есть еще десятки крутых инструментов!
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-8">
          <Link
            href="/"
            className="px-8 py-4 bg-slate-900 text-white font-bold rounded-[2rem] hover:bg-blue-600 transition-all shadow-xl flex items-center gap-2"
          >
            <Home size={20} />
            На главную
          </Link>

          <button
            onClick={() => window.history.back()}
            className="px-8 py-4 bg-white text-slate-900 font-bold rounded-[2rem] border border-slate-200 hover:bg-slate-50 transition-all flex items-center gap-2"
          >
            <MoveLeft size={20} />
            Вернуться назад
          </button>
        </div>
      </div>

      {/* Декоративный "битый" пиксель для стиля */}
      <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-red-500 animate-pulse opacity-20" />
      <div className="absolute bottom-1/3 right-1/4 w-6 h-6 bg-blue-500 animate-bounce opacity-20" />
    </div>
  );
}
