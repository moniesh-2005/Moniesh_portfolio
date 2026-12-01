import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, NavSectionId } from '@/src/types/portfolio';

interface NavbarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
}

/**
 * Refined Warm Ivory architectural navigation bar:
 * [Brand Wordmark] — [5 single-line nav links] — [1 primary CTA]
 */
export function Navbar({ activeSection, onSelectSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: NavSectionId) => {
    onSelectSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      data-hero-nav
      className="relative z-30 w-full border-b border-[#111111]/12 bg-[#D8D0C2]"
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 sm:gap-8 px-5 sm:px-8 lg:px-10 py-4 sm:py-5">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#111111] whitespace-nowrap shrink-0 transition-colors hover:text-[#C52D2D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
        >
          MONIESH<span className="text-[#C52D2D]">®</span>
        </a>

        {/* Zone 2: Clean single-line typography navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              data-active={activeSection === item.id}
              className={`nav-underline cursor-pointer text-sm font-semibold tracking-tight transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] ${
                activeSection === item.id
                  ? 'text-[#111111]'
                  : 'text-[#1B1B1B]/78 hover:text-[#111111]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-sm bg-[#111111] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F5F3EF] transition-colors duration-200 hover:bg-[#C52D2D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          >
            Let&apos;s Talk
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-sm border border-[#111111]/18 bg-[#E4DED2] text-[#111111] cursor-pointer transition-colors hover:border-[#C52D2D] hover:text-[#C52D2D]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#111111]/10 bg-[#1B1B1B] px-5 py-4 text-[#F5F3EF]">
          <nav aria-label="Mobile Primary" className="mx-auto flex max-w-[1360px] flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center justify-between rounded-sm px-4 py-3 text-left text-base font-semibold transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-[#C52D2D] text-[#F5F3EF]'
                    : 'text-[#F5F3EF] hover:bg-[#F5F3EF]/10'
                }`}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
