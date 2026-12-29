export interface GalleryPhoto {
  id: string;
  imageSrc: string;
  thumbnailSrc?: string;
  fullSrc?: string;
  alt: string;
}

// Update these entries as you add photos to the gallery.
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "bear",
    imageSrc: "/gallery/BEAR.jpeg",
    thumbnailSrc: "/gallery/optimized/bear-grid.webp",
    fullSrc: "/gallery/optimized/bear-large.webp",
    alt: "A large bear sculpture with a yellow scarf",
  },
  {
    id: "bro",
    imageSrc: "/gallery/BRO.jpeg",
    thumbnailSrc: "/gallery/optimized/bro-grid.webp",
    fullSrc: "/gallery/optimized/bro-large.webp",
    alt: "Two people sitting on rocks under a blue sky",
  },
  {
    id: "castle",
    imageSrc: "/gallery/CASTLE.jpeg",
    thumbnailSrc: "/gallery/optimized/castle-grid.webp",
    fullSrc: "/gallery/optimized/castle-large.webp",
    alt: "A castle rising above the trees",
  },
  {
    id: "cloud",
    imageSrc: "/gallery/CLOUD.jpeg",
    thumbnailSrc: "/gallery/optimized/cloud-grid.webp",
    fullSrc: "/gallery/optimized/cloud-large.webp",
    alt: "Orange clouds above a neighborhood at sunset",
  },
  {
    id: "colorado",
    imageSrc: "/gallery/COLORADO.jpeg",
    thumbnailSrc: "/gallery/optimized/colorado-grid.webp",
    fullSrc: "/gallery/optimized/colorado-large.webp",
    alt: "Hikers on a rocky trail beneath mountain peaks",
  },
  {
    id: "grad",
    imageSrc: "/gallery/GRAD.jpeg",
    thumbnailSrc: "/gallery/optimized/grad-grid.webp",
    fullSrc: "/gallery/optimized/grad-large.webp",
    alt: "A graduation ceremony at Dickies Arena",
  },
  {
    id: "japan",
    imageSrc: "/gallery/JAPAN.png",
    thumbnailSrc: "/gallery/optimized/japan-grid.webp",
    fullSrc: "/gallery/optimized/japan-large.webp",
    alt: "An equestrian statue beneath a cloudy sky",
  },
  {
    id: "rice",
    imageSrc: "/gallery/RICE.jpeg",
    thumbnailSrc: "/gallery/optimized/rice-grid.webp",
    fullSrc: "/gallery/optimized/rice-large.webp",
    alt: "An illuminated building with a butterfly display at night",
  },
  {
    id: "smile",
    imageSrc: "/gallery/SMILE.jpeg",
    thumbnailSrc: "/gallery/optimized/smile-grid.webp",
    fullSrc: "/gallery/optimized/smile-large.webp",
    alt: "A smiley face drawn in the sky",
  },
  {
    id: "tree",
    imageSrc: "/gallery/TREE.jpeg",
    thumbnailSrc: "/gallery/optimized/tree-grid.webp",
    fullSrc: "/gallery/optimized/tree-large.webp",
    alt: "A Christmas tree lit up beside a sleigh at night",
  },
  {
    id: "Andy",
    imageSrc: "/gallery/ANDY.jpeg",
    thumbnailSrc: "/gallery/optimized/andy-grid.webp",
    fullSrc: "/gallery/optimized/andy-large.webp",
    alt: "A cartoon face with glasses drawn on a whiteboard and labeled Andy",
  },
  {
    id: "bahamas",
    imageSrc: "/gallery/BAHAMAS.jpeg",
    thumbnailSrc: "/gallery/optimized/bahamas-grid.webp",
    fullSrc: "/gallery/optimized/bahamas-large.webp",
    alt: "A line of fire beside a landscaped pond",
  },
  {
    id: "bow",
    imageSrc: "/gallery/BOW.jpeg",
    thumbnailSrc: "/gallery/optimized/bow-grid.webp",
    fullSrc: "/gallery/optimized/bow-large.webp",
    alt: "A person holding a compound bow in a gym",
  },
  {
    id: "cat",
    imageSrc: "/gallery/CAT.jpeg",
    thumbnailSrc: "/gallery/optimized/cat-grid.webp",
    fullSrc: "/gallery/optimized/cat-large.webp",
    alt: "A cat lying on its back on a stone floor",
  },
  {
    id: "New York",
    imageSrc: "/gallery/NY.jpeg",
    thumbnailSrc: "/gallery/optimized/ny-grid.webp",
    fullSrc: "/gallery/optimized/ny-large.webp",
    alt: "Illuminated city buildings against the evening sky",
  },
  {
    id: "VBeach",
    imageSrc: "/gallery/VIET.jpeg",
    thumbnailSrc: "/gallery/optimized/viet-grid.webp",
    fullSrc: "/gallery/optimized/viet-large.webp",
    alt: "Shadows stretching across a beach beside the ocean",
  },
  {
    id: "cruise",
    imageSrc: "/me/cruise.jpeg",
    thumbnailSrc: "/gallery/optimized/cruise-grid.webp",
    fullSrc: "/gallery/optimized/cruise-large.webp",
    alt: "Andy on a cruise",
  },
  {
    id: "beach",
    imageSrc: "/me/beach.jpeg",
    thumbnailSrc: "/gallery/optimized/beach-grid.webp",
    fullSrc: "/gallery/optimized/beach-large.webp",
    alt: "Andy at the beach",
  },
  {
    id: "cruise-2",
    imageSrc: "/me/cruise2.jpeg",
    thumbnailSrc: "/gallery/optimized/cruise2-grid.webp",
    fullSrc: "/gallery/optimized/cruise2-large.webp",
    alt: "Andy on a cruise",
  },
  {
    id: "fiji",
    imageSrc: "/gallery/FIJI.jpeg",
    thumbnailSrc: "/gallery/optimized/fiji-grid.webp",
    fullSrc: "/gallery/optimized/fiji-large.webp",
    alt: "A mountain silhouette and lights beneath a blue evening sky",
  },
];
