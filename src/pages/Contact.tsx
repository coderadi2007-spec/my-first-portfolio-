import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FormEvent, ReactNode, useState } from "react";
import FAQAccordion from "../components/FAQAccordion";
import PageTransition from "../components/PageTransition";
import RevealOnScroll from "../components/RevealOnScroll";
import SectionLabel from "../components/SectionLabel";
import { profile } from "../data/content";

const budgets = ["< $2k", "$2k – $5k", "$5k – $15k", "$15k+", "Not sure yet"];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");
  const [budget, setBudget] = useState(budgets[1]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    window.setTimeout(() => setStatus("sent"), 900);
  };

  return (
    <PageTransition>
      <section className="pt-40 pb-16 md:pt-48 md:pb-24">
        <div className="container-page">
          <RevealOnScroll>
            <SectionLabel index="01" title="Contact" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h1 className="mt-4 max-w-3xl font-display text-4xl md:text-6xl font-medium tracking-tight text-bone">
              Let's build something <span className="accent-italic">worth</span> shipping.
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="mt-6 max-w-2xl text-lg text-bone-dim">
              Tell me a bit about the project and I'll reply within one business day —
              usually sooner. {profile.availability}.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="hairline py-16 md:py-20">
        <div className="container-page grid grid-cols-1 gap-16 md:grid-cols-12">
          {/* FORM */}
          <div className="md:col-span-7">
            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[400px] flex-col justify-center rounded-2xl border border-ink-border bg-ink-soft p-10"
              >
                <span className="font-mono text-xs text-signal">Message received</span>
                <h3 className="mt-3 font-display text-3xl font-medium text-bone">
                  Thanks — I'll be in touch shortly.
                </h3>
                <p className="mt-3 text-bone-dim">
                  In the meantime, feel free to look through recent projects or connect
                  directly by email.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <Field label="Name" htmlFor="name">
                    <input
                      id="name"
                      required
                      type="text"
                      placeholder="Jordan Lee"
                      className="input-underline"
                    />
                  </Field>
                  <Field label="Email" htmlFor="email">
                    <input
                      id="email"
                      required
                      type="email"
                      placeholder="jordan@company.com"
                      className="input-underline"
                    />
                  </Field>
                </div>

                <Field label="Company (optional)" htmlFor="company">
                  <input
                    id="company"
                    type="text"
                    placeholder="Company name"
                    className="input-underline"
                  />
                </Field>

                <div>
                  <span className="eyebrow mb-3 block">Budget range</span>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => setBudget(b)}
                        className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors duration-300 ${
                          budget === b
                            ? "border-signal bg-signal text-ink"
                            : "border-ink-border text-bone-dim hover:border-signal hover:text-signal"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <Field label="Project details" htmlFor="message">
                  <textarea
                    id="message"
                    required
                    rows={5}
                    placeholder="What are you building, and what would a great outcome look like?"
                    className="input-underline resize-none"
                  />
                </Field>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="group inline-flex w-fit items-center gap-2 rounded-full bg-bone px-6 py-3 font-mono text-sm text-ink transition-colors duration-300 ease-smooth hover:bg-signal disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending…" : "Send message"}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 ease-smooth group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>
              </form>
            )}
          </div>

          {/* DIRECT CONTACT */}
          <div className="md:col-span-5">
            <div className="eyebrow mb-6">Direct</div>
            <ul className="flex flex-col gap-5">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center justify-between border-b border-ink-border pb-5 transition-colors hover:border-signal"
                >
                  <span className="flex items-center gap-3">
                    <Mail size={18} className="text-signal" />
                    <span className="font-display text-lg text-bone">{profile.email}</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-bone-dim transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal"
                  />
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="group flex items-center justify-between border-b border-ink-border pb-5 transition-colors hover:border-signal"
                >
                  <span className="flex items-center gap-3">
                    <Phone size={18} className="text-signal" />
                    <span className="font-display text-lg text-bone">{profile.phone}</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-bone-dim transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal"
                  />
                </a>
              </li>
              <li className="flex items-center gap-3 pb-5">
                <MapPin size={18} className="text-signal" />
                <span className="font-display text-lg text-bone">{profile.location} · Remote-friendly</span>
              </li>
            </ul>

            <div className="mt-10 rounded-2xl border border-ink-border bg-ink-soft p-6">
              <span className="font-mono text-xs text-signal">Availability</span>
              <p className="mt-2 font-display text-xl text-bone">{profile.availability}</p>
              <p className="mt-2 text-sm text-bone-dim">
                Typical response time: under 24 hours, Monday to Saturday.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="hairline py-24 md:py-32">
        <div className="container-page">
          <RevealOnScroll>
            <SectionLabel index="02" title="Frequently Asked" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="mt-4 max-w-2xl font-display text-4xl md:text-5xl font-medium tracking-tight text-bone">
              Common <span className="accent-italic">questions</span>.
            </h2>
          </RevealOnScroll>
          <div className="mt-14">
            <FAQAccordion />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-2">
      <span className="eyebrow">{label}</span>
      {children}
    </label>
  );
}
