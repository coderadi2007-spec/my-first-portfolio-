import { useMemo, useState } from "react";
import MagneticButton from "../components/MagneticButton";
import PageTransition from "../components/PageTransition";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import RevealOnScroll from "../components/RevealOnScroll";
import SectionLabel from "../components/SectionLabel";
import { Project, projects } from "../data/content";

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category.split(" · ")[0])));
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.category.startsWith(filter));
  }, [filter]);

  return (
    <PageTransition>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="container-page">
          <RevealOnScroll>
            <SectionLabel index="01" title={`Projects / ${projects.length} total`} />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h1 className="mt-4 max-w-3xl font-display text-4xl md:text-6xl font-medium tracking-tight text-bone">
              Selected <span className="accent-italic">work</span>.
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="mt-6 max-w-2xl text-lg text-bone-dim">
              A selection of full-stack products — SaaS platforms, dashboards and tools —
              built end to end, from data model to deployed interface.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.3} className="mt-10 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors duration-300 ${
                  filter === cat
                    ? "border-signal bg-signal text-ink"
                    : "border-ink-border text-bone-dim hover:border-signal hover:text-signal"
                }`}
              >
                {cat}
              </button>
            ))}
          </RevealOnScroll>
        </div>
      </section>

      <section className="hairline py-16 md:py-20">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} onOpen={setActiveProject} />
            ))}
          </div>
        </div>
      </section>

      <section className="hairline py-24 md:py-32">
        <div className="container-page flex flex-col items-start gap-8">
          <RevealOnScroll>
            <h2 className="max-w-2xl font-display text-3xl md:text-5xl font-medium tracking-tight text-bone">
              Have something similar in mind?
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <MagneticButton href="/contact">Start a project</MagneticButton>
          </RevealOnScroll>
        </div>
      </section>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </PageTransition>
  );
}
