import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-slate-200/80 bg-white/90 backdrop-blur-md'
          : 'border-b border-transparent bg-white/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-container items-center justify-between px-5 sm:px-8">
        {/* Minimalist Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-ink transition-opacity hover:opacity-85"
          aria-label="Navya Rajan — Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-mono text-xs font-medium tracking-tight text-white transition-colors group-hover:bg-accent">
            {PROFILE.initials}
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative whitespace-nowrap rounded-md px-3 py-1.5 text-[13.5px] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-accent'
                    : 'text-slate-600 hover:bg-slate-100/70 hover:text-ink'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3 -bottom-[18px] h-[2px] rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink transition-colors hover:bg-slate-50 lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-200/80 bg-white px-5 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent-soft text-accent'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-ink'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
