import { useState } from "react";
import { Link } from "react-router-dom";
import { Project, projects } from "../data/projects";
import EventCarousel from "../components/home/EventCarousel";

function WorkProject({ project, index }: { project: Project; index: number }) {
  const [slide, setSlide] = useState(0);
  const images = project.screenshots.length
    ? project.screenshots
    : project.image
      ? [project.image]
      : [];
  return (
    <article
      className={`editorial-project${index % 2 ? " editorial-project-reversed" : ""}`}
    >
      <div className="editorial-image">
        {images.map((image, imageIndex) => {
          const position = (imageIndex - slide + images.length) % images.length;
          return (
            <img
              key={image}
              className={`editorial-shot editorial-shot-${position}`}
              src={image}
              alt={
                position === 0
                  ? `${project.title} screenshot ${imageIndex + 1}`
                  : ""
              }
              aria-hidden={position !== 0}
              loading="lazy"
            />
          );
        })}
      </div>
      <div className="editorial-project-copy">
        <span className="editorial-number">0{index + 1} / SELECTED WORK</span>
        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
        {project.caseStudy?.ownership[0] && (
          <p className="ownership">
            <strong>My contribution</strong>
            <br />
            {project.caseStudy.ownership[0]}
          </p>
        )}
        <p className="editorial-stack">
          {project.techStack.slice(0, 4).join(" · ")}
        </p>
        {images.length > 1 && (
          <div className="editorial-gallery">
            <button
              type="button"
              onClick={() =>
                setSlide((slide + images.length - 1) % images.length)
              }
              aria-label={`Previous ${project.title} screenshot`}
            >
              ←
            </button>
            <span aria-live="polite">
              {slide + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() => setSlide((slide + 1) % images.length)}
              aria-label={`Next ${project.title} screenshot`}
            >
              →
            </button>
          </div>
        )}
        <Link className="editorial-link" to={`/projects/${project.slug}`}>
          Explore project <span>↗</span>
        </Link>
      </div>
    </article>
  );
}
export default function Work() {
  return (
    <>
      <header className="work-header">
        <p className="editorial-kicker">
          SELECTED WORK <span>✦</span> 01 — 05
        </p>
        <h1>
          Building things
          <br />
          <em>that matter.</em>
        </h1>
        <p>
          A collection of projects, ideas, and experiences in software
          engineering.
        </p>
      </header>
      <div className="work-section-title">
        <span>THE PROJECTS</span>
        <span>✧</span>
      </div>
      <div className="editorial-projects">
        {projects.map((project, index) => (
          <WorkProject key={project.slug} project={project} index={index} />
        ))}
      </div>
      <section className="event-section">
        <div className="work-section-title">
          <span>BEYOND THE PROJECTS</span>
          <span>✧</span>
        </div>
        <h2>Moments along the way.</h2>
        <EventCarousel />
      </section>
      <footer className="editorial-footer">
        DESIGNED TO KEEP EXPLORING <span>✧</span>
      </footer>
    </>
  );
}
