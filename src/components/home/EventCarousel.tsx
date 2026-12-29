import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { carouselItems, type CarouselItem } from "../../data/carouselItems";

function EventImage({
  item,
  thumbnail = false,
}: {
  item: CarouselItem;
  thumbnail?: boolean;
}) {
  if (item.imageSrc) {
    return <img src={item.imageSrc} alt={thumbnail ? "" : item.title} />;
  }
  return (
    <span className="event-photo-placeholder" aria-hidden="true">
      <span className="event-placeholder-star">✧</span>
      {!thumbnail && <span>Event photo coming soon</span>}
    </span>
  );
}

export default function EventCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotion = useReducedMotion();
  const isPlaying = !paused && !hovered && !focused && !reducedMotion;
  const item = carouselItems[index];

  useEffect(() => {
    if (!isPlaying || carouselItems.length < 2) return;
    timer.current = setTimeout(() => {
      setIndex((current) => (current + 1) % carouselItems.length);
    }, 6000);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [index, isPlaying]);

  if (!item) return null;

  return (
    <div
      className="event-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Event stories"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
    >
      <div className="event-carousel-feature">
        <div className="event-carousel-stage">
          {carouselItems.length >= 5 && (
            <button
              type="button"
              className="event-carousel-neighbor event-carousel-outer"
              aria-label="Show photo two positions earlier"
              onClick={() =>
                setIndex(
                  (index + carouselItems.length - 2) % carouselItems.length,
                )
              }
            >
              <EventImage
                item={
                  carouselItems[
                    (index + carouselItems.length - 2) % carouselItems.length
                  ]
                }
                thumbnail
              />
            </button>
          )}
          {carouselItems.length > 1 && (
            <button
              type="button"
              className="event-carousel-neighbor"
              aria-label="Show previous event photo"
              onClick={() =>
                setIndex(
                  (index + carouselItems.length - 1) % carouselItems.length,
                )
              }
            >
              <EventImage
                item={
                  carouselItems[
                    (index + carouselItems.length - 1) % carouselItems.length
                  ]
                }
                thumbnail
              />
            </button>
          )}
          <div
            className="event-carousel-image"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${carouselItems.length}`}
          >
            <EventImage item={item} />
          </div>
          {carouselItems.length > 1 && (
            <button
              type="button"
              className="event-carousel-neighbor"
              aria-label="Show next event photo"
              onClick={() => setIndex((index + 1) % carouselItems.length)}
            >
              <EventImage
                item={carouselItems[(index + 1) % carouselItems.length]}
                thumbnail
              />
            </button>
          )}
          {carouselItems.length >= 5 && (
            <button
              type="button"
              className="event-carousel-neighbor event-carousel-outer"
              aria-label="Show photo two positions later"
              onClick={() => setIndex((index + 2) % carouselItems.length)}
            >
              <EventImage
                item={carouselItems[(index + 2) % carouselItems.length]}
                thumbnail
              />
            </button>
          )}
        </div>
        {carouselItems.length > 1 && (
          <div
            className="event-carousel-thumbnails"
            aria-label="Choose an event photo"
          >
            {carouselItems.map((photo, photoIndex) => (
              <button
                key={`${photo.pictureId}-${photoIndex}`}
                type="button"
                className="event-thumbnail"
                aria-label={`Show ${photo.title}, photo ${photoIndex + 1}`}
                aria-pressed={photoIndex === index}
                onClick={() => setIndex(photoIndex)}
              >
                <EventImage item={photo} thumbnail />
              </button>
            ))}
          </div>
        )}
        <div className="event-carousel-controls">
          <div className="event-carousel-arrows">
            <button
              type="button"
              aria-label="Previous event photo"
              onClick={() =>
                setIndex(
                  (index + carouselItems.length - 1) % carouselItems.length,
                )
              }
            >
              ←
            </button>
            <span>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(carouselItems.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              aria-label="Next event photo"
              onClick={() => setIndex((index + 1) % carouselItems.length)}
            >
              →
            </button>
          </div>
          {!reducedMotion && (
            <button
              type="button"
              className="event-play-toggle"
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? "Play" : "Pause"}
            </button>
          )}
        </div>
      </div>
      <div
        className="event-carousel-caption"
        aria-live={isPlaying ? "off" : "polite"}
      >
        <div>
          <span className="event-caption-label">EVENT STORY</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
        <Link className="editorial-link" to={item.url}>
          Read the story <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
