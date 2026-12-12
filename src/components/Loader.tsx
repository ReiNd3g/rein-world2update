import { useEffect, useState } from 'react';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 1600;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 400);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950 transition-opacity duration-500 ${
        done ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden={done}
    >
      <div className="relative mb-8">
        <div className="h-20 w-20 rounded-full border border-white/10" />
        <div
          className="absolute inset-0 rounded-full border-t border-white/80"
          style={{ transform: `rotate(${progress * 3.6}deg)` }}
        />
        <div className="absolute inset-0 flex items-center justify-center font-mono text-sm text-white/60">
          {progress}%
        </div>
      </div>
      <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
        Loading the creative universe
      </p>
    </div>
  );
}