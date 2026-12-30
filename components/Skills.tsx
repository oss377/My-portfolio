'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import { FaJava, FaNodeJs, FaReact, FaTimes } from 'react-icons/fa';
import {
  SiCloudinary,
  SiCplusplus,
  SiFirebase,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiReact as SiReactNative,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { useLanguage } from '@/context/LanguageContext';
import SectionHeading from './SectionHeading';

type SkillCategory = 'frontend' | 'backend' | 'mobile' | 'database' | 'tools';
type Filter = 'all' | SkillCategory;

interface Skill {
  name: string;
  category: SkillCategory;
  proficiency: number;
  icon: IconType;
  color: string;
  tile: string;
}

const skills: Skill[] = [
  {
    name: 'React',
    category: 'frontend',
    proficiency: 5,
    icon: FaReact,
    color: 'text-cyan-500',
    tile: 'from-cyan-500/20 to-sky-500/20',
  },
  {
    name: 'React Native',
    category: 'mobile',
    proficiency: 4,
    icon: SiReactNative,
    color: 'text-sky-500',
    tile: 'from-sky-500/20 to-blue-500/20',
  },
  {
    name: 'Next.js',
    category: 'frontend',
    proficiency: 5,
    icon: SiNextdotjs,
    color: 'text-slate-900 dark:text-white',
    tile: 'from-slate-500/20 to-slate-900/10',
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    proficiency: 4,
    icon: SiTypescript,
    color: 'text-blue-500',
    tile: 'from-blue-500/20 to-sky-500/20',
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    proficiency: 5,
    icon: SiTailwindcss,
    color: 'text-teal-500',
    tile: 'from-teal-500/20 to-cyan-500/20',
  },
  {
    name: 'PostgreSQL',
    category: 'database',
    proficiency: 4,
    icon: SiPostgresql,
    color: 'text-sky-600 dark:text-sky-400',
    tile: 'from-sky-500/20 to-indigo-500/20',
  },
  {
    name: 'MongoDB',
    category: 'database',
    proficiency: 4,
    icon: SiMongodb,
    color: 'text-emerald-600 dark:text-emerald-400',
    tile: 'from-emerald-500/20 to-green-500/20',
  },
  {
    name: 'Node.js',
    category: 'backend',
    proficiency: 4,
    icon: FaNodeJs,
    color: 'text-green-500',
    tile: 'from-green-500/20 to-emerald-500/20',
  },
  {
    name: 'Firebase',
    category: 'backend',
    proficiency: 4,
    icon: SiFirebase,
    color: 'text-amber-500',
    tile: 'from-amber-500/20 to-orange-500/20',
  },
  {
    name: 'Java',
    category: 'mobile',
    proficiency: 4,
    icon: FaJava,
    color: 'text-red-500',
    tile: 'from-red-500/20 to-orange-500/20',
  },
  {
    name: 'C++',
    category: 'backend',
    proficiency: 3,
    icon: SiCplusplus,
    color: 'text-blue-600 dark:text-blue-400',
    tile: 'from-blue-600/20 to-indigo-500/20',
  },
  {
    name: 'Cloudinary',
    category: 'tools',
    proficiency: 4,
    icon: SiCloudinary,
    color: 'text-violet-500',
    tile: 'from-violet-500/20 to-purple-500/20',
  },
];

const categoryOrder: Filter[] = ['all', 'frontend', 'backend', 'mobile', 'database', 'tools'];

export default function Skills() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<Skill | null>(null);

  const filtered = filter === 'all' ? skills : skills.filter((skill) => skill.category === filter);

  const categoryLabel = (category: string) => t.skills.categories[category] || category;

  const localize = (skill: Skill) => {
    const item = t.skills.list.find((entry) => entry.name === skill.name);
    return {
      description: item?.description || '',
      level: t.skills.levels[skill.proficiency] || String(skill.proficiency),
      categoryLabel: categoryLabel(skill.category),
    };
  };

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const selectedLocalized = selected ? localize(selected) : null;

  return (
    <section id="skills" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-indigo-400/15 blur-[110px] dark:bg-indigo-600/15" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-fuchsia-300/20 blur-[110px] dark:bg-fuchsia-600/10" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          description={t.skills.description}
        />
        <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
          {t.skills.clickHint}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {categoryOrder.map((key) => {
            const isActive = filter === key;
            const label = key === 'all' ? t.skills.all : categoryLabel(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={isActive}
                className={`relative overflow-hidden rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-300 sm:text-sm ${
                  isActive
                    ? 'border-transparent text-white'
                    : 'border-slate-200/80 bg-white/70 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-filter"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/25"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.button
                  key={`${filter}-${skill.name}`}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: 'easeOut', delay: index * 0.03 }}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelected(skill)}
                  className="group relative flex flex-col items-center gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 p-5 text-center shadow-sm backdrop-blur transition-colors duration-300 hover:border-indigo-300/70 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/30 dark:hover:bg-white/[0.05]"
                  aria-label={`${skill.name} — ${t.skills.clickHint}`}
                >
                  <span className="pointer-events-none absolute inset-x-8 -top-10 h-20 rounded-full bg-indigo-500/25 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                  <span
                    className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${skill.tile} ${skill.color} ring-1 ring-inset ring-slate-900/5 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 dark:ring-white/10`}
                  >
                    <Icon className="h-7 w-7" />
                  </span>

                  <span className="relative font-display text-sm font-bold text-slate-800 dark:text-slate-100">
                    {skill.name}
                  </span>

                  <span className="relative flex items-center gap-1" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, dot) => (
                      <span
                        key={dot}
                        className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                          dot < skill.proficiency
                            ? 'bg-gradient-to-r from-indigo-500 to-cyan-400'
                            : 'bg-slate-200 dark:bg-white/10'
                        }`}
                      />
                    ))}
                  </span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && selectedLocalized && (
          <motion.div
            key="skill-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
          >
            <div
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
              onClick={() => setSelected(null)}
            />

            <motion.div
              initial={{ y: 30, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0b1224]"
            >
              <div className="relative overflow-hidden p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-indigo-500/15 blur-3xl" />

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-500 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
                  aria-label={t.skills.close}
                >
                  <FaTimes className="h-4 w-4" />
                </button>

                {(() => {
                  const Icon = selected.icon;
                  return (
                    <div className="relative flex items-center gap-4">
                      <span
                        className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${selected.tile} ${selected.color} ring-1 ring-inset ring-slate-900/5 dark:ring-white/10`}
                      >
                        <Icon className="h-8 w-8" />
                      </span>
                      <div className="min-w-0 pr-8">
                        <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                          {selected.name}
                        </h3>
                        <span className="mt-1.5 inline-flex rounded-full border border-indigo-500/20 bg-indigo-500/[0.07] px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300">
                          {selectedLocalized.categoryLabel}
                        </span>
                      </div>
                    </div>
                  );
                })()}

                <div className="relative mt-6">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span className="uppercase tracking-[0.14em]">{t.skills.proficiency}</span>
                    <span className="text-indigo-600 dark:text-indigo-300">
                      {selectedLocalized.level}
                    </span>
                  </div>
                  <div className="mt-2.5 flex gap-1.5">
                    {Array.from({ length: 5 }).map((_, bar) => (
                      <motion.span
                        key={bar}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.12 + bar * 0.07, duration: 0.3 }}
                        style={{ originX: 0 }}
                        className={`h-2 flex-1 rounded-full ${
                          bar < selected.proficiency
                            ? 'bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400'
                            : 'bg-slate-200 dark:bg-white/10'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="relative mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {selectedLocalized.description}
                </p>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="btn-secondary relative mt-7 w-full"
                >
                  {t.skills.close}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
