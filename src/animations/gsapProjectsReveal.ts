import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ProjectsRevealOptions {
  root: HTMLElement;
}

/**
 * Reusable GSAP + ScrollTrigger entrance and parallax choreography for Selected Projects.
 * Treats all four project cards equally with staggered batch entrances, chip cascades,
 * and subtle scrubbed GPU image movement across viewports.
 */
export function runProjectsReveal({ root }: ProjectsRevealOptions): gsap.Context {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  return gsap.context(() => {
    if (prefersReducedMotion) {
      gsap.set(
        [
          '[data-projects-rule]',
          '[data-projects-kicker]',
          '[data-projects-headline-line]',
          '[data-projects-intro]',
          '[data-project-card]',
          '[data-project-image-reveal]',
          '[data-project-image-parallax]',
          '[data-project-chip]',
          '[data-projects-transition]',
        ],
        { opacity: 1, y: 0, yPercent: 0, scale: 1, scaleX: 1, clearProps: 'transform' },
      );
      return;
    }

    // 1. Section entrance: Selected Projects heading first, subtitle & intro with subtle delay
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: 'top 84%',
        once: true,
      },
    });

    headerTl
      .from('[data-projects-rule]', {
        scaleX: 0,
        duration: 0.75,
        ease: 'power3.out',
      })
      .from(
        '[data-projects-headline-line]',
        {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.55',
      )
      .from(
        '[data-projects-kicker]',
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
        '[data-projects-intro]',
        {
          y: 18,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.35',
      );

    // 2. Equal staggered fade-in and subtle upward entrance for all four project cards
    const cards = gsap.utils.toArray<HTMLElement>('[data-project-card]');
    gsap.set(cards, { opacity: 0, y: 28 });

    ScrollTrigger.batch(cards, {
      start: 'top 86%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        batch.forEach((card, batchIndex) => {
          const revealFrame = card.querySelector<HTMLElement>(
            '[data-project-image-reveal]',
          );
          if (revealFrame) {
            gsap.fromTo(
              revealFrame,
              { opacity: 0.78 },
              {
                opacity: 1,
                duration: 0.85,
                delay: batchIndex * 0.1,
                ease: 'power2.out',
              },
            );
          }

          const chips = card.querySelectorAll<HTMLElement>('[data-project-chip]');
          if (chips.length > 0) {
            gsap.fromTo(
              chips,
              { y: 8, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.42,
                stagger: 0.03,
                delay: 0.16 + batchIndex * 0.1,
                ease: 'power2.out',
                clearProps: 'transform',
              },
            );
          }
        });
      },
    });

    // 3. Very slight continuous scroll movement on card imagery
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { isDesktop } = context.conditions ?? { isDesktop: true };
        const shift = isDesktop ? 2.5 : 1.5;

        const parallaxFrames = gsap.utils.toArray<HTMLElement>(
          '[data-project-image-parallax]',
        );

        parallaxFrames.forEach((frame) => {
          const cardTrigger = frame.closest('[data-project-card]') ?? frame;
          gsap.fromTo(
            frame,
            { yPercent: -shift },
            {
              yPercent: shift,
              ease: 'none',
              scrollTrigger: {
                trigger: cardTrigger,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
              },
            },
          );
        });
      },
    );

    // Bottom editorial chapter strip
    gsap.from('[data-projects-transition]', {
      y: 20,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '[data-projects-transition]',
        start: 'top 90%',
        once: true,
      },
    });
  }, root);
}
