'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import {
  FaArrowRight,
  FaDatabase,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMobileAlt,
  FaReact,
  FaTelegramPlane,
} from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const socials = [
  { href: 'https://www.linkedin.com/in/aweke-adisie-248a26373/', label: 'LinkedIn', icon: FaLinkedin },
  { href: 'https://t.me/Comawecom', label: 'Telegram', icon: FaTelegramPlane },
  { href: 'https://github.com', label: 'GitHub', icon: FaGithub },
  { href: 'mailto:awekeadisie@gmail.com', label: 'Email', icon: FaEnvelope },
];

export default function Hero() {
  const { t, language } = useLanguage();
  const roles = t.home.roles.length ? t.home.roles : ['Web Developer'];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    setRoleIndex(0);
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, [roles.length, language]);

  const role = roles[roleIndex % roles.length];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden pb-24 pt-28 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/80 via-transparent to-transparent dark:from-indigo-950/30" />
        <div
          className="animate-blob absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-indigo-400/30 blur-[110px] dark:bg-indigo-600/25"
        />
        <div
          className="animate-blob absolute -right-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-fuchsia-400/25 blur-[110px] dark:bg-fuchsia-600/20"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="animate-blob absolute -bottom-20 left-1/3 h-[24rem] w-[24rem] rounded-full bg-cyan-300/30 blur-[110px] dark:bg-cyan-500/20"
          style={{ animationDelay: '4s' }}
        />
        <div className="bg-grid absolute inset-0 opacity-60 dark:opacity-40" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-8">
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-700 backdrop-blur dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t.home.available}
            </span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-sm font-bold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300"
          >
            {t.home.greeting}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-2 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-[4.3rem]"
          >
            Aweke <span className="text-gradient block">Adisie</span>
          </motion.h1>

          <motion.div variants={fadeUp} className="mt-5 flex h-9 items-center gap-3">
            <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
            <div className="relative h-9 flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={role}
                  initial={{ y: 26, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -26, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="absolute inset-0 flex items-center font-display text-lg font-semibold text-slate-700 dark:text-slate-200 sm:text-xl"
                >
                  {role}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
          >
            {t.home.description}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('projects')}
              className="btn-primary group"
            >
              {t.home.viewWork}
              <FaArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/aweke%20adisie%20(2).pdf"
              download="Aweke_Adisie_Resume.pdf"
              className="btn-secondary group"
            >
              <FaDownload className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              {t.home.downloadCv}
            </motion.a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
              {t.contact.connect}
            </span>
            <span className="h-px w-6 bg-slate-300 dark:bg-white/15" />
            <div className="flex items-center gap-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    title={social.label}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.94 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/70 text-slate-600 backdrop-blur transition-colors duration-300 hover:border-indigo-400 hover:bg-indigo-500 hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:bg-indigo-500"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="relative mx-auto flex w-full items-center justify-center"
        >
          <div className="relative aspect-square w-[260px] sm:w-[340px] lg:w-[400px]">
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-cyan-400 opacity-40 blur-3xl dark:opacity-50" />

            <div
              className="animate-spin-slow absolute -inset-1 rounded-full opacity-70 blur-[1px]"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg, rgba(99,102,241,0.75) 80deg, transparent 170deg, rgba(34,211,238,0.75) 260deg, transparent 360deg)',
              }}
            />

            <div className="animate-spin-slow absolute -inset-5 rounded-full border border-dashed border-indigo-400/40">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 shadow-[0_0_12px_rgba(99,102,241,0.9)]" />
            </div>
            <div className="animate-spin-reverse absolute -inset-10 hidden rounded-full border border-dashed border-cyan-400/25 sm:block">
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
            </div>

            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400 p-[3px] shadow-2xl shadow-indigo-500/30 dark:shadow-indigo-500/20">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <Image
                  src="/my photo.JPG"
                  alt="Portrait of Aweke Adisie"
                  fill
                  priority
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 340px, 400px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-indigo-950/35 via-transparent to-transparent" />
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-strong absolute -right-2 top-8 flex items-center gap-2.5 rounded-2xl px-3 py-2 sm:-right-7 sm:top-12 sm:px-3.5 sm:py-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/15 text-sky-500">
                <FaReact className="animate-spin-slow h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Frontend
                </span>
                <span className="block text-xs font-bold text-slate-900 dark:text-white">
                  React &amp; Next.js
                </span>
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-strong absolute -left-2 bottom-16 flex items-center gap-2.5 rounded-2xl px-3 py-2 sm:-left-7 sm:bottom-20 sm:px-3.5 sm:py-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-500">
                <FaDatabase className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Backend
                </span>
                <span className="block text-xs font-bold text-slate-900 dark:text-white">
                  PostgreSQL &amp; Prisma
                </span>
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-strong absolute -bottom-3 right-2 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500">
                <FaMobileAlt className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Mobile
                </span>
                <span className="block text-xs font-bold text-slate-900 dark:text-white">
                  iOS &amp; Android
                </span>
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="group absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400 transition-colors hover:text-indigo-500 dark:text-slate-500 dark:hover:text-indigo-300 md:flex"
        aria-label={t.home.scroll}
      >
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-current p-1.5">
          <span className="h-1.5 w-1 rounded-full bg-current animate-bounce" />
        </span>
        {t.home.scroll}
      </motion.button>
    </section>
  );
}
