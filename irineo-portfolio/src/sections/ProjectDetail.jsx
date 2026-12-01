import { useParams, useLocation, Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { projects } from '../data/projects';
import { researchWorks } from '../data/research';
import { localizeProject } from '../content/localize';
import { useContent, useLang } from '../content/useContent';

const FADE_IN = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false },
  transition: { duration: 0.6, ease: 'easeOut' },
};

export default function ProjectDetail() {
  const { projectId } = useParams();
  const { pathname } = useLocation();
  const lang = useLang();
  const { detail, labels } = useContent();
  const [zoomedImage, setZoomedImage] = useState(null);

  const isResearch = pathname.startsWith('/research');
  const found = (isResearch ? researchWorks : projects).find(
    (p) => p.id === projectId
  );

  const project = found ? localizeProject(found, lang) : null;
  const backTo = isResearch ? '/#research' : '/#project';

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        setZoomedImage(null);
      }
    };

    if (zoomedImage) {
      window.addEventListener('keydown', handleEsc);
    }

    return () => window.removeEventListener('keydown', handleEsc);
  }, [zoomedImage]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-text-primary px-6">
        <div className="text-center">
          <h1 className="text-2xl font-light mb-4">
            {detail.notFound}
          </h1>

          <Link
            to="/"
            className="text-text-secondary hover:text-text-primary text-sm font-medium underline underline-offset-4 transition-colors"
          >
            ← {detail.back}
          </Link>
        </div>
      </div>
    );
  }

  const hasGallery = project.images && project.images.length > 0;

  const altFor = (n) =>
    `${project.title} – ${detail.screenshot} ${n}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto px-6 md:px-8 py-20"
    >
      <HashLink
        smooth
        to={backTo}
        className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm font-medium mb-16 group transition-all duration-300 hover:gap-3"
      >
        <span
          className="w-4 h-4 border-t border-l border-border rotate-[-45deg] group-hover:translate-x-1 transition-transform"
          aria-hidden="true"
        />

        {detail.back}
      </HashLink>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-16 xl:gap-24">
        <div className="xl:col-span-3">
          <motion.h1
            {...FADE_IN}
            className="text-4xl md:text-6xl font-light text-text-primary mb-8 leading-tight tracking-tight"
          >
            {project.title}
          </motion.h1>

          <motion.div {...FADE_IN} className="mb-20">
            <p className="text-text-secondary text-lg md:text-xl leading-8 max-w-3xl">
              {project.fullDescription || project.description}
            </p>
          </motion.div>

          {hasGallery && (
            <motion.section {...FADE_IN} className="mb-24">
              <h2 className="text-3xl font-light text-text-primary mb-8">
                {detail.screenshots}
              </h2>

              {project.userFlowDesc && (
                <p className="text-text-muted text-sm mb-12 max-w-2xl leading-relaxed">
                  {project.userFlowDesc}
                </p>
              )}

              {project.images.length === 1 ? (
                <motion.div {...FADE_IN} className="max-w-xl">
                  <button
                    type="button"
                    className="group block w-full cursor-zoom-in"
                    onClick={() =>
                      setZoomedImage({
                        src: project.images[0],
                        alt: altFor(1),
                      })
                    }
                  >
                    <img
                      src={project.images[0]}
                      alt={altFor(1)}
                      className="w-full max-h-[580px] rounded-2xl border border-border bg-surface object-contain p-2 transition-all duration-300 group-hover:border-accent/40 group-hover:scale-[1.01]"
                    />
                  </button>
                </motion.div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {project.images.slice(0, 4).map((img, i) => (
                    <motion.div
                      key={img}
                      {...FADE_IN}
                      transition={{
                        ...FADE_IN.transition,
                        delay: i * 0.1,
                      }}
                    >
                      <button
                        type="button"
                        className="group block w-full cursor-pointer"
                        onClick={() =>
                          setZoomedImage({
                            src: img,
                            alt: altFor(i + 1),
                          })
                        }
                      >
                        <img
                          src={img}
                          alt={altFor(i + 1)}
                          className="w-full aspect-video rounded-2xl border border-border bg-surface object-cover transition-all duration-300 group-hover:border-accent/40 group-hover:scale-[1.02]"
                        />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.section>
          )}

          {project.contributions &&
            project.contributions.length > 0 && (
              <motion.section {...FADE_IN} className="mb-24">
                <h2 className="text-3xl font-light text-text-primary mb-12">
                  {detail.contributions}
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-text-secondary text-base leading-7">
                  {project.contributions.map((contribution, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 group"
                    >
                      <div className="text-text-muted font-mono text-sm w-8 flex-shrink-0 pt-0.5">
                        {String(i + 1).padStart(2, '0')}.
                      </div>

                      <p className="group-hover:text-text-primary transition-colors">
                        {contribution}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

          {project.features && project.features.length > 0 && (
            <motion.section {...FADE_IN}>
              <h2 className="text-3xl font-light text-text-primary mb-16">
                {project.featuresTitle ?? detail.features}
              </h2>

              <div className="space-y-24">
                {project.features.map((feature, index) => {
                  const isEven = index % 2 === 0;
                  const featureImage =
                    'image' in feature
                      ? feature.image
                      : project.images?.[index + 4];

                  return (
                    <div
                      key={index}
                      className={`grid gap-12 items-start ${
                        featureImage
                          ? 'grid-cols-1 xl:grid-cols-3'
                          : 'grid-cols-1'
                      }`}
                    >
                      {featureImage && (
                        <div
                          className={`xl:col-span-1 flex justify-center ${
                            !isEven
                              ? 'xl:order-2'
                              : 'xl:order-1'
                          }`}
                        >
                          <motion.div {...FADE_IN}>
                            <button
                              type="button"
                              className="group block cursor-pointer"
                              onClick={() =>
                                setZoomedImage({
                                  src: featureImage,
                                  alt: feature.title,
                                })
                              }
                            >
                              <img
                                src={featureImage}
                                alt={feature.title}
                                className="w-full max-w-sm rounded-3xl border-4 border-border shadow-2xl group-hover:border-accent/40 group-hover:scale-[1.02] transition-all duration-300 object-cover"
                              />
                            </button>
                          </motion.div>
                        </div>
                      )}

                      <div
                        className={`${
                          featureImage ? 'xl:col-span-2' : ''
                        } ${
                          featureImage && !isEven
                            ? 'xl:order-1'
                            : 'xl:order-2'
                        }`}
                      >
                        <h3 className="text-2xl font-light text-text-primary mb-6">
                          {feature.title}
                        </h3>

                        <p className="text-text-secondary text-lg leading-8">
                          {feature.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.section>
          )}
        </div>

        <aside className="xl:col-span-1 space-y-12">
          <div className="sticky top-28">
            <div className="mb-10">
              <h2 className="text-text-secondary text-xs uppercase tracking-widest font-medium mb-6">
                {detail.stack}
              </h2>

              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="px-4 py-2 bg-surface border border-border text-text-secondary text-sm rounded-xl font-medium"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {project.role && (
              <div className="mb-10 border-t border-border/50 pt-10">
                <h2 className="text-text-secondary text-xs uppercase tracking-widest font-medium mb-4">
                  {labels.role}
                </h2>

                <p className="text-text-secondary text-base leading-7">
                  {project.role}
                </p>
              </div>
            )}

            <div className="mb-10 border-t border-border/50 pt-10">
              <h2 className="text-text-secondary text-xs uppercase tracking-widest font-medium mb-4">
                {detail.year}
              </h2>

              <p className="text-text-muted text-lg font-light">
                {project.year}
              </p>
            </div>

            {(project.githubUrl || project.liveUrl || project.pdfUrl) && (
              <div className="pt-6 border-t border-border/50 space-y-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3 bg-surface border border-border text-text-primary font-medium rounded-md hover:bg-surface-hover hover:border-accent/40 transition-all duration-300 text-sm"
                  >
                    {detail.viewCode}
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3 bg-surface border border-border text-text-primary font-medium rounded-md hover:bg-surface-hover hover:border-accent/40 transition-all duration-300 text-sm"
                  >
                    {detail.liveDemo}
                  </a>
                )}

                {project.pdfUrl && (
                  <a
                    href={project.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3 bg-surface border border-border text-text-primary font-medium rounded-md hover:bg-surface-hover hover:border-accent/40 transition-all duration-300 text-sm"
                  >
                    {detail.viewResearch}
                  </a>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>

      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={detail.closeImage}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-6 md:p-16 cursor-zoom-out"
            onClick={() => setZoomedImage(null)}
          >
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              aria-label={detail.closeImage}
              className="absolute top-6 right-6 w-10 h-10 rounded-full border border-border bg-surface text-text-primary hover:border-accent/50 flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            <img
              src={zoomedImage.src}
              alt={zoomedImage.alt}
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}