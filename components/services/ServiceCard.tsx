import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AutoplayVideo } from "@/components/ui/AutoplayVideo";
import { serviceFormOption } from "@/data/services";
import type { Service } from "@/types";

/** Full service card used on /services. Each card is an anchor target (#slug). */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  const option = serviceFormOption[service.slug];
  const quoteHref = `/contact${option ? `?service=${encodeURIComponent(option)}` : ""}#quote`;
  const { image, video } = service;

  return (
    <article
      id={service.slug}
      className="group flex w-full scroll-mt-40 flex-col overflow-hidden rounded-card border border-line bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-sky">
        {image && video ? (
          <AutoplayVideo src={video} poster={image.src} label={image.alt} />
        ) : image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            style={image.position ? { objectPosition: image.position } : undefined}
          />
        ) : (
          // No photo yet: a designed icon panel instead of a misleading stock image.
          <div aria-hidden className="bg-grid absolute inset-0 flex items-center justify-center bg-gradient-to-br from-sky to-cream">
            <Icon className="relative size-20 text-electric-700/60" strokeWidth={1.1} />
          </div>
        )}
        {image?.credit && (
          <a
            href={image.credit.href}
            target="_blank"
            rel="noopener noreferrer license"
            className="absolute right-2 bottom-2 rounded bg-white/85 px-1.5 py-0.5 text-[10px] leading-tight text-body hover:text-ink"
          >
            {image.credit.text}
          </a>
        )}
        <span aria-hidden className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink tabular-nums shadow-soft">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gold-400 text-ink">
            <Icon className="size-5" strokeWidth={1.9} />
          </span>
          <h2 className="text-2xl leading-tight">{service.title}</h2>
        </div>
        <p className="mt-4 flex-1 leading-relaxed text-muted">{service.description}</p>
        <Link
          href={quoteHref}
          className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-electric-700 hover:text-ink"
        >
          Discuss your event <span className="sr-only">({service.title})</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
