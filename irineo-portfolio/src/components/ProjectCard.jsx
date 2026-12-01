import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useContent } from '../content/useContent';

const statusStyles = {
  completed:
    'bg-status-completed/10 text-status-completed border-status-completed/30',
  'in-progress':
    'bg-status-progress/10 text-status-progress border-status-progress/30',
};

export default function ProjectCard({ project, index }) {
  const { labels } = useContent();

  const isResearch = project.kind
    ? project.kind === 'research'
    : project.type?.toLowerCase().includes('research');

  const linkPath = isResearch
    ? `/research/${project.id}`
    : `/project/${project.id}`;

  const statusKey =
    project.statusKey ??
    (project.status === 'Completed' ? 'completed' : 'in-progress');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className='h-full'
    >
      <Link to={linkPath} className="group block h-full">
        <div className="h-full flex flex-col rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface-hover hover:border-accent/40">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div
              className="w-11 h-11 rounded-lg flex items-center justify-center bg-surface-hover text-text-primary font-medium border border-border transition-colors duration-300 group-hover:border-accent/40"
              aria-hidden="true"
            >
              {project.initial ?? project.title.charAt(0)}
            </div>

            <span
              className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded-full font-medium border ${statusStyles[statusKey]}`}
            >
              {project.status}
            </span>
          </div>

         {/* Main content */}
          <div className="flex-1">
            <p className="text-text-muted text-xs font-medium mb-3">
              {project.year} · {project.type}
            </p>

            <div className="flex items-start justify-between gap-3">
              <h3 className="text-2xl font-light text-text-primary leading-tight transition-colors duration-300 group-hover:text-accent-hover">
                {project.title}
              </h3>

              <span
                className="text-text-muted text-sm mt-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-hover"
                aria-hidden="true"
              >
                ↗
              </span>
            </div>

            <p className="text-text-secondary text-sm leading-relaxed mt-4">
              {project.description}
            </p>
          </div>

          {project.role && (
            <p className="text-xs text-text-secondary leading-relaxed mt-5 pt-3 border-t border-border/50">
              <span className="text-text-muted font-medium">
                {labels.role}:{' '}
              </span>
              {project.role}
            </p>
          )}

          {/* Technologies */}
          <ul className="flex flex-wrap gap-1.5 pt-4">
            {project.tags.slice(0, 5).map((tag) => (
              <li
                key={tag}
                className="text-[11px] text-text-muted font-medium px-2.5 py-1 rounded-md border border-border transition-colors duration-300 group-hover:border-border/80"
              >
                {tag}
              </li>
            ))}
            {project.tags.length > 5 && (
              <li className="text-[11px] text-text-muted font-medium px-2 py-1 rounded-md border border-border/60">
                +{project.tags.length - 5}
              </li>
            )}
          </ul>
        </div>
      </Link>
    </motion.div>
  );
}