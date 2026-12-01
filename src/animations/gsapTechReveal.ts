import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface TechRevealOptions {
  root: HTMLElement;
}

/**
 * Reusable GSAP + ScrollTrigger entrance choreography for the Tech Stack section.
 * Uses only GPU compositor transforms and opacity and respects reduced motion.
 */
export function runTechReveal({ root }: TechRevealOptions): gsap.Context {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  return gsap.context(() => {
    if (prefersReducedMotion) {
      gsap.set(
        [
          '[data-tech-kicker]',
          '[data-tech-headline-line]',
          '[data-tech-intro]',
          '[data-tech-category]',
          '[data-tech-chip]',
          '[data-tech-transition]',
        ],
        { opacity: 1, y: 0, clearProps: 'transform' },
      );
      return;
    }

    // 1. Heading-first editorial reveal
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: '[data-tech-header]',
        start: 'top 84%',
        once: true,
      },
    });

    headerTl
      .from('[data-tech-headline-line]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      })
      .from(
        '[data-tech-kicker]',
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
        '[data-tech-intro]',
        {
          y: 18,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.35',
      );

    // 2. Subtle staggered category & technology item fade-in
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { isDesktop } = context.conditions ?? { isDesktop: true };
        const categories = gsap.utils.toArray<HTMLElement>('[data-tech-category]');
        gsap.set(categories, { opacity: 0, y: isDesktop ? 24 : 18 });

        ScrollTrigger.batch(categories, {
          start: isDesktop ? 'top 86%' : 'top 90%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.78,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform',
            });

            batch.forEach((cat, idx) => {
              const chips = cat.querySelectorAll<HTMLElement>('[data-tech-chip]');
              if (chips.length > 0) {
                gsap.fromTo(
                  chips,
                  { y: 10, opacity: 0 },
                  {
                    y: 0,
                    opacity: 1,
                    duration: 0.42,
                    stagger: 0.035,
                    delay: 0.12 + idx * 0.07,
                    ease: 'power2.out',
                    clearProps: 'transform',
                  },
                );
              }
            });
          },
        });
      },
    );

    gsap.from('[data-tech-transition]', {
      y: 18,
      opacity: 0,
      duration: 0.72,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '[data-tech-transition]',
        start: 'top 90%',
        once: true,
      },
    });
  }, root);
}
