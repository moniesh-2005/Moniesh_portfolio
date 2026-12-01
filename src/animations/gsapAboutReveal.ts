import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface AboutRevealOptions {
  root: HTMLElement;
}

/**
 * Reusable GSAP + ScrollTrigger choreography for the MONIESH® About Me section.
 * Features progressive typography arrival, responsive portrait & card parallax,
 * hairline divider sweep, and a restrained transition bridge into Projects.
 */
export function runAboutReveal({ root }: AboutRevealOptions): gsap.Context {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  return gsap.context(() => {
    if (prefersReducedMotion) {
      gsap.set(
        [
          '[data-about-marquee]',
          '[data-about-kicker]',
          '[data-about-headline-line]',
          '[data-about-intro]',
          '[data-about-portrait]',
          '[data-about-portrait-parallax]',
          '[data-about-float-card]',
          '[data-about-edu]',
          '[data-about-rule]',
          '[data-about-philosophy]',
          '[data-about-transition]',
          '[data-about-transition-inner]',
        ],
        { opacity: 1, y: 0, x: 0, scale: 1, scaleX: 1, clearProps: 'transform' },
      );
      return;
    }

    // Subtle marquee emergence as About rises into view
    gsap.from('[data-about-marquee]', {
      opacity: 0,
      y: 10,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: root,
        start: 'top 90%',
        once: true,
      },
    });

    // 1. Reveal About heading first, then intro paragraph with subtle stagger
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: '[data-about-header]',
        start: 'top 82%',
        once: true,
      },
    });

    headerTl
      .from('[data-about-headline-line]', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      })
      .from(
        '[data-about-kicker]',
        {
          y: 12,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform',
        },
        '-=0.55',
      )
      .from(
        '[data-about-intro]',
        {
          y: 22,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.32',
      );

    // 2. Portrait & floating cards gentle staggered vertical reveal
    const portraitTl = gsap.timeline({
      scrollTrigger: {
        trigger: '[data-about-cards-trigger]',
        start: 'top 84%',
        once: true,
      },
    });

    portraitTl
      .from('[data-about-portrait]', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform',
      })
      .from(
        '[data-about-float-card]',
        {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.48',
      );

    // Subtle, non-distracting vertical parallax for portrait & overlapping cards
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const portraitInner = root.querySelector<HTMLElement>(
        '[data-about-portrait-parallax]',
      );
      if (portraitInner) {
        gsap.fromTo(
          portraitInner,
          { yPercent: -2.5 },
          {
            yPercent: 2.5,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-about-portrait]',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          },
        );
      }

      const parallaxCards = gsap.utils.toArray<HTMLElement>(
        '[data-about-parallax]',
      );
      parallaxCards.forEach((el) => {
        const speed = Math.min(12, Number(el.dataset.aboutParallax || '12'));
        gsap.fromTo(
          el,
          { y: speed },
          {
            y: -speed,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-about-cards-trigger]',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          },
        );
      });
    });

    // Education editorial block staggered reveal
    gsap.from('[data-about-edu]', {
      y: 22,
      opacity: 0,
      duration: 0.75,
      stagger: 0.14,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '[data-about-edu-section]',
        start: 'top 84%',
        once: true,
      },
    });

    // Developer philosophy hairline rule + staggered chapters
    const philosophyTl = gsap.timeline({
      scrollTrigger: {
        trigger: '[data-about-philosophy-section]',
        start: 'top 84%',
        once: true,
      },
    });

    philosophyTl
      .from('[data-about-rule]', {
        scaleX: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
      .from(
        '[data-about-philosophy]',
        {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.5',
      );

    // Bottom Warm Stone bridge card gentle vertical emergence
    gsap.from('[data-about-transition]', {
      y: 22,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '[data-about-transition]',
        start: 'top 88%',
        once: true,
      },
    });
  }, root);
}
