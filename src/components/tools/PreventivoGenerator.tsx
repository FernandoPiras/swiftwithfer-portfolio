"use client";

import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/layout/Header";
import { GlassCard } from "@/components/ui/GlassCard";
import { siteConfig } from "@/config/site";
import { downloadPreventivoPdf } from "@/lib/preventivo-pdf";
import {
  FORFETTARIO_LEGAL_NOTICE,
  VAT_RATES,
  computeQuoteTotals,
  createLine,
  emptyParty,
  formatEuro,
  parseDecimal,
  sanitizeDecimalInput,
  todayISODate,
  type QuoteDraft,
  type QuoteLine,
  type QuoteParty,
} from "@/lib/preventivo-quote";

const APP_STORE_URL =
  siteConfig.apps.find((app) => app.id === "preventivorapido")?.appStoreUrl ??
  "https://apps.apple.com/it/app/preventivorapido-pro/id6768065146";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-glass-border/80 bg-background/70 px-3 py-2.5 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-accent";

function PartyFields({
  legend,
  value,
  onChange,
}: {
  legend: string;
  value: QuoteParty;
  onChange: (next: QuoteParty) => void;
}) {
  const set = (key: keyof QuoteParty, next: string) =>
    onChange({ ...value, [key]: next });

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-foreground">{legend}</legend>
      <label className="block text-xs font-medium text-muted">
        Nome o ragione sociale
        <input
          className={fieldClass}
          value={value.name}
          onChange={(event) => set("name", event.target.value)}
          autoComplete="organization"
        />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-xs font-medium text-muted">
          Partita IVA
          <input
            className={fieldClass}
            value={value.vat}
            onChange={(event) => set("vat", event.target.value)}
            inputMode="numeric"
          />
        </label>
        <label className="block text-xs font-medium text-muted">
          Codice fiscale
          <input
            className={fieldClass}
            value={value.taxCode}
            onChange={(event) => set("taxCode", event.target.value)}
          />
        </label>
      </div>
      <label className="block text-xs font-medium text-muted">
        Indirizzo
        <input
          className={fieldClass}
          value={value.address}
          onChange={(event) => set("address", event.target.value)}
          autoComplete="street-address"
        />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-xs font-medium text-muted">
          Email
          <input
            className={fieldClass}
            type="email"
            value={value.email}
            onChange={(event) => set("email", event.target.value)}
            autoComplete="email"
          />
        </label>
        <label className="block text-xs font-medium text-muted">
          Telefono
          <input
            className={fieldClass}
            type="tel"
            value={value.phone}
            onChange={(event) => set("phone", event.target.value)}
            autoComplete="tel"
          />
        </label>
      </div>
    </fieldset>
  );
}

