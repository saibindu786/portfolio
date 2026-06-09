import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

type Project = {
  title: string;
  short: string;
  problem: string;
  image: string;
  tech: string[];
  features: string[];
  challenges: string;
  solutions: string;
  demo: string;
  repo: string;
};

const projects: Project[] = [
  {
    title: "Nebula Analytics",
    short: "Realtime analytics dashboard for SaaS teams.",
    problem: "Teams struggled to visualize user behavior across products in real time.",
    image: p1,
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind"],
    features: ["Realtime websockets", "Custom KPI builder", "Role-based access", "PDF exports"],
    challenges: "Streaming millions of events without lag on the client.",
    solutions: "Built an event-batching layer and React virtualization for 60fps charts.",
    demo: "#",
    repo: "#",
  },
  {
    title: "Aurora Commerce",
    short: "Headless e-commerce platform with mobile-first UX.",
    problem: "Brands needed a fast, customizable storefront without legacy bloat.",
    image: p2,
    tech: ["React", "Next.js", "Stripe", "Node.js"],
    features: ["Edge-rendered PDPs", "Stripe checkout", "PWA support", "Admin CMS"],
    challenges: "Sub-second TTFB on global traffic.",
    solutions: "Edge functions + ISR + image optimization pipeline.",
    demo: "#",
    repo: "#",
  },
  {
    title: "Synapse AI Chat",
    short: "Conversational AI workspace with multi-model routing.",
    problem: "Users wanted one place to chat across multiple LLMs.",
    image: p3,
    tech: ["Next.js", "TypeScript", "OpenAI", "Streaming"],
    features: ["Streamed responses", "Prompt library", "Chat history", "Voice input"],
    challenges: "Streaming tokens from multiple providers reliably.",
    solutions: "Unified streaming adapter + SSE backpressure handling.",
    demo: "#",
    repo: "#",
  },
  {
    title: "Kanbon",
    short: "Beautiful project management for distributed teams.",
    problem: "Existing tools felt heavy and slow for small teams.",
    image: p4,
    tech: ["React", "Express", "MongoDB", "Socket.io"],
    features: ["Realtime kanban", "Comments & mentions", "Calendar view", "Activity log"],
    challenges: "Conflict resolution on simultaneous drag operations.",
    solutions: "CRDT-inspired ordering algorithm with optimistic UI.",
    demo: "#",
    repo: "#",
  },
];

const filters = ["All", "React", "Next.js", "Node.js", "MongoDB", "TypeScript"];

export function Projects() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);

  const visible = filter === "All" ? projects : projects.filter((p) => p.tech.includes(filter));

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="03 · Projects"
          title="Selected |work|"
          description="A few things I've built recently. Tap a card for the full case study."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-sm transition-all ${
                filter === f
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-[0_0_20px_rgba(80,180,255,0.4)]"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((p, i) => (
            <motion.button
              key={p.title}
              onClick={() => setOpen(p)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group text-left glass glow-border rounded-3xl overflow-hidden hover:shadow-[0_24px_60px_-20px_rgba(80,180,255,0.4)] transition-all"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={1024}
                  height={640}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-gradient transition-colors">
                  {p.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{p.short}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 4).map((t) => (
                    <span key={t} className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-mono text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass glow-border rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative aspect-[16/9]">
                <img src={open.image} alt={open.title} className="h-full w-full object-cover rounded-t-3xl" />
                <button
                  onClick={() => setOpen(null)}
                  className="absolute top-3 right-3 h-9 w-9 rounded-full glass-strong flex items-center justify-center"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold">{open.title}</h3>
                  <p className="text-muted-foreground mt-2">{open.short}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="glass rounded-2xl p-4">
                    <h4 className="font-display font-semibold mb-1 text-accent">Problem</h4>
                    <p className="text-muted-foreground">{open.problem}</p>
                  </div>
                  <div className="glass rounded-2xl p-4">
                    <h4 className="font-display font-semibold mb-1 text-accent">Solution</h4>
                    <p className="text-muted-foreground">{open.solutions}</p>
                  </div>
                  <div className="glass rounded-2xl p-4 sm:col-span-2">
                    <h4 className="font-display font-semibold mb-1 text-accent">Challenges</h4>
                    <p className="text-muted-foreground">{open.challenges}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-display font-semibold mb-3">Key features</h4>
                  <ul className="grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                    {open.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-display font-semibold mb-3">Tech stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {open.tech.map((t) => (
                      <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs font-mono">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a href={open.demo} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-medium text-primary-foreground">
                    <ExternalLink size={14} /> Live Demo
                  </a>
                  <a href={open.repo} className="inline-flex items-center gap-2 rounded-full glass-strong px-5 py-2.5 text-sm font-medium">
                    <Github size={14} /> Repository
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}