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
    <article
      className={`event-story-page${slug === "code-for-good" ? " event-story-feature" : ""}`}
    >
      <Link to="/work" className="event-story-back">
        ← Back to work
      </Link>
      {slug === "code-for-good" ? (
        <CodeForGoodStory />
      ) : title ? (
        <>
          <p className="event-caption-label">EVENT STORY</p>
          <h1>{title}</h1>
          <p>
            This story is coming soon. Photos and details will be added here.
          </p>
        </>
      ) : (
        <>
          <h1>Story not found</h1>
          <p>This event story is not available.</p>
        </>
      )}
    </article>
  );
}

function CodeForGoodStory() {
  return (
    <div className="event-feature">
      <header className="event-feature-header">
        <p className="event-caption-label">
          EVENT STORY <span>✦</span> NOVEMBER 2026 · COLUMBUS, OHIO
        </p>
        <h1>
          Code for Good: <em>Team 23</em>
        </h1>
        <p className="event-feature-deck">
          A weekend of building, meeting new people, and making memories along
          the way.
        </p>
      </header>

      <div className="event-feature-intro">
        <p>
          I first heard about Code for Good from a friend who interned at
          JPMorgan. When I found out I’d been selected in the second batch in
          October 2026, I felt amazing. I was excited for a new experience, the
          people I’d meet, and, of course, the free food and hotel room.
        </p>
        <p>
          In November, I headed to Columbus, Ohio. I still remember the cold
          breeze when I arrived and the goodies we received: a sweater, T-shirt,
          water bottle, and lanyard. I also got to share the experience with
          other students from UTA, which made the trip even more special.
        </p>
      </div>

      <section className="event-feature-section">
        <div className="event-feature-copy">
          <p className="event-feature-number">01 / THE FIRST DAY</p>
          <h2>Meeting Team 23</h2>
          <p>
            I met two of my teammates, Ali and Monieum, before meeting Ayesha
            later on. Everyone was really chill from the start. One of my
            favorite early moments was Ali thinking Monieum was one of the
            mentors.
          </p>
          <p>
            Near the end of the first day, we took a photo together with our
            first mentor.
          </p>
        </div>
        <EventPhoto
          src="/events/JPGroup.jpeg"
          alt="Team 23 with their first mentor at Code for Good"
          caption="Team 23 with our first mentor, near the end of the first day."
        />
      </section>

      <section className="event-feature-section">
        <div className="event-feature-copy">
          <p className="event-feature-number">02 / THE CHALLENGE</p>
          <h2>Building for Lions Services</h2>
          <p>
            Our team worked with Lions Services, an organization in Charlotte,
            North Carolina, focused on empowering visually impaired individuals
            and providing career opportunities.
          </p>
          <p>
            We were tasked with building an assessment to help with a process
            that could take up to three hours in person. I helped with the
            initial project setup and ideation, worked on the backend using
            FastAPI and SQLAlchemy, and contributed to the frontend areas where
            staff could look up assessments and review results.
          </p>
          <p>
            One moment that helped the idea click came from Ayesha. She brought
            up the familiar question an eye doctor asks while changing your
            prescription: <strong>“Is this better?”</strong> We used that idea
            to think about how someone could compare options for contrast,
            magnification, speech, and more.
          </p>
        </div>
        <div className="event-feature-photo-stack">
          <EventPhoto
            src="/events/LIONS.png"
            alt="Speech volume assessment in LionsDen"
            caption="Part of our application: LionsDen"
          />
          <EventPhoto
            src="/events/LIONS_RE.png"
            alt="Staff recommendations in LionsDen"
            caption="Staff recommendations in LionsDen"
          />
        </div>
      </section>

      <section className="event-feature-section event-feature-reverse">
        <div className="event-feature-copy">
          <p className="event-feature-number">03 / IN BETWEEN</p>
          <h2>The hours in between</h2>
          <p>
            It wasn’t all coding and planning. There was a rap battle around
            midnight, and by 4 a.m., everyone was asleep. Those are the little
            details that make the event fun to look back on alongside everything
            we built.
          </p>
          <p>
            As the event wrapped up, we took another team photo with our second
            mentor.
          </p>
        </div>
        <EventPhoto
          src="/events/JPTeam.jpeg"
          alt="Team 23 with their second mentor at Code for Good"
          caption="With our second mentor as the event wrapped up."
        />
      </section>

      <section className="event-feature-section event-feature-text">
        <div className="event-feature-copy">
          <p className="event-feature-number">04 / LOOKING BACK</p>
          <h2>Presenting and looking back</h2>
          <p>
            Our presentation went well. We shared our work with six senior
            people from JPMorgan and representatives from Lions Services. About
            two weeks after the event, we found out that everyone on Team 23 had
            received an offer.
          </p>
          <p>
            Looking back, I’m proud that I got to work with this team and see
            everyone progress as the event went on. Code for Good gave me the
            chance to build something for a real organization, learn alongside
            new people, and leave with memories I’ll be able to look back on for
            a long time.
          </p>
        </div>
      </section>
      <EventPhoto
        src="/events/JPAll.jpeg"
        alt="Final group photo at the end of Code for Good"
        caption="The final group photo at the end of Code for Good."
      />
      <p className="event-feature-end">
        END OF STORY <span>✦</span>
      </p>
    </div>
  );
}

function EventPhoto({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="event-feature-photo">
      <img src={src} alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
