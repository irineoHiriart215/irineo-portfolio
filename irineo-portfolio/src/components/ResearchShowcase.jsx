import ProjectCard from './ProjectCard';
import { researchWorks } from '../data/research';

export default function ResearchShowcase() {
  return (
    <section id="research" className="px-6 max-w-5xl mx-auto py-24 border-t border-zinc-900">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2 className="text-zinc-500 text-xs uppercase tracking-[0.2em] font-bold mb-3">Investigation</h2>
          <h3 className="text-3xl text-white font-bold tracking-tight">Technical Research</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {researchWorks.map((work) => (
          <ProjectCard key={work.id} project={work} />
        ))}
      </div>
    </section>
  );
}