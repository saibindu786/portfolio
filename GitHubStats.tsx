import { motion } from "framer-motion";
import { GitBranch, GitPullRequest, Star, GitCommit, Boxes, Heart } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const stats = [
  { Icon: Boxes, label: "Repositories", value: "62" },
  { Icon: Star, label: "Stars Earned", value: "420" },
  { Icon: GitCommit, label: "Commits (1y)", value: "2,184" },
  { Icon: GitPullRequest, label: "Pull Requests", value: "138" },
  { Icon: GitBranch, label: "Branches Active", value: "23" },
  { Icon: Heart, label: "OSS Contributions", value: "47" },
];

function ContributionGraph() {
  // pseudo-random but stable
  const cells = Array.from({ length: 7 * 26 }, (_, i) => {
    const v = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    return v < 0.25 ? 0 : v < 0.55 ? 1 : v < 0.8 ? 2 : 3;
  });
  const colors = ["bg-white/5", "bg-primary/30", "bg-primary/60", "bg-accent shadow-[0_0_8px_rgba(120,220,255,0.6)]"];
  return (
    <div className="grid grid-flow-col grid-rows-7 gap-[3px]">
      {cells.map((c, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.001 }}
          className={`h-3 w-3 rounded-[3px] ${colors[c]}`}
        />
      ))}
    </div>
  );
}

export function GitHubStats() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="07 · GitHub"
          title="Open-source |activity|"
          description="A snapshot of my development cadence across public repositories."
        />

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass glow-border rounded-3xl p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display font-semibold">Contribution graph</h3>
                <p className="text-muted-foreground text-xs">Last 6 months</p>
              </div>
              <span className="font-mono text-xs text-accent">2,184 commits</span>
            </div>
            <div className="overflow-x-auto">
              <ContributionGraph />
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-4 hover:bg-white/5 transition-colors"
              >
                <s.Icon size={16} className="text-accent mb-2" />
                <div className="font-display text-2xl font-bold">{s.value}</div>
                <div className="text-[11px] text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}