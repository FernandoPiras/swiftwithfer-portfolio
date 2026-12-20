"use client";

import { useEffect, useMemo, useState } from "react";
import { ButtonLink } from "@/components/layout/Header";
import { GlassCard } from "@/components/ui/GlassCard";
import { siteConfig } from "@/config/site";
import {
  CYCLE_LENGTH_DAYS,
  calculateCycle90,
  formatItalianDate,
  todayISODateLocal,
} from "@/lib/ciclo-90-giorni";
import { cn } from "@/lib/utils";

const APP_STORE_URL =
  siteConfig.apps.find((app) => app.id === "andrometrics")?.appStoreUrl ??
  "https://apps.apple.com/it/app/andrometrics-fertility/id6758244167";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-glass-border/80 bg-background/70 px-3 py-2.5 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-accent";

export function Ciclo90Calculator() {
  const [startDate, setStartDate] = useState("");

  useEffect(() => {
    setStartDate(todayISODateLocal());
  }, []);

  const result = useMemo(
    () => (startDate ? calculateCycle90(startDate) : null),
    [startDate],
  );

  const progress =
    result?.status === "active"
      ? Math.min(result.cycleDay / CYCLE_LENGTH_DAYS, 1)
      : result?.status === "complete"
        ? 1
        : 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
      <GlassCard className="space-y-6 !p-5 sm:!p-6">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Scegli la data di inizio
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Il giorno 1 è la data che indichi. Il calcolo resta nel browser:
            nessun login e nessun invio a un server.
          </p>
        </div>

        <label className="block text-xs font-medium text-muted">
          Data di inizio del ciclo
          <input
            type="date"
            className={fieldClass}
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
          />
        </label>

        {result ? (
          <div className="space-y-4" aria-live="polite">
            <div className="rounded-2xl border border-glass-border/70 bg-background/50 px-4 py-4">
              {result.status === "upcoming" ? (
                <>
                  <p className="text-eyebrow text-accent">Ciclo non ancora iniziato</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                    Tra {result.daysUntilStart}{" "}
                    {result.daysUntilStart === 1 ? "giorno" : "giorni"}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Inizio previsto il {formatItalianDate(result.startDate)}.
                  </p>
                </>
              ) : null}

              {result.status === "active" ? (
                <>
                  <p className="text-eyebrow text-accent">Giorno attuale</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                    Giorno {result.cycleDay} di {CYCLE_LENGTH_DAYS}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    {result.currentPhase?.title} · {result.currentPhase?.rangeLabel}
                    {result.daysRemaining > 0
                      ? ` · ${result.daysRemaining} ${
                          result.daysRemaining === 1 ? "giorno" : "giorni"
                        } alla fine`
                      : " · ultimo giorno del ciclo"}
                  </p>
                </>
              ) : null}

              {result.status === "complete" ? (
                <>
                  <p className="text-eyebrow text-accent">Ciclo completato</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                    90 giorni conclusi
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Fine ciclo il {formatItalianDate(result.cycleEndDate)}. Puoi
                    scegliere una nuova data di inizio.
                  </p>
                </>
              ) : null}

              <div
                className="mt-4 h-2 overflow-hidden rounded-full bg-glass-border/50"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={CYCLE_LENGTH_DAYS}
                aria-valuenow={
                  result.status === "active"
                    ? result.cycleDay
                    : result.status === "complete"
                      ? CYCLE_LENGTH_DAYS
                      : 0
                }
                aria-label="Avanzamento del ciclo di 90 giorni"
              >
                <div
                  className="h-full rounded-full bg-accent transition-[width] duration-500"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-muted">
              Calcolo informativo sul ciclo di 90 giorni. Non è una diagnosi e
              non sostituisce il parere di un professionista sanitario.
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted">Inserisci una data valida per vedere le 3 fasi.</p>
        )}
      </GlassCard>

      <div className="space-y-4">
        {result ? (
          <ol className="space-y-3" aria-label="Fasi del ciclo di 90 giorni">
            {result.phases.map((phase) => (
              <li key={phase.id}>
                <GlassCard
                  className={cn(
                    "!p-5 sm:!p-6",
                    phase.isCurrent && "ring-2 ring-accent/40",
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-eyebrow text-accent">{phase.rangeLabel}</p>
                    {phase.isCurrent ? (
                      <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[0.6875rem] font-medium text-accent">
                        Fase attuale
                      </span>
                    ) : null}
                    {phase.isComplete && !phase.isCurrent ? (
                      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[0.6875rem] font-medium text-emerald-700 dark:text-emerald-400">
                        Conclusa
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-foreground">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {formatItalianDate(phase.startDate)} →{" "}
                    {formatItalianDate(phase.endDate)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {phase.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {phase.habits.map((habit) => (
                      <li
                        key={habit}
                        className="flex items-start gap-2 text-sm text-foreground"
                      >
                        <span
                          className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent/55"
                          aria-hidden
                        />
                        {habit}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </li>
            ))}
          </ol>
        ) : null}

        <GlassCard className="space-y-4 !p-5 sm:!p-6">
          <p className="text-eyebrow text-accent">AndroMetrics</p>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Dal calendario del ciclo allo Score 0–100 di ogni giorno
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Questo strumento mostra solo le 3 fasi. AndroMetrics v1.2.0 tiene
            Score Hero, tracking, anteprima insight e 2 messaggi AI Coach
            gratuiti su iPhone e iPad.
          </p>
          <ul className="space-y-2 text-sm text-foreground">
            {[
              "Score Hero 0–100 in primo piano",
              "Ciclo 90 giorni nel tracking quotidiano",
              "2 messaggi AI Coach gratis nel piano base",
              "Report PDF A4 e Accesso a Vita",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <ButtonLink href={APP_STORE_URL} external className="w-full">
            Scarica AndroMetrics su App Store
          </ButtonLink>
          <ButtonLink
            href="/apps/andrometrics"
            variant="secondary"
            className="w-full"
          >
            Leggi il case study
          </ButtonLink>
        </GlassCard>
      </div>
    </div>
  );
}
