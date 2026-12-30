'use client';

import { useState, FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCheckCircle, FaEnvelope, FaPaperPlane } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';

export default function Newsletter() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t.newsletter.invalid);
      return;
    }
    setError('');
    setSubscribed(true);
  };

  return (
    <section id="newsletter" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[2.5rem] border border-indigo-200/60 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 px-6 py-12 shadow-xl shadow-indigo-500/5 dark:border-white/10 dark:from-[#0b1230] dark:via-[#0d1026] dark:to-[#0a1a2e] dark:shadow-none sm:px-12 sm:py-14"
        >
          <div className="pointer-events-none absolute inset-0">
            <div
              className="animate-blob absolute -left-16 -top-20 h-56 w-56 rounded-full bg-indigo-400/25 blur-3xl dark:bg-indigo-600/25"
            />
            <div
              className="animate-blob absolute -bottom-24 -right-10 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl dark:bg-cyan-500/15"
              style={{ animationDelay: '2.5s' }}
            />
            <div className="bg-grid absolute inset-0 opacity-50 dark:opacity-30" />
          </div>

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/[0.07] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-600 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
                {t.newsletter.eyebrow}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {t.newsletter.title}
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                {t.newsletter.description}
              </p>
            </div>

            <div>
              <AnimatePresence mode="wait">
                {subscribed ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-5"
                    role="status"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
                      <FaCheckCircle className="h-5 w-5" />
                    </span>
                    <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                      {t.newsletter.success}
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                    noValidate
                  >
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <div className="relative flex-1">
                        <FaEnvelope className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          type="email"
                          value={email}
                          onChange={(event) => {
                            setEmail(event.target.value);
                            if (error) setError('');
                          }}
                          placeholder={t.newsletter.placeholder}
                          aria-label={t.newsletter.placeholder}
                          aria-invalid={Boolean(error)}
                          className="w-full rounded-full border border-slate-200 bg-white/90 py-3.5 pl-11 pr-4 text-sm font-medium text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500"
                        />
                      </div>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="btn-primary shrink-0 !px-5 !py-3.5"
                      >
                        <FaPaperPlane className="h-3.5 w-3.5" />
                        {t.newsletter.button}
                      </motion.button>
                    </div>
                    {error && <p className="text-xs font-medium text-rose-500">{error}</p>}
                    <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <FaCheckCircle className="h-3 w-3 text-emerald-500" />
                      {t.newsletter.note}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
