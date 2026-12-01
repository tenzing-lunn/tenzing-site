import type { StaticImageData } from "next/image";
import drawing from "../../public/drawing.jpg";
import photo from "../../public/photo.jpg";

/**
 * Drawings and photographs, newest first, shown on /art. Put the image file in
 * /public and import it here: the import carries its pixel size and a blurred
 * preview that shows while the full image loads.
 */

export type Piece = {
  image: StaticImageData;
  /** Short title, shown as the caption. */
  title: string;
  /** What the image shows, for screen readers. */
  alt: string;
  year?: number;
  medium?: string;
};

export const drawings: Piece[] = [
  {
    image: drawing,
    title: "Three boys",
    alt: "Pen and ink drawing of three boys in heavy coats, cross-hatched, one holding a pistol.",
    medium: "Pen and ink",
  },
];

export const photos: Piece[] = [
  {
    image: photo,
    title: "Two dogs",
    alt: "Black and white photograph, looking up at a stone wall: a bearded man in a hat smoking between two large hounds, a woman peeking in at the lower left.",
    medium: "Photograph",
  },
];
