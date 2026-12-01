import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ContactRevealOptions {
  root: HTMLElement;
}

/**
 * Reusable GSAP + ScrollTrigger entrance choreography for the closing Contact section.
 * Coordinates architectural hairline sweep, subtle 3D backdrop depth, masked typography,
 * Racing Red CTA entrance, batched channel cards, and closing footer settle.
 */
export function runContactReveal({
  root,
}: ContactRevealOptions): gsap.Context {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  return gsap.context(() => {
    if (prefersReducedMotion) {
      gsap.set(
        [
          '[data-contact-rule]',
          '[data-contact-canvas]',
          '[data-contact-kicker]',
          '[data-contact-headline-line]',
          '[data-contact-intro]',
          '[data-contact-cta]',
          '[data-contact-card]',
          '[data-contact-footer]',
        ],
        { opacity: 1, y: 0, scaleX: 1, clearProps: 'transform' },
      );
      return;
    }

    // Subtle vertical parallax settle on decorative 3D canvas
    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { isDesktop } = context.conditions ?? { isDesktop: true };
        gsap.fromTo(
          '[data-contact-canvas]',
          { y: isDesktop ? 22 : 10, opacity: 0.78 },
          {
            y: isDesktop ? -14 : -6,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.75,
            },
          },
        );
      },
    );

    // 1. Closing chapter entrance: hairline + heading first, followed subtly by kicker, intro, and Racing Red CTA
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: 'top 82%',
        once: true,
      },
    });

    headerTl
      .from('[data-contact-rule]', {
        scaleX: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
      .from(
        '[data-contact-headline-line]',
        {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.55',
      )
      .from(
        '[data-contact-kicker]',
        {
          y: 12,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform',
        },
        '-=0.6',
      )
      .from(
        '[data-contact-intro]',
        {
          y: 20,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.36',
      )
      .from(
        '[data-contact-cta]',
        {
          y: 18,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.4',
      );

    // 2. Staggered channel cards entrance across desktop & mobile
    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { isDesktop } = context.conditions ?? { isDesktop: true };
        const cards = gsap.utils.toArray<HTMLElement>('[data-contact-card]');
        gsap.set(cards, { opacity: 0, y: isDesktop ? 24 : 18 });

        ScrollTrigger.batch(cards, {
          start: isDesktop ? 'top 88%' : 'top 90%',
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

    // 3. Minimal closing portfolio footer reveal
    gsap.from('[data-contact-footer]', {
      y: 16,
      opacity: 0,
      duration: 0.72,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '[data-contact-footer]',
        start: 'top 95%',
        once: true,
      },
    });
  }, root);
}
