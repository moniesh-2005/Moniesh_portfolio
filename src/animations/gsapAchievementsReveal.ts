import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface AchievementsRevealOptions {
  root: HTMLElement;
}

/**
 * Reusable GSAP + ScrollTrigger entrance choreography for the Achievements & Activities section.
 * Animates only GPU compositor properties (transform, opacity) and respects reduced motion.
 */
export function runAchievementsReveal({
  root,
}: AchievementsRevealOptions): gsap.Context {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  return gsap.context(() => {
    if (prefersReducedMotion) {
      gsap.set(
        [
          '[data-ach-kicker]',
          '[data-ach-headline-line]',
          '[data-ach-intro]',
          '[data-ach-card]',
          '[data-ach-transition]',
        ],
        { opacity: 1, y: 0, clearProps: 'transform' },
      );
      return;
    }

    // 1. Heading-first editorial entrance
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: '[data-ach-header]',
        start: 'top 84%',
        once: true,
      },
    });

    headerTl
      .from('[data-ach-headline-line]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      })
      .from(
        '[data-ach-kicker]',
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
        '[data-ach-intro]',
        {
          y: 18,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.35',
      );

    // 2. Subtle staggered achievement card reveal tuned for desktop & mobile
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { isDesktop } = context.conditions ?? { isDesktop: true };
        const cards = gsap.utils.toArray<HTMLElement>('[data-ach-card]');
        gsap.set(cards, { opacity: 0, y: isDesktop ? 24 : 18 });

        ScrollTrigger.batch(cards, {
          start: isDesktop ? 'top 86%' : 'top 90%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.78,
              stagger: 0.11,
              ease: 'power3.out',
              clearProps: 'transform',
            });
          },
        });
      },
    );

    gsap.from('[data-ach-transition]', {
      y: 18,
      opacity: 0,
      duration: 0.72,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '[data-ach-transition]',
        start: 'top 90%',
        once: true,
      },
    });
  }, root);
}
