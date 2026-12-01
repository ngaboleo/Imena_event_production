import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { eventCategories } from "@/data/events";
import { QUOTE_HREF } from "@/data/navigation";
import { cn } from "@/lib/utils";

const audienceStyle: Record<string, string> = {
  Private: "text-electric-700 bg-electric-100",
  Corporate: "text-ink bg-surface ring-1 ring-line",
  Community: "text-gold-700 bg-cream ring-1 ring-gold-400/30",
};

/** Responsive grid of the event types we cover, plus a "your event" tile. */
export function EventsGrid() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {eventCategories.map(({ title, icon: Icon, audience }) => (
        <li
          key={title}
          className="group relative flex min-h-40 flex-col overflow-hidden rounded-card border border-line bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/60 hover:shadow-lift sm:p-6"
        >
          <span className="flex size-12 items-center justify-center rounded-xl bg-sky text-electric-700 transition-colors duration-300 group-hover:bg-gold-400 group-hover:text-ink">
            <Icon className="size-6" strokeWidth={1.6} />
          </span>
          <h3 className="mt-4 text-base leading-snug sm:mt-5 sm:text-lg">{title}</h3>
          <ul aria-label="Typical clients" className="mt-auto flex flex-wrap gap-1.5 pt-3">
            {audience.map((a) => (
              <li key={a} className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", audienceStyle[a])}>
                {a}
              </li>
            ))}
          </ul>
        </li>
      ))}
      <li className="relative flex min-h-40 flex-col justify-between rounded-card border-2 border-dashed border-gold-400/70 bg-cream p-4 transition-colors hover:bg-gold-300/40 sm:p-6">
        <span className="flex size-12 items-center justify-center rounded-xl bg-gold-400 text-ink">
          <Plus className="size-6" strokeWidth={1.8} />
        </span>
        <div className="mt-5">
          <h3 className="text-base leading-snug sm:text-lg">Planning something else?</h3>
          <Link
            href={QUOTE_HREF}
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric-700 after:absolute after:inset-0 after:content-['']"
          >
            Tell us about your event <ArrowRight className="size-4" />
          </Link>
        </div>
      </li>
    </ul>
  );
}
