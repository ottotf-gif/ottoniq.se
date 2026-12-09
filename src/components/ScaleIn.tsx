import { useEffect, useRef, type ReactNode } from 'react';

// Skalar innehållet från 0.92 → 1 medan det scrollas in (DESIGN.md §7).
export default function ScaleIn({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 när toppen når skärmens botten, 1 när toppen nått 30 % från toppen
      const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.7)));
      const scale = 0.92 + 0.08 * p;
      el.style.transform = `scale(${scale})`;
      el.style.opacity = String(0.35 + 0.65 * p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={`origin-center will-change-transform ${className}`}>
      {children}
    </div>
  );
}
