import { createFileRoute } from "@tanstack/react-router";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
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
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-24">
      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        {/* Left column: Contacts & Online */}
        <div className="space-y-10 sm:space-y-12">
          <div className="space-y-6">
            <h1 className="text-2xl font-extrabold tracking-tight text-navy uppercase sm:text-3xl">
              {t.contact.title}
            </h1>

            <ul className="space-y-4 text-sm text-foreground sm:text-base">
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
                  className="break-all underline underline-offset-4 transition-colors hover:text-crimson"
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
      </div>
    </section>
  );
}