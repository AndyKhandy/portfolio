import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

const stories: Record<string, string> = {
  "code-for-good": "Code for Good",
  fidhacks: "FidHacks",
};

export default function EventStory() {
  const { slug = "" } = useParams();
  const title = stories[slug];
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <article className="event-story-page">
      <Link to="/work" className="event-story-back">
        ← Back to work
      </Link>
      <p className="event-caption-label">EVENT STORY</p>
      <h1>{title ?? "Story not found"}</h1>
      {title ? (
        <p>This story is coming soon. Photos and details will be added here.</p>
      ) : (
        <p>This event story is not available.</p>
      )}
    </article>
  );
}
