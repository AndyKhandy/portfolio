import { useEffect } from "react";
import ExperienceTimeline from "../components/home/ExperienceTimeline";
import Skills from "../components/home/Skills";
import About from "../components/home/About";
import Contact from "../components/home/Contact";

export function ExperienceAndSkills() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="grouped-sections">
      <ExperienceTimeline />
      <Skills />
    </div>
  );
}

export function AboutAndContact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="grouped-sections">
      <About projectsHref="/work" />
      <Contact />
    </div>
  );
}
