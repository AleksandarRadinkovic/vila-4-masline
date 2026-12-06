import Image from "next/image";
import type { SiteImage } from "@/lib/images";

type Props = {
  image: SiteImage;
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  /** CSS object-position, npr. "50% 40%" */
  position?: string;
};

/** Fotografija koja popunjava roditelja (roditelj određuje proporcije). */
export function Photo({ image, sizes, className = "", imgClassName = "", preload, position }: Props) {
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-sand ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        loading={preload ? "eager" : "lazy"}
        className={`object-cover ${imgClassName}`}
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  );
}
