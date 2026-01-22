"use client";
import { useState, useRef, useEffect } from "react";
import { HexColorPicker } from "react-colorful";

interface Props {
  color: string;
  onChange: (color: string) => void;
}

export default function CustomColorPicker({ color, onChange }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const popover = useRef<HTMLDivElement>(null);

  // Закрытие палитры при клике вне её
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (popover.current && !popover.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="relative">
      <div className="flex items-center gap-3">
        {/* Квадратик-кнопка для открытия палитры */}
        <button
          className="w-14 h-14 rounded-2xl border-4 border-white shadow-lg transition-transform hover:scale-105 active:scale-95 overflow-hidden"
          style={{ backgroundColor: color }}
          onClick={() => setIsOpen(!isOpen)}
        />

        {/* Поле ввода HEX кода */}
        <div className="flex-1 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 font-mono text-sm flex items-center gap-2">
          <span className="text-slate-400">#</span>
          <input
            type="text"
            value={color.replace("#", "").toUpperCase()}
            onChange={(e) => onChange(`#${e.target.value}`)}
            className="bg-transparent w-full outline-none text-slate-700"
            maxLength={6}
          />
        </div>
      </div>

      {/* Всплывающее окно с палитрой */}
      {isOpen && (
        <div
          ref={popover}
          className="absolute z-50 top-full mt-4 right-0 p-4 bg-white rounded-[2rem] shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-200"
        >
          <HexColorPicker color={color} onChange={onChange} />

          {/* Быстрые пресеты под кругом */}
          <div className="grid grid-cols-5 gap-2 mt-4">
            {[
              "#FFFFFF",
              "#000000",
              "#FF0000",
              "#00FF00",
              "#0000FF",
              "#FFFF00",
              "#FF00FF",
              "#00FFFF",
              "#FFA500",
              "#8B5CF6",
            ].map((p) => (
              <button
                key={p}
                className="w-6 h-6 rounded-full border border-slate-100"
                style={{ backgroundColor: p }}
                onClick={() => onChange(p)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
