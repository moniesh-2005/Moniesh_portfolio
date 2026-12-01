import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface HeroEntranceOptions {
  root: HTMLElement;
}

/**
 * Reusable GSAP entrance and scroll-exit choreography for the MONIESH® Hero section.
 * Pairs an initial editorial entrance with a scrubbed Warm Stone -> Deep Charcoal
 * scroll transition into About. Honors `prefers-reduced-motion` and cleans up via gsap.context().
 */
export function runHeroEntrance({ root }: HeroEntranceOptions): gsap.Context {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  return gsap.context(() => {
    if (prefersReducedMotion) {
      gsap.set(
        [
          '[data-hero-nav]',
          '[data-hero-nav-exit]',
          '[data-hero-kicker]',
          '[data-hero-line]',
          '[data-hero-intro]',
          '[data-hero-cta]',
          '[data-hero-media]',
          '[data-hero-scroll]',
          '[data-hero-scroll-exit]',
          '[data-hero-stage-exit]',
        ],
        { opacity: 1, y: 0, scale: 1, clearProps: 'transform' },
      );
      gsap.set('[data-hero-exit-curtain]', { opacity: 0 });
      return;
    }

    const tl = gsap.timeline({
      defaults: {
        ease: 'power3.out',
      },
    });

    tl.from('[data-hero-nav]', {
      y: -18,
      opacity: 0,
      duration: 0.65,
    })
      .from(
        '[data-hero-kicker]',
        {
          y: 16,
          opacity: 0,
          duration: 0.55,
        },
        '-=0.35',
      )
      .from(
        '[data-hero-line]',
        {
          yPercent: 110,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'expo.out',
        },
        '-=0.35',
      )
      .from(
        '[data-hero-intro]',
        {
          y: 22,
          opacity: 0,
          duration: 0.7,
        },
        '-=0.45',
      )
      .from(
        '[data-hero-cta]',
        {
          y: 18,
          opacity: 0,
          duration: 0.6,
        },
        '-=0.45',
      )
      .from(
        '[data-hero-media]',
        {
          y: 24,
          scale: 0.96,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
        },
        '-=0.55',
      )
      .from(
        '[data-hero-scroll]',
        {
          y: 12,
          opacity: 0,
          duration: 0.5,
        },
        '-=0.35',
      );

    // Smooth Hero-to-About scroll transition: gentle upward fade + Warm Stone -> Deep Black blend
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { isDesktop } = context.conditions ?? { isDesktop: true };

        const exitTl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        exitTl
          .to(
            '[data-hero-scroll-exit]',
            {
              y: isDesktop ? -10 : -6,
              opacity: 0,
              duration: 0.25,
              ease: 'power1.out',
            },
            0,
          )
          .to(
            '[data-hero-stage-exit]',
            {
              y: isDesktop ? -34 : -18,
              opacity: 0,
              duration: 0.65,
              ease: 'power1.inOut',
            },
            0,
          )
          .to(
            '[data-hero-exit-curtain]',
            {
              opacity: 1,
              duration: 0.75,
              ease: 'sine.inOut',
            },
            0.06,
          )
          .to(
            '[data-hero-nav-exit]',
            {
              y: -8,
              opacity: 0,
              duration: 0.4,
              ease: 'power1.inOut',
            },
            0.42,
          );
      },
    );
  }, root);
}
