import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import { useState } from "react";
import { SectionHeader } from "./SectionHeader";

const posts = [
  {
    title: "Designing real-time dashboards that don't lag",
    category: "Frontend",
    tags: ["React", "Performance"],
    read: "8 min",
    date: "May 2025",
    excerpt: "How I render 10k+ data points at 60fps using virtualization and event batching.",
  },
  {
    title: "From REST to streaming: rebuilding our API for AI",
    category: "Backend",
    tags: ["Node.js", "AI"],
    read: "6 min",
    date: "Apr 2025",
    excerpt: "A pragmatic guide to switching from request/response to server-sent events.",
  },
  {
    title: "TypeScript patterns that scale with your team",
    category: "TypeScript",
    tags: ["TS", "DX"],
    read: "10 min",
    date: "Mar 2025",
    excerpt: "Tagged unions, branded types, and stricter inference for safer codebases.",
  },
  {
    title: "Edge functions in production: a cost-aware playbook",
    category: "DevOps",
    tags: ["Edge", "Vercel"],
    read: "7 min",
    date: "Feb 2025",
    excerpt: "Where edge actually wins, where it doesn't, and how to monitor what matters.",
  },
];

const cats = ["All", "Frontend", "Backend", "TypeScript", "DevOps"];

export function Blog() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const visible = posts.filter(
    (p) => (cat === "All" || p.category === cat) && p.title.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <section id="blog" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeader eyebrow="08 · Writing" title="From the |blog|" description="Notes on building modern software." />

        <div className="flex flex-col md:flex-row gap-3 justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full px-3 py-1.5 text-xs transition-all ${
                  cat === c
                    ? "bg-gradient-to-r from-primary to-accent text-primary-foreground"
                    : "glass text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search articles…"
              className="glass rounded-full pl-9 pr-4 py-2 text-sm w-full md:w-64 outline-none focus:ring-1 focus:ring-accent/50"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((p, i) => (
            <motion.a
              href="#"
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group glass glow-border rounded-3xl p-6 flex flex-col hover:-translate-y-1 transition-all hover:shadow-[0_18px_50px_-20px_rgba(80,180,255,0.4)]"
            >
              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                <span className="rounded-full bg-accent/15 px-2 py-0.5 text-accent font-mono">{p.category}</span>
                <span className="inline-flex items-center gap-1"><Clock size={11} /> {p.read}</span>
                <span>{p.date}</span>
              </div>
              <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-gradient transition-colors">
                {p.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">{p.excerpt}</p>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-mono">#{t}</span>
                  ))}
                </div>
                <ArrowUpRight size={16} className="text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </motion.a>
          ))}
          {visible.length === 0 && (
            <p className="text-muted-foreground text-sm col-span-full text-center py-12">No articles found.</p>
          )}
        </div>
      </div>
    </section>
  );
}