'use client';

import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import { FaEnvelope, FaLinkedin, FaTelegramPlane } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const navLinks = [
    { href: '#home', label: t.navbar.home },
    { href: '#about', label: t.navbar.about },
    { href: '#projects', label: t.navbar.projects },
    { href: '#skills', label: t.navbar.skills },
    { href: '#contact', label: t.navbar.contact },
  ];

  const socials: { href: string; label: string; icon: IconType; external: boolean }[] = [
    {
      href: 'https://www.linkedin.com/in/aweke-adisie-248a26373/',
      label: 'LinkedIn',
      icon: FaLinkedin,
      external: true,
    },
    { href: 'https://t.me/Comawecom', label: 'Telegram', icon: FaTelegramPlane, external: true },
    { href: 'mailto:awekeadisie@gmail.com', label: 'Email', icon: FaEnvelope, external: false },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050816] text-slate-300">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-indigo-600/20 blur-[100px]" />
        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />
        <div className="bg-grid absolute inset-0 opacity-20" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5" aria-label="Aweke Adisie — home">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 font-display text-sm font-extrabold text-white shadow-lg shadow-indigo-500/30">
                AA
              </span>
              <span className="font-display text-lg font-bold text-white">Aweke Adisie</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {t.footer.aboutDescription}
            </p>
            <div className="mt-5 flex gap-2.5">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    <span className="h-1 w-0 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400 transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href="mailto:awekeadisie@gmail.com"
                  className="break-all transition-colors hover:text-white"
                >
                  awekeadisie@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+251983424369" className="transition-colors hover:text-white">
                  +251 983 424 369
                </a>
              </li>
              <li>{t.contact.locationValue}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>{t.footer.copyright(year)}</p>
          <p className="text-center sm:text-right">{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
