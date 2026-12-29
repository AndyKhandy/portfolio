import { Link, Outlet, useLocation } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { FileText, Mail } from "lucide-react";
import ThemeToggle from "../components/layout/ThemeToggle";

export default function EditorialLayout() {
  const location = useLocation();
  const reduced = useReducedMotion();
  const fromStar = Boolean(location.state?.fromStar) && !reduced;
  return (
    <div className="editorial-shell">
      {fromStar && <div className="editorial-arrival" aria-hidden="true" />}
      <aside className="editorial-sidebar">
        <Link className="editorial-home" to="/">
          ✧ <span>Home</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link
            className={
              location.pathname === "/work" ||
              location.pathname.startsWith("/events/")
                ? "active"
                : undefined
            }
            to="/work"
            aria-current={
              location.pathname === "/work" ||
              location.pathname.startsWith("/events/")
                ? "page"
                : undefined
            }
          >
            ✦ <span>Work</span>
          </Link>
          <Link
            className={
              location.pathname === "/experience" ? "active" : undefined
            }
            to="/experience"
            aria-current={
              location.pathname === "/experience" ? "page" : undefined
            }
          >
            ✧ <span>Experience</span>
          </Link>
          <Link
            className={location.pathname === "/about" ? "active" : undefined}
            to="/about"
            aria-current={location.pathname === "/about" ? "page" : undefined}
          >
            ✧ <span>About</span>
          </Link>
          <Link
            className={location.pathname === "/gallery" ? "active" : undefined}
            to="/gallery"
            aria-current={location.pathname === "/gallery" ? "page" : undefined}
          >
            ✧ <span>Gallery</span>
          </Link>
          <Link
            className={
              location.pathname === "/blogs" ||
              location.pathname.startsWith("/blogs/")
                ? "active"
                : undefined
            }
            to="/blogs"
            aria-current={
              location.pathname === "/blogs" ||
              location.pathname.startsWith("/blogs/")
                ? "page"
                : undefined
            }
          >
            ✧ <span>Blogs</span>
          </Link>
        </nav>
        <div className="sidebar-bottom">
          <p>Let’s connect.</p>
          <a href="mailto:andytajuly30@gmail.com">
            <Mail size={15} aria-hidden="true" /> Email ↗
          </a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer">
            <FileText size={15} aria-hidden="true" /> Resume ↗
          </a>
          <a
            href="https://github.com/AndyKhandy"
            target="_blank"
            rel="noreferrer"
          >
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.07c-3.09.67-3.74-1.31-3.74-1.31-.51-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.67.08-.67 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.49 0-1.21.43-2.2 1.14-2.98-.12-.28-.49-1.41.11-2.94 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.6 1.53.22 2.66.11 2.94.71.78 1.14 1.77 1.14 2.98 0 4.26-2.59 5.2-5.07 5.48.4.35.76 1.02.76 2.06V22c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
            </svg>{" "}
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/andy-khang-ta/"
            target="_blank"
            rel="noreferrer"
          >
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.89a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.86h-2.94V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.53V9.2h2.82v1.31h.04c.39-.74 1.35-1.53 2.78-1.53 2.97 0 3.52 1.95 3.52 4.49v5.28Z" />
            </svg>{" "}
            LinkedIn ↗
          </a>
          <ThemeToggle />
        </div>
      </aside>
      <main className="editorial-content">
        <Outlet />
      </main>
    </div>
  );
}
