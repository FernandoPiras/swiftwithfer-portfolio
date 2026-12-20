import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/layout/Header";
import { AppCard } from "@/components/ui/AppCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const FEATURED_APP_ID = "andrometrics";

/** Atto II — Prova vivente (climax). Un solo prodotto dimostra la tesi della Hero. */
export function ProductProof() {
  const proof = siteConfig.apps.find((app) => app.id === FEATURED_APP_ID);
  if (!proof) return null;

  return (
    <Section
      id="proof"
      eyebrow="Prova"
      title="Un prodotto live, non una slide"
      subtitle="AndroMetrics v1.2.0: Score Hero 0–100, UI a card chiare e ciclo 90 giorni — un prodotto live, verificabile."
      tone="surface"
    >
      <div className="space-y-0">
        <AppCard app={proof} />
      </div>

      <Reveal delay={0.06} className="mt-24 flex justify-center sm:mt-28 md:mt-32">
        <ButtonLink href="/#process" variant="ghost">
          Come nasce un prodotto →
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
