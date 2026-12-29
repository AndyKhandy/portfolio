export interface CarouselItem {
  pictureId: string;
  imageSrc: string | null;
  title: string;
  description: string;
  url: string;
}

// Replace the placeholders with your event photos and captions when ready.
export const carouselItems: CarouselItem[] = [
  {
    pictureId: "cfg-1",
    imageSrc: "/events/JPUTA.jpeg",
    title: "Code for Good - UTA",
    description:
      "“A photo with the other UTA students selected for Code for Good. It was exciting to share the experience with people from my university.”",
    url: "/events/code-for-good",
  },
  {
    pictureId: "fidhacks-1",
    imageSrc: "/events/FIDUTA.jpeg",
    title: "FidHacks - UTA",
    description:
      "“A picture with the other UTA students selected for FidHacks. It was great getting to share the experience with them for my first hackathon!”",
    url: "/events/fidhacks",
  },
  {
    pictureId: "cfg-2",
    imageSrc: "/events/JPPost.jpeg",
    title: "More from Code for Good",
    description:
      "My Code for Good team, Team 23. Happy that we all got offers :)",
    url: "/events/code-for-good",
  },
  {
    pictureId: "fidhacks-3",
    imageSrc: "/events/FIDStart.jpeg",
    title: "More from FidHacks",
    description:
      "The event space before FidHacks started. It was great meeting everyone and we got free goodies",
    url: "/events/fidhacks",
  },
  {
    pictureId: "fidhacks-4",
    imageSrc: "/events/FIDNature.jpeg",
    title: "More from FidHacks",
    description:
      "A look back at Fidelity Westlake as I was leaving after the event. One of the most breath-taking places I have ever seen",
    url: "/events/fidhacks",
  },
  {
    pictureId: "fidhacks-5",
    imageSrc: "/events/FIDFinal.jpeg",
    title: "More from FidHacks",
    description:
      "A group photo with my team after FidHacks. We ended up taking first place!",
    url: "/events/fidhacks",
  },
];
