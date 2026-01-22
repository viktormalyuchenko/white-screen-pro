"use client";
import { useState } from "react";
import ScreenWrapper from "@/components/ScreenWrapper";
import MatrixRain from "@/components/effects/MatrixRain";

export default function MatrixPage() {
  const [color, setColor] = useState("#00FF00");
  const [speed, setSpeed] = useState(1);

  const handleExit = () => {
    // Handle exit logic here
  };

  return (
    <ScreenWrapper onExit={handleExit}>
      <div className="flex items-center gap-6 px-4">
        <div className="flex items-center gap-2">
          <label className="text-white text-xs uppercase opacity-50">
            Color
          </label>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-6 h-6 rounded-full bg-transparent border-none cursor-pointer"
          />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-white text-xs uppercase opacity-50">
            Speed
          </label>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="w-24"
          />
        </div>
      </div>
      <MatrixRain color={color} speed={speed} />
    </ScreenWrapper>
  );
}
