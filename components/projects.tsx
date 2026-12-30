'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import {
  FaArrowRight,
  FaCode,
  FaDumbbell,
  FaExternalLinkAlt,
  FaFilm,
  FaGraduationCap,
  FaMobileAlt,
  FaTimes,
  FaUtensils,
} from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import SectionHeading from './SectionHeading';

type Category = 'web' | 'mobile';
type Filter = 'all' | Category;

interface Project {
  index: number;
  title: string;
  description: string;
  technologies: string[];
  category: Category;
  liveDemo: string;
  accent: string;
  icon: IconType;
  year: string;
}

const projects: Project[] = [
  {
    index: 0,
    title: 'Restaurant Management App',
    description:
      'A collaborative restaurant management application with QR code ordering, real-time menu updates and table management. Built with Next.js and Firebase for responsive, scalable and secure operations.',
    technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary'],
    category: 'web',
    liveDemo: 'https://www.manyazewaleshetugibi.com/',
    accent: 'from-orange-500 via-rose-500 to-pink-600',
    icon: FaUtensils,
    year: '2024',
  },
  {
    index: 1,
    title: 'Online Course Sales Website',
    description:
      'An online training center and course marketplace where learners can browse, enroll in and purchase courses online. Built with Next.js and Firebase for a fast, smooth purchasing experience.',
    technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary'],
    category: 'web',
    liveDemo: 'https://mancourse.vercel.app/',
    accent: 'from-blue-500 via-indigo-600 to-violet-600',
    icon: FaGraduationCap,
    year: '2025',
  },
  {
    index: 2,
    title: 'Cinema Ticketing System',
    description:
      'A full-featured ticketing platform with movie listings, seat selection, real-time booking and secure payment integration. Includes a responsive UI and an admin dashboard for managing screenings and sales.',
    technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary', 'Chapa API'],
    category: 'web',
    liveDemo: 'https://ethocinema.netlify.app/',
    accent: 'from-amber-500 via-orange-500 to-red-600',
    icon: FaFilm,
    year: '2025',
  },
  {
    index: 3,
    title: 'Gym Management System',
    description:
      'A responsive gym website with dark/light mode, smooth animations, membership plans, Chapa payment integration and a strong, search-friendly structure.',
    technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary', 'Chapa API'],
    category: 'web',
    liveDemo: 'https://goldgymandkarate.netlify.app',
    accent: 'from-emerald-500 via-teal-500 to-cyan-600',
    icon: FaDumbbell,
    year: '2024',
  },
  {
    index: 4,
    title: 'EthioCinema Mobile App',
    description:
      'A React Native movie ticketing app for iOS and Android with movie listings, seat selection, secure checkout and a smooth, responsive interface.',
    technologies: ['React Native', 'Expo', 'Firebase', 'Framer Motion'],
    category: 'mobile',
    liveDemo: '',
    accent: 'from-violet-600 via-purple-600 to-fuchsia-600',
    icon: FaMobileAlt,
    year: '2025',
  },
];

