import { motion } from "framer-motion";
import { Award, Briefcase, Code2, Sparkles } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const stats = [
  { Icon: Briefcase, value: "3+", label: "Years Experience" },
  { Icon: Code2, value: "25+", label: "Projects Completed" },
  { Icon: Sparkles, value: "15+", label: "Technologies" },
  { Icon: Award, value: "8+", label: "Certifications" },
];

const timeline = [
  { year: "2022", title: "Started Coding Journey", desc: "Discovered web development. Built first React apps." },
  { year: "2023", title: "Junior Full Stack Developer", desc: "Shipped production features in Node.js + React stacks." },
  { year: "2024", title: "Full Stack Developer", desc: "Led front-end architecture and built scalable APIs." },
  { year: "2025", title: "Senior Full Stack Engineer", desc: "Designing high-performance, AI-integrated platforms." },
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeader eyebrow="01 · About" title="A bit |about| me" />

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass glow-border rounded-3xl p-8"
          >
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              Passionate Full Stack Developer with{" "}
              <span className="text-foreground font-semibold">3+ years of experience</span> building scalable
              web applications using React, Next.js, Node.js, Express, MongoDB, and TypeScript.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              I love turning complex problems into elegant, performant interfaces. From pixel-perfect UI to
              resilient backend systems, I care about every layer of the stack.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ Icon, value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass rounded-2xl p-4 hover:bg-white/5 transition-colors"
                >
                  <Icon size={18} className="text-accent mb-2" />
                  <div className="font-display text-3xl font-bold text-gradient">{value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
            <ul className="space-y-6">
              {timeline.map((t, i) => (
                <motion.li
                  key={t.year}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-0 top-1 h-9 w-9 rounded-full glass glow-border flex items-center justify-center font-mono text-xs">
                    {t.year.slice(-2)}
                  </div>
                  <div className="glass rounded-2xl p-5">
                    <div className="font-mono text-xs text-accent">{t.year}</div>
                    <h3 className="font-display font-semibold text-lg mt-1">{t.title}</h3>
                    <p className="text-muted-foreground text-sm mt-2">{t.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}