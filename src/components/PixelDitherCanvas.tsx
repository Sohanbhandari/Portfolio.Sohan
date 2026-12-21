import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface PixelDitherCanvasProps {
  className?: string;
  density?: number;
  variant?: 'hero' | 'about';
}

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/** Fast deterministic integer hash avoiding per-cell Math.sin trigonometry overhead. */
function fastHash(x: number, y: number): number {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function valueNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = fastHash(ix, iy);
  const b = fastHash(ix + 1, iy);
  const c = fastHash(ix, iy + 1);
  const d = fastHash(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

export const PixelDitherCanvas: React.FC<PixelDitherCanvasProps> = ({
  className = '',
  density = 1,
  variant = 'hero',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;
    let isVisible = true;
    const cell = variant === 'hero' ? 5 : 6;
    let cachedW = 0;
    let cachedH = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      cachedW = rect.width;
      cachedH = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(cachedW * dpr));
      canvas.height = Math.max(1, Math.floor(cachedH * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      const w = cachedW;
      const h = cachedH;
      if (w <= 0 || h <= 0) return;
      ctx.clearRect(0, 0, w, h);

      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);

      for (let r = 0; r < rows; r += 1) {
        const ny = (r / Math.max(1, rows)) * 4.8;
        const rowShift = BAYER_4X4[r & 3];
        for (let c = 0; c < cols; c += 1) {
          const bayerVal = (rowShift?.[c & 3] ?? 0) / 16;
          const nx = (c / Math.max(1, cols)) * 4.2;

          const n1 = valueNoise(nx + t * 0.14, ny - t * 0.1);
          const n2 =
            valueNoise(nx * 2.1 - t * 0.08, ny * 2.1 + t * 0.12) * 0.45;
          const organic = (n1 + n2) / 1.45;

          const edgeFade =
            variant === 'hero'
              ? 0.12 + (c / Math.max(1, cols)) * 0.48
              : 0.34;
          const level = (organic * 0.8 + edgeFade * 0.34 - 0.22) * density;

          if (level > bayerVal) {
            const bright = level > bayerVal + 0.28;
            ctx.fillStyle = bright
              ? 'rgba(95, 184, 184, 0.26)'
              : 'rgba(0, 112, 112, 0.24)';
            ctx.fillRect(c * cell, r * cell, cell - 1, cell - 1);
          }
        }
      }
    };

    resize();
    drawFrame(0);

    const onResize = () => {
      resize();
      drawFrame(time);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.01 }
      );
      observer.observe(canvas);
    }

    if (!reducedMotion) {
      let last = performance.now();
      const tick = (now: number) => {
        if (isVisible && !document.hidden) {
          const dt = (now - last) / 1000;
          if (dt >= 0.15) {
            last = now;
            time += Math.min(dt, 0.25);
            drawFrame(time);
          }
        } else {
          last = now;
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [density, reducedMotion, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 block size-full ${className}`}
    />
  );
};
