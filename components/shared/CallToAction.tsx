import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Waveform } from "@/components/ui/Waveform";
import { siteConfig } from "@/config/site";
import { QUOTE_HREF } from "@/data/navigation";
import { hasWhatsApp, phoneUrl, whatsappUrl } from "@/lib/contact";

interface CallToActionProps {
  title?: string;
  text?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

/** Bright quotation band: warm gradient panel, gold Get a Quote button and WhatsApp. */
export function CallToAction({
  title = "Let's Make Your Event Happen.",
  text = "Tell us about your event, and our team will help you plan and produce it, from the first idea to the final moment.",
  primaryLabel = "Get a Quote",
  primaryHref = QUOTE_HREF,
}: CallToActionProps) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-panel border border-gold-400/40 bg-gradient-to-br from-cream via-white to-sky px-6 py-14 text-center shadow-lift sm:px-12 sm:py-20">
          <div aria-hidden className="absolute -top-28 left-1/2 -z-10 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-gold-300/40 blur-3xl" />
          <Waveform className="absolute inset-x-8 bottom-0 -z-10 h-20 text-electric-500/15 sm:h-28" />
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase sm:text-sm">{siteConfig.tagline}</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl leading-tight sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">{text}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={primaryHref} size="lg" className="w-full sm:w-auto">
              {primaryLabel} <ArrowRight className="size-4" />
            </ButtonLink>
            {hasWhatsApp ? (
              <ButtonLink href={whatsappUrl()} external variant="whatsapp" size="lg" className="w-full sm:w-auto">
                <SocialIcon network="whatsapp" className="size-5" /> WhatsApp us
              </ButtonLink>
            ) : (
              <ButtonLink href={phoneUrl()} variant="secondary" size="lg" className="w-full sm:w-auto">
                <Phone className="size-4" /> {siteConfig.contact.phone}
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
