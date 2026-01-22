"use client";
import { useState, useEffect, useRef } from "react";

interface Props {
  children: React.ReactNode;
  onExit: () => void;
}

export default function ScreenWrapper({ children, onExit }: Props) {
  const [showUI, setShowUI] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetIdleTimer = () => {
    setShowUI(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setShowUI(false);
    }, 3000);
  };

  useEffect(() => {
    window.addEventListener("mousemove", resetIdleTimer);

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        onExit();
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    resetIdleTimer();

    return () => {
      window.removeEventListener("mousemove", resetIdleTimer);
      window.removeEventListener("keydown", resetIdleTimer);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [onExit]);

  // Функция закрытия
  const handleExit = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen(); // Это само вызовет handleFullscreenChange -> onExit
    } else {
      onExit();
    }
  };

  return (
    <div
      // Клик по любому месту сворачивает экран
      onClick={handleExit}
      className={`fixed inset-0 z-[9999] bg-black ${showUI ? "cursor-default" : "cursor-none"}`}
    >
      {/* 
         Важно: мы оборачиваем детей в div с onClick={(e) => e.stopPropagation()}, 
         если хотим, чтобы клик по интерактивным элементам (если они будут) не закрывал экран.
         Но для наших "фейковых" экранов лучше оставить закрытие по всему полю.
      */}
      {children}

      {/* Подсказка */}
      <div
        className={`fixed bottom-10 left-1/2 -translate-x-1/2 px-6 py-3 bg-black/60 text-white rounded-full backdrop-blur-md transition-opacity duration-500 pointer-events-none border border-white/10 ${showUI ? "opacity-100" : "opacity-0"}`}
      >
        <span className="text-xs font-bold uppercase tracking-widest">
          Кликните или нажмите{" "}
          <span className="text-orange-400 font-black">Esc</span> для выхода
        </span>
      </div>
    </div>
  );
}
