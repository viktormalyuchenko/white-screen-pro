"use client";
import { useEffect, useRef } from "react";

interface Roach {
  x: number;
  y: number;
  angle: number;
  speed: number;
  targetSpeed: number;
  turnSpeed: number;
  phase: number;
  isWaiting: boolean;
}

export default function Insects({ count = 15 }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const roaches = useRef<Roach[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    resize();
    window.addEventListener("resize", resize);

    // Инициализация
    roaches.current = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      angle: Math.random() * Math.PI * 2,
      speed: 0,
      targetSpeed: 1 + Math.random() * 3,
      turnSpeed: 0,
      phase: Math.random() * Math.PI * 2,
      isWaiting: false,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      roaches.current.forEach((r) => {
        // Логика поведения (паузы и рывки)
        if (Math.random() > 0.98) {
          r.isWaiting = !r.isWaiting;
          if (!r.isWaiting) {
            r.targetSpeed = 2 + Math.random() * 4;
            r.turnSpeed = (Math.random() - 0.5) * 0.4;
          }
        }

        if (r.isWaiting) {
          r.speed *= 0.8;
          r.turnSpeed *= 0.8;
        } else {
          r.speed += (r.targetSpeed - r.speed) * 0.1;
          // Анимация ножек (phase) привязана к скорости
          r.phase += r.speed * 0.2;
        }

        r.x += Math.cos(r.angle) * r.speed;
        r.y += Math.sin(r.angle) * r.speed;
        r.angle += r.turnSpeed;

        if (r.x < 0 || r.x > canvas.width) r.angle = Math.PI - r.angle;
        if (r.y < 0 || r.y > canvas.height) r.angle = -r.angle;

        // РИСОВАНИЕ
        ctx.save();
        ctx.translate(r.x, r.y);
        ctx.rotate(r.angle + Math.PI / 2);

        ctx.fillStyle = "#2b1d0e";
        ctx.strokeStyle = "#2b1d0e";

        // --- НОЖКИ (Теперь рисуются ВСЕГДА) ---
        ctx.lineWidth = 1.2;
        for (let i = 0; i < 3; i++) {
          // Смещение фазы для каждой пары лапок, чтобы они двигались не синхронно
          const legPhase = r.phase + i * 1.5;

          const drawLegPair = (dir: number) => {
            ctx.beginPath();
            // Начало ножки у тела
            ctx.moveTo(dir * 3, -5 + i * 6);

            // Колено (двигается по синусоиде, если r.phase растет)
            const kneeX = dir * (10 + Math.sin(legPhase) * 4);
            const kneeY = -6 + i * 6 + Math.cos(legPhase) * 2;
            ctx.lineTo(kneeX, kneeY);

            // Кончик лапки
            ctx.lineTo(kneeX + dir * 3, kneeY + 3);
            ctx.stroke();
          };

          drawLegPair(1); // Правая лапка
          drawLegPair(-1); // Левая лапка
        }

        // ТЕЛО
        ctx.beginPath();
        ctx.ellipse(0, 0, 7, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // ГОЛОВА
        ctx.beginPath();
        ctx.ellipse(0, -11, 4.5, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // УСИКИ
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(-1, -13);
        ctx.quadraticCurveTo(-12 + Math.sin(r.phase * 0.5) * 4, -25, -15, -32);
        ctx.moveTo(1, -13);
        ctx.quadraticCurveTo(12 + Math.cos(r.phase * 0.5) * 4, -25, 15, -32);
        ctx.stroke();

        ctx.restore();
      });

      requestAnimationFrame(draw);
    };

    const animId = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
