import { useEffect } from 'react';
import { GraduationCap } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  useEffect(() => {
    const timer = window.setTimeout(onFinish, 2000);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      role="status"
      aria-label="Loading Study Hub"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060b16] text-white px-6 overflow-hidden"
    >
      {/* Subtle Ambient Blue & Violet Glow */}
      <div
        aria-hidden="true"
        className="absolute w-80 h-80 rounded-full bg-blue-600/20 blur-3xl sh-glow -translate-y-6"
      />
      <div
        aria-hidden="true"
        className="absolute w-72 h-72 rounded-full bg-violet-600/20 blur-3xl sh-glow translate-x-12 translate-y-12"
      />

      <div className="relative flex flex-col items-center text-center sh-animate-in">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.45)] border border-white/15">
          <GraduationCap className="w-10 h-10 text-white" />
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mt-6 bg-gradient-to-r from-white via-blue-100 to-violet-200 bg-clip-text text-transparent">
          STUDY HUB
        </h1>
        <p className="text-sm text-slate-300 mt-2">
          Preparing Your Learning Experience...
        </p>

        <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden mt-7">
          <div className="h-full w-full bg-gradient-to-r from-blue-500 to-violet-500 sh-splash-progress" />
        </div>
      </div>
    </div>
  );
}
