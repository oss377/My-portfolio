const technologies = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'React Native',
  'PostgreSQL',
  'MongoDB',
  'Prisma',
  'Node.js',
  'Java',
  'C++',
  'Cloudinary',
  'Framer Motion',
  'Expo',
];

function MarqueeRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee-track" aria-hidden={hidden}>
      {technologies.map((tech) => (
        <span key={tech} className="flex shrink-0 items-center gap-2">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 sm:text-sm">
            {tech}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
        </span>
      ))}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section
      aria-label="Technologies I work with"
      className="relative border-y border-slate-200/70 bg-white/60 py-5 backdrop-blur dark:border-white/5 dark:bg-white/[0.02]"
    >
      <div className="marquee">
        <MarqueeRow />
        <MarqueeRow hidden />
      </div>
    </section>
  );
}
