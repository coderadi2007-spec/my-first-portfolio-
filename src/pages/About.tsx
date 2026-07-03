import { motion } from "framer-motion";
import MagneticButton from "../components/MagneticButton";
import PageTransition from "../components/PageTransition";
import RevealOnScroll from "../components/RevealOnScroll";
import SectionLabel from "../components/SectionLabel";
import StatCounter from "../components/StatCounter";
import { experience, profile, results, techStack } from "../data/content";

const stackGroups = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux Toolkit"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "GraphQL", "tRPC", "REST APIs", "WebSockets"],
  },
  {
    title: "Data & Infra",
    items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Docker", "AWS"],
  },
  {
    title: "Tooling",
    items: ["Git & GitHub", "CI/CD", "Jest & Playwright", "Figma", "Linux", "Postman"],
  },
];

export default function About() {
  return (
    <PageTransition>
      <section className="pt-40 pb-20 md:pt-48 md:pb-24">
        <div className="container-page">
          <RevealOnScroll>
            <SectionLabel index="01" title="About" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h1 className="mt-4 max-w-3xl font-display text-4xl md:text-6xl font-medium tracking-tight text-bone">
              Full-stack, <span className="accent-italic">full context</span>.
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="mt-6 max-w-2xl text-lg text-bone-dim">
              I'm {profile.name}, a full-stack developer based in {profile.location} with{" "}
              {profile.yearsCoding} years of experience turning product ideas into fast,
              maintainable software. I care about the whole system — from the pixel a user
              taps to the query that serves it.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* RESULTS */}
      <section className="hairline py-16">
        <div className="container-page grid grid-cols-2 gap-8 md:grid-cols-4">
          {results.map((r) => (
            <StatCounter key={r.label} value={r.value} label={r.label} />
          ))}
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="hairline py-24 md:py-32">
        <div className="container-page grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <RevealOnScroll>
              <SectionLabel index="02" title="Approach" />
            </RevealOnScroll>
          </div>
          <div className="md:col-span-8">
            <RevealOnScroll>
              <p className="font-display text-2xl md:text-3xl font-medium leading-snug text-bone">
                Good software is <span className="accent-italic">boring</span> in the right
                places — predictable data flow, clear naming, tests that catch real bugs —
                and it saves the creativity for what the product actually needs to feel great.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.1}>
              <p className="mt-6 max-w-2xl text-bone-dim">
                I default to TypeScript everywhere, keep components small and composable, and
                design APIs the same way I'd want to consume them. Performance and
                accessibility aren't a pass at the end — they're part of every pull request.
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="hairline py-24 md:py-32">
        <div className="container-page">
          <RevealOnScroll>
            <SectionLabel index="03" title="Tech Stack" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="mt-4 max-w-2xl font-display text-4xl md:text-5xl font-medium tracking-tight text-bone">
              Tools I reach for <span className="accent-italic">daily</span>.
            </h2>
          </RevealOnScroll>

          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink-border bg-ink-border sm:grid-cols-2 lg:grid-cols-4">
            {stackGroups.map((group, i) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="bg-ink p-7"
              >
                <h3 className="font-mono text-xs uppercase tracking-wide text-signal">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="font-display text-lg text-bone">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-ink-border px-3 py-1.5 font-mono text-xs text-bone-dim transition-colors duration-300 hover:border-signal hover:text-signal"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section className="hairline py-24 md:py-32">
        <div className="container-page">
          <RevealOnScroll>
            <SectionLabel index="04" title="Experience" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="mt-4 max-w-2xl font-display text-4xl md:text-5xl font-medium tracking-tight text-bone">
              Where I've <span className="accent-italic">worked</span>.
            </h2>
          </RevealOnScroll>

          <div className="mt-16 divide-y divide-ink-border border-t border-ink-border">
            {experience.map((role, i) => (
              <RevealOnScroll key={role.role} delay={i * 0.06}>
                <div className="grid grid-cols-1 gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
                  <span className="font-mono text-sm text-bone-dim md:col-span-3">
                    {role.period}
                  </span>
                  <div className="md:col-span-6">
                    <h3 className="font-display text-xl font-medium text-bone">{role.role}</h3>
                    <p className="mt-2 text-sm text-bone-dim">{role.description}</p>
                  </div>
                  <span className="font-mono text-xs text-bone-faint md:col-span-3 md:text-right">
                    {role.org}
                  </span>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hairline py-24 md:py-32">
        <div className="container-page flex flex-col items-start gap-8">
          <RevealOnScroll>
            <h2 className="max-w-2xl font-display text-3xl md:text-5xl font-medium tracking-tight text-bone">
              Want the full picture? Let's talk about your project.
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <MagneticButton href="/contact">Get in touch</MagneticButton>
          </RevealOnScroll>
        </div>
      </section>
    </PageTransition>
  );
}
