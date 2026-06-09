import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Github, Linkedin, Twitter, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim() || form.name.length > 100) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.email.length > 255) e.email = "Valid email required.";
    if (!form.subject.trim() || form.subject.length > 200) e.subject = "Subject required.";
    if (!form.message.trim() || form.message.length > 2000) e.message = "Message required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.website) return; // honeypot
    if (!validate()) return;
    // Front-end only success for now; wiring to email later.
    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "", website: "" });
    setTimeout(() => setStatus("idle"), 5000);
  }

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="09 · Contact"
          title="Let's build something |amazing| together"
          description="Recruiters, founders, collaborators — I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass glow-border rounded-3xl p-6 space-y-5"
          >
            <div>
              <h3 className="font-display text-lg font-semibold mb-1">Reach out directly</h3>
              <p className="text-muted-foreground text-sm">I reply within 24 hours.</p>
            </div>
            <div className="space-y-3">
              <a href="mailto:hello@saibindu.dev" className="flex items-center gap-3 glass rounded-2xl p-3 hover:bg-white/5 transition-colors">
                <Mail size={16} className="text-accent" />
                <div>
                  <div className="text-xs text-muted-foreground">Email</div>
                  <div className="text-sm">hello@saibindu.dev</div>
                </div>
              </a>
              <div className="flex items-center gap-3 glass rounded-2xl p-3">
                <MapPin size={16} className="text-accent" />
                <div>
                  <div className="text-xs text-muted-foreground">Location</div>
                  <div className="text-sm">Remote · India</div>
                </div>
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-2">Find me online</div>
              <div className="flex gap-2">
                {[
                  { Icon: Github, href: "https://github.com/saibindu786" },
                  { Icon: Linkedin, href: "https://www.linkedin.com/in/chakali-sai-bindu-1a8447332" },
                  { Icon: Twitter, href: "#" },
                  { Icon: Mail, href: "mailto:hello@saibindu.dev" },
                ].map(({ Icon, href }, i) => (
                  <a key={i} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="h-10 w-10 inline-flex items-center justify-center rounded-full glass hover:bg-white/10 transition-colors">
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass glow-border rounded-3xl p-6 sm:p-8 space-y-4"
            noValidate
          >
            {/* honeypot */}
            <input
              type="text"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Name" error={errors.name}>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={100}
                  className="input"
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  maxLength={255}
                  className="input"
                />
              </Field>
            </div>
            <Field label="Subject" error={errors.subject}>
              <input
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                maxLength={200}
                className="input"
              />
            </Field>
            <Field label="Message" error={errors.message}>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={2000}
                rows={5}
                className="input resize-none"
              />
            </Field>
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 font-medium text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(80,180,255,0.5)] w-full sm:w-auto"
            >
              {status === "sent" ? (
                <>
                  <CheckCircle2 size={16} /> Message sent
                </>
              ) : (
                <>
                  Send message <Send size={14} className="transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
            {status === "sent" && (
              <p className="text-sm text-accent">Thanks! I'll get back to you within 24 hours.</p>
            )}
          </motion.form>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          padding: 12px 14px;
          font-size: 14px;
          color: inherit;
          outline: none;
          transition: all .2s;
        }
        .input:focus {
          border-color: rgba(120,220,255,0.5);
          box-shadow: 0 0 0 3px rgba(120,220,255,0.12);
          background: rgba(255,255,255,0.06);
        }
      `}</style>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-muted-foreground font-mono">{label}</span>
        {error && <span className="text-xs text-destructive">{error}</span>}
      </div>
      {children}
    </label>
  );
}