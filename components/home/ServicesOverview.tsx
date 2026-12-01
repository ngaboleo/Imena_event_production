import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { services } from "@/data/services";

export function ServicesOverview() {
  return (
    <section aria-labelledby="services-title" className="bg-surface py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            id="services-title"
            eyebrow="Our Services"
            title="Everything your event needs, under one team"
            intro="From planning and coordination to sound, lighting, LED screens, video and live streaming."
          />
          <ButtonLink href="/services" variant="outline" className="self-start sm:self-auto">
            All services <ArrowRight className="size-4" />
          </ButtonLink>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ slug, title, summary, icon: Icon, image }) => (
            <li key={slug} className="flex">
              <article className="group relative flex w-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[16/10] overflow-hidden bg-sky">
                  {image ? (
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      style={image.position ? { objectPosition: image.position } : undefined}
                    />
                  ) : (
                    <div aria-hidden className="flex size-full items-center justify-center">
                      <Icon className="size-14 text-electric-700/60" strokeWidth={1.2} />
                    </div>
                  )}
                </div>
                <div className="relative flex flex-1 flex-col p-6 pt-9">
                  {/* Icon badge overlapping the photo */}
                  <span className="absolute -top-6 left-6 flex size-12 items-center justify-center rounded-xl border-4 border-white bg-gold-400 text-ink shadow-soft transition-colors group-hover:bg-ink group-hover:text-white">
                    <Icon className="size-5" strokeWidth={1.9} />
                  </span>
                  <h3 className="text-xl leading-snug">{title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-muted">{summary}</p>
                  <Link
                    href={`/services#${slug}`}
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-electric-700 after:absolute after:inset-0 after:rounded-card after:content-['']"
                  >
                    Learn more <span className="sr-only">about {title}</span>
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
