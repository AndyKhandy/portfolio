import { ArrowLeft, CheckCircle2, Code2, ExternalLink } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  projects,
  type CaseStudy,
  type CaseStudyHighlight,
  type Update,
} from "../data/projects";
import { useEffect } from "react";

interface DetailProps {
  label: string;
  value: string;
}

export default function ProjectDetail({ detailSlug }: { detailSlug?: string }) {
  const { slug: routeSlug } = useParams();
  const slug = detailSlug ?? routeSlug;
  const project = projects.find((item) => item.slug === slug);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) return <Navigate to="/not-found" replace />;

  return (
    <div
      className={
        detailSlug ? "detail-dialog-content project-detail" : "project-detail"
      }
    >
      {!detailSlug && (
        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
          to="/work"
        >
          <ArrowLeft size={16} /> Go back
        </Link>
      )}
      <article className={detailSlug ? "" : "mt-10"}>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          {project.title}
        </h1>
        {project.longDescription && (
          <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
            {project.longDescription}
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span className="tech-badge" key={tech}>
              {tech}
            </span>
          ))}
        </div>
        <div className="project-detail-links">
          {project.githubUrl && (
            <a
              className="project-detail-link"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={17} /> GitHub
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              className="project-detail-link"
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={17} /> Live demo
            </a>
          )}
        </div>
        {(project.screenshots[0] || project.image) && (
          <figure className="project-detail-image">
            <img
              src={project.screenshots[0] || project.image || undefined}
              alt={`${project.title} project screenshot`}
            />
          </figure>
        )}
        {project.caseStudy && (
          <CaseStudyContent caseStudy={project.caseStudy} />
        )}
        {(project.challenges || project.updates?.length || project.result) && (
          <div
            className={`detail-grid ${project.caseStudy ? "mt-10" : "mt-16"}`}
          >
            {project.challenges && (
              <Detail label="Challenges" value={project.challenges} />
            )}
            {project.updates && project.updates.length > 0 && (
              <Updates updates={project.updates} />
            )}
            {project.result && <Detail label="Result" value={project.result} />}
          </div>
        )}
      </article>
    </div>
  );
}

function CaseStudyContent({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <div className="case-study mt-16">
      <section className="project-detail-context">
        <div>
          <h2 className="text-lg font-bold">Context</h2>
          <p className="mt-2 leading-7 text-[var(--muted)]">
            {caseStudy.context}
          </p>
        </div>
      </section>

      <div className="project-detail-columns">
        <section className="case-study-section" aria-labelledby="built-heading">
          <h2 id="built-heading">What I built</h2>
          <ol className="case-study-list">
            {caseStudy.ownership.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>

        <section
          className="case-study-section"
          aria-labelledby="decision-heading"
        >
          <h2 id="decision-heading">Key engineering decision</h2>
          <div className="decision-card">
            <h3>{caseStudy.decision.title}</h3>
            <p>{caseStudy.decision.rationale}</p>
          </div>
        </section>
      </div>

      <section className="case-study-outcome">
        <CheckCircle2 aria-hidden="true" size={20} />
        <div>
          <h2>Outcome</h2>
          <p className="mt-2 leading-7">{caseStudy.outcome}</p>
        </div>
      </section>

      <section
        className="case-study-section"
        aria-labelledby="highlights-heading"
      >
        <h2 id="highlights-heading">Engineering highlights</h2>
        <div className="case-study-highlights">
          {caseStudy.highlights.map((highlight) => (
            <HighlightCard highlight={highlight} key={highlight.title} />
          ))}
        </div>
      </section>
    </div>
  );
}

function HighlightCard({ highlight }: { highlight: CaseStudyHighlight }) {
  return (
    <article className="case-study-highlight">
      <span className="case-study-label project-detail-label">
        {highlight.type}
      </span>
      <h3>{highlight.title}</h3>
      <p>{highlight.text}</p>
    </article>
  );
}

function Detail({ label, value }: DetailProps) {
  return (
    <section>
      <h2 className="text-lg font-bold">{label}</h2>
      <p className="mt-2 leading-7 text-[var(--muted)]">{value}</p>
    </section>
  );
}

function Updates({ updates }: { updates: Update[] }) {
  return (
    <section aria-labelledby="updates-heading">
      <h2 id="updates-heading" className="text-lg font-bold">
        Updates
      </h2>
      <ol className="mt-4 space-y-4">
        {updates.map((update) => (
          <li
            className="border-l-2 border-[var(--line)] pl-4"
            key={`${update.date}-${update.text}`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="case-study-label project-detail-label">
                {update.type}
              </span>
              <time className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
                {update.date}
              </time>
            </div>
            <p className="mt-2 leading-7 text-[var(--muted)]">{update.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
