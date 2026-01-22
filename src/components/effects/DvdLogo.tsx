"use client";
import { useEffect, useRef, useState, useCallback } from "react";

interface Props {
  speed: number;
  size: number;
}

export default function DvdLogo({ speed = 2, size = 200 }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [velocity, setVelocity] = useState({ dx: speed, dy: speed });
  const [hue, setHue] = useState(0);
  const [corners, setCorners] = useState(0);

  // Ссылка для хранения текущих значений, чтобы избежать лишних перерисовок в интервале
  const stateRef = useRef({
    pos: { x: 0, y: 0 },
    vel: { dx: speed, dy: speed },
  });

  useEffect(() => {
    stateRef.current.vel = { dx: speed, dy: speed };
  }, [speed]);

  const update = useCallback(() => {
    if (!containerRef.current) return;

    // ИСПОЛЬЗУЕМ clientWidth/Height вместо getBoundingClientRect
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const logoWidth = size;
    const logoHeight = size * 0.45;

    let { x, y } = stateRef.current.pos;
    let { dx, dy } = stateRef.current.vel;

    let hitX = false;
    let hitY = false;

    // Проверка границ с учетом логических размеров
    if (x + dx <= 0) {
      x = 0;
      dx = Math.abs(dx); // Всегда вправо
      hitX = true;
    } else if (x + dx + logoWidth >= width) {
      x = width - logoWidth;
      dx = -Math.abs(dx); // Всегда влево
      hitX = true;
    }

    if (y + dy <= 0) {
      y = 0;
      dy = Math.abs(dy); // Всегда вниз
      hitY = true;
    } else if (y + dy + logoHeight >= height) {
      y = height - logoHeight;
      dy = -Math.abs(dy); // Всегда вверх
      hitY = true;
    }

    if (hitX || hitY) {
      setHue((prev) => (prev + 45) % 360);
      if (hitX && hitY) {
        setCorners((prev) => prev + 1);
      }
    }

    x += dx;
    y += dy;

    stateRef.current = { pos: { x, y }, vel: { dx, dy } };
    setPos({ x, y });
  }, [size]);

  useEffect(() => {
    const frame = setInterval(update, 16); // ~60fps
    return () => clearInterval(frame);
  }, [update]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-black relative overflow-hidden"
    >
      {/* Счетчик углов (едва заметный) */}
      <div className="absolute top-10 left-10 text-white/10 font-mono text-sm pointer-events-none select-none">
        CORNER HITS: {corners}
      </div>

      <img
        src="/effects/dvd-logo.png"
        alt="DVD Logo"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: `${size}px`,
          transform: `translate(${pos.x}px, ${pos.y}px)`,
          filter: `hue-rotate(${hue}deg) brightness(1.5)`, // Меняет цвет картинки
          transition: "filter 0.1s linear",
          willChange: "transform",
        }}
        className="pointer-events-none select-none"
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            "https://upload.wikimedia.org/wikipedia/commons/9/9b/DVD_video_logo.png";
        }}
      />
    </div>
  );
}
