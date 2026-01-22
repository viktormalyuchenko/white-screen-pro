"use client";
import { useEffect, useState } from "react";

interface Props {
  type: string;
  initialProgress: number;
  speed: number; // время в минутах до 100%
  locale: string;
}

export default function SystemUpdate({
  type,
  initialProgress,
  speed,
  locale,
}: Props) {
  const [currentProgress, setCurrentProgress] = useState(initialProgress);
  const isWin11 = type === "windows-11-update";
  const isMac = type === "macos-update";
  const isUbuntu = type === "ubuntu-update";

  // Логика авто-прогресса
  useEffect(() => {
    setCurrentProgress(initialProgress);
  }, [initialProgress]);

  useEffect(() => {
    if (speed === 0 || currentProgress >= 100) return;

    // Вычисляем интервал: (speed * 60 сек) / (оставшиеся проценты)
    const totalSeconds = speed * 60;
    const remainingPercent = 100 - currentProgress;
    const intervalMs = (totalSeconds / remainingPercent) * 1000;

    const timer = setInterval(() => {
      setCurrentProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [speed, currentProgress === 100]); // Перезапуск при изменении скорости

  // Тексты (упрощенно для примера)
  const t =
    locale === "ru"
      ? {
          win10: [
            "Работа над обновлениями",
            `${currentProgress}% завершено`,
            "Не выключайте компьютер",
          ],
          win11: [
            `Выполнено: ${currentProgress}%.`,
            "Не выключайте компьютер.",
          ],
          mac: "Установка обновлений...",
          ubuntu: "Установка обновлений системы...",
        }
      : {
          win10: [
            "Working on updates",
            `${currentProgress}% complete`,
            "Don't turn off your computer",
          ],
          win11: [
            `You're ${currentProgress}% there.`,
            "Please keep your computer on.",
          ],
          mac: "Installing updates...",
          ubuntu: "Installing system updates...",
        };

  // Рендер macOS
  if (isMac) {
    return (
      <div className="w-full h-full bg-black flex flex-col items-center justify-center text-white font-sans cursor-none">
        <div className="w-24 h-24 mb-12 opacity-90">
          <svg viewBox="0 0 256 315" fill="white">
            <path d="M213.8 167c.4 47.6 41.7 63.4 42.2 63.6-.3 1.2-6.6 22.6-21.7 44.5-13 18.9-26.6 37.7-47.8 38.1-20.8.4-27.6-12.3-51.4-12.3s-31.8 12-51.4 12.8c-20 .7-35.6-20.5-48.8-39.4C7.5 235.6-18.4 151.1 8.3 105c13.3-22.9 36.9-37.3 62.5-37.7 19.5-.4 37.9 13 49.8 13s34.2-16.5 57.5-14.1c9.7.4 37 3.9 54.5 29.4-.4.2-32.6 18.9-32.2 58.1zM177.1 35.1c10.4-12.6 17.4-30.1 15.5-47.6-15 .6-33.2 10-43.9 22.5-9.7 11.2-18.1 29.1-15.8 46.2 16.8 1.3 33.8-8.5 44.2-21.1z" />
          </svg>
        </div>
        <div className="w-64 h-1.5 bg-[#333] rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-white transition-all duration-500"
            style={{ width: `${currentProgress}%` }}
          />
        </div>
      </div>
    );
  }

  // Рендер Ubuntu
  if (isUbuntu) {
    return (
      <div className="w-full h-full bg-[#300a24] flex items-center justify-center text-white cursor-none font-light">
        <div className="text-center">
          <div className="mb-10 text-4xl">ubuntu 24.04</div>
          <div className="flex items-center gap-4">
            <div className="w-64 h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#E95420]"
                style={{ width: `${currentProgress}%` }}
              />
            </div>
            <span className="text-xl">{currentProgress}%</span>
          </div>
        </div>
      </div>
    );
  }

  // Рендер Windows (10 и 11) - используем лоадер из прошлого шага
  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center font-sans select-none cursor-none ${isWin11 ? "bg-black" : "bg-[#006cc1]"}`}
    >
      <div className="relative w-20 h-20 mb-10">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute inset-0 flex justify-center animate-win-loader"
            style={{ animationDelay: `${i * 150}ms` }}
          >
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
        ))}
      </div>
      <div className="text-center text-white space-y-2">
        {isWin11 ? (
          <>
            <p className="text-[24px]">{t.win11[0]}</p>
            <p className="text-[24px]">{t.win11[1]}</p>
          </>
        ) : (
          <>
            <p className="text-[28px] font-light">{t.win10[0]}</p>
            <p className="text-[28px] font-light">{t.win10[1]}</p>
            <p className="text-[28px] font-light">{t.win10[2]}</p>
          </>
        )}
      </div>
      <style jsx>{`
        @keyframes win-loader {
          0% {
            transform: rotate(225deg);
            opacity: 1;
          }
          100% {
            transform: rotate(945deg);
            opacity: 0;
          }
        }
        .animate-win-loader {
          animation: win-loader 3.5s infinite;
        }
      `}</style>
    </div>
  );
}
