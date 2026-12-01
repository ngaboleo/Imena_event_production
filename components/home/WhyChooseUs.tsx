import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { siteConfig } from "@/config/site";
import { reasons } from "@/data/highlights";
import { cn } from "@/lib/utils";

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="relative isolate overflow-hidden bg-sky py-20 sm:py-28">
      <div aria-hidden className="absolute top-1/2 -right-40 -z-10 size-[32rem] -translate-y-1/2 rounded-full bg-gold-300/25 blur-3xl" />
      <Container>
        <SectionTitle
          id="why-title"
          eyebrow="Why Choose Us"
          title={`Why choose ${siteConfig.name}?`}
          intro="Careful preparation, dependable equipment and one coordinated team, from the first meeting to the last cable."
        />
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {reasons.map(({ icon: Icon, title, description }, i) => (
            <li
              key={title}
              className={cn(
                "group rounded-card border border-line bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8",
                i < 2 ? "lg:col-span-3" : "lg:col-span-2",
                i === 4 && "md:col-span-2 lg:col-span-2",
              )}
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-cream text-gold-700 ring-1 ring-gold-400/40 transition-colors group-hover:bg-gold-400 group-hover:text-ink">
                <Icon className="size-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-6 text-xl sm:text-2xl">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
