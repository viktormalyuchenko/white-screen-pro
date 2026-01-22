"use client";

export default function WindowsUpdate({ progress = 0 }) {
  return (
    <div className="w-full h-full bg-[#0078d7] flex items-center justify-center text-white font-sans select-none">
      <div className="flex flex-col items-center max-w-lg text-center">
        {/* Крутящийся лоадер Windows */}
        <div className="w-12 h-12 mb-8 relative">
          <div className="absolute inset-0 border-4 border-white/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-white rounded-full border-t-transparent animate-spin"></div>
        </div>
        <h1 className="text-2xl md:text-3xl mb-4">
          Working on updates {progress}% complete.
        </h1>
        <p className="text-xl">
          Don't turn off your PC. This will take a while.
        </p>
        <p className="mt-20 text-sm opacity-80">
          Your PC will restart several times.
        </p>
      </div>
    </div>
  );
}
