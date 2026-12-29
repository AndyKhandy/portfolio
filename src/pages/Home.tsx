import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import About from "../components/home/About";
import Contact from "../components/home/Contact";
import ExperienceTimeline from "../components/home/ExperienceTimeline";
import Hero from "../components/home/Hero";
import Projects from "../components/home/Projects";
import Skills from "../components/home/Skills";

export default function Home() {
  const { hash } = useLocation();
  useEffect(() => { if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView()); }, [hash]);
  return (
    <main>
      <Hero />
      <About />
      <ExperienceTimeline />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}
