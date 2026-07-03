import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import MagneticButton from "../components/MagneticButton";
import PageTransition from "../components/PageTransition";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import RevealOnScroll from "../components/RevealOnScroll";
import SectionLabel from "../components/SectionLabel";
import StatCounter from "../components/StatCounter";
import TechMarquee from "../components/TechMarquee";
import { Project, disciplines, heroStats, process, projects } from "../data/content";

export default function Home() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const featured = projects.slice(0, 3);

  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-signal/10 blur-[140px]" />
        </div>

        <div className="container-page relative">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center gap-3"
          >
            <span className="eyebrow">[01] Full-Stack Developer</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-hero-mobile md:text-hero font-medium tracking-tight text-bone max-w-5xl"
          >
            I build <span className="accent-italic">digital</span> products
            for <span className="accent-italic">ambitious</span> teams.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 max-w-xl text-lg text-bone-dim"
          >
            I'm Aditya Kumar Shakya — a full-stack developer who designs and ships
            web applications end to end: interfaces, APIs, databases and the
            infrastructure that runs them.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <MagneticButton href="/contact">Start a project</MagneticButton>
            <Link
              to="/projects"
              className="font-mono text-sm text-bone-dim underline-offset-4 transition-colors hover:text-signal hover:underline"
            >
              View selected work
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-20 grid grid-cols-1 gap-8 border-t border-ink-border pt-8 sm:grid-cols-3"
          >
            {heroStats.map((stat) => (
              <StatCounter key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </motion.div>
        </div>
      </section>

      <TechMarquee />

      {/* SELECTED WORK */}
      <section className="py-24 md:py-32" id="work">
        <div className="container-page">
          <RevealOnScroll>
            <SectionLabel index="02" title="Selected Work / 2024 — 2026" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="mt-4 max-w-2xl font-display text-4xl md:text-5xl font-medium tracking-tight text-bone">
              What I've <span className="accent-italic">built</span>.
            </h2>
          </RevealOnScroll>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} onOpen={setActiveProject} />
            ))}
          </div>

          <RevealOnScroll delay={0.1} className="mt-10">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-mono text-sm text-bone transition-colors hover:text-signal"
            >
              View all projects →
            </Link>
          </RevealOnScroll>
        </div>
      </section>

      {/* DISCIPLINES */}
      <section className="py-24 md:py-32 hairline">
        <div className="container-page">
          <RevealOnScroll>
            <SectionLabel index="03" title="What I do" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="mt-4 max-w-2xl font-display text-4xl md:text-5xl font-medium tracking-tight text-bone">
              Four disciplines. <span className="accent-italic">One</span> developer.
            </h2>
          </RevealOnScroll>

          <div className="mt-16 divide-y divide-ink-border border-t border-ink-border">
            {disciplines.map((d, i) => (
              <RevealOnScroll key={d.title} delay={i * 0.05}>
                <div className="group grid grid-cols-1 gap-6 py-10 transition-colors duration-500 md:grid-cols-12 md:items-start md:gap-8 md:hover:bg-ink-soft md:px-6 md:-mx-6">
                  <span className="font-mono text-sm text-signal md:col-span-1">{d.index}</span>
                  <h3 className="font-display text-2xl md:text-3xl font-medium text-bone md:col-span-4">
                    {d.title}
                  </h3>
                  <p className="text-bone-dim md:col-span-4">{d.description}</p>
                  <ul className="flex flex-col gap-1.5 md:col-span-3">
                    {d.tags.map((tag) => (
                      <li key={tag} className="font-mono text-xs text-bone-dim">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 md:py-32 hairline">
        <div className="container-page">
          <RevealOnScroll>
            <SectionLabel index="04" title="How I work" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="mt-4 max-w-2xl font-display text-4xl md:text-5xl font-medium tracking-tight text-bone">
              From <span className="accent-italic">brief</span> to launch.
            </h2>
          </RevealOnScroll>

          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink-border bg-ink-border md:grid-cols-2 xl:grid-cols-4">
            {process.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-ink p-7 transition-colors duration-500 hover:bg-ink-soft"
              >
                <span className="font-mono text-xs text-bone-dim">{step.index}</span>
                <h3 className="mt-4 font-display text-xl font-medium text-bone transition-colors group-hover:text-signal">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone-dim">{step.description}</p>
                <ul className="mt-5 space-y-1.5">
                  {step.tags.map((tag) => (
                    <li key={tag} className="font-mono text-xs text-bone-faint">
                      · {tag}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-36 hairline">
        <div className="container-page flex flex-col items-start gap-8">
          <RevealOnScroll>
            <SectionLabel index="05" title="Contact" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="max-w-3xl font-display text-4xl md:text-6xl font-medium tracking-tight text-bone">
              Have a product to <span className="accent-italic">build</span>? Let's talk.
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <MagneticButton href="/contact">Start a project</MagneticButton>
          </RevealOnScroll>
        </div>
      </section>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </PageTransition>
  );
}