export default function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<Project | null>(null);

  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: t.projects.filters.all },
    { key: 'web', label: t.projects.filters.web },
    { key: 'mobile', label: t.projects.filters.mobile },
  ];

  const filtered = filter === 'all' ? projects : projects.filter((project) => project.category === filter);

  const localize = (project: Project) => {
    const item = t.projects.list[project.index];
    return {
      title: item?.title || project.title,
      description: item?.description || project.description,
      technologies: item?.technologies?.length ? item.technologies : project.technologies,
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
    <section
      id="projects"
      className="relative scroll-mt-24 border-y border-slate-200/60 bg-slate-50/70 py-24 dark:border-white/5 dark:bg-white/[0.015] sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-40 dark:opacity-30" />
        <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-indigo-400/15 blur-[110px] dark:bg-indigo-600/15" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-cyan-300/20 blur-[110px] dark:bg-cyan-500/10" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {filters.map((item) => {
            const isActive = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                aria-pressed={isActive}
                className={`relative overflow-hidden rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  isActive
                    ? 'border-transparent text-white'
                    : 'border-slate-200/80 bg-white/70 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/25"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const localized = localize(project);
              const Icon = project.icon;
              const typeLabel =
                project.category === 'mobile' ? t.projects.typeMobile : t.projects.typeWeb;

              return (
                <motion.article
                  key={project.index}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.04 }}
                  whileHover={{ y: -8 }}
                  className="card group relative flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:shadow-indigo-500/10 dark:hover:shadow-indigo-500/5"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="relative block h-48 w-full overflow-hidden text-left"
                    aria-label={`${localized.title} — ${t.projects.details}`}
                  >
                    <span
                      className={`absolute inset-0 block bg-gradient-to-br ${project.accent} transition-transform duration-700 group-hover:scale-110`}
                    />
                    <span className="bg-grid absolute inset-0 block opacity-30 mix-blend-overlay" />

                    <span className="absolute left-4 top-4 flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/45" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                    </span>

                    <span className="absolute right-4 top-4 rounded-full bg-black/25 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {project.year}
                    </span>

                    <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border border-white/30 bg-white/15 text-white shadow-2xl backdrop-blur-md transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-9 w-9" />
                    </span>

                    <span className="pointer-events-none absolute -left-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 group-hover:left-[150%]" />

                    <span className="absolute bottom-3 left-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85">
                      {typeLabel}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="text-left"
                    >
                      <h3 className="font-display text-lg font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-300">
                        {localized.title}
                      </h3>
                    </button>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {localized.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {localized.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="chip !px-2.5 !py-1 !text-[11px]">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-2 pt-1">
                      {project.liveDemo ? (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/35"
                        >
                          <FaExternalLinkAlt className="h-3 w-3" />
                          {t.projects.liveDemo}
                        </a>
                      ) : (
                        <span className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                          <FaCode className="h-3.5 w-3.5" />
                          {t.projects.comingSoon}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white/60 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:text-white"
                      >
                        {t.projects.details}
                        <FaArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && selectedLocalized && (
          <motion.div
            key="project-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedLocalized.title}
          >
            <div
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
              onClick={() => setSelected(null)}
            />

            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-slate-200/80 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0b1224] sm:rounded-3xl"
            >
              <div className={`relative h-36 overflow-hidden bg-gradient-to-br ${selected.accent} sm:h-44`}>
                <div className="bg-grid absolute inset-0 opacity-30 mix-blend-overlay" />
                {(() => {
                  const Icon = selected.icon;
                  return (
                    <Icon className="absolute bottom-5 right-8 h-24 w-24 text-white/25 sm:h-28 sm:w-28" />
                  );
                })()}
                <span className="absolute left-6 top-6 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur">
                  {selected.category === 'mobile' ? t.projects.typeMobile : t.projects.typeWeb}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur transition hover:bg-black/40"
                  aria-label={t.projects.close}
                >
                  <FaTimes className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                    {selectedLocalized.title}
                  </h3>
                  <span className="shrink-0 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500 dark:border-white/10 dark:text-slate-400">
                    {selected.year}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {selectedLocalized.description}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                    {t.projects.techLabel}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedLocalized.technologies.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {selected.liveDemo ? (
                    <a
                      href={selected.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1"
                    >
                      <FaExternalLinkAlt className="h-3.5 w-3.5" />
                      {t.projects.liveDemo}
                    </a>
                  ) : (
                    <span className="btn-secondary flex-1 cursor-default opacity-70">
                      {t.projects.comingSoon}
                    </span>
                  )}
                  <button type="button" onClick={() => setSelected(null)} className="btn-secondary flex-1">
                    {t.projects.close}
                  </button>
                </div>

                <p className="mt-4 flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
                  <FaCode className="h-3 w-3" />
                  {t.projects.sourceNote}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
