import { createFileRoute, Link } from "@tanstack/react-router";
import advisorLaptop from "@/assets/advisor-laptop.jpg.asset.json";
import familyPortrait from "@/assets/family-portrait.png.asset.json";
import heroKente from "@/assets/hero-kente.png.asset.json";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Asopò & Co. — Conseil en développement d'affaires et lobbying" },
      {
        name: "description",
        content:
          "Nous créons des passerelles entre les personnes, les entreprises, les investisseurs, les porteurs de projets et les opportunités économiques.",
      },
      { property: "og:title", content: "Asopò & Co. — Bridging Worlds. Creating Value." },
      {
        property: "og:description",
        content:
          "Agence de conseil en développement d'affaires, intermédiation et lobbying depuis 2018.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-navy text-navy-foreground">
        <img
          src={heroKente.url}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-navy/75"
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 pb-20 sm:px-8 sm:pt-32 sm:pb-24">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              {t.hero.headline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-navy-foreground/90 sm:text-lg">
              {t.hero.subtitle}
            </p>
            <div className="pt-2">
              <Link
                to="/expertise"
                className="inline-flex items-center justify-center bg-crimson px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-crimson-foreground uppercase transition-opacity hover:opacity-90"
              >
                {t.hero.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust since 2018 */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl">
              {t.trust.title}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              {t.trust.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="pt-3">
              <Link
                to="/expertise"
                className="inline-flex items-center justify-center bg-crimson px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-crimson-foreground uppercase transition-opacity hover:opacity-90"
              >
                {t.trust.cta}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src={advisorLaptop.url}
              alt={t.trust.title}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* By your side */}
      <section className="mx-auto max-w-6xl px-5 pt-4 pb-24 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <img
              src={familyPortrait.url}
              alt={t.crucial.title}
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="order-1 space-y-5 lg:order-2 lg:col-span-6 lg:ps-6">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl">
              {t.crucial.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">{t.crucial.body}</p>
            <div className="pt-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-crimson px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-crimson-foreground uppercase transition-opacity hover:opacity-90"
              >
                {t.crucial.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="bg-navy py-20 text-navy-foreground sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">
              {t.testimonials.title}
            </h2>
            <p className="mt-3 text-base text-navy-foreground/80">{t.testimonials.subtitle}</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.testimonials.items.map((item) => (
              <blockquote
                key={item.author}
                className="flex flex-col justify-between border border-crimson p-7"
              >
                <p className="text-sm leading-relaxed text-navy-foreground/90">{item.quote}</p>
                <footer className="mt-6 text-sm font-bold italic text-navy-foreground">
                  — {item.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
