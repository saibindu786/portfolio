import { motion } from "framer-motion";
import { ShieldCheck, ExternalLink } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const certs = [
  { title: "Meta Front-End Developer", org: "Meta · Coursera", date: "2024", link: "#" },
  { title: "AWS Certified Cloud Practitioner", org: "Amazon Web Services", date: "2024", link: "#" },
  { title: "MongoDB Developer Associate", org: "MongoDB University", date: "2023", link: "#" },
  { title: "Full Stack Open", org: "University of Helsinki", date: "2023", link: "#" },
  { title: "TypeScript Deep Dive", org: "Frontend Masters", date: "2023", link: "#" },
  { title: "React Advanced Patterns", org: "Epic React", date: "2024", link: "#" },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeader eyebrow="05 · Credentials" title="Verified |certifications|" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="group glass glow-border rounded-2xl p-5 flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <ShieldCheck size={18} className="text-accent" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">{c.date}</span>
              </div>
              <h3 className="font-display font-semibold leading-snug mb-1">{c.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{c.org}</p>
              <a
                href={c.link}
                className="mt-auto inline-flex items-center gap-1.5 text-xs text-accent hover:text-foreground transition-colors"
              >
                Verify credential <ExternalLink size={12} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}