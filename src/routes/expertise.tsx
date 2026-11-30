import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import partnershipHands from "@/assets/partnership-hands.jpg.asset.json";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/expertise")({
  head: () => ({
    meta: [
      { title: "Expertise & Services — Asopò & Co." },
      {
        name: "description",
        content:
          "Nos domaines d'expertise et services : conseil stratégique, mise en relation qualifiée, structuration et financement de PME, recherche d'opportunités.",
      },
      { property: "og:title", content: "Expertise & Services — Asopò & Co." },
      {
        property: "og:description",
        content:
          "Des solutions professionnelles pour accompagner votre activité et créer de la valeur.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExpertisePage,
});

const COLUMN_TONES = ["bg-crimson-soft", "bg-crimson-mid", "bg-crimson"] as const;

function ExpertisePage() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Title */}
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-10 sm:px-8 sm:pt-20">
        <h1 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-navy uppercase sm:text-5xl">
          {t.expertise.title}
        </h1>
      </section>

      {/* 3-column crimson gradient band */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid md:grid-cols-3">
          {t.expertise.columns.map((items, colIdx) => (
            <div
              key={colIdx}
              className={`${COLUMN_TONES[colIdx] ?? "bg-crimson"} flex flex-col justify-center gap-8 px-8 py-12 text-crimson-foreground sm:px-10 sm:py-16`}
            >
              {items.map((label) => (
                <h2
                  key={label}
                  className="text-lg font-extrabold leading-snug tracking-wide uppercase sm:text-xl"
                >
                  {label}
                </h2>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src={partnershipHands.url}
              alt={t.expertise.servicesTitle}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="space-y-8 lg:col-span-7 lg:ps-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-extrabold tracking-tight text-navy uppercase sm:text-4xl">
                {t.expertise.servicesTitle}
              </h2>
              <p className="text-base text-muted-foreground">{t.expertise.servicesSubtitle}</p>
            </div>

            <ul className="space-y-5">
              {t.expertise.services.map((service) => (
                <li key={service} className="flex items-center gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-sm border-2 border-crimson text-crimson">
                    <FileText className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-bold tracking-wide text-navy uppercase sm:text-base">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Approach & Pillars */}
      <section className="bg-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {t.expertise.approachTitle}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {t.expertise.approachIntro}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.expertise.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col gap-3 border border-border bg-background p-7"
              >
                <span className="font-display text-xs font-extrabold tracking-[0.2em] text-crimson">
                  {pillar.number}
                </span>
                <h3 className="text-lg font-bold text-navy">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 border-t border-border pt-12 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <h3 className="text-xl font-extrabold text-navy">{t.expertise.corridorTitle}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.expertise.corridorBody}
              </p>
              <div className="pt-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center bg-crimson px-6 py-3 text-xs font-bold tracking-[0.14em] text-crimson-foreground uppercase transition-opacity hover:opacity-90"
                >
                  {t.crucial.cta}
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <h3 className="text-xl font-extrabold text-navy">{t.expertise.valuesTitle}</h3>
              <div className="grid gap-5 sm:grid-cols-3">
                {t.expertise.values.map((val) => (
                  <div key={val.title} className="space-y-1.5">
                    <h4 className="text-sm font-bold text-crimson uppercase">{val.title}</h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}