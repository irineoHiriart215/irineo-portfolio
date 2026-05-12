import { useParams, Link } from 'react-router-dom';
import {motion, AnimatePresence} from 'framer-motion';
import {projects} from '../data/projects';
import { researchWorks } from '../data/research';
import { useState, useEffect } from 'react';

const FADE_IN = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function ProjectDetail() {
  const { projectId } = useParams();
  const allContent = [...projects, ...researchWorks];
  const project = allContent.find(p => p.id === projectId);
  const [zoomedImage, setZoomedImage] = useState(null);

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        setZoomedImage(null);
      }
    };
    if (zoomedImage) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [zoomedImage]);

  if (!project) return (
    <div className="min-h-screen flex items-center justify-center text-white px-6">
      <div className="text-center">
        <h1 className="text-2xl font-light mb-4">Project not found</h1>
        <Link to="/" className="text-zinc-400 hover:text-white text-sm font-medium underline underline-offset-4 transition-colors">
          ← Back to Portfolio
        </Link>
      </div>
    </div>
  );

  const hasGallery = project.images && project.images.length > 0;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="max-w-6xl mx-auto px-6 md:px-8 py-20"
    >
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 text-zinc-400 hover:text-zinc-200 text-sm font-medium mb-16 group transition-all duration-300 hover:gap-3"
      >
        <span className="w-4 h-4 border-t border-l border-zinc-400 rotate-[-45deg] group-hover:translate-x-1 transition-transform" />
        Back to Portfolio
      </Link>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-16 xl:gap-24">
        <div className="xl:col-span-3">
          <motion.h1 {...FADE_IN} className="text-4xl md:text-6xl font-light text-white mb-8 leading-tight tracking-tight">
            {project.title}
          </motion.h1>
          
          <motion.div {...FADE_IN} className="mb-20">
            <p className="text-zinc-400 text-lg md:text-xl leading-8 max-w-3xl">
              {project.fullDescription || project.description}
            </p>
          </motion.div>

          {hasGallery && (
            <motion.section {...FADE_IN} className="mb-24">
              <h3 className="text-3xl font-light text-white mb-8">Technical Documentation</h3>
              <p className="text-zinc-500 text-sm mb-12 max-w-2xl leading-relaxed">
                {project.userFlowDesc}
              </p>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {project.images.slice(0, 4).map((img, i) => (
                  <motion.div 
                    key={i}
                    {...FADE_IN}
                    transition={{ ...FADE_IN.transition, delay: i * 0.1 }}
                    className="group cursor-pointer"
                    onClick={() => setZoomedImage(img)}
                  >
                    <img 
                      src={img} 
                      alt={`Step ${i + 1}`} 
                      className="w-full aspect-video rounded-2xl border border-zinc-800/50 group-hover:border-zinc-700/70 bg-zinc-950 object-cover transition-all duration-300 group-hover:scale-[1.02]" 
                    />
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {project.contributions && project.contributions.length > 0 && (
            <motion.section {...FADE_IN} className="mb-24">
              <h3 className="text-3xl font-light text-white mb-12">Key Contributions</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-zinc-400 text-base leading-7">
                {project.contributions.map((contribution, i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className="text-zinc-500 font-mono text-sm w-8 flex-shrink-0 pt-0.5">0{i+1}.</div>
                    <p className="group-hover:text-zinc-300 transition-colors">{contribution}</p>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {project.features && project.features.length > 0 && (
            <motion.section {...FADE_IN}>
              <h3 className="text-3xl font-light text-white mb-16">Features</h3>
              <div className="space-y-24">
                {project.features?.map((feature, index) => {
                  const isEven = index % 2 === 0;
                  const featureImage = project.images && project.images[index + 4];
                  return (
                    <div key={index} className={`grid gap-12 items-start ${featureImage ? 'grid-cols-1 xl:grid-cols-3' : 'grid-cols-1'}`}>
                      {featureImage && (
                        <div className={`xl:col-span-1 flex justify-center ${!isEven ? 'xl:order-2' : 'xl:order-1'}`}>
                          <motion.div 
                            {...FADE_IN}
                            className="group cursor-pointer"
                            onClick={() => setZoomedImage(featureImage)}
                          >
                            <img 
                              src={featureImage}
                              alt={feature.title} 
                              className="w-full max-w-sm rounded-3xl border-4 border-zinc-900/50 shadow-2xl group-hover:border-zinc-800/70 group-hover:scale-[1.02] transition-all duration-400 object-cover" 
                            />
                          </motion.div>
                        </div>
                      )}
                      <div className={`prose prose-zinc invert ${featureImage ? 'xl:col-span-2' : ''} ${featureImage && !isEven ? 'xl:order-1' : 'xl:order-2'}`}>
                        <h4 className="text-2xl font-light text-white mb-6">{feature.title}</h4>
                        <p className="text-zinc-400 text-lg leading-8">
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
              <h4 className="text-zinc-400 text-xs uppercase tracking-widest font-medium mb-6">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-4 py-2 bg-zinc-950/50 border border-zinc-800/50 text-zinc-400 text-sm rounded-xl font-medium hover:bg-zinc-900/50 transition-all duration-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-10 border-t border-zinc-900/50 pt-10">
              <h4 className="text-zinc-400 text-xs uppercase tracking-widest font-medium mb-4">Year</h4>
              <p className="text-zinc-500 text-lg font-light">{project.year}</p>
            </div>

            {project.githubUrl && (
              <div className="pt-6 border-t border-zinc-900/50">
                <a 
                  href={project.githubUrl} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-4 bg-zinc-950 border border-zinc-800/50 text-white font-medium rounded-2xl hover:bg-zinc-900 hover:border-zinc-700 transition-all duration-300 text-sm backdrop-blur-sm"
                >
                  View Code →
                </a>
              </div>
            )}
            
            {project.liveUrl && (
              <div className="pt-6 border-t border-zinc-900/50">
                <a 
                  href={project.liveUrl} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-4 border border-zinc-800/50 text-zinc-300 font-medium rounded-2xl hover:bg-zinc-900/50 hover:text-white hover:border-zinc-700 transition-all duration-300 text-sm backdrop-blur-sm"
                >
                  Live Demo →
                </a>
              </div>
            )}

            {project.pdfUrl && (
              <div className="pt-6 border-t border-zinc-900/50">
                <a 
                  href={project.pdfUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full bg-zinc-800 text-center py-4 border border-zinc-800/50 text-zinc-300 font-medium rounded-2xl hover:bg-zinc-900/50 hover:text-white hover:border-zinc-700 transition-all duration-300 text-sm backdrop-blur-sm"
                >
                  View Full Research Work
                </a>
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
            className="fixed inset-0 z-50 bg-black/98 flex items-center justify-center p-8 md:p-16 cursor-zoom-out"
            onClick={() => setZoomedImage(null)}
          >
            <motion.img 
              layoutId={zoomedImage}
              src={zoomedImage} 
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}