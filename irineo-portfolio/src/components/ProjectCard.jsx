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
          <div className="mb-5 flex-1">
            <p className="text-text-muted text-xs font-medium mb-3">
              {project.year} · {project.type}
            </p>

            <h3 className="text-2xl font-light text-text-primary leading-tight transition-colors duration-300 group-hover:text-accent-hover">
              {project.title}
            </h3>

            <p className="text-text-secondary text-sm leading-relaxed mt-4">
              {project.description}
            </p>

            {project.role && (
              <p className="text-sm text-text-secondary leading-relaxed mt-4">
                <span className="text-text-muted">
                  {labels.role}:{' '}
                </span>
                {project.role}
              </p>
            )}
          </div>

          {/* Technologies */}
          <ul className="flex flex-wrap gap-1.5 pt-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="text-[11px] text-text-muted font-medium px-3 py-1 rounded-md border border-border transition-colors duration-300 hover:text-text-secondary hover:border-accent/40"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </motion.div>
  );
}