import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Certifications } from "@/components/portfolio/Certifications";
import { Hackathons } from "@/components/portfolio/Hackathons";
import { GitHubStats } from "@/components/portfolio/GitHubStats";
import { Blog } from "@/components/portfolio/Blog";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { CursorGlow } from "@/components/portfolio/CursorGlow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sai Bindu — Full Stack Developer Portfolio" },
      { name: "description", content: "Sai Bindu is a Full Stack Developer with 3+ years building scalable web apps in React, Next.js, Node.js, and TypeScript." },
      { property: "og:title", content: "Sai Bindu — Full Stack Developer" },
      { property: "og:description", content: "Premium portfolio showcasing projects, experience, certifications and hackathons." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen text-foreground overflow-x-hidden">
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Hackathons />
        <GitHubStats />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
