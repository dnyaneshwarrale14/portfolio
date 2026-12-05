import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, ShieldCheck, Sun, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onDownloadResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onDownloadResume,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
        Boolean
      ) as HTMLElement[];

      let current = 'hero';
      const offset = 140;
      for (const section of sections) {
        if (window.scrollY >= section.offsetTop - offset) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'border-b border-slate-200/80 bg-[#F8F9FA]/90 shadow-subtle backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B1320]/90'
          : 'border-b border-transparent bg-[#F8F9FA]/75 backdrop-blur-sm dark:bg-[#0B1320]/75'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1B365D] text-[#C5A059] shadow-sm transition-transform duration-200 group-hover:scale-105 dark:bg-[#152A49] dark:ring-1 dark:ring-[#C5A059]/30">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-tight text-[#1B365D] dark:text-white sm:text-base">
              {PERSONAL_INFO.name}
            </span>
            <span className="block font-mono text-[11px] font-medium text-[#5A6577] dark:text-slate-400">
              QA Engineer • {PERSONAL_INFO.experience}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                    isActive
                      ? 'text-[#1B365D] dark:text-[#E7D4AB]'
                      : 'text-[#5A6577] hover:text-[#1B365D] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#C5A059]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1B365D] transition hover:border-[#C5A059] hover:text-[#B0893F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:border-slate-700 dark:bg-[#111C2E] dark:text-slate-200 dark:hover:border-[#C5A059]"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onDownloadResume}
            className="hidden items-center gap-1.5 rounded-lg bg-[#1B365D] px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#152A49] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:bg-[#C5A059] dark:text-[#0B1320] dark:hover:bg-[#D9BC7F] sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1B365D] transition hover:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:border-slate-700 dark:bg-[#111C2E] dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1320] lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#1B365D]/10 text-[#1B365D] dark:bg-[#C5A059]/15 dark:text-[#E7D4AB]'
                        : 'text-[#333333] hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />}
                  </button>
                );
              })}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onDownloadResume();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B365D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#152A49] dark:bg-[#C5A059] dark:text-[#0B1320]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
