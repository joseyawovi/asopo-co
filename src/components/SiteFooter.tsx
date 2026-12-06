import { Link } from "@tanstack/react-router";
import logoLight from "@/assets/logo-light.png";
import { useLanguage } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="relative overflow-hidden bg-navy text-navy-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 35%, oklch(0.55 0.14 260) 0%, transparent 45%), radial-gradient(circle at 82% 70%, oklch(0.47 0.19 22) 0%, transparent 40%)",
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="max-w-md text-sm leading-relaxed text-navy-foreground/80">
            {t.footer.taglineLine1}
            <br />
            {t.footer.taglineLine2}
          </p>
          <nav className="flex flex-wrap gap-5 text-xs font-semibold tracking-wider uppercase text-navy-foreground/75">
            <Link to="/" className="hover:text-navy-foreground">
              {t.nav.home}
            </Link>
            <Link to="/expertise" className="hover:text-navy-foreground">
              {t.nav.expertise}
            </Link>
            <Link to="/contact" className="hover:text-navy-foreground">
              {t.nav.contact}
            </Link>
          </nav>
          <p className="text-xs text-navy-foreground/55">
            © {new Date().getFullYear()} Asopò &amp; Co. — {t.footer.rights}
          </p>
        </div>

        <Link to="/" className="shrink-0">
          <img
            src={logoLight}
            alt="Asopò & Co."
            className="h-12 w-auto sm:h-14"
          />
        </Link>
      </div>
    </footer>
  );
}