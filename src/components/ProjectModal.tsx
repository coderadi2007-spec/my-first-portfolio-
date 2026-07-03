import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { Project } from "../data/content";

type Props = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: Props) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/80 backdrop-blur-sm md:items-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-ink-border bg-ink-soft md:rounded-3xl"
          >
            <div className={`relative h-40 w-full bg-gradient-to-br ${project.gradient}`}>
              <div className="absolute inset-0 bg-ink/60" />
              <button
                onClick={onClose}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-bone transition-transform duration-300 hover:scale-105"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-4 left-6 font-mono text-xs uppercase tracking-wide text-signal">
                {project.index} · {project.category} · {project.year}
              </div>
            </div>

            <div className="p-6 md:p-8">
              <h3 className="font-display text-3xl font-semibold text-bone">{project.name}</h3>
              <p className="mt-1 text-bone-dim">{project.tagline}</p>
              <p className="mt-5 leading-relaxed text-bone-dim">{project.description}</p>

              <div className="mt-6">
                <div className="eyebrow mb-3">Highlights</div>
                <ul className="space-y-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm text-bone">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-signal" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <div className="eyebrow mb-3">Stack</div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-ink-border px-3 py-1 font-mono text-xs text-bone-dim"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex gap-3">
                <a
                  href={project.liveUrl}
                  className="inline-flex items-center gap-2 rounded-full bg-bone px-5 py-2.5 font-mono text-xs text-ink transition-colors duration-300 hover:bg-signal"
                >
                  Live site <ExternalLink size={14} />
                </a>
                <a
                  href={project.repoUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-border px-5 py-2.5 font-mono text-xs text-bone transition-colors duration-300 hover:border-signal hover:text-signal"
                >
                  Source <Github size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
