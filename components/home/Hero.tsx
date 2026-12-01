import Image from "next/image";
import { ArrowRight, CalendarCheck2, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { QUOTE_HREF } from "@/data/navigation";

/**
 * Split hero: readable text on a bright background on one side, IMENA's own
 * conference production photo on the other, shown without a dark overlay.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-sky via-white to-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40"
    >
      {/* Soft decorative light: a warm gold glow and a cool blue one. */}
      <div aria-hidden className="absolute -top-24 -left-32 -z-10 size-[28rem] rounded-full bg-gold-300/30 blur-3xl" />
      <div aria-hidden className="absolute top-20 -right-40 -z-10 size-[34rem] rounded-full bg-electric-100/70 blur-3xl" />
      <div aria-hidden className="bg-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]" />

      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-gold-400/50 bg-cream px-4 py-2 text-xs font-semibold tracking-[0.12em] text-gold-700 uppercase sm:text-sm">
            <Sparkles aria-hidden className="size-4" />
            Event Planning, Management &amp; Audio-Visual Production
          </p>

          <h1
            id="hero-title"
            className="mt-6 animate-fade-up text-[2.6rem] leading-[1.04] font-bold text-ink sm:text-6xl lg:text-[4.25rem]"
            style={{ animationDelay: "80ms" }}
          >
            We Bring Your Events{" "}
            <span className="relative inline-block text-electric-700">
              to Life
              <span aria-hidden className="absolute inset-x-0 -bottom-1 -z-10 h-3 rounded-full bg-gold-400/70 sm:h-4" />
            </span>
          </h1>

          <p
            className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-muted sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            At {siteConfig.name}, we provide professional event planning, coordination, and audio-visual production
            services designed to make every event memorable and seamless.
          </p>

          <div className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
            <ButtonLink href={QUOTE_HREF} size="lg">
              Get a Quote <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href="/services" variant="outline" size="lg">
              Our Services
            </ButtonLink>
          </div>

          <ul
            aria-label="Services"
            className="mt-9 flex animate-fade-up flex-wrap gap-2"
            style={{ animationDelay: "320ms" }}
          >
            {siteConfig.serviceHighlights.map((s) => (
              <li key={s} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-body shadow-soft">
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative animate-fade-up lg:col-span-6" style={{ animationDelay: "200ms" }}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-panel border-4 border-white bg-surface shadow-photo">
            {/* Official homepage photo: conference production with LED screens, lighting and mixing consoles. */}
            <Image
              src="/images/hero/imena-homepage-background.jpeg"
              alt="Conference hall produced by IMENA EVENT PRODUCTION, with LED screens, blue stage lighting and sound mixing consoles"
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              quality={85}
              className="object-cover object-[50%_40%] brightness-[1.06] saturate-[1.05]"
            />
          </div>

          {/* Tagline card overlapping the photo (below it on small phones). */}
          <div className="relative mx-4 -mt-10 flex items-center gap-4 rounded-card border border-line bg-white p-4 shadow-lift sm:absolute sm:-bottom-8 sm:-left-6 sm:mx-0 sm:mt-0 sm:max-w-xs sm:p-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold-400 text-ink">
              <CalendarCheck2 className="size-6" strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-electric-700 uppercase">Our promise</p>
              <p className="mt-1 leading-snug font-semibold text-ink">{siteConfig.tagline}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
