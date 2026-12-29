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
    title: "Code for Good",
    description:
      "A moment from Code for Good. Add a photo and your story here.",
    url: "/events/code-for-good",
  },
  {
    pictureId: "fidhacks-1",
    imageSrc: "/events/FIDUTA.jpeg",
    title: "FidHacks",
    description: "A moment from FidHacks. Add a photo and your story here.",
    url: "/events/fidhacks",
  },
  {
    pictureId: "cfg-2",
    imageSrc: "/events/JPPost.jpeg",
    title: "More from Code for Good",
    description:
      "Another moment from Code for Good, ready for a photo and caption.",
    url: "/events/code-for-good",
  },
  {
    pictureId: "fidhacks-3",
    imageSrc: "/events/FIDStart.jpeg",
    title: "More from FidHacks",
    description: "Another moment from FidHacks, ready for a photo and caption.",
    url: "/events/fidhacks",
  },
   {
    pictureId: "fidhacks-4",
    imageSrc: "/events/FIDNature.jpeg",
    title: "More from FidHacks",
    description: "Another moment from FidHacks, ready for a photo and caption.",
    url: "/events/fidhacks",
  },
   {
    pictureId: "fidhacks-5",
    imageSrc: "/events/FIDFinal.jpeg",
    title: "More from FidHacks",
    description: "Another moment from FidHacks, ready for a photo and caption.",
    url: "/events/fidhacks",
  },
];
