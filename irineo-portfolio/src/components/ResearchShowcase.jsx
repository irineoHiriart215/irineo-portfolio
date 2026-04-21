import ProjectCard from './ProjectCard';
import { researchWorks } from '../data/research';

export default function ResearchShowcase() {
  return (
    <section id="research" className="px-6 md:px-8 max-w-5xl mx-auto py-24 border-t border-zinc-900/50">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2 className="text-zinc-400 text-xs uppercase tracking-widest font-medium mb-3">Investigation</h2>
          <h3 className="text-4xl md:text-5xl font-light text-white leading-tight">Technical Research</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {researchWorks.map((work, index) => (
          <ProjectCard key={work.id} project={work} index={index} />
        ))}
      </div>
    </section>
  );
}