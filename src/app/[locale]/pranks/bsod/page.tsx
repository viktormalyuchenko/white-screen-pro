"use client";
import { useState, useEffect } from "react";
import ScreenWrapper from "@/components/ScreenWrapper";

export default function BsodPage() {
  const [percentage, setPercentage] = useState(0);

  const handleExit = () => {
    // Handle exit action
    window.history.back();
  };

  // Имитация роста процентов
  useEffect(() => {
    if (percentage < 100) {
      const timeout = setTimeout(() => {
        setPercentage((prev) => prev + Math.floor(Math.random() * 3));
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [percentage]);

  return (
    <ScreenWrapper onExit={handleExit}>
      <div className="w-full h-full bg-[#0078d7] text-white p-10 md:p-20 font-sans flex flex-col justify-center select-none">
        <div className="max-w-4xl">
          <div className="text-[120px] leading-none mb-10">:(</div>
          <h1 className="text-2xl md:text-4xl mb-8 leading-tight">
            Your PC ran into a problem and needs to restart. We're just
            collecting some error info, and then we'll restart for you.
          </h1>
          <div className="text-2xl md:text-3xl mb-12">
            {percentage}% complete
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="bg-white p-2">
              {/* QR Code Placeholder */}
              <div className="w-32 h-32 bg-black flex items-center justify-center">
                <div className="w-24 h-24 border-4 border-white"></div>
              </div>
            </div>
            <div className="max-w-md">
              <p className="text-sm mb-2">
                For more information about this issue and possible fixes, visit
                https://www.windows.com/stopcode
              </p>
              <p className="text-xs opacity-80">
                If you call a support person, give them this info:
              </p>
              <p className="text-xs opacity-80 font-bold mt-1 text-white">
                Stop code: CRITICAL_PROCESS_DIED
              </p>
            </div>
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}
