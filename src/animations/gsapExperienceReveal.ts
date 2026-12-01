import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ExperienceRevealOptions {
  root: HTMLElement;
}

/**
 * Reusable GSAP + ScrollTrigger entrance choreography for the Experience & Internships timeline.
 * Scrubs the vertical Racing Red timeline spine while sequencing markers, connectors, and cards.
 */
export function runExperienceReveal({
  root,
}: ExperienceRevealOptions): gsap.Context {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  return gsap.context(() => {
    if (prefersReducedMotion) {
      gsap.set(
        [
          '[data-exp-kicker]',
          '[data-exp-headline-line]',
          '[data-exp-intro]',
          '[data-exp-spine]',
          '[data-exp-spine-progress]',
          '[data-exp-marker]',
          '[data-exp-connector]',
          '[data-exp-card]',
          '[data-exp-chip]',
          '[data-exp-transition]',
        ],
        { opacity: 1, y: 0, scaleY: 1, scaleX: 1, scale: 1, clearProps: 'transform' },
      );
      return;
    }

    // 1. Section entrance: heading first, followed subtly by kicker and intro text
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: '[data-exp-header]',
        start: 'top 84%',
        once: true,
      },
    });

    headerTl
      .from('[data-exp-headline-line]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      })
      .from(
        '[data-exp-kicker]',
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
        '[data-exp-intro]',
        {
          y: 18,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.35',
      );

    // 2. Progressive vertical timeline line animation tuned for desktop & tablet/mobile
    const spineProgress = root.querySelector<HTMLElement>(
      '[data-exp-spine-progress]',
    );
    const mm = gsap.matchMedia();

    if (spineProgress) {
      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const { isDesktop } = context.conditions ?? { isDesktop: true };
          gsap.fromTo(
            spineProgress,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '[data-exp-timeline]',
                start: isDesktop ? 'top 76%' : 'top 82%',
                end: isDesktop ? 'bottom 74%' : 'bottom 78%',
                scrub: 0.5,
              },
            },
          );
        },
      );
    }

    // 3. Gentle fade-in and slight upward reveal for each experience milestone
    const rows = gsap.utils.toArray<HTMLElement>('[data-exp-row]');
    rows.forEach((row) => {
      const marker = row.querySelector<HTMLElement>('[data-exp-marker]');
      const connector = row.querySelector<HTMLElement>('[data-exp-connector]');
      const card = row.querySelector<HTMLElement>('[data-exp-card]');
      const chips = row.querySelectorAll<HTMLElement>('[data-exp-chip]');

      const rowTl = gsap.timeline({
        scrollTrigger: {
          trigger: row,
          start: 'top 86%',
          once: true,
        },
      });

      if (marker) {
        rowTl.from(marker, {
          y: 12,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }

      if (connector) {
        rowTl.from(
          connector,
          {
            scaleX: 0,
            opacity: 0,
            duration: 0.45,
            ease: 'power3.out',
          },
          '-=0.35',
        );
      }

      if (card) {
        rowTl.from(
          card,
          {
            y: 22,
            opacity: 0,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '-=0.32',
        );
      }

      if (chips.length > 0) {
        rowTl.from(
          chips,
          {
            y: 8,
            opacity: 0,
            duration: 0.4,
            stagger: 0.04,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          '-=0.45',
        );
      }
    });

    // Bottom Warm Stone transition band
    gsap.from('[data-exp-transition]', {
      y: 20,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '[data-exp-transition]',
        start: 'top 90%',
        once: true,
      },
    });
  }, root);
}
