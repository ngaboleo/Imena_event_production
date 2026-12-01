import Image from "next/image";
import { Eyebrow } from "@/components/ui/SectionTitle";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

interface PageHeaderProps {
  title: string;
  eyebrow?: string;
  intro?: React.ReactNode;
  image?: ImageAsset;
  /** CSS object-position for the photo, e.g. "50% 30%". */
  imagePosition?: string;
  children?: React.ReactNode;
}

/**
 * Bright header band used at the top of every inner page. With an image it
 * becomes a split layout: text on the light background, photo alongside it
 * (no dark overlay, so the photo keeps its natural look).
 */
export function PageHeader({ title, eyebrow, intro, image, imagePosition, children }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-sky to-white pt-32 pb-14 sm:pt-40 sm:pb-20">
      <div aria-hidden className="bg-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
      <div aria-hidden className="absolute -top-32 -right-24 -z-10 size-[30rem] rounded-full bg-gold-300/25 blur-3xl" />
      <Container className={cn(image && "grid items-center gap-10 lg:grid-cols-12 lg:gap-14")}>
        <div className={cn("max-w-3xl animate-fade-up", image && "lg:col-span-7")}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="text-4xl leading-[1.06] font-bold sm:text-5xl lg:text-6xl">{title}</h1>
          {intro && <div className="mt-6 max-w-2xl space-y-3 text-lg leading-relaxed text-muted sm:text-xl">{intro}</div>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: "120ms" }}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-panel border-4 border-white bg-surface shadow-photo lg:aspect-[4/3]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="animate-hero-zoom object-cover"
                style={imagePosition || image.position ? { objectPosition: imagePosition ?? image.position } : undefined}
              />
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
