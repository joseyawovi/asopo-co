import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Calendar, Clock, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Asopò & Co." },
      {
        name: "description",
        content:
          "Contactez Asopò & Co. à Abidjan : 06 BP 228 Abidjan 06, +225 07 87 38 19 38, asopoandco@gmail.com.",
      },
      { property: "og:title", content: "Contact — Asopò & Co." },
      {
        property: "og:description",
        content: "Coordonnées et heures d'ouverture d'Asopò & Co. à Abidjan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      {/* Book a Call — Cal.com */}
      <section className="mb-16 border-b border-border pb-16">
        <div className="max-w-2xl space-y-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-navy uppercase sm:text-3xl">
            {t.contact.booking.title}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {t.contact.booking.subtitle}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* 10 min Discovery Call */}
          <div className="flex flex-col justify-between gap-6 border border-border bg-secondary p-7">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-crimson uppercase">
                <Clock className="size-4 shrink-0" aria-hidden="true" />
                <span>{t.contact.booking.discovery.badge}</span>
              </div>
              <h2 className="text-xl font-extrabold text-navy">
                {t.contact.booking.discovery.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.contact.booking.discovery.description}
              </p>
            </div>
            <div>
              <a
                href="https://cal.com/managing-partner-hjjjty/10min"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-xs font-bold tracking-[0.14em] text-navy-foreground uppercase transition-opacity hover:opacity-90"
              >
                <Calendar className="size-4" aria-hidden="true" />
                <span>{t.contact.booking.discovery.cta}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 30 min Paid Advisory Call */}
          <div className="flex flex-col justify-between gap-6 bg-navy p-7 text-navy-foreground">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-crimson-soft uppercase">
                <Clock className="size-4 shrink-0" aria-hidden="true" />
                <span>{t.contact.booking.advisory.badge}</span>
              </div>
              <h2 className="text-xl font-extrabold text-navy-foreground">
                {t.contact.booking.advisory.title}
              </h2>
              <p className="text-sm leading-relaxed text-navy-foreground/85">
                {t.contact.booking.advisory.description}
              </p>
            </div>
            <div>
              <a
                href="https://cal.com/managing-partner-hjjjty/30min"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-crimson px-6 py-3 text-xs font-bold tracking-[0.14em] text-crimson-foreground uppercase transition-opacity hover:opacity-90"
              >
                <Calendar className="size-4" aria-hidden="true" />
                <span>{t.contact.booking.advisory.cta}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-14 md:grid-cols-2">
        {/* Left column: Contacts & Online */}
        <div className="space-y-12">
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-navy uppercase sm:text-3xl">
              {t.contact.title}
            </h2>

            <ul className="space-y-4 text-base text-foreground">
              <li className="flex items-start gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-crimson" aria-hidden="true" />
                <span>{t.contact.address}</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="size-5 shrink-0 text-crimson" aria-hidden="true" />
                <a
                  href="tel:+2250787381938"
                  dir="ltr"
                  className="transition-colors hover:text-crimson"
                >
                  {t.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="size-5 shrink-0 text-crimson" aria-hidden="true" />
                <a
                  href={`mailto:${t.contact.email}`}
                  dir="ltr"
                  className="underline underline-offset-4 transition-colors hover:text-crimson"
                >
                  {t.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-extrabold tracking-tight text-navy uppercase">
              {t.contact.followTitle}
            </h2>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 text-base font-medium text-foreground transition-colors hover:text-crimson"
            >
              <Linkedin className="size-5 text-crimson" aria-hidden="true" />
              <span>{t.contact.linkedinLabel}</span>
            </a>
          </div>

          <p className="max-w-md border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
            {t.contact.inclusivity}
          </p>
        </div>

        {/* Right column: Operating hours */}
        <div className="space-y-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-navy uppercase sm:text-3xl">
            {t.contact.hoursTitle}
          </h2>

          <div className="space-y-5 text-base">
            <div>
              <p className="font-semibold text-crimson">{t.contact.weekdaysLabel}</p>
              <p className="mt-1 text-foreground">{t.contact.weekdaysHours}</p>
            </div>

            <div>
              <p className="font-semibold text-crimson">{t.contact.saturdayLabel}</p>
              <p className="mt-1 text-foreground">{t.contact.saturdayHours}</p>
            </div>

            <p className="font-semibold text-crimson">{t.contact.sundayClosed}</p>
          </div>
        </div>
      </section>
    </div>
  );
}