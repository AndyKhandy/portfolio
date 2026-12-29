import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const links = ["Work", "Experience", "About", "Gallery"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const href = (name: string) => `/${name.toLowerCase()}`;

  return (
    <motion.header
      className="navigator-header"
      initial={reduceMotion ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
    >
      <nav className="navigator-bar" aria-label="Main navigation">
        <Link to="/" className="text-base font-bold tracking-tight">
          Andy Ta
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((name) => (
            <a
              className="nav-link"
              key={name}
              href={href(name)}
              aria-current={pathname === href(name) ? "page" : undefined}
            >
              {name}
            </a>
          ))}
          <a
            className="nav-link"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
          <ThemeToggle />
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            className="icon-button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-nav" className="navigator-mobile md:hidden">
          {links.map((name) => (
            <a
              className="navigator-mobile-link"
              key={name}
              href={href(name)}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
          <a
            className="mt-2 block py-3 text-sm font-semibold"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            Resume
          </a>
        </div>
      )}
    </motion.header>
  );
}
