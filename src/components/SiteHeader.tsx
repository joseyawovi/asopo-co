import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logoDark from "@/assets/logo-dark.png";
import logoLight from "@/assets/logo-light.png";
import { LANGUAGES, useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  const navLinks = [
    { to: "/" as const, label: t.nav.home },
    { to: "/expertise" as const, label: t.nav.expertise },
    { to: "/contact" as const, label: t.nav.contact },
  ];

  return (
    <header
      className={cn(
        "z-40 w-full transition-colors",
        isHome
          ? "absolute inset-x-0 top-0 bg-transparent text-navy-foreground"
          : "sticky top-0 border-b border-border bg-background/95 text-foreground backdrop-blur",
      )}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3.5 sm:px-8 sm:py-4 md:flex md:justify-between md:gap-4">
        <Link to="/" className="min-w-0 shrink-0" onClick={() => setMenuOpen(false)}>
          <img
            src={isHome ? logoLight : logoDark}
            alt="Asopò & Co. — Bridging Worlds. Creating Value."
            className="h-8 w-auto max-w-full object-contain sm:h-11"
          />
        </Link>

        <nav className="hidden items-center gap-7 font-nav md:flex" aria-label="Navigation principale">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "text-sm font-medium tracking-wide transition-colors",
                isHome
                  ? "text-navy-foreground/90 hover:text-navy-foreground [&.active]:text-navy-foreground [&.active]:underline [&.active]:underline-offset-8"
                  : "text-foreground/80 hover:text-crimson [&.active]:text-crimson",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <div
            className={cn(
              "flex items-center gap-0.5 rounded-sm p-0.5 text-[11px] font-semibold tracking-wide sm:gap-1 sm:text-xs sm:tracking-wider",
              isHome ? "bg-navy/50 backdrop-blur-sm" : "bg-muted",
            )}
            role="group"
            aria-label="Language switcher"
          >
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  aria-pressed={active}
                  title={item.native}
                  className={cn(
                    "shrink-0 cursor-pointer whitespace-nowrap rounded-sm px-1.5 py-1 transition-colors sm:px-2",
                    active
                      ? "bg-crimson text-crimson-foreground"
                      : isHome
                        ? "text-navy-foreground/80 hover:text-navy-foreground"
                        : "text-foreground/70 hover:text-foreground",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className={cn(
              "inline-flex shrink-0 items-center justify-center rounded-sm p-1.5 md:hidden",
              isHome ? "text-navy-foreground" : "text-foreground",
            )}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-border bg-background px-5 py-4 text-foreground shadow-md md:hidden">
          <nav className="flex flex-col gap-3 font-nav">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="py-1.5 text-sm font-medium text-foreground/85 hover:text-crimson [&.active]:text-crimson"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}