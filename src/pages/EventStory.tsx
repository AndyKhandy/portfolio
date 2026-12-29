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
      className={`event-story-page${title ? " event-story-feature" : ""}`}
    >
      <Link to="/work" className="event-story-back">
        ← Back to work
      </Link>
      {slug === "code-for-good" ? (
        <CodeForGoodStory />
      ) : slug === "fidhacks" ? (
        <FidHacksStory />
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
          people I’d meet, and, of course, the free food and hotel room, which we sadly didn't get :(
        </p>
        <p>
          In November, I headed to Columbus, Ohio. I still remember the cold
          breeze when I arrived and the goodies we received: a sweater, T-shirt,
          water bottle, and sleeping kit. I also got to share the experience with
          other students from UTA, which made the trip even more special.
        </p>
      </div>

      <section className="event-feature-section">
        <div className="event-feature-copy">
          <p className="event-feature-number">01 / THE FIRST DAY</p>
          <h2>Meeting Team 23</h2>
          <p>
            I met two of my teammates, Ali and Monieum, before meeting Ayesha
            later on. Everyone was really chill from the start, and we quickly bonded from there. One of my
            favorite early moments was Ali thinking Monieum was one of the
            mentors.
          </p>
          <p>
            Near the end of the first day, we took a photo together with our
            first mentor. She taught me the importance of having user stories and workflows to understand how users would interface with our app.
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
            It wasn’t all coding and planning. At 11:00 a.m, the Code For Good hosts brought us on a little tour of the campus. (Fun Fact the colombus building was actually supposed to be a shopping mall). There was a rap battle around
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

function FidHacksStory() {
  return (
    <div className="event-feature">
      <header className="event-feature-header">
        <p className="event-caption-label">
          EVENT STORY <span>✦</span> JULY 9–10 · WESTLAKE, TEXAS
        </p>
        <h1>
          FidHacks: <em>My First Hackathon</em>
        </h1>
        <p className="event-feature-deck">
          A first hackathon, a great team, and an unforgettable finish.
        </p>
      </header>
      <div className="event-feature-intro">
        <p>
          I heard about FidHacks from a friend who interned at Fidelity over the
          summer, and I was about to not even apply to it. It was going to be my
          first hackathon, so I didn’t really know what to expect, especially
          from one hosted by a company.
        </p>
        <p>
          When I arrived at Fidelity Westlake on July 9, I was in awe of the
          campus. I couldn’t take many photos, but I remember seeing a good
          friend from UTA, Tanzid Noor, and getting a goodie bag with a stress
          ball, journal, water bottle, and more.
        </p>
      </div>
      <section className="event-feature-section">
        <div className="event-feature-copy">
          <p className="event-feature-number">01 / THE FIRST DAY</p>
          <h2>Meeting the team</h2>
          <p>
            I sat down at Table 9, thinking that the people who were also seated
            there would be my team. We played a game of Bingo with the rest of
            the participants, colored and drew our name tags, and got to learn
            about Fidelity as a company and it's FIDTern Proram.
          </p>

          <p>
            When it came time for the hackathon to commence, I finally met my
            team in Table 1. It included Ali, Zayan, Shreya, and Krish. I
            already knew Ali, although he showed up about three hours late. We
            were <strong>Table 1</strong>.
          </p>
          <p>
            One of the fun things that me and Ali did was go to all the tables and collect the Fidelity stickers at the event. We got to meet a lot of the participants and also cool our heads from the vast amount of thinking.
          </p>
        </div>
        <div className="event-feature-photo-stack">
          <EventPhoto
            src="/events/FIDStart.jpeg"
            alt="The FidHacks event space before the event started"
            caption="The event space before FidHacks began."
          />
        </div>
      </section>
      <section className="event-feature-section event-feature-reverse">
        <div className="event-feature-copy">
          <p className="event-feature-number">02 / THE CHALLENGE</p>
          <h2>Building Fluuurish</h2>
          <p>
            Our challenge was to build a digital application that could help
            early-career women develop smart financial habits and further their
            financial journey.
          </p>
          <p>
            We built Fluuurish, an app with financial lessons, budgeting tools,
            quizzes, and a garden that grows as users make progress. I worked on
            React Native features, stock-market data integration, and connecting
            frontend and backend work.
          </p>
          <Link to="/projects/fluuurish" className="editorial-link">
            Explore Fluuurish <span>↗</span>
          </Link>
        </div>
        <EventPhoto
          src="/Fluuuurish/overview.png"
          alt="Overview of the Fluuurish financial literacy app"
          caption="Fluuurish, the app our team built at FidHacks."
        />
      </section>
      <section className="event-feature-section">
        <div className="event-feature-copy">
          <p className="event-feature-number">03 / IN BETWEEN</p>
          <h2>The hotel and everything in between</h2>
          <p>
            I was excited about the networking events and the hotel. The room
            was really big for one person. We worked a little after going back,
            and my brother even showed up just to sleep in my hotel room. 😭
          </p>
        </div>
        <EventPhoto
          src="/events/HOTEL.avif"
          alt="Picture of the Hotel I slept in"
          caption="Homewood Suites in Southlake, TX"
        />
      </section>
      <section className="event-feature-section event-feature-reverse">
        <div className="event-feature-copy">
          <p className="event-feature-number">04 / THE FINISH</p>
          <h2>Presenting and taking first place</h2>
          <p>
            2 hour before the event, we met up with a Fidelity Intern who gave us advice about our projects and how to emphasize the learning aspect of the application. With no time to waste we implemented the feature and went straight to rehearsing our presentation.
          </p>
          <p>
            As we prepared to present, Krish reminded us to focus on the judging
            criteria and include a segment on what we would have done
            differently for future works. That advice helped us think about how to tell the story
            of what we’d built.
          </p>
          <p>
            Although I wish there was more than 3 minutes to present, my team, Table 1, won first place! Ali and I hugged and started
            screaming. It was an unforgettable way to end my first hackathon.
          </p>
        </div>
        <EventPhoto
          src="/events/FIDFinal.jpeg"
          alt="The Fluuurish team together after FidHacks"
          caption="Table 1 after FidHacks—we won first place!"
        />
      </section>
      <section className="event-feature-section event-feature-closing">
        <div className="event-feature-copy">
          <p className="event-feature-number">05 / LOOKING BACK</p>
          <h2>Looking back</h2>
          <p>
            FidHacks showed me how much more there was for me to learn. I’m
            grateful I got to experience my first hackathon with this team and
            see what we could accomplish together.
          </p>
        </div>
        <EventPhoto
          src="/events/FIDNature.jpeg"
          alt="The Fidelity Westlake campus after FidHacks"
          caption="A look back at Fidelity Westlake as I was leaving."
        />
        <EventPhoto
          src="/events/FIDUTA.jpeg"
          alt="UTA students at FidHacks"
          caption="With the other UTA students selected for FidHacks."
        />
      </section>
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
