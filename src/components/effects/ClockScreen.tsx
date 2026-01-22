"use client";
import { useState, useEffect } from "react";

interface Props {
  color: string;
  showSeconds: boolean;
  is24h: boolean;
}

export default function ClockScreen({ color, showSeconds, is24h }: Props) {
  const [time, setTime] = useState<Date | null>(null); // Начинаем с null
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(new Date()); // Устанавливаем время сразу после монтажа
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    if (!time) return null; // Если времени еще нет, ничего не выводим

    let hours = time.getHours();
    const minutes = time.getMinutes().toString().padStart(2, "0");
    const seconds = time.getSeconds().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";

    if (!is24h) {
      hours = hours % 12 || 12;
    }

    const hStr = hours.toString().padStart(2, "0");

    return {
      hours: hStr,
      minutes: minutes,
      seconds: seconds,
      ampm: ampm,
    };
  };

  const t = formatTime();

  // Если компонент еще не примонтирован или время не получено, возвращаем пустой контейнер
  // Это предотвращает ошибку гидратации
  if (!mounted || !t) {
    return <div className="w-full h-full bg-[#050505]" />;
  }

  return (
    <div className="w-full h-full bg-[#050505] flex items-center justify-center font-sans select-none overflow-hidden relative">
      {/* Мягкий фоновый градиент */}
      <div
        className="absolute inset-0 opacity-20 transition-colors duration-1000"
        style={{
          background: `radial-gradient(circle at center, ${color}33 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-center">
        <div
          className="flex items-baseline transition-colors duration-500 drop-shadow-[0_0_30px_rgba(0,0,0,0.5)]"
          style={{ color: color, fontVariantNumeric: "tabular-nums" }}
        >
          {/* Часы и Минуты */}
          <span
            className="text-[520px] font-black leading-none tracking-tighter filter drop-shadow-[0_0_50px_var(--glow-color)]"
            style={{ "--glow-color": `${color}44` } as any}
          >
            {t.hours}
            <span className="animate-pulse opacity-50 px-2">:</span>
            {t.minutes}
          </span>

          {/* Блок Секунд и AM/PM */}
          <div className="flex flex-col gap-6 ml-8 mb-[60px]">
            {!is24h && (
              <span className="text-[70px] font-black opacity-30 tracking-widest leading-none">
                {t.ampm}
              </span>
            )}
            {showSeconds && (
              <span className="text-[140px] font-bold opacity-60 leading-none tabular-nums border-l-4 border-current pl-6">
                {t.seconds}
              </span>
            )}
          </div>
        </div>

        {/* Эффект отражения */}
        <div
          className="absolute -bottom-[300px] left-1/2 -translate-x-1/2 w-[120%] h-[300px] opacity-20 blur-3xl pointer-events-none scale-y-[-1]"
          style={{
            background: `linear-gradient(to bottom, ${color}, transparent)`,
            maskImage: "linear-gradient(to top, rgba(0,0,0,1), transparent)",
          }}
        />
      </div>

      <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.8)] pointer-events-none" />

      <style jsx>{`
        span {
          letter-spacing: -0.05em;
        }
      `}</style>
    </div>
  );
}
