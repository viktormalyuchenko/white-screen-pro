"use client";
import { useEffect, useRef } from "react";

// Добавляем описание пропсов
interface Props {
  opacity?: number;
}

export default function WhiteNoise({ opacity = 0.6 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    const resize = () => {
      // Низкое разрешение для эффекта зернистости
      canvas.width = window.innerWidth / 3;
      canvas.height = window.innerHeight / 3;
    };

    const draw = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const val = Math.random() * 255;
        data[i] = val; // R
        data[i + 1] = val; // G
        data[i + 2] = val; // B
        data[i + 3] = 255; // A
      }

      ctx.putImageData(imageData, 0, 0);
      animationId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    resize();
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-black overflow-hidden pointer-events-none">
      {/* Применяем пропс opacity здесь */}
      <canvas
        ref={canvasRef}
        className="w-full h-full grayscale"
        style={{
          imageRendering: "pixelated",
          opacity: opacity, // Используем значение из настроек
        }}
      />

      {/* Полосы развертки */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] z-10 bg-[length:100%_4px,3px_100%]" />

      {/* Бегающая полоса */}
      <div className="absolute top-0 left-0 w-full h-32 bg-white/5 blur-3xl animate-[scan_4s_linear_infinite]" />

      <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.8)]" />

      <style jsx>{`
        @keyframes scan {
          from {
            transform: translateY(-100%);
          }
          to {
            transform: translateY(1000%);
          }
        }
      `}</style>
    </div>
  );
}
