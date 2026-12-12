import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useScroll';

interface CursorState {
  variant: 'default' | 'hover' | 'view' | 'open' | 'play';
}

export default function CustomCursor() {
  const reduced = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>({ variant: 'default' });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia('(hover: none)').matches) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
      const target = e.target as HTMLElement;
      const interactive = target.closest('[data-cursor]');
      if (interactive) {
        const variant = (interactive.getAttribute('data-cursor') as CursorState['variant']) || 'hover';
        setState({ variant });
      } else if (target.closest('a, button')) {
        setState({ variant: 'hover' });
      } else {
        setState({ variant: 'default' });
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  if (reduced) return null;

  const ringSize = 14;
  const highlighted = state.variant !== 'default';

  return (
    <div className={`pointer-events-none fixed inset-0 z-[90] ${visible ? '' : 'opacity-0'}`}>
      <div
        ref={dotRef}
        className="absolute left-0 top-0 -ml-0.5 -mt-0.5 h-1 w-1 rounded-full bg-white"
      />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 rounded-[4px] border transition-[background-color,border-color] duration-150 ease-out"
        style={{
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
          backgroundColor: highlighted ? 'rgba(245,158,11,0.08)' : 'transparent',
          borderColor: highlighted ? 'rgba(245,158,11,0.72)' : 'rgba(255,255,255,0.45)',
        }}
      />
    </div>
  );
}
