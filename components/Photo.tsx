import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import { altFor, type SiteImage } from "@/lib/images";

type Props = {
  image: SiteImage;
  /** Jezik stranice — za opis slike (alt) */
  lang: Lang;
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  /** CSS object-position, npr. "50% 40%" */
  position?: string;
};

/** Fotografija koja popunjava roditelja (roditelj određuje proporcije). */
export function Photo({ image, lang, sizes, className = "", imgClassName = "", preload, position }: Props) {
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-sand ${className}`}>
      <Image
        src={image.src}
        alt={altFor(image, lang)}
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
