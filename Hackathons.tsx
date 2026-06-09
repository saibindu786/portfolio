import { motion } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const items = [
  {
    Icon: Trophy,
    place: "1st Place",
    color: "from-yellow-500/30 to-amber-500/10",
    event: "HackThe6ix 2024",
    project: "SignSpeak — AI sign language translator",
    tech: ["Next.js", "TensorFlow.js", "WebRTC"],
    desc: "Built a real-time browser-based ASL translator with sub-200ms latency.",
  },
  {
    Icon: Medal,
    place: "2nd Place",
    color: "from-slate-300/30 to-slate-500/10",
    event: "DevFest 2024",
    project: "EcoRoute — green delivery optimizer",
    tech: ["React", "Node.js", "Mapbox"],
    desc: "Routing engine that cuts logistics CO₂ emissions by up to 28%.",
  },
  {
    Icon: Award,
    place: "Top 10",
    color: "from-violet-500/30 to-fuchsia-500/10",
    event: "Smart India Hackathon 2023",
    project: "MediMate — rural health companion",
    tech: ["React Native", "Express", "MongoDB"],
    desc: "Offline-first triage app deployed in 3 pilot clinics.",
  },
];

export function Hackathons() {
  return (
    <section id="hackathons" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeader eyebrow="06 · Hackathons" title="Building under |pressure|" />

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((h, i) => (
            <motion.div
              key={h.event}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative glass glow-border rounded-3xl p-6 overflow-hidden group hover:-translate-y-1 transition-transform"
            >
              <div className={`absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-to-br ${h.color} blur-3xl opacity-70`} />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-2xl glass-strong flex items-center justify-center">
                    <h.Icon size={20} className="text-accent" />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-accent">{h.place}</div>
                    <div className="font-display font-semibold">{h.event}</div>
                  </div>
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{h.project}</h3>
                <p className="text-muted-foreground text-sm mb-4">{h.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {h.tech.map((t) => (
                    <span key={t} className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-mono">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}