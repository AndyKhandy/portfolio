import { Link } from "react-router-dom";
import PlacesMap from "../components/home/PlacesMap";
import Contact from "../components/home/Contact";

export default function AboutEditorial() {
  return (
    <div className="about-editorial">
      <section className="about-intro" id="about">
        <div>
          <p className="about-kicker">A little about me</p>
          <h1>Hi, I’m Andy.</h1>
          <p>
            I build software for real people and enjoy understanding the systems
            behind it. At UT Arlington, I learn through research, internships,
            and personal projects.
          </p>
          <p>
            Outside of coding, I enjoy walks in nature, archery, and finding new
            things to learn.
          </p>
        </div>
        <img className="about-portrait" src="/me/pro.jpeg" alt="Andy Ta" />
      </section>
      <section className="about-college">
        <div className="about-college-copy">
          <p className="about-kicker">College</p>
          <h2>The University of Texas at Arlington.</h2>
          <p>
            I’m studying computer science at UT Arlington and exploring software
            engineering through coursework, research, and projects. I also
            really enjoy Archery :)
          </p>
          <Link to="/work" className="editorial-link">
            Explore my work ↗&#xFE0E;
          </Link>
        </div>
        <div className="about-college-photos" aria-label="College photo spaces">
          <div>
            <img src="/UTA/UTA.jpeg" alt="Picture of UTA" />
          </div>
          <div>
            <img src="/UTA/ARCHERY.jpeg" alt="Picture of Archery :)" />
          </div>
        </div>
      </section>
      <section className="about-places">
        <p className="about-kicker">Places I’ve been</p>
        <h2>Memories on the map.</h2>
        <p>Little moments from places along the way.</p>
        <PlacesMap />
      </section>
      <Contact></Contact>
    </div>
  );
}
