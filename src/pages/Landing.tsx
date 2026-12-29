import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import Hero from "../components/home/Hero";
import ThemeToggle from "../components/layout/ThemeToggle";

export default function Landing() {
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const [zoom, setZoom] = useState<{
    x: number;
    y: number;
    scale: number;
  } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function onStarClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target as Element;
    const star = target.closest(".hero-star-link");
    if (!star) return;
    event.preventDefault();
    if (zoom) return;
    const destination = star.getAttribute("href");
    if (!destination) return;
    if (destination !== "#projects") {
      navigate(`/classic${destination}`);
      return;
    }
    if (reduced) {
      navigate("/work");
      return;
    }
    const shape = star.querySelector(".hero-star-mark");
    if (!shape) {
      navigate("/work");
      return;
    }
    const rect = shape.getBoundingClientRect();
    setZoom({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      scale: (Math.max(window.innerWidth, window.innerHeight) * 5) / rect.width,
    });
    timer.current = setTimeout(
      () => navigate("/work", { state: { fromStar: true } }),
      900,
    );
  }

  const zoomStyle = zoom
    ? ({
        "--zoom-x": `${zoom.x}px`,
        "--zoom-y": `${zoom.y}px`,
        "--zoom-scale": zoom.scale,
      } as CSSProperties)
    : undefined;

  return (
    <main
      className={`landing original-landing${zoom ? " landing-zooming" : ""}`}
    >
      <div className="landing-scene" style={zoomStyle} onClick={onStarClick}>
        <Hero standalone />
      </div>
      <div className="landing-theme">
        <ThemeToggle />
      </div>
      {zoom && <div className="landing-zoom-cover" aria-hidden="true" />}
    </main>
  );
}
