import { MapPin } from 'lucide-react';
import { links } from '../content';
import { useContent } from '../content/useContent';

export default function Contact() {
  const { contact, hero } = useContent();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="px-6 md:px-8 max-w-5xl mx-auto py-28 border-t border-border/50"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        <div>
          <p className="text-text-secondary text-xs uppercase tracking-widest font-medium mb-4">
            {contact.eyebrow}
          </p>

          <h2
            id="contact-title"
            className="text-4xl md:text-5xl font-light text-text-primary leading-tight mb-6"
          >
            {contact.title}
          </h2>

          <p className="text-text-secondary text-lg max-w-md leading-7">
            {contact.description}
          </p>
        </div>

        <div className="flex flex-col gap-8 justify-center lg:items-end">
          <div className="space-y-1.5 lg:text-right">
            <a
              href="mailto:irineohi215@gmail.com"
              className="group block text-text-secondary text-base font-medium hover:text-text-primary transition-colors duration-300 border-b border-transparent hover:border-text-secondary pb-1"
            >
              irineohi215@gmail.com
            </a>

            <a
              href="mailto:irineohiriart@alu.frlp.utn.edu.ar"
              className="group block text-text-secondary text-base font-medium hover:text-text-primary transition-colors duration-300 border-b border-transparent hover:border-text-secondary pb-1"
            >
              irineohiriart@alu.frlp.utn.edu.ar
            </a>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={hero.cvUrl || links.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 border border-border rounded-md text-sm font-medium text-text-primary hover:border-accent/40 hover:bg-surface-hover transition-all duration-300"
            >
              {hero.ctaCv}
            </a>

            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 border border-border rounded-md text-sm font-medium text-text-secondary hover:text-text-primary hover:border-accent/40 hover:bg-surface-hover transition-all duration-300"
              aria-label="GitHub"
            >
              GitHub
            </a>

            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 border border-border rounded-md text-sm font-medium text-text-secondary hover:text-text-primary hover:border-accent/40 hover:bg-surface-hover transition-all duration-300"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
          </div>

          <div className="flex items-center gap-2.5 text-text-muted text-sm font-medium pt-6 border-t border-border/50">
            <MapPin size={14} className="text-text-muted" />
            <span>{contact.location}</span>
          </div>
        </div>
      </div>

      <div className="pt-12 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-6 pb-8">
        <p className="text-text-muted text-xs uppercase tracking-widest font-medium">
          © 2026 · Irineo Hiriart · UTN FRLP
        </p>

        <p className="text-text-muted text-xs uppercase tracking-widest font-medium">
          {contact.footer}
        </p>
      </div>
    </footer>
  );
}