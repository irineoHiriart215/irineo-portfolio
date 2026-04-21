import { useParams, Link } from 'react-router-dom';
import {motion, AnimatePresence} from 'framer-motion';
import {projects} from '../data/projects';
import { researchWorks } from '../data/research';
import { useState, useEffect } from 'react';

const FADE_IN = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false},
  transition: { duration: 0.5 }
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
  <div className="min-h-screen flex items-center justify-center text-white">
    Project not found. <Link to="/" className="ml-2 text-accent">Go back</Link>
    </div>
  );

  const hasGallery = project.images && project.images.length > 0;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="max-w-6xl mx-auto px-6 py-12"
    >
      <Link to="/" className="text-zinc-500 hover:text-white transition-colors text-sm mb-12 inline-block">
        ← Back to Portfolio
      </Link>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
        <div className='lg:col-span-3'>
                <motion.h1 {...FADE_IN} className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                  {project.title}
                </motion.h1>
                <motion.div {...FADE_IN} className="prose prose-zinc invert max-w-none mb-16">
                  <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                    {project.fullDescription || project.description}
                  </p>
                </motion.div>
                {hasGallery && (
                  <motion.section {...FADE_IN} className="mb-20">
                    <h3 className="text-2xl text-white font-bold mb-8">Technical Documentation</h3>
                    <p className="text-zinc-500 text-sm mb-10 max-w-2xl">
                      {project.userFlowDesc}
                    </p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {project.images.slice(0, 4).map((img, i) => (
                      <motion.img 
                        key={i}
                        {...FADE_IN}
                        transition={{ ...FADE_IN.transition, delay: i * 0.1 }}
                        src={img} 
                        alt={`Step ${i}`} 
                        className="rounded-xl border border-zinc-800 bg-zinc-900" 
                      />
                    ))}
                    </div>
                  </motion.section>
                )}

                {project.contributions && project.contributions.length > 0 && (
                  <motion.section {...FADE_IN} className="mb-20 p-8 border border-zinc-900 bg-card rounded-2xl">
                    <h3 className="text-2xl text-white font-bold mb-10">Key Technical Contributions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 text-zinc-400 text-sm leading-relaxed">
                      {project.contributions.map((contribution, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="text-accent text-lg font-bold pt-1">0{i+1}.</div>
                          <p>{contribution}</p>
                        </div>
                      ))}
                    </div>
                  </motion.section>
                )}

                {project.features && project.features.length > 0 && (
                  <motion.section {...FADE_IN}>
                    <h3 className="text-2xl text-white font-bold mb-12">Features Breakdown</h3>
                    <div className="space-y-24">
                      {project.features?.map((feature, index) => {
                        const isEven = index % 2 === 0;
                        const featureImage = project.images && project.images[index + 4];
                        return (
                          <div key={index} className={`grid gap-12 items-center ${featureImage ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1'}`}>
                          {featureImage && (
                              <div className={`md:col-span-1 flex justify-center ${!isEven ? 'md:order-2' : 'md:order-1'}`}>
                                <motion.img 
                                  {...FADE_IN}
                                  src={project.images[index + 4]}
                                  onClick={()=> setZoomedImage(project.images[index+4])}
                                  alt={feature.title} 
                                  className="w-full max-w-[280px] rounded-[2.5rem] border-[6px] border-zinc-900 shadow-2xl cursor-zoom-in hover:scale-[1.02] hover:border-zinc-800 transition-all duration-300 " 
                                />
                              </div>
                            )}
                              <div className={`prose prose-zinc invert ${featureImage ? 'md:col-span-2' : 'max-w-3xl'} ${featureImage && !isEven ? 'md:order-1' : 'md:order-2'}`}>
                              <h4 className="text-white text-2xl font-bold mb-4">{feature.title}</h4>
                              <p className="text-zinc-400 text-base leading-relaxed">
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

              
        <aside className="lg:col-span-1 space-y-10">
          <div className="sticky top-12">
            <div className="mb-8">
              <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-4">Stack Tecnológico</h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-8 border-t border-zinc-900 pt-8">
              <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-2">Año</h4>
              <p className="text-zinc-400">{project.year}</p>
            </div>
            {(project.githubUrl) && (
              <div className="space-y-4 pt-4 border-t border-zinc-900">
              <a 
                href={project.githubUrl} 
                target="_blank"
                className="block w-full text-center py-3 bg-white text-black font-bold rounded-lg hover:bg-zinc-200 transition-all text-sm"
              >
                Github Code
              </a>
              </div>
            )}
            {(project.liveUrl) && (
              <div>
                <a 
                  href={project.liveUrl} 
                  target="_blank"
                  className="block w-full text-center py-3 border border-zinc-800 text-white font-bold rounded-lg hover:bg-zinc-900 transition-all text-sm"
                >
                  Live Demo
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
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
            onClick={() => setZoomedImage(null)}
          >
            <motion.img 
              layoutId={zoomedImage}
              src={zoomedImage} 
              className="max-w-full max-h-full object-contain rounded-md shadow-2xl"
            />
            <button className="absolute top-10 right-10 text-white font-mono text-xs tracking-widest">
              ESC // CLOSE
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}