import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const exp = [
  {
    role: "Senior Full Stack Engineer",
    company: "Lumen Labs",
    period: "2024 — Present",
    bullets: [
      "Lead front-end architecture for a multi-tenant SaaS used by 50k+ users.",
      "Designed and shipped a real-time analytics module on Next.js + WebSockets.",
      "Mentored 4 engineers; introduced design-system + CI workflows.",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "AWS"],
  },
  {
    role: "Full Stack Developer",
    company: "Northwind Studio",
    period: "2023 — 2024",
    bullets: [
      "Built REST APIs and admin dashboards consumed by mobile + web clients.",
      "Cut page load times by 45% via image optimization and edge caching.",
    ],
    tech: ["React", "Express", "MongoDB", "Stripe"],
  },
  {
    role: "Junior Web Developer",
    company: "Bluewave Tech",
    period: "2022 — 2023",
    bullets: [
      "Shipped marketing sites and internal tools; collaborated with designers.",
      "Owned migration of legacy jQuery components to React.",
    ],
    tech: ["React", "JavaScript", "Tailwind"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeader eyebrow="04 · Experience" title="Where I've |worked|" />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 sm:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
          <div className="space-y-10">
            {exp.map((e, i) => (
              <motion.div
                key={e.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`relative grid sm:grid-cols-2 gap-6 items-start ${
                  i % 2 === 0 ? "" : "sm:[&>*:first-child]:order-2"
                }`}
              >
                <div className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:text-right sm:pr-12" : "sm:pl-12"}`}>
                  <div className="font-mono text-xs text-accent mb-1">{e.period}</div>
                  <h3 className="font-display text-xl font-semibold">{e.role}</h3>
                  <div className="text-muted-foreground text-sm">{e.company}</div>
                </div>
                <div className="absolute left-0 sm:left-1/2 -translate-x-0 sm:-translate-x-1/2 top-1 h-9 w-9 rounded-full glass glow-border flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(120,220,255,0.8)]" />
                </div>
                <div className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:pl-12" : "sm:text-right sm:pr-12"}`}>
                  <div className="glass rounded-2xl p-5 text-left">
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      {e.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="text-accent mt-1">▹</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {e.tech.map((t) => (
                        <span key={t} className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-mono">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}