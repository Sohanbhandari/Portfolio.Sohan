import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type PrimaryStageId =
  | 'top'
  | 'work'
  | 'about'
  | 'playground'
  | 'contact';

export const PRIMARY_STAGES: readonly PrimaryStageId[] = [
  'top',
  'work',
  'about',
  'playground',
  'contact',
] as const;

const ALL_NAV_SECTIONS = [
  'top',
  'work',
  'more-work',
  'about',
  'skills',
  'experience',
  'playground',
  'contact',
] as const;

export interface ScrollSceneState {
  /** Continuous normalized progress across the 5 primary stages: 0 (Hero) -> 4 (Contact). */
  stageCursor: number;
  /** Per-stage proximity weights in [0, 1] for object emphasis. */
  weights: Record<PrimaryStageId, number>;
}

export function useSectionScrollProgress(): {
  activeSection: string;
  scrolledProjectId: string | null;
  scrollStateRef: React.MutableRefObject<ScrollSceneState>;
} {
  const [activeSection, setActiveSection] = useState<string>('top');
  const [scrolledProjectId, setScrolledProjectId] = useState<string | null>(
    null
  );
  const scrollStateRef = useRef<ScrollSceneState>({
    stageCursor: 0,
    weights: {
      top: 1,
      work: 0,
      about: 0,
      playground: 0,
      contact: 0,
    },
  });

  useEffect(() => {
    const computeScrollState = () => {
      const contentEl = document.getElementById('content');
      if (contentEl && getComputedStyle(contentEl).display === 'none') {
        return;
      }
      const headerOffset = 64;
      const scrollTop = window.scrollY + headerOffset;

      const stageTops = PRIMARY_STAGES.map((id) => {
        const el = document.getElementById(id);
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        return rect.top + window.scrollY;
      });

      // Determine continuous cursor across [0 .. PRIMARY_STAGES.length - 1]
      let cursor = 0;
      const lastIdx = stageTops.length - 1;
      const firstTop = stageTops[0] ?? 0;
      const lastTop = stageTops[lastIdx] ?? 1;

      if (scrollTop <= firstTop) {
        cursor = 0;
      } else if (scrollTop >= lastTop) {
        cursor = lastIdx;
      } else {
        for (let i = 0; i < lastIdx; i += 1) {
          const a = stageTops[i] ?? 0;
          const b = stageTops[i + 1] ?? a + 1;
          if (scrollTop >= a && scrollTop <= b) {
            const span = Math.max(1, b - a);
            const raw = (scrollTop - a) / span;
            // Smoothstep for natural camera easing along scroll progress
            const smooth = raw * raw * (3 - 2 * raw);
            cursor = i + smooth;
            break;
          }
        }
      }

      const weights: Record<PrimaryStageId, number> = {
        top: Math.max(0, 1 - Math.abs(cursor - 0)),
        work: Math.max(0, 1 - Math.abs(cursor - 1)),
        about: Math.max(0, 1 - Math.abs(cursor - 2)),
        playground: Math.max(0, 1 - Math.abs(cursor - 3)),
        contact: Math.max(0, 1 - Math.abs(cursor - 4)),
      };

      scrollStateRef.current.stageCursor = cursor;
      scrollStateRef.current.weights = weights;

      // Sync active nav highlight reliably for forward, reverse, and direct anchor jumps
      const probeY = window.scrollY + window.innerHeight * 0.36;
      let current = 'top';
      for (const id of ALL_NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (probeY >= top) {
          current = id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));

      // Scroll-driven floppy lift: find the project card closest to viewport center while in Work
      if (current === 'work' || current === 'more-work') {
        const centerY = window.innerHeight * 0.45;
        const cards = document.querySelectorAll<HTMLElement>('[data-project-id]');
        let bestId: string | null = null;
        let bestDist = Infinity;
        cards.forEach((card) => {
          const rect = card.getBoundingClientRect();
          if (rect.bottom < 40 || rect.top > window.innerHeight - 40) return;
          const cardCenter = rect.top + rect.height * 0.45;
          const dist = Math.abs(cardCenter - centerY);
          if (dist < bestDist) {
            bestDist = dist;
            bestId = card.dataset.projectId ?? null;
          }
        });
        setScrolledProjectId((prev) => (prev === bestId ? prev : bestId));
      } else {
        setScrolledProjectId((prev) => (prev === null ? prev : null));
      }
    };

    let rafId = 0;
    const scheduleScrollUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeScrollState();
      });
    };

    computeScrollState();

    // Hook into GSAP ScrollTrigger + native scroll/hashchange/resize for immediate sync
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: scheduleScrollUpdate,
    });

    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('scrollend', computeScrollState, { passive: true });
    window.addEventListener('hashchange', computeScrollState);
    window.addEventListener('resize', scheduleScrollUpdate, { passive: true });

    const ro = new ResizeObserver(() => {
      ScrollTrigger.refresh();
      scheduleScrollUpdate();
    });
    ro.observe(document.body);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      st.kill();
      ro.disconnect();
      window.removeEventListener('scroll', scheduleScrollUpdate);
      window.removeEventListener('scrollend', computeScrollState);
      window.removeEventListener('hashchange', computeScrollState);
      window.removeEventListener('resize', scheduleScrollUpdate);
    };
  }, []);

  return { activeSection, scrolledProjectId, scrollStateRef };
}