export function PreventivoGenerator() {
  const [draft, setDraft] = useState<QuoteDraft>(() => ({
    number: "1",
    date: todayISODate(),
    sender: emptyParty(),
    client: emptyParty(),
    lines: [createLine()],
    forfettario: false,
    ritenuta: false,
    notes: "",
  }));
  const [error, setError] = useState<string | null>(null);
  const totals = useMemo(() => computeQuoteTotals(draft), [draft]);

  const updateLine = (id: string, patch: Partial<QuoteLine>) => {
    setDraft((current) => ({
      ...current,
      lines: current.lines.map((line) =>
        line.id === id ? { ...line, ...patch } : line,
      ),
    }));
  };

  const setForfettario = (enabled: boolean) => {
    setDraft((current) => ({
      ...current,
      forfettario: enabled,
      ritenuta: enabled ? false : current.ritenuta,
      lines: current.lines.map((line) => ({
        ...line,
        vatRate: enabled ? 0 : line.vatRate === 0 ? 22 : line.vatRate,
      })),
    }));
  };

  const download = () => {
    const hasLine = draft.lines.some(
      (line) => line.description.trim() && parseDecimal(line.quantity) > 0,
    );
    if (!draft.sender.name.trim() || !draft.client.name.trim() || !hasLine) {
      setError(
        "Inserisci mittente, cliente e almeno una riga con descrizione e quantità.",
      );
      return;
    }
    setError(null);
    downloadPreventivoPdf(draft);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-start">
      <GlassCard className="space-y-8 !p-5 sm:!p-7">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-xs font-medium text-muted">
            Numero preventivo
            <input
              className={fieldClass}
              value={draft.number}
              onChange={(event) =>
                setDraft((current) => ({ ...current, number: event.target.value }))
              }
            />
          </label>
          <label className="block text-xs font-medium text-muted">
            Data
            <input
              className={fieldClass}
              type="date"
              value={draft.date}
              onChange={(event) =>
                setDraft((current) => ({ ...current, date: event.target.value }))
              }
            />
          </label>
        </div>

        <PartyFields
          legend="Mittente"
          value={draft.sender}
          onChange={(sender) => setDraft((current) => ({ ...current, sender }))}
        />
        <PartyFields
          legend="Cliente"
          value={draft.client}
          onChange={(client) => setDraft((current) => ({ ...current, client }))}
        />

        <section className="space-y-3" aria-labelledby="righe-preventivo">
          <div className="flex items-center justify-between gap-3">
            <h2 id="righe-preventivo" className="text-sm font-semibold text-foreground">
              Righe preventivo
            </h2>
            <button
              type="button"
              className="inline-flex min-h-11 items-center rounded-full border border-glass-border/80 px-4 text-sm font-medium text-foreground transition hover:bg-glass/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              onClick={() =>
                setDraft((current) => ({
                  ...current,
                  lines: [
                    ...current.lines,
                    createLine(current.forfettario ? 0 : 22),
                  ],
                }))
              }
            >
              Aggiungi riga
            </button>
          </div>

          <div className="space-y-3">
            {draft.lines.map((line, index) => (
              <div
                key={line.id}
                className="rounded-2xl border border-glass-border/70 bg-background/40 p-3 sm:p-4"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-muted">Riga {index + 1}</p>
                  {draft.lines.length > 1 ? (
                    <button
                      type="button"
                      className="text-xs font-medium text-muted underline-offset-2 hover:text-foreground hover:underline"
                      onClick={() =>
                        setDraft((current) => ({
                          ...current,
                          lines: current.lines.filter((item) => item.id !== line.id),
                        }))
                      }
                    >
                      Rimuovi
                    </button>
                  ) : null}
                </div>
                <label className="block text-xs font-medium text-muted">
                  Descrizione
                  <input
                    className={fieldClass}
                    value={line.description}
                    onChange={(event) =>
                      updateLine(line.id, { description: event.target.value })
                    }
                  />
                </label>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <label className="block text-xs font-medium text-muted">
                    Quantità
                    <input
                      className={fieldClass}
                      inputMode="decimal"
                      value={line.quantity}
                      onChange={(event) =>
                        updateLine(line.id, {
                          quantity: sanitizeDecimalInput(event.target.value),
                        })
                      }
                    />
                  </label>
                  <label className="block text-xs font-medium text-muted">
                    Prezzo unitario
                    <input
                      className={fieldClass}
                      inputMode="decimal"
                      value={line.unitPrice}
                      onChange={(event) =>
                        updateLine(line.id, {
                          unitPrice: sanitizeDecimalInput(event.target.value),
                        })
                      }
                    />
                  </label>
                  <label className="block text-xs font-medium text-muted">
                    Aliquota IVA
                    <select
                      className={fieldClass}
                      value={draft.forfettario ? 0 : line.vatRate}
                      disabled={draft.forfettario}
                      onChange={(event) =>
                        updateLine(line.id, {
                          vatRate: Number(event.target.value),
                        })
                      }
                    >
                      {VAT_RATES.map((rate) => (
                        <option key={rate} value={rate}>
                          {rate}%
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3" aria-labelledby="opzioni-fiscali">
          <h2 id="opzioni-fiscali" className="text-sm font-semibold text-foreground">
            Opzioni fiscali
          </h2>
          <label className="flex min-h-11 items-start gap-3 rounded-2xl border border-glass-border/70 px-3 py-3">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 accent-[var(--accent)]"
              checked={draft.forfettario}
              onChange={(event) => setForfettario(event.target.checked)}
            />
            <span>
              <span className="block text-sm font-medium text-foreground">
                Regime Forfettario
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-muted">
                IVA a 0%. Se l&apos;imponibile supera 77,47 € si aggiunge
                l&apos;imposta di bollo di 2,00 € e compare la dicitura art. 1
                L. 190/2014.
              </span>
            </span>
          </label>
          <label className="flex min-h-11 items-start gap-3 rounded-2xl border border-glass-border/70 px-3 py-3">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 accent-[var(--accent)]"
              checked={draft.ritenuta}
              disabled={draft.forfettario}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  ritenuta: event.target.checked,
                }))
              }
            />
            <span>
              <span className="block text-sm font-medium text-foreground">
                Ritenuta d&apos;acconto 20%
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-muted">
                Calcola il 20% sull&apos;imponibile e mostra il netto a pagare.
                In Regime Forfettario resta disattivata.
              </span>
            </span>
          </label>
          {draft.forfettario ? (
            <p className="rounded-2xl bg-glass/70 px-4 py-3 text-xs leading-relaxed text-muted">
              {FORFETTARIO_LEGAL_NOTICE}
            </p>
          ) : null}
        </section>

        <label className="block text-xs font-medium text-muted">
          Note
          <textarea
            className={`${fieldClass} min-h-24 resize-y`}
            value={draft.notes}
            onChange={(event) =>
              setDraft((current) => ({ ...current, notes: event.target.value }))
            }
          />
        </label>
      </GlassCard>

      <div className="space-y-4 lg:sticky lg:top-24">
        <GlassCard className="space-y-4 !p-5 sm:!p-6">
          <h2 className="text-sm font-semibold text-foreground">Riepilogo</h2>
          <dl className="space-y-2 text-sm" aria-live="polite">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Imponibile</dt>
              <dd className="font-medium text-foreground">
                {formatEuro(totals.imponibile)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">IVA</dt>
              <dd className="font-medium text-foreground">{formatEuro(totals.iva)}</dd>
            </div>
            {totals.stampDuty > 0 ? (
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Imposta di bollo</dt>
                <dd className="font-medium text-foreground">
                  {formatEuro(totals.stampDuty)}
                </dd>
              </div>
            ) : null}
            <div className="flex justify-between gap-4 border-t border-glass-border/60 pt-2">
              <dt className="font-semibold text-foreground">Totale</dt>
              <dd className="font-semibold text-foreground">
                {formatEuro(totals.total)}
              </dd>
            </div>
            {totals.ritenuta > 0 ? (
              <>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Ritenuta 20%</dt>
                  <dd className="font-medium text-foreground">
                    − {formatEuro(totals.ritenuta)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-semibold text-foreground">Netto a pagare</dt>
                  <dd className="font-semibold text-foreground">
                    {formatEuro(totals.netto)}
                  </dd>
                </div>
              </>
            ) : null}
          </dl>
          {error ? (
            <p className="text-sm text-red-600 dark:text-red-400" role="alert">
              {error}
            </p>
          ) : null}
          <button
            type="button"
            onClick={download}
            className="btn-primary inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Scarica Preventivo PDF Gratis
          </button>
          <p className="text-xs leading-relaxed text-muted">
            Calcolo informativo, senza invio a server. Verifica regime, bollo e
            ritenuta prima di usare il documento con il cliente.
          </p>
        </GlassCard>

        <GlassCard className="space-y-4 !p-5 sm:!p-6">
          <p className="text-eyebrow text-accent">PreventivoRapido PRO</p>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Dal PDF occasionale al lavoro di ogni giorno
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Scarica l&apos;app su App Store: 2 preventivi completi gratis, poi
            Pro quando ti serve chiudere più lavori.
          </p>
          <ul className="space-y-2 text-sm text-foreground">
            {[
              "Invio su WhatsApp con 1 tap",
              "Firma digitale dal cliente",
              "Listino voci salvato",
              "Collegamento e-fattura",
              "2 preventivi completi gratis",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <ButtonLink href={APP_STORE_URL} external className="w-full">
            Scarica PreventivoRapido PRO su App Store
          </ButtonLink>
        </GlassCard>
      </div>
    </div>
  );
}
