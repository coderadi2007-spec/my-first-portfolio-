import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "../data/content";

type Props = {
  project: Project;
  onOpen: (project: Project) => void;
};

export default function ProjectCard({ project, onOpen }: Props) {
  return (
    <motion.button
      onClick={() => onOpen(project)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative w-full overflow-hidden rounded-2xl border border-ink-border bg-ink-soft text-left"
    >
      <div className={`relative h-56 md:h-64 w-full overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        <div className="absolute inset-0 bg-ink/70 transition-opacity duration-500 ease-smooth group-hover:opacity-40" />
        <motion.div
          className="absolute inset-0 flex items-center justify-center font-display text-6xl font-semibold text-ink/20"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {project.index}
        </motion.div>
        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink/60 text-bone opacity-0 backdrop-blur transition-all duration-400 ease-smooth group-hover:opacity-100 group-hover:-translate-y-1 group-hover:translate-x-1">
          <ArrowUpRight size={18} />
        </div>
      </div>

      <div className="flex items-start justify-between gap-4 border-t border-ink-border p-6">
        <div>
          <div className="mb-1 font-mono text-xs uppercase tracking-wide text-signal">
            {project.index} · {project.category}
          </div>
          <h3 className="font-display text-2xl font-medium text-bone transition-colors duration-300 group-hover:text-signal">
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-bone-dim">{project.tagline}</p>
        </div>
        <span className="whitespace-nowrap pt-1 font-mono text-xs text-bone-dim">{project.year}</span>
      </div>
    </motion.button>
  );
}
