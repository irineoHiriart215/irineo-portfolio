import { useState } from 'react';
import { NavHashLink } from 'react-router-hash-link';
import { useContent, useLanguage } from '../content/useContent';

const linkClass =
  'text-text-secondary hover:text-accent-hover transition-colors duration-300 relative after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-accent after:to-transparent after:transition-all after:duration-300 hover:after:w-full';

export default function Navbar() {
  const { nav } = useContent();
  const { lang, changeLang } = useLanguage();

  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  const toggleLanguage = () => {
    changeLang(lang === 'es' ? 'en' : 'es');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/70">
      <div className="flex justify-between items-center py-5 px-6 md:px-8 max-w-5xl mx-auto">
        <NavHashLink
          smooth
          to="/#top"
          onClick={close}
          className="text-text-primary font-light text-xl md:text-2xl tracking-tight hover:text-accent-hover transition-colors duration-300"
        >
          Irineo Hiriart
        </NavHashLink>

        <div className="hidden md:flex items-center gap-10 text-sm font-medium">
          {nav.items.map((item) => (
            <NavHashLink
              key={item.to}
              smooth
              to={item.to}
              className={linkClass}
            >
              {item.label}
            </NavHashLink>
          ))}

          <button
            type="button"
            onClick={toggleLanguage}
            className="ml-2 px-2.5 py-1 rounded-md border border-border/80 bg-surface/50 hover:border-accent/50 text-xs font-medium tracking-wider transition-colors duration-300 flex items-center gap-1.5"
            aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}
          >
            <span className={lang === 'es' ? 'text-text-primary' : 'text-text-secondary/60'}>
              ES
            </span>
            <span className="text-border">/</span>
            <span className={lang === 'en' ? 'text-text-primary' : 'text-text-secondary/60'}>
              EN
            </span>
          </button>
        </div>

        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-text-secondary hover:text-accent-hover transition-colors"
          aria-label={open ? nav.closeMenu : nav.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-border/70 px-6 pb-4 pt-2 bg-background/95"
        >
          <div className="flex flex-col text-base">
            {nav.items.map((item) => (
              <NavHashLink
                key={item.to}
                smooth
                to={item.to}
                onClick={close}
                className="py-3 text-text-secondary hover:text-accent-hover transition-colors"
              >
                {item.label}
              </NavHashLink>
            ))}

            <button
              type="button"
              onClick={() => {
                toggleLanguage();
                close();
              }}
              className="mt-2 w-fit px-3 py-1.5 rounded-md border border-border/80 bg-surface/50 text-xs font-medium tracking-wider flex items-center gap-2"
              aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}
            >
              <span className={lang === 'es' ? 'text-text-primary' : 'text-text-secondary/60'}>
                ES
              </span>
              <span className="text-border">/</span>
              <span className={lang === 'en' ? 'text-text-primary' : 'text-text-secondary/60'}>
                EN
              </span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}