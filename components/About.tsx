'use client';

import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';
import {
  FaCheckCircle,
  FaEnvelope,
  FaGraduationCap,
  FaLaptopCode,
  FaMapMarkerAlt,
  FaMobileAlt,
} from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import SectionHeading from './SectionHeading';

const factIcons = [FaMapMarkerAlt, FaGraduationCap, FaLaptopCode, FaCheckCircle];
const serviceIcons = [FaLaptopCode, FaMobileAlt];
const serviceAccents = ['from-indigo-500 to-blue-500', 'from-violet-500 to-fuchsia-500'];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-violet-400/15 blur-[110px] dark:bg-violet-600/15" />
        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-[110px] dark:bg-cyan-500/10" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} description={t.about.description} />

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative"
          >
            <div className="card relative overflow-hidden">
              <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 px-6 py-6 sm:px-7">
                <div className="bg-grid absolute inset-0 opacity-40" />
                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/20 blur-2xl" />
                <div className="relative flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-white/60 bg-white/20 shadow-lg">
                    <Image
                      src="/my photo.JPG"
                      alt="Aweke Adisie"
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-bold text-white">Aweke Adisie</p>
                    <p className="mt-0.5 text-xs font-semibold leading-snug text-white/85 sm:text-sm">
                      {t.about.role}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                  {t.about.factsTitle}
                </p>
                <div className="mt-3 space-y-2.5">
                  {t.about.facts.map((fact, index) => {
                    const Icon = factIcons[index] ?? FaCheckCircle;
                    return (
                      <motion.div
                        key={fact.label}
                        initial={{ opacity: 0, x: -14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
                        className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-slate-50/70 px-3.5 py-3 transition-colors duration-300 hover:border-indigo-300/60 hover:bg-indigo-50/60 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-indigo-400/20 dark:hover:bg-white/[0.05]"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/15 to-violet-500/15 text-indigo-500 dark:text-indigo-300">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                            {fact.label}
                          </p>
                          <p className="text-sm font-semibold leading-snug text-slate-800 dark:text-slate-200">
                            {fact.value}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <a
                  href="mailto:awekeadisie@gmail.com"
                  className="group mt-5 flex items-center gap-3 rounded-2xl border border-indigo-500/15 bg-indigo-500/[0.06] px-4 py-3 transition-colors duration-300 hover:border-indigo-500/35 hover:bg-indigo-500/10 dark:border-indigo-400/15 dark:bg-indigo-400/[0.07]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-md shadow-indigo-500/25">
                    <FaEnvelope className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                      {t.contact.emailLabel}
                    </span>
                    <span className="block truncate text-sm font-semibold text-slate-800 transition-colors group-hover:text-indigo-600 dark:text-slate-200 dark:group-hover:text-indigo-300">
                      awekeadisie@gmail.com
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="space-y-6"
          >
            <motion.div variants={fadeUp} className="card relative overflow-hidden p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-500/10 blur-2xl" />
              <span className="pointer-events-none absolute left-0 top-8 h-16 w-1 rounded-r-full bg-gradient-to-b from-indigo-500 to-cyan-400" />
              <p className="relative pl-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[17px] sm:leading-8">
                {t.about.longDescription}
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                <span className="h-5 w-1 rounded-full bg-gradient-to-b from-indigo-500 to-cyan-400" />
                {t.about.servicesTitle}
              </h3>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {t.about.services.map((service, index) => {
                  const Icon = serviceIcons[index] ?? FaLaptopCode;
                  const accent = serviceAccents[index] ?? serviceAccents[0];
                  return (
                    <motion.div
                      key={service.title}
                      whileHover={{ y: -6 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                      className="card group relative overflow-hidden p-5"
                    >
                      <div
                        className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${accent} opacity-10 blur-xl transition-opacity duration-500 group-hover:opacity-30`}
                      />
                      <span
                        className={`relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-lg shadow-indigo-500/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <h4 className="relative mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                        {service.title}
                      </h4>
                      <p className="relative mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {service.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
