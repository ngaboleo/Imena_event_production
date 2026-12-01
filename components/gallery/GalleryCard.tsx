import Image from "next/image";
import { Play } from "lucide-react";
import { galleryCategoryLabel } from "@/data/gallery";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types";

interface GalleryCardProps {
  item: GalleryItem;
  onOpen: () => void;
}

const aspect = { landscape: "aspect-[4/3]", portrait: "aspect-[3/4]", square: "aspect-square" } as const;

export function GalleryCard({ item, onOpen }: GalleryCardProps) {
  const isVideo = item.type === "video";
  const still = isVideo ? item.poster : item.src;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${isVideo ? "Play video" : "Enlarge photo"}: ${item.caption}`}
      className="group relative block w-full overflow-hidden rounded-card border border-line bg-white text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className={cn("relative overflow-hidden bg-surface", aspect[item.orientation ?? "landscape"])}>
        {still ? (
          <Image
            src={still}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          // Video without a poster: let the browser show the first frame.
          <video
            src={`${item.src}#t=0.1`}
            muted
            playsInline
            preload="metadata"
            aria-hidden
            className="absolute inset-0 size-full object-cover"
          />
        )}
        {isVideo && (
          <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-lift transition-all duration-300 group-hover:scale-110 group-hover:bg-gold-400">
            <Play className="ml-1 size-7" fill="currentColor" />
          </span>
        )}
      </div>
      {/* Caption sits below the photo, never on top of it. */}
      <div className="p-5">
        <p className="text-xs font-semibold tracking-wide text-electric-700 uppercase">
          {galleryCategoryLabel[item.category]}
          {isVideo && " · Video"}
        </p>
        <p className="mt-1 text-lg leading-snug font-medium text-ink">{item.caption}</p>
      </div>
    </button>
  );
}
