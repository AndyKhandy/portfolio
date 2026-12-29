export interface GalleryPhoto {
  id: string;
  imageSrc: string;
  alt: string;
}

// Update these entries as you add photos to the gallery.
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "bear",
    imageSrc: "/gallery/BEAR.jpeg",
    alt: "A large bear sculpture with a yellow scarf",
  },
  { id: "bro", imageSrc: "/gallery/BRO.jpeg", alt: "A personal photo" },
  {
    id: "castle",
    imageSrc: "/gallery/CASTLE.jpeg",
    alt: "A castle rising above the trees",
  },
  {
    id: "cloud",
    imageSrc: "/gallery/CLOUD.jpeg",
    alt: "Orange clouds above a neighborhood at sunset",
  },
  {
    id: "colorado",
    imageSrc: "/gallery/COLORADO.jpeg",
    alt: "Hikers on a rocky trail beneath mountain peaks",
  },
  { id: "grad", imageSrc: "/gallery/GRAD.jpeg", alt: "A graduation photo" },
  { id: "japan", imageSrc: "/gallery/JAPAN.png", alt: "A photo from Japan" },
  { id: "rice", imageSrc: "/gallery/RICE.jpeg", alt: "A photo labeled Rice" },
  {
    id: "smile",
    imageSrc: "/gallery/SMILE.jpeg",
    alt: "A smiley face drawn in the sky",
  },
  {
    id: "uta",
    imageSrc: "/UTA/UTA.jpeg",
    alt: "The University of Texas at Arlington",
  },
  {
    id: "cruise",
    imageSrc: "/me/cruise.jpeg",
    alt: "Andy on a cruise",
  },
  {
    id: "beach",
    imageSrc: "/me/beach.jpeg",
    alt: "Andy at the beach",
  },
  {
    id: "cruise-2",
    imageSrc: "/me/cruise2.jpeg",
    alt: "Andy on a cruise",
  },
    { id: "fiji", imageSrc: "/gallery/FIJI.jpeg", alt: "A photo from Fiji" },
];
