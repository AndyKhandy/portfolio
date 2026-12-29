import { useState } from "react";
import { Link } from "react-router-dom";
import { Project, projects } from "../data/projects";

function WorkProject({ project, index }: { project: Project; index: number }) {
  const [slide, setSlide] = useState(0);
  const images = project.screenshots.length
    ? project.screenshots
    : project.image
      ? [project.image]
      : [];
  return (
    <article className="editorial-project">
      <div className="editorial-image">
        {images[slide] && (
          <img
            src={images[slide]}
            alt={`${project.title} screenshot ${slide + 1}`}
            loading="lazy"
          />
        )}
        {images.length > 1 && (
          <div className="editorial-gallery">
            <button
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
              onClick={() => setSlide((slide + 1) % images.length)}
              aria-label={`Next ${project.title} screenshot`}
            >
              →
            </button>
          </div>
        )}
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
        <div className="event-grid">
          <article>
            <span>✦ &nbsp; EVENT STORY</span>
            <h3>Code for Good</h3>
            <p>
              A Tech for Social Good hackathon and a step toward an incoming
              software engineering internship.
            </p>
            <a href="/classic#experience">Explore experience ↗</a>
          </article>
          <article>
            <span>✦ &nbsp; EVENT STORY</span>
            <h3>FidHacks</h3>
            <p>
              Building Fluuurish alongside a five-person team during a 24-hour
              hackathon.
            </p>
            <Link to="/projects/fluuurish">Explore the project ↗</Link>
          </article>
        </div>
      </section>
      <footer className="editorial-footer">
        DESIGNED TO KEEP EXPLORING <span>✧</span>
      </footer>
    </>
  );
}
