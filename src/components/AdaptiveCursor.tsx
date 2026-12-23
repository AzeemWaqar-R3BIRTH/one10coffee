import { useEffect, useRef, useState } from 'react';
import { isDarkSurface } from '../utils/growthMap';

export function AdaptiveCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [onDark, setOnDark] = useState(false);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;
    setEnabled(true);

    let rafId = 0;
    let lastX = -100;
    let lastY = -100;

    const updateCursor = () => {
      rafId = 0;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${lastX - 8}px, ${lastY - 8}px, 0)`;
      }
      const stack = document.elementsFromPoint(lastX, lastY);
      let foundDark = false;
      for (const el of stack) {
        if (el === dotRef.current) continue;
        const bg = window.getComputedStyle(el).backgroundColor;
        if (!bg || bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)') continue;
        foundDark = isDarkSurface(bg);
        break;
      }
      setOnDark(foundDark);
    };

    const onMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      setVisible(true);
      if (!rafId) {
        rafId = requestAnimationFrame(updateCursor);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-50 h-4 w-4 rounded-full border transition-colors duration-150 ${
        onDark
          ? 'border-[#F97316] bg-white/10'
          : 'border-[#09090B] bg-[#EA580C]/15'
      }`}
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    />
  );
}
