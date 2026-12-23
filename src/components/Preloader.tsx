import { useEffect, useState } from 'react';
import { RexMediaLogo } from './RexMediaLogo';
import { CLIENT_CONFIG } from '../data/proposalData';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(18);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (params.get('autostart') === '1' || reducedMotion) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setProgress(68), 160);
    const t2 = window.setTimeout(() => setProgress(100), 420);
    const t3 = window.setTimeout(() => setFading(true), 560);
    const t4 = window.setTimeout(() => onComplete(), 820);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div
      data-testid="preloader"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090B] text-white transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div className="border-2 border-[#EA580C] bg-[#141418] px-5 py-3 brutal-shadow-orange">
          <RexMediaLogo variant="light" />
        </div>
        <p className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-zinc-300">
          {CLIENT_CONFIG.brandName} · Commercial Growth Proposal
        </p>
        <div className="h-[3px] w-56 overflow-hidden bg-zinc-800">
          <div
            className="h-full bg-[#EA580C] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
