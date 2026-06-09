import { Github, Linkedin, Twitter, Mail, Download } from "lucide-react";

const links = ["Home", "About", "Skills", "Projects", "Experience", "Blog", "Contact"];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 mt-16">
      <div className="container mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg glow-border bg-card">
              <span className="text-gradient font-display text-sm font-bold">SB</span>
            </span>
            <span className="font-display font-semibold">Sai Bindu</span>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs">
            Full Stack Developer crafting modern, high-performance web experiences.
          </p>
          <a
            href="#"
            className="mt-4 inline-flex items-center gap-2 rounded-full glass-strong px-4 py-2 text-sm hover:bg-white/10 transition-colors"
          >
            <Download size={14} /> Resume
          </a>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-3">Quick links</h4>
          <ul className="grid grid-cols-2 gap-y-2 text-sm">
            {links.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="text-muted-foreground hover:text-foreground transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-3">Connect</h4>
          <div className="flex gap-2 mb-4">
            {[
              { Icon: Github, href: "https://github.com/saibindu786" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/chakali-sai-bindu-1a8447332" },
              { Icon: Twitter, href: "#" },
              { Icon: Mail, href: "mailto:hello@saibindu.dev" },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="h-9 w-9 inline-flex items-center justify-center rounded-full glass hover:bg-white/10 transition-colors">
                <Icon size={14} />
              </a>
            ))}
          </div>
          <p className="text-muted-foreground text-xs">hello@saibindu.dev</p>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Sai Bindu. All rights reserved.</span>
          <span className="font-mono">Built with React · TypeScript · Tailwind</span>
        </div>
      </div>
    </footer>
  );
}