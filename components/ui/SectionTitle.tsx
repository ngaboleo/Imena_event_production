import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  eyebrow?: string;
  intro?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}

/** Consistent section heading: eyebrow label with a gold rule, bold navy title, optional intro. */
export function SectionTitle({ title, eyebrow, intro, align = "left", as: Tag = "h2", className, id }: SectionTitleProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow className={cn(align === "center" && "justify-center")}>{eyebrow}</Eyebrow>}
      <Tag id={id} className="text-3xl leading-[1.1] text-ink sm:text-4xl lg:text-[2.75rem]">
        {title}
      </Tag>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-electric-700 uppercase sm:text-sm",
        className,
      )}
    >
      <span aria-hidden className="h-0.5 w-8 rounded-full bg-gold-400" />
      {children}
    </p>
  );
}
