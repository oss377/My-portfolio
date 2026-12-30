'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import type { IconType } from 'react-icons';
import { FaBriefcase, FaHandshake, FaLaptopCode, FaRocket } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import SectionHeading from './SectionHeading';

function Counter({ value, suffix = '+' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: IconType;
  accent: string;
}

export default function Stats() {
  const { t } = useLanguage();

  const stats: StatItem[] = [
    {
      value: 2,
      suffix: '+',
      label: t.stats.years,
      icon: FaBriefcase,
      accent: 'from-indigo-500 to-blue-500',
    },
    {
      value: 5,
      suffix: '+',
      label: t.stats.projects,
      icon: FaRocket,
      accent: 'from-violet-500 to-fuchsia-500',
    },
    {
      value: 4,
      suffix: '+',
      label: t.stats.clients,
      icon: FaHandshake,
      accent: 'from-cyan-500 to-teal-500',
    },
    {
      value: 13,
      suffix: '+',
      label: t.stats.technologies,
      icon: FaLaptopCode,
      accent: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <section id="stats" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.stats.eyebrow} title={t.stats.title} description={t.stats.subtitle} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative mt-12 overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-[#0b1230] via-[#151046] to-[#1a0b33] px-5 py-10 text-white shadow-2xl shadow-indigo-500/20 sm:px-10 sm:py-14"
        >
          <div className="pointer-events-none absolute inset-0">
            <div
              className="animate-blob absolute -left-10 -top-16 h-56 w-56 rounded-full bg-indigo-500/30 blur-[90px]"
            />
            <div
              className="animate-blob absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-cyan-400/20 blur-[90px]"
              style={{ animationDelay: '2.5s' }}
            />
            <div className="bg-grid absolute inset-0 opacity-25" />
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-5 text-center backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.09] sm:p-6"
                >
                  <div
                    className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${stat.accent} opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-45`}
                  />
                  <span
                    className={`relative mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stat.accent} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="relative mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="relative mt-1.5 text-xs font-medium leading-snug text-indigo-100/75 sm:text-sm">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
