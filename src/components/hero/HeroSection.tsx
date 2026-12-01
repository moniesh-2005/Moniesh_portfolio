import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { Navbar } from '@/src/components/layout/Navbar';
import { runHeroEntrance } from '@/src/animations/gsapHeroEntrance';
import { scrollToTarget, useSmoothScroll } from '@/src/animations/useSmoothScroll';
import { NavSectionId } from '@/src/types/portfolio';

const HERO_CHARACTER_VIDEO =
  '/assets/aistudio/Animate_seated_cartoon_character_ef814492_50a10657.mp4';
const HERO_CHARACTER_POSTER = '/assets/aistudio/character-poster.jpg';

export interface HeroSectionProps {
  requestedSection?: { id: NavSectionId; nonce: number } | null;
}

/**
 * Full-screen Hero section for MONIESH®.
 * Warm Ivory editorial canvas paired with bold Deep Black typography,
 * selective Racing Red accents, and the interactive 16:9 character cinema frame.
 */
export function HeroSection({ requestedSection }: HeroSectionProps) {
  const heroRootRef = useRef<HTMLDivElement>(null);
  const heroStageRef = useRef<HTMLElement>(null);
  const mediaFrameRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const targetPointerRef = useRef({ x: 0, y: 0 });
  const isTouchModeRef = useRef(false);
  const clickPulseRef = useRef(0);

  const [activeSection, setActiveSection] = useState<NavSectionId>('home');

  const { scrollToTop } = useSmoothScroll();

  useEffect(() => {
    if (!heroRootRef.current) return;
    const ctx = runHeroEntrance({ root: heroRootRef.current });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      // Autoplay fallback gracefully keeps the poster frame visible if blocked
    });
  }, []);

  useEffect(() => {
    const frame = mediaFrameRef.current;
    if (!frame) return;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    const coarseOnlyQuery = window.matchMedia('(pointer: coarse)');
    const anyFinePointerQuery = window.matchMedia('(any-pointer: fine)');

    isTouchModeRef.current =
      coarseOnlyQuery.matches && !anyFinePointerQuery.matches;

    let rafId = 0;
    let lastTime = performance.now();
    let currentX = 0;
    let currentY = 0;
    let currentPulse = 0;

    const resetTransforms = () => {
      frame.style.transform = '';
      if (haloRef.current) {
        haloRef.current.style.transform = '';
      }
    };

    const tick = (now: number) => {
      if (reducedMotionQuery.matches) {
        rafId = 0;
        resetTransforms();
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const t = now / 1000;
      const isTouchOnly = isTouchModeRef.current;

      const goalX = isTouchOnly
        ? Math.sin(t * 0.75) * 0.22
        : targetPointerRef.current.x;
      const goalY = isTouchOnly
        ? Math.sin(t * 1.15) * 0.34
        : targetPointerRef.current.y;

      const smoothing = 1 - Math.exp(-(isTouchOnly ? 4.5 : 8.5) * dt);
      currentX += (goalX - currentX) * smoothing;
      currentY += (goalY - currentY) * smoothing;

      clickPulseRef.current *= Math.exp(-10 * dt);
      currentPulse +=
        (clickPulseRef.current - currentPulse) * (1 - Math.exp(-16 * dt));

      const translateX = currentX * 16;
      const translateY = currentY * 10;
      const rotateY = currentX * 7;
      const rotateX = -currentY * 5.5;
      const scale = 1 - currentPulse * 0.018;

      frame.style.transform = `perspective(900px) translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;

      if (haloRef.current) {
        const haloX = -currentX * 14;
        const haloY = -currentY * 9;
        haloRef.current.style.transform = `translate3d(${haloX.toFixed(2)}px, ${haloY.toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleWindowBlur = () => {
      targetPointerRef.current.x = 0;
      targetPointerRef.current.y = 0;
    };

    const handlePreferenceChange = () => {
      isTouchModeRef.current =
        coarseOnlyQuery.matches && !anyFinePointerQuery.matches;

      if (reducedMotionQuery.matches) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        targetPointerRef.current.x = 0;
        targetPointerRef.current.y = 0;
        currentX = 0;
        currentY = 0;
        resetTransforms();
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('blur', handleWindowBlur);
    reducedMotionQuery.addEventListener('change', handlePreferenceChange);
    coarseOnlyQuery.addEventListener('change', handlePreferenceChange);
    anyFinePointerQuery.addEventListener('change', handlePreferenceChange);

    if (!reducedMotionQuery.matches) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('blur', handleWindowBlur);
      reducedMotionQuery.removeEventListener('change', handlePreferenceChange);
      coarseOnlyQuery.removeEventListener('change', handlePreferenceChange);
      anyFinePointerQuery.removeEventListener('change', handlePreferenceChange);
      resetTransforms();
    };
  }, []);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') {
      isTouchModeRef.current = true;
      targetPointerRef.current.x = 0;
      targetPointerRef.current.y = 0;
      return;
    }

    isTouchModeRef.current = false;
    const container = heroStageRef.current ?? heroRootRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = Math.max(
      -1,
      Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2),
    );
    const ny = Math.max(
      -1,
      Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2),
    );

    targetPointerRef.current.x = nx;
    targetPointerRef.current.y = ny;
  };

  const handleHeroPointerLeave = () => {
    targetPointerRef.current.x = 0;
    targetPointerRef.current.y = 0;
  };

  const scrollToSection = (sectionId: string) => {
    scrollToTarget(sectionId);
  };

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sectionIds: NavSectionId[] = [
      'home',
      'about',
      'projects',
      'experience',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          setActiveSection(id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!requestedSection) return;
    setActiveSection(requestedSection.id);
    if (requestedSection.id === 'home') {
      scrollToTop();
    } else {
      scrollToSection(requestedSection.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedSection]);

  const handleSelectSection = (section: NavSectionId) => {
    setActiveSection(section);
    if (section === 'home') {
      scrollToTop();
    } else {
      scrollToSection(section);
    }
  };

  return (
    <div
      ref={heroRootRef}
      id="home"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      onPointerCancel={handleHeroPointerLeave}
      className="relative min-h-[140svh] w-full overflow-x-clip bg-[#D8D0C2]"
    >
      {/* Sticky full-viewport hero studio stage & editorial overlay */}
      <section
        ref={heroStageRef}
        className="sticky top-0 flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#D8D0C2]"
      >
        {/* Subtle Warm Stone studio light falloff */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(58% 58% at 72% 48%, rgba(228, 222, 210, 0.65) 0%, rgba(216, 208, 194, 0) 74%)',
          }}
        />

        {/* Deep Black scroll-exit layer smoothly darkening Warm Stone into About */}
        <div
          data-hero-exit-curtain
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[15] bg-[#111111] opacity-0 will-change-[opacity]"
        />

        {/* Refined Warm Stone Top Navigation Bar */}
        <div
          data-hero-nav-exit
          className="relative z-30 will-change-[transform,opacity]"
        >
          <Navbar
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
          />
        </div>

        {/* Main Hero Content Grid (Left typographic zone + Right 16:9 animated character showcase) */}
        <main className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-10 pb-6 sm:pb-8 pt-6 sm:pt-8">
          <div
            data-hero-stage-exit
            className="my-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8 sm:gap-10 lg:gap-14 py-4 sm:py-6 will-change-transform"
          >
            <div className="pointer-events-auto w-full max-w-lg md:max-w-[46%] lg:max-w-[47%]">
              {/* Clean unboxed editorial kicker */}
              <p
                data-hero-kicker
                className="mb-3 sm:mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold tracking-wide text-[#4D4942]"
              >
                <span>Creative Developer</span>
                <span aria-hidden="true" className="text-[#C52D2D]">
                  ·
                </span>
                <span>AI &amp; Interactive 3D</span>
                <span aria-hidden="true" className="text-[#C52D2D]">
                  ·
                </span>
                <span className="text-[#111111]">Available 2026</span>
              </p>

              {/* Oversized Bold Deep Black Agency Typography */}
              <h1 className="font-display text-[clamp(2.55rem,5.6vw,5.4rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#111111] [text-wrap:balance]">
                <span className="block overflow-hidden pb-1">
                  <span data-hero-line className="block">
                    BUILDING
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span data-hero-line className="block">
                    BEYOND
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span data-hero-line className="block text-[#111111]">
                    THE CODE<span className="text-[#C52D2D]">.</span>
                  </span>
                </span>
              </h1>

              {/* Concise Introduction */}
              <p
                data-hero-intro
                className="mt-4 sm:mt-5 max-w-md text-sm sm:text-base lg:text-lg font-medium leading-relaxed text-[#1B1B1B]/82"
              >
                Full-stack developer exploring AI, software engineering and
                creative technology.
              </p>

              {/* Primary & Secondary Actions */}
              <div
                data-hero-cta
                className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => handleSelectSection('projects')}
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-sm bg-[#111111] px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-[#F5F3EF] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-[#C52D2D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                >
                  <span>Explore Work</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C52D2D] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 group-hover:text-[#F5F3EF]" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectSection('contact')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#111111]/25 bg-[#E4DED2] px-4 sm:px-5 py-3 text-xs sm:text-sm font-semibold text-[#111111] transition-all duration-200 hover:border-[#C52D2D] hover:text-[#C52D2D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Get in Touch</span>
                </button>
              </div>
            </div>

            {/* Right-side Cinematic Character Showcase (Preserves 16:9 ratio & mouse parallax) */}
            <div
              data-hero-media
              className="pointer-events-auto relative flex w-full items-center justify-center md:w-[50%] lg:w-[49%] md:justify-end"
            >
              {/* Subtle neutral depth shadow behind the frame */}
              <div
                ref={haloRef}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 sm:-inset-6 rounded-2xl opacity-65 blur-2xl will-change-transform"
                style={{
                  background:
                    'radial-gradient(62% 62% at 50% 50%, rgba(17, 17, 17, 0.16) 0%, rgba(17, 17, 17, 0.05) 60%, transparent 100%)',
                }}
              />

              <div
                ref={mediaFrameRef}
                onClick={() => {
                  clickPulseRef.current = 1;
                }}
                role="button"
                tabIndex={0}
                aria-label="Animated developer character showcase"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    clickPulseRef.current = 1;
                  }
                }}
                className="group relative w-full max-w-[480px] md:max-w-[600px] cursor-pointer rounded-xl sm:rounded-2xl border border-[#111111]/25 bg-[#1B1B1B] p-2 sm:p-2.5 shadow-[0_32px_68px_-20px_rgba(17,17,17,0.46),inset_0_1px_0_rgba(216,208,194,0.14)] will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-lg sm:rounded-xl bg-[#111111]">
                  <video
                    ref={videoRef}
                    src={HERO_CHARACTER_VIDEO}
                    poster={HERO_CHARACTER_POSTER}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-label="Animated cartoon developer character"
                    className="block h-full w-full aspect-video object-cover select-none"
                  />

                  {/* Subtle cinematic matte edge vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-lg sm:rounded-xl"
                    style={{
                      background:
                        'radial-gradient(115% 110% at 50% 48%, transparent 62%, rgba(17, 17, 17, 0.42) 100%)',
                      boxShadow:
                        'inset 0 0 24px rgba(17, 17, 17, 0.3), inset 0 1px 0 rgba(245, 243, 239, 0.14)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Minimal Editorial Bottom Scroll Indicator */}
          <div
            data-hero-scroll-exit
            className="pointer-events-auto flex justify-center pt-2 pb-1 will-change-[transform,opacity]"
          >
            <div data-hero-scroll>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              aria-label="Scroll to explore portfolio sections"
              className="group inline-flex cursor-pointer flex-col items-center gap-2.5 rounded-sm px-4 py-1 text-[#111111]/85 transition-colors duration-200 hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em]">
                SCROLL TO EXPLORE
              </span>

              <span
                aria-hidden="true"
                className="relative h-7 w-[1.5px] overflow-hidden rounded-full bg-[#111111]/22"
              >
                <span className="scroll-line-glide absolute inset-x-0 top-0 h-4 w-full rounded-full bg-gradient-to-b from-[#111111] via-[#1B1B1B] to-[#C52D2D]" />
              </span>

              <ArrowDown
                aria-hidden="true"
                className="scroll-arrow-nudge h-3.5 w-3.5 text-[#111111] transition-colors duration-200 group-hover:text-[#C52D2D]"
              />
            </button>
            </div>
          </div>
        </main>
      </section>
    </div>
  );
}
