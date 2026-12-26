import Image from "next/image";

import type { Photo } from "@/content/types";
import { cn } from "@/lib/cn";

type ProgramPhotoProps = {
  image: Photo;
  /** next/image `sizes`: how wide the photo is shown at each screen width. */
  sizes: string;
  className?: string;
};

/** A program's landscape image with rounded corners. */
export function ProgramPhoto({ image, sizes, className }: ProgramPhotoProps) {
  return (
    <figure
      className={cn("relative aspect-[3/2] overflow-hidden rounded-3xl shadow-md", className)}
    >
      <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />
    </figure>
  );
}
