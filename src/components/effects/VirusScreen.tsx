"use client";
import { useState, useEffect, useCallback } from "react";
import { X, AlertTriangle } from "lucide-react";

interface Win {
  id: number;
  x: number;
  y: number;
  title: string;
}

export default function VirusScreen() {
  const [windows, setWindows] = useState<Win[]>([]);

  // Функция создания нового окна
  const createWin = useCallback(
    () => ({
      id: Math.random(),
      x: Math.random() * 60 + 5,
      y: Math.random() * 60 + 5,
      title: Math.random() > 0.5 ? "System Error" : "Access Denied",
    }),
    [],
  );

  // Начальные окна
  useEffect(() => {
    setWindows([createWin(), createWin()]);
  }, [createWin]);

  // Закрытие окна порождает два новых
  const handleClose = (id: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Чтобы не сработал выход из Fullscreen
    setWindows((prev) => {
      const filtered = prev.filter((w) => w.id !== id);
      // Ограничим до 25 окон, чтобы не вешать браузер
      if (prev.length > 25) return filtered;
      return [...filtered, createWin(), createWin()];
    });
  };

  return (
    <div className="w-full h-full bg-[#990000] flex items-center justify-center overflow-hidden font-mono text-white relative">
      {/* Пульсирующий фон */}
      <div className="absolute inset-0 bg-red-600 animate-pulse opacity-20 pointer-events-none" />

      {/* Центр */}
      <div className="z-0 flex flex-col items-center gap-6 text-center select-none pointer-events-none">
        <span className="text-8xl animate-bounce">☠</span>
        <h1 className="text-4xl md:text-6xl font-black bg-white text-red-700 px-6 py-2 shadow-2xl">
          CRITICAL INFECTION
        </h1>
        <p className="text-lg md:text-2xl font-bold uppercase tracking-[0.3em] opacity-80">
          Deleting System Files...
        </p>
      </div>

      {/* Окна ошибок */}
      {windows.map((win) => (
        <div
          key={win.id}
          onClick={(e) => e.stopPropagation()} // Клик по самому окну тоже не закрывает экран
          className="absolute bg-[#dfdfdf] border-[3px] border-white border-r-[#808080] border-b-[#808080] shadow-[10px_10px_0px_0px_rgba(0,0,0,0.3)] w-72 overflow-hidden animate-in zoom-in duration-150 select-none"
          style={{
            left: `${win.x}%`,
            top: `${win.y}%`,
            zIndex: Math.floor(win.id * 100),
          }}
        >
          {/* Header окна (как в Win 98/XP) */}
          <div className="bg-[#000080] p-1 flex justify-between items-center text-white px-2 h-7">
            <div className="flex items-center gap-2">
              <AlertTriangle size={14} className="text-yellow-400" />
              <span className="text-[12px] font-sans font-bold">
                {win.title}
              </span>
            </div>
            <button
              onClick={(e) => handleClose(win.id, e)}
              className="bg-[#dfdfdf] text-black w-5 h-5 flex items-center justify-center border-2 border-white border-r-[#808080] border-b-[#808080] active:border-[#808080] active:border-r-white active:border-b-white hover:bg-red-500 hover:text-white transition-colors"
            >
              <X size={14} strokeWidth={3} />
            </button>
          </div>

          {/* Содержимое окна */}
          <div className="p-4 text-slate-900 flex items-start gap-4 bg-[#dfdfdf]">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shrink-0 shadow-inner">
              !
            </div>
            <div className="text-[13px] font-sans leading-tight pt-1">
              <b>Error 0x8004210B:</b>
              <br />
              The remote procedure call failed and did not execute.
            </div>
          </div>

          <div className="p-3 flex justify-center bg-[#dfdfdf]">
            <button
              onClick={(e) => handleClose(win.id, e)}
              className="px-6 py-1 bg-[#dfdfdf] text-black text-sm border-2 border-white border-r-[#808080] border-b-[#808080] hover:bg-slate-200"
            >
              OK
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
