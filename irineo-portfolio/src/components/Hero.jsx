import { motion } from 'framer-motion';
import { HashLink } from 'react-router-hash-link';
import { useContent } from '../content/useContent';
import { links } from '../content';

export default function Hero() {
  const { hero } = useContent();

  return (
    <section className="px-6 md:px-8 max-w-5xl mx-auto pt-32 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-12">
          <span className="text-text-secondary font-medium text-sm uppercase tracking-widest">
            {hero.eyebrow}
          </span>

          <div className="h-px flex-1 bg-gradient-to-r from-border/70 to-transparent" />
        </div>

        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16 lg:items-center">
          {/* Main content */}
          <div>
            <h1 className="mb-8 text-5xl sm:text-6xl font-light tracking-[-0.035em] leading-[1.02] text-text-primary">
              <span className="block">
                {hero.titleLight}
              </span>

              <span className="block mt-2 font-normal text-accent">
                {hero.titleStrong}
              </span>
            </h1>

            <p className="text-text-secondary text-lg leading-8 max-w-xl mb-7 font-light text-left">
              {hero.text}
            </p>

            <div className="flex items-start gap-3 max-w-xl mb-10">
              <span className="relative mt-2 flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>

              <p className="text-sm leading-6 text-text-secondary">
                {hero.status}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <HashLink
                smooth
                to="/#project"
                className="inline-flex items-center rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-background hover:bg-accent-hover transition-colors duration-300"
              >
                {hero.ctaProjects}
              </HashLink>

              <a
                href={hero.cvUrl || links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text-primary hover:border-accent/60 hover:text-accent-hover transition-colors duration-300"
              >
                {hero.ctaCv}
              </a>

              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-text-secondary hover:text-accent-hover transition-colors duration-300"
              >
                GitHub
              </a>

              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-text-secondary hover:text-accent-hover transition-colors duration-300"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Current project */}
          <aside className="relative border-l border-border pl-6">
            <p className="text-xs uppercase tracking-[0.18em] text-text-muted mb-5">
              {hero.now.label}
            </p>

            <div className="mb-6">
              <h2 className="text-xl font-normal text-text-primary leading-snug mb-3">
                {hero.now.title}
              </h2>

              <p className="text-sm text-text-secondary leading-6">
                {hero.now.meta}
              </p>
            </div>

            <div className="pt-5 border-t border-border/60">
              <p className="text-xs uppercase tracking-[0.18em] text-text-muted mb-4">
                {hero.stackLabel}
              </p>

              <ul className="flex flex-wrap gap-2">
                {hero.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-border px-2.5 py-1 text-xs text-text-secondary hover:border-accent/50 hover:text-text-primary transition-colors duration-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </motion.div>
    </section>
  );
}