import Link from "next/link";
import { siteConfig } from "@/config/site";
import { SwiftWithFerLogo } from "@/components/brand/SwiftWithFerLogo";
import { SocialBrandIcon } from "@/components/ui/SocialBrandIcon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-glass-border/40 py-20 pb-[max(4rem,env(safe-area-inset-bottom))] sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 text-center">
          <div className="flex flex-col items-center gap-10">
            <p className="max-w-sm text-sm leading-relaxed text-muted text-pretty sm:max-w-md">
              {siteConfig.tagline}
            </p>

            <Link
              href="/#hero"
              className="brand-link brand-link--footer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label="SwiftWithFer — torna all'inizio"
            >
              <SwiftWithFerLogo variant="footer" />
            </Link>
          </div>

          <nav aria-label="Pagine del sito" className="w-full">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium tracking-[-0.01em] text-muted">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/servizi"
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Servizi
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Approfondimenti
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/andrometrics"
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  AndroMetrics
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/preventivorapido"
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  PreventivoRapido
                </Link>
              </li>
              <li>
                <Link
                  href="/strumenti/generatore-preventivo-pdf"
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Generatore preventivo PDF
                </Link>
              </li>
              <li>
                <Link
                  href="/strumenti/calcolatore-ciclo-90-giorni"
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Calcolatore Ciclo 90 Giorni
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/cielostorie"
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  CieloStorie
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/familyplus"
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Family Plus
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Contatti
                </Link>
              </li>
              <li>
                <Link
                  href="/legal"
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Legal
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Social footer">
            <ul className="flex flex-wrap items-center justify-center gap-2">
              {siteConfig.social.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3.5 text-sm font-medium tracking-[-0.01em] text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    aria-label={link.name}
                  >
                    <SocialBrandIcon icon={link.icon} className="h-4 w-4" />
                    <span className="hidden sm:inline">{link.name}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full px-3.5 text-sm font-medium tracking-[-0.01em] text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Email
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex w-full flex-col items-center justify-between gap-3 border-t border-glass-border/40 pt-10 text-xs tracking-[-0.01em] text-muted sm:flex-row sm:text-[0.8125rem]">
            <p>
              © {year} {siteConfig.name}
            </p>
            <p className="text-center sm:text-right">
              Bologna · Valsamoggia · Emilia-Romagna
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
