import { motion, useReducedMotion } from "framer-motion";

type OceanDecorVariant =
  | "compass"
  | "compass-ribbon"
  | "coordinates"
  | "hero-map"
  | "hero-stars"
  | "project-stars"
  | "wave";

interface OceanDecorProps {
  variant: OceanDecorVariant;
  className?: string;
  workLabel?: boolean;
}

const classNames = (variant: OceanDecorVariant, className?: string) =>
  ["ocean-decor", `ocean-decor-${variant}`, className]
    .filter(Boolean)
    .join(" ");

function WaveDecor({ className }: Pick<OceanDecorProps, "className">) {
  const reduceMotion = useReducedMotion();
  const isHeroWave = className?.includes("hero-waves");

  return (
    <motion.svg
      animate={
        reduceMotion
          ? undefined
          : isHeroWave
            ? { x: [-72, 58, -46, 72, -72], y: [0, -10, 7, -8, 0] }
            : { x: [-18, 14, -10, 18, -18], y: [0, -3, 2, -2, 0] }
      }
      aria-hidden="true"
      className={classNames("wave", className)}
      preserveAspectRatio="none"
      transition={{
        duration: isHeroWave ? 14 : 24,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      viewBox="0 0 1440 260"
    >
      <path d="M0 158C210 82 408 250 720 136S1170 88 1440 158" />
      <path d="M0 194C260 120 486 284 760 182S1165 112 1440 202" />
      <path d="M0 225C220 164 480 270 718 204S1148 144 1440 222" />
    </motion.svg>
  );
}

function CompassDecor({ className }: Pick<OceanDecorProps, "className">) {
  return (
    <svg
      aria-hidden="true"
      className={classNames("compass", className)}
      fill="none"
      viewBox="0 0 240 240"
    >
      <circle cx="120" cy="120" r="91" />
      <circle cx="120" cy="120" r="73" strokeDasharray="3 9" />
      <circle cx="120" cy="120" r="52" />
      <circle cx="120" cy="120" r="29" strokeDasharray="2 6" />
      <path d="m120 58 10 20-10 14-10-14 10-20ZM182 120l-20 10-14-10 14-10 20 10ZM120 182l-10-20 10-14 10 14-10 20ZM58 120l20-10 14 10-14 10-20-10Z" />
      <path d="m120 100 14 20-14 20-14-20 14-20Z" />
      <circle cx="120" cy="120" r="5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CompassRibbonDecor({ className }: Pick<OceanDecorProps, "className">) {
  return (
    <svg
      aria-hidden="true"
      className={classNames("compass-ribbon", className)}
      fill="none"
      viewBox="0 0 800 320"
    >
      <path d="M-80 86C92 42 184 194 334 180s122-92 178-66" strokeWidth="54" />
      <path d="M-80 86C92 42 184 194 334 180s122-92 178-66" strokeWidth="40" />
      <path
        d="M-80 86C92 42 184 194 334 180s122-92 178-66"
        strokeDasharray="2 15"
        strokeWidth="2"
      />
      <path
        d="m90 72 11 11-11 11-11-11 11-11Zm76 49 11 11-11 11-11-11 11-11Zm82 43 11 11-11 11-11-11 11-11Zm91 12 11 11-11 11-11-11 11-11Z"
        fill="currentColor"
      />
      <path d="M445 114h61M476 83v62" />
      <g transform="translate(500 154)">
        <circle r="102" />
        <circle r="81" strokeDasharray="3 10" />
        <circle r="57" />
        <circle r="31" strokeDasharray="2 7" />
        <path d="M0-122v41M0 81v41M-122 0h41M81 0h41" />
        <path d="m0-67 12 23-12 16-12-16L0-67ZM67 0 44 12 28 0l16-12L67 0ZM0 67-12 44 0 28l12 16L0 67ZM-67 0l23-12L-28 0l-16 12L-67 0Z" />
        <path d="m0-18 18 18L0 18-18 0 0-18Z" />
        <circle r="5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

function HeroMapDecor({ className }: Pick<OceanDecorProps, "className">) {
  return (
    <svg
      aria-hidden="true"
      className={classNames("hero-map", className)}
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 1440 900"
    >
      <circle cx="720" cy="450" r="216" />
      <circle cx="720" cy="450" r="178" strokeDasharray="3 12" />
    </svg>
  );
}

function HeroStarsDecor({
  className,
  workLabel,
}: Pick<OceanDecorProps, "className" | "workLabel">) {
  const reduceMotion = useReducedMotion();
  const stars = [
    {
      x: 232,
      y: 196,
      size: 38,
      delay: 0,
      label: workLabel ? "About" : "About",
      href: "#about",
    },
    {
      x: 1133,
      y: 150,
      size: 25,
      delay: 0.7,
      label: workLabel ? "Experience" : "Experience",
      href: "#experience",
    },
    {
      x: 1270,
      y: 582,
      size: 32,
      delay: 1.4,
      label: workLabel ? "Work" : "Projects",
      href: "#projects",
    },
    {
      x: 352,
      y: 616,
      size: 22,
      delay: 2.1,
      label: workLabel ? "Gallery" : "Skills",
      href: workLabel ? "#gallery" : "#skills",
    },
  ];

  return (
    <>
      <svg
        className={classNames("hero-stars", className)}
        viewBox="0 0 1440 900"
      >
        {stars.map((star) => (
          <g
            key={`${star.x}-${star.y}`}
            transform={`translate(${star.x} ${star.y})`}
          >
            <a
              className="hero-star-link"
              href={star.href}
              aria-label={`Go to ${star.label}`}
            >
              <title>Go to {star.label}</title>
              <rect
                className="hero-star-hit-area"
                x={-star.size * 2}
                y={-star.size * 2}
                width={star.size * 4}
                height={star.size * 4}
              />
              <motion.g
                className="hero-star-mark"
                animate={reduceMotion ? undefined : { scale: [1, 1.32, 1] }}
                transition={{
                  duration: 3.2,
                  delay: star.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <path
                  d={`M0 ${-star.size} ${star.size} 0 0 ${star.size} ${-star.size} 0Z`}
                  fill="none"
                />
                <path
                  d={`M0 ${-star.size * 0.45} ${star.size * 0.45} 0 0 ${star.size * 0.45} ${-star.size * 0.45} 0Z`}
                  fill="currentColor"
                />
                <circle
                  r={star.size * 0.14}
                  fill="currentColor"
                  stroke="none"
                />
              </motion.g>
              <text
                className="hero-star-label"
                y={star.size * 2.3}
                textAnchor="middle"
              >
                {star.label}
              </text>
            </a>
          </g>
        ))}
      </svg>
      {workLabel && (
        <div className="mobile-hero-stars">
          {stars.map((star) => (
            <a
              className="hero-star-link mobile-hero-star"
              key={star.href}
              href={star.href}
              aria-label={`Go to ${star.label}`}
            >
              <motion.svg
                className="hero-star-mark"
                viewBox="-42 -42 84 84"
                aria-hidden="true"
                animate={reduceMotion ? undefined : { scale: [1, 1.2, 1] }}
                transition={{
                  duration: 3.2,
                  delay: star.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <path
                  d="M0 -30 30 0 0 30 -30 0Z"
                  fill="none"
                  stroke="currentColor"
                />
                <path d="M0 -14 14 0 0 14 -14 0Z" fill="currentColor" />
              </motion.svg>
              <span>{star.label}</span>
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function ProjectStarsDecor({ className }: Pick<OceanDecorProps, "className">) {
  return (
    <svg
      aria-hidden="true"
      className={classNames("project-stars", className)}
      viewBox="0 0 1440 4000"
    >
      <g transform="translate(110 710)">
        <path d="M0-18 18 0 0 18-18 0Z" />
        <path d="M0-8 8 0 0 8-8 0Z" fill="currentColor" />
      </g>
      <g transform="translate(1234 1092)">
        <path d="M0-14 14 0 0 14-14 0Z" />
        <circle r="3" fill="currentColor" />
      </g>
      <g transform="translate(147 1910)">
        <path d="M0-21 21 0 0 21-21 0Z" />
        <path d="M0-9 9 0 0 9-9 0Z" fill="currentColor" />
      </g>
      <g transform="translate(1315 2890)">
        <path d="M0-17 17 0 0 17-17 0Z" />
        <circle r="4" fill="currentColor" />
      </g>
      <g transform="translate(99 3440)">
        <path d="M0-13 13 0 0 13-13 0Z" />
        <path d="M0-5 5 0 0 5-5 0Z" fill="currentColor" />
      </g>
    </svg>
  );
}

function CoordinatesDecor({ className }: Pick<OceanDecorProps, "className">) {
  return (
    <svg
      aria-hidden="true"
      className={classNames("coordinates", className)}
      fill="none"
      viewBox="0 0 360 360"
    >
      <circle cx="180" cy="168" r="112" />
      <circle cx="180" cy="168" r="84" strokeDasharray="3 9" />
      <circle cx="180" cy="168" r="54" />
      <path d="M180 22v50M180 264v50M34 168h50M276 168h50" />
      <path d="m180 90 12 22-12 16-12-16 12-22ZM258 168l-22 12-16-12 16-12 22 12ZM180 246l-12-22 12-16 12 16-12 22ZM102 168l22-12 16 12-16 12-22-12Z" />
      <path d="M14 305c64-38 108 42 172 5s92-50 160 0" />
      <path d="M14 326c60-32 110 44 172 10s96-48 160-4" />
    </svg>
  );
}

export default function OceanDecor({
  variant,
  className,
  workLabel,
}: OceanDecorProps) {
  if (variant === "wave") return <WaveDecor className={className} />;
  if (variant === "compass") return <CompassDecor className={className} />;
  if (variant === "compass-ribbon")
    return <CompassRibbonDecor className={className} />;
  if (variant === "coordinates")
    return <CoordinatesDecor className={className} />;
  if (variant === "hero-map") return <HeroMapDecor className={className} />;
  if (variant === "hero-stars")
    return <HeroStarsDecor className={className} workLabel={workLabel} />;
  if (variant === "project-stars")
    return <ProjectStarsDecor className={className} />;
  return null;
}
