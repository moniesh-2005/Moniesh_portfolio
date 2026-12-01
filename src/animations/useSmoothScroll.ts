import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface SmoothScrollState {
  progressRef: React.MutableRefObject<number>;
  scrollToTop: () => void;
  scrollToFraction: (fraction: number) => void;
}

let activeLenis: Lenis | null = null;

/**
 * Scrolls smoothly to a section ID, selector, or vertical offset using the active
 * Lenis instance when available, automatically respecting `prefers-reduced-motion`.
 */
export function scrollToTarget(target: string | number): void {
  if (typeof window === 'undefined') return;
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  const resolveEl =
    typeof target === 'string'
      ? document.getElementById(target.replace(/^#/, '')) ??
        document.querySelector<HTMLElement>(target)
      : null;

  if (activeLenis) {
    if (typeof target === 'number') {
      activeLenis.scrollTo(target, { immediate: reducedMotion });
      return;
    }
    if (resolveEl) {
      activeLenis.scrollTo(resolveEl, { immediate: reducedMotion });
      return;
    }
  }

  if (typeof target === 'number') {
    window.scrollTo({
      top: target,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
    return;
  }

  if (resolveEl) {
    resolveEl.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }
}

/**
 * Reusable Lenis smooth-scroll controller that synchronizes GSAP ScrollTrigger
 * updates with Lenis frame ticks and maintains normalized scroll progress (0..1)
 * without hijacking native scroll physics or breaking reduced-motion preferences.
 */
export function useSmoothScroll(
  onProgress?: (progress: number) => void,
): SmoothScrollState {
  const progressRef = useRef<number>(0);
  const lenisRef = useRef<Lenis | null>(null);
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0.01 : 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    activeLenis = lenis;

    const updateProgress = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const raw = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      const clamped = Math.max(0, Math.min(1, raw));
      progressRef.current = clamped;
      onProgressRef.current?.(clamped);
    };

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      updateProgress();
    });

    let active = true;
    let rafId = 0;
    const raf = (time: number) => {
      if (!active) return;
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    updateProgress();

    const refreshRaf = requestAnimationFrame(() => {
      if (active) ScrollTrigger.refresh();
    });

    document.fonts?.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(refreshRaf);
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTop = () => {
    scrollToTarget(0);
  };

  const scrollToFraction = (fraction: number) => {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const target = Math.max(0, Math.min(1, fraction)) * Math.max(0, maxScroll);
    scrollToTarget(target);
  };

  return { progressRef, scrollToTop, scrollToFraction };
}
