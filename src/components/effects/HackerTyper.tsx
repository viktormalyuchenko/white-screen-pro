"use client";
import { useState, useEffect, useRef } from "react";
import { HACKER_SAMPLES } from "@/lib/hacker-codes";

interface Props {
  color: string; // Это наш hex-код (напр. #22c55e)
  speed: number;
  fontSize: number;
  autoScroll: boolean;
  language: string;
}

export default function HackerTyper({
  color,
  speed,
  fontSize,
  autoScroll,
  language,
}: Props) {
  const [displayedText, setDisplayedText] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDisplayedText("");
  }, [language]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.key.length > 1 &&
        e.key !== "Enter" &&
        e.key !== "Backspace" &&
        e.key !== " "
      )
        return;

      const source =
        HACKER_SAMPLES[language as keyof typeof HACKER_SAMPLES] ||
        HACKER_SAMPLES.js;

      setDisplayedText((prev) => {
        const currentPos = prev.length % source.length;
        const nextChunk = source.substring(currentPos, currentPos + speed);
        if (nextChunk.length < speed) {
          return (
            prev + nextChunk + source.substring(0, speed - nextChunk.length)
          );
        }
        return prev + nextChunk;
      });
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [language, speed]);

  useEffect(() => {
    if (autoScroll && containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [displayedText, autoScroll]);

  return (
    <div
      ref={containerRef}
      // УБРАНЫ все классы типа text-white или text-slate!
      className="w-full h-full p-10 font-mono overflow-auto whitespace-pre-wrap leading-relaxed bg-black transition-all duration-300"
      style={{
        color: color, // Прямая привязка цвета текста
        fontSize: `${fontSize}px`,
      }}
    >
      {displayedText}
      <span
        className="inline-block w-2 h-5 ml-1 animate-pulse align-middle"
        style={{ backgroundColor: color }} // Цвет курсора тоже меняется
      />
    </div>
  );
}
