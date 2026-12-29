import { ArrowDown } from "lucide-react";
import SocialLinks from "../ui/SocialLinks";
import SectionHeading from "../ui/SectionHeading";
import OceanDecor from "../ui/OceanDecor";

export default function About({
  projectsHref = "#projects",
}: {
  projectsHref?: string;
}) {
  return (
    <section id="about" className="section ocean-section">
      <OceanDecor variant="wave" className="section-wave" />
      <OceanDecor
        variant="coordinates"
        className="section-coordinate coordinate-about"
      />
      <div className="page-shell grid lg:grid-cols-[2fr_1fr] gap-10 sm:grid-cols-1 lg:items-end">
        <div className="left">
          <SectionHeading title="Software Engineer + Researcher">
            I build software for real people and enjoy understanding the systems
            behind it. At UT Arlington, I learn through research, internships,
            and personal projects and then turn that curiosity into tools people
            can use.
          </SectionHeading>

          <div className="mt-4 space-y-5 lg:pb-1">
            <p className="leading-7 text-[var(--muted)]">
              When I’m not coding, I’m usually near water, trying something new,
              or absorbed in whatever I’m learning next.
            </p>
            <p className="text-sm font-semibold text-[var(--muted)]">
              Arlington, TX · Expected May 2028
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="button-primary" href={projectsHref}>
                View projects <ArrowDown size={17} />
              </a>
              <a
                className="button-secondary"
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Resume
              </a>
            </div>
            <SocialLinks />
          </div>
        </div>
        <img
          className="contact-featured-photo"
          src="/me/pro.jpeg"
          alt="Andy Ta"
          decoding="async"
          loading="lazy"
        />
      </div>
    </section>
  );
}
