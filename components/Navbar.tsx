'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FaArrowRight, FaBars, FaMoon, FaSun, FaTimes } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';

interface NavbarProps {
  className?: string;
  onNavigate?: (sectionId: string) => void;
}

const SECTION_IDS = ['home', 'about', 'projects', 'skills', 'contact'] as const;

function LanguageSwitch({
  language,
  onChange,
  className = '',
}: {
  language: string;
  onChange: (lang: string) => void;
  className?: string;
}) {
  const options: { code: 'en' | 'am'; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'am', label: 'አማ' },
  ];

  return (
    <div
      className={`items-center rounded-full border border-slate-200/80 bg-slate-100/70 p-1 dark:border-white/10 dark:bg-white/5 ${className}`}
      role="group"
      aria-label="Language"
    >
      {options.map((opt) => {
        const active = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => onChange(opt.code)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide transition-all duration-300 ${
              active
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-indigo-500 dark:text-white'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar({ className = '', onNavigate }: NavbarProps) {
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const headerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const links = [
    { id: 'home', label: t.navbar.home },
    { id: 'about', label: t.navbar.about },
    { id: 'projects', label: t.navbar.projects },
    { id: 'skills', label: t.navbar.skills },
    { id: 'contact', label: t.navbar.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  const goTo = (id: string) => {
    setIsMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 ${className}`}
    >
      <div className="relative mx-auto max-w-6xl">
        <nav
          aria-label="Main navigation"
          className={`relative overflow-hidden rounded-2xl border px-3 py-2.5 transition-all duration-500 sm:px-4 ${
            scrolled
              ? 'border-slate-200/80 bg-white/85 shadow-lg shadow-slate-900/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#070b1a]/80 dark:shadow-black/20'
              : 'border-white/60 bg-white/60 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]'
          }`}
        >
          <motion.div
            style={{ scaleX: progress }}
            className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400"
          />

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goTo('home')}
              className="group flex items-center gap-2.5"
              aria-label="Aweke Adisie — home"
            >
              <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 font-display text-sm font-extrabold text-white shadow-md shadow-indigo-500/30 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                AA
                <span className="absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </span>
              <span className="flex flex-col text-left leading-none">
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                  Aweke Adisie
                </span>
                <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 sm:block">
                  Portfolio
                </span>
              </span>
            </button>

            <ul className="hidden items-center gap-1 lg:flex">
              {links.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => goTo(link.id)}
                      className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/30"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <LanguageSwitch
                language={language}
                onChange={setLanguage}
                className="hidden sm:flex"
              />

              <button
                type="button"
                onClick={toggleTheme}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/70 text-slate-600 transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-400/40 dark:hover:text-white"
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    {theme === 'dark' ? (
                      <FaSun className="h-4 w-4 text-amber-400" />
                    ) : (
                      <FaMoon className="h-4 w-4" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

              <button
                type="button"
                onClick={() => goTo('contact')}
                className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/40 lg:inline-flex"
              >
                {t.navbar.hireMe}
                <FaArrowRight className="h-3 w-3" />
              </button>

              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/70 text-slate-700 transition-colors hover:border-indigo-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 lg:hidden"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <FaTimes className="h-4 w-4" /> : <FaBars className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </nav>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-2xl shadow-slate-900/10 backdrop-blur-2xl dark:border-white/10 dark:bg-[#070b1a]/95 dark:shadow-black/40 lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {links.map((link, index) => {
                  const isActive = active === link.id;
                  return (
                    <motion.button
                      key={link.id}
                      type="button"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index }}
                      onClick={() => goTo(link.id)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                      <FaArrowRight className="h-3 w-3 opacity-60" />
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-3 dark:border-white/10">
                <LanguageSwitch language={language} onChange={setLanguage} className="flex" />
                <button
                  type="button"
                  onClick={() => goTo('contact')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25"
                >
                  {t.navbar.hireMe}
                  <FaArrowRight className="h-3 w-3" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
