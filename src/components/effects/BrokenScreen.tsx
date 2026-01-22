"use client";
import Image from "next/image";

interface Props {
  type: string;
  intensity: number;
}

export default function BrokenScreen({
  type = "glass-1",
  intensity = 0.5,
}: Props) {
  return (
    <div className="relative w-full h-full bg-black overflow-hidden flex items-center justify-center">
      {/* Слой фонового шума и «засветки» битой матрицы */}
      <div
        className="absolute inset-0 bg-blue-500/10 mix-blend-screen pointer-events-none"
        style={{ opacity: intensity }}
      />

      {/* Имитация цветных полос битых пикселей (вертикальные линии) */}
      {(type === "glass-3" || intensity > 0.7) && (
        <div className="absolute inset-0 flex justify-around opacity-40 pointer-events-none">
          <div className="w-[1px] h-full bg-red-500 shadow-[0_0_5px_red]" />
          <div className="w-[2px] h-full bg-green-500 shadow-[0_0_5px_green] ml-20" />
          <div className="w-[1px] h-full bg-blue-500 shadow-[0_0_5px_blue] mr-40" />
        </div>
      )}

      {/* Основная текстура разбитого стекла */}
      <div className="relative w-full h-full">
        <Image
          src={`/effects/broken/${type}.jpg`}
          alt="Broken Screen Effect"
          fill
          className="object-cover pointer-events-none select-none"
          priority
          // Заглушка, если файла нет (пока ты не загрузил картинки)
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = "none";
          }}
        />
      </div>

      {/* Затемнение по краям для реализма */}
      <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.9)] pointer-events-none" />
    </div>
  );
}
