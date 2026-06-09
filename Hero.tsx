import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Twitter, Mail } from "lucide-react";
import avatarAsset from "@/assets/sai-bindu.jpeg.asset.json";
const avatar = avatarAsset.url;

const roles = ["Full Stack Developer", "React Specialist", "Next.js Engineer", "Backend Developer"];

function Typed() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = roles[i];
    const t = setTimeout(() => {
      if (!del) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) setTimeout(() => setDel(true), 1400);
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDel(false);
          setI((p) => (p + 1) % roles.length);
        }
      }
    }, del ? 40 : 80);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <span className="text-gradient">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] -mb-1 bg-accent" style={{ animation: "blink 1s infinite" }} />
    </span>
  );
}

function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 30 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-accent/60 animate-float"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            animationDelay: `${(i % 6) * 0.5}s`,
            animationDuration: `${5 + (i % 5)}s`,
            opacity: 0.3 + (i % 5) * 0.1,
          }}
        />
      ))}
    </div>
  );
}

const snippets = [
  "const dev = 'Sai Bindu';",
  "await ship(idea);",
  "<App scalable />",
  "git push origin main",
  "npm run build",
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* animated grid */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.15] animate-grid"
        style={{
          backgroundImage:
            "linear-gradient(rgba(120,180,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(120,180,255,0.18) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 80%)",
        }}
      />
      <Particles />

      {/* floating code snippets */}
      {snippets.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35, y: [0, -15, 0] }}
          transition={{ delay: i * 0.3, duration: 6 + i, repeat: Infinity, repeatType: "reverse" }}
          className="absolute hidden lg:block font-mono text-xs text-accent/60 glass rounded-md px-3 py-1.5"
          style={{
            left: `${[6, 82, 10, 78, 50][i]}%`,
            top: `${[22, 30, 70, 64, 14][i]}%`,
          }}
        >
          {s}
        </motion.div>
      ))}

      <div className="container mx-auto px-6 grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 text-xs font-mono mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-muted-foreground">Available for opportunities</span>
          </div>

          <p className="text-muted-foreground font-mono text-sm mb-3">Hi, I'm</p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-4">
            Sai <span className="text-gradient">Bindu</span>
          </h1>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-semibold mb-6 min-h-[1.4em]">
            <Typed />
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto lg:mx-0 text-lg leading-relaxed mb-8">
            Building scalable web applications, modern digital experiences, and high-performance solutions with modern technologies.
          </p>

          <div className="flex flex-wrap gap-2 mb-8 justify-center lg:justify-start">
            {["3+ Years Experience", "React Specialist", "Next.js Developer", "Backend Engineer"].map((t) => (
              <span key={t} className="glass rounded-full px-3 py-1.5 text-xs font-medium">
                {t}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 font-medium text-primary-foreground transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(80,180,255,0.5)]"
            >
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full glass-strong glow-border px-6 py-3 font-medium hover:bg-white/10 transition-colors"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>

          <div className="mt-8 flex gap-3 justify-center lg:justify-start">
            {[
              { Icon: Github, href: "https://github.com/saibindu786" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/chakali-sai-bindu-1a8447332" },
              { Icon: Twitter, href: "#" },
              { Icon: Mail, href: "#contact" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full glass hover:bg-white/10 transition-all hover:-translate-y-1 hover:shadow-[0_8px_20px_-4px_rgba(80,180,255,0.4)]"
              >
                <Icon size={16} className="text-muted-foreground group-hover:text-accent transition-colors" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="relative animate-float">
            <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-primary/40 via-violet-glow/30 to-accent/40 blur-3xl animate-pulse-glow" />
            <div className="relative h-72 w-72 sm:h-80 sm:w-80 rounded-full glow-border overflow-hidden glass">
              <img
                src={avatar}
                alt="Sai Bindu portrait"
                width={768}
                height={768}
                className="h-full w-full object-cover"
                style={{ objectPosition: "50% 12%" }}
              />
            </div>
            <div className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 font-mono text-xs">
              <div className="text-accent">{"</> Full Stack"}</div>
            </div>
            <div className="absolute -top-2 -left-6 glass rounded-2xl px-4 py-3 font-mono text-xs">
              <div className="text-primary">99.9% uptime</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}