'use client';

import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';
import type { IconType } from 'react-icons';
import {
  FaCheckCircle,
  FaEnvelope,
  FaExclamationCircle,
  FaExternalLinkAlt,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
  FaTelegramPlane,
} from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import SectionHeading from './SectionHeading';

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

type SubmitStatus = 'idle' | 'success' | 'error';

const inputClass =
  'peer w-full rounded-xl border border-slate-200 bg-white/80 px-4 pb-2 pt-6 text-sm font-medium text-slate-900 outline-none transition-all duration-300 placeholder-transparent focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-indigo-400/70';

const labelClass =
  'pointer-events-none absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-wide peer-focus:text-indigo-500 dark:text-slate-500 dark:peer-focus:text-indigo-300';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', company: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const messageMaxLength = 500;

  const contactItems: {
    label: string;
    value: string;
    href: string;
    icon: IconType;
    external: boolean;
  }[] = [
    {
      label: t.contact.emailLabel,
      value: 'awekeadisie@gmail.com',
      href: 'mailto:awekeadisie@gmail.com',
      icon: FaEnvelope,
      external: false,
    },
    {
      label: t.contact.phoneLabel,
      value: '+251 983 424 369',
      href: 'tel:+251983424369',
      icon: FaPhoneAlt,
      external: false,
    },
    {
      label: t.contact.locationLabel,
      value: t.contact.locationValue,
      href: 'https://www.google.com/maps/place/Addis+Ababa',
      icon: FaMapMarkerAlt,
      external: true,
    },
  ];

  const socials: { label: string; href: string; icon: IconType; external: boolean }[] = [
    {
      label: t.contact.linkedin,
      href: 'https://www.linkedin.com/in/aweke-adisie-248a26373/',
      icon: FaLinkedin,
      external: true,
    },
    { label: t.contact.telegram, href: 'https://t.me/Comawecom', icon: FaTelegramPlane, external: true },
    { label: t.contact.emailLabel, href: 'mailto:awekeadisie@gmail.com', icon: FaEnvelope, external: false },
  ];

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitStatus !== 'idle') setSubmitStatus('idle');
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error(t.contact.validationName);
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error(t.contact.validationEmail);
      return false;
    }
    if (!formData.message.trim()) {
      toast.error(t.contact.validationMessage);
      return false;
    }
    if (formData.message.length > messageMaxLength) {
      toast.error(t.contact.validationLength.replace('{0}', String(messageMaxLength)));
      return false;
    }
    return true;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateForm() || !formRef.current) return;

    setLoading(true);
    setSubmitStatus('idle');

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_6zc7h4c',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_xlm8hpt',
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'aYJfTd5zdKZbso_E4'
      );

      setSubmitStatus('success');
      toast.success(t.contact.successMessage);
      setFormData({ name: '', email: '', company: '', message: '' });
      formRef.current.reset();
    } catch (error) {
      console.error('EmailJS error:', error);
      setSubmitStatus('error');
      toast.error(t.contact.errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-28">
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#0b1224',
            color: '#f8fafc',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '14px',
            fontSize: '14px',
          },
        }}
      />

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
        <div className="absolute left-1/4 top-10 h-80 w-80 rounded-full bg-indigo-400/15 blur-[120px] dark:bg-indigo-600/20" />
        <div className="absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-cyan-300/20 blur-[120px] dark:bg-cyan-500/10" />
        <div className="bg-grid absolute inset-0 opacity-30 dark:opacity-20" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="card relative flex flex-col overflow-hidden p-7 sm:p-8"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-indigo-500/15 blur-3xl" />

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t.contact.available}
            </span>

            <h3 className="relative mt-6 font-display text-xl font-bold text-slate-900 dark:text-white">
              {t.contact.infoTitle}
            </h3>
            <p className="relative mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {t.contact.description2}
            </p>

            <div className="relative mt-7 space-y-3">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200/70 bg-slate-50/60 p-3.5 transition-all duration-300 hover:border-indigo-300/70 hover:bg-indigo-50/60 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-indigo-400/30 dark:hover:bg-white/[0.05]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 to-violet-500/15 text-indigo-600 transition-transform duration-300 group-hover:scale-110 dark:text-indigo-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                        {item.label}
                      </span>
                      <span className="block truncate text-sm font-semibold text-slate-800 transition-colors group-hover:text-indigo-600 dark:text-slate-200 dark:group-hover:text-indigo-300">
                        {item.value}
                      </span>
                    </span>
                    <FaExternalLinkAlt className="h-3 w-3 shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-500 dark:text-slate-600 dark:group-hover:text-indigo-300" />
                  </a>
                );
              })}
            </div>

            <div className="relative mt-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                {t.contact.connect}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                      {social.label}
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="card relative overflow-hidden p-7 sm:p-8"
          >
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-violet-500/15 blur-3xl" />

            <h3 className="relative font-display text-xl font-bold text-slate-900 dark:text-white">
              {t.contact.formTitle}
            </h3>

            <form ref={formRef} onSubmit={handleSubmit} className="relative mt-6 space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="relative">
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder=" "
                    autoComplete="name"
                    className={inputClass}
                    required
                  />
                  <label htmlFor="contact-name" className={labelClass}>
                    {t.contact.nameLabel} <span className="text-rose-400">*</span>
                  </label>
                </div>

                <div className="relative">
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder=" "
                    autoComplete="email"
                    className={inputClass}
                    required
                  />
                  <label htmlFor="contact-email" className={labelClass}>
                    {t.contact.emailInputLabel} <span className="text-rose-400">*</span>
                  </label>
                </div>
              </div>

              <div className="relative">
                <input
                  id="contact-company"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder=" "
                  autoComplete="organization"
                  className={inputClass}
                />
                <label htmlFor="contact-company" className={labelClass}>
                  {t.contact.companyLabel}
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  maxLength={messageMaxLength}
                  placeholder=" "
                  className={`${inputClass} resize-y`}
                  required
                />
                <label htmlFor="contact-message" className={labelClass}>
                  {t.contact.messageLabel} <span className="text-rose-400">*</span>
                </label>
                <p
                  className={`mt-1.5 text-right text-xs font-medium ${
                    formData.message.length > messageMaxLength * 0.9
                      ? 'text-rose-500'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {formData.message.length}/{messageMaxLength}
                </p>
              </div>

              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300"
                    role="status"
                  >
                    <FaCheckCircle className="h-4 w-4 shrink-0" />
                    {t.contact.successMessage}
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="flex items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-700 dark:text-rose-300"
                    role="alert"
                  >
                    <FaExclamationCircle className="h-4 w-4 shrink-0" />
                    {t.contact.errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={loading ? undefined : { scale: 1.02 }}
                whileTap={loading ? undefined : { scale: 0.98 }}
                className="btn-primary group relative w-full"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    {t.contact.sending}
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    {t.contact.sendButton}
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
