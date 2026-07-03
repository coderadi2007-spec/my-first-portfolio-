import { techStack } from "../data/content";

export default function TechMarquee() {
  const loop = [...techStack, ...techStack];
  return (
    <div className="relative overflow-hidden border-y border-ink-border py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div className="flex w-max animate-marquee gap-10">
        {loop.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="font-mono text-sm text-bone-dim whitespace-nowrap"
          >
            {tech}
            <span className="ml-10 text-signal">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
