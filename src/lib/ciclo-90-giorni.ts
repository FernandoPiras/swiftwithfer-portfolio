export const CYCLE_LENGTH_DAYS = 90;

export type CyclePhaseId = 1 | 2 | 3;

export interface CyclePhaseDefinition {
  id: CyclePhaseId;
  startDay: number;
  endDay: number;
  title: string;
  rangeLabel: string;
  summary: string;
  habits: readonly string[];
}

export interface CyclePhaseWindow extends CyclePhaseDefinition {
  startDate: Date;
  endDate: Date;
  isCurrent: boolean;
  isComplete: boolean;
}

export interface Cycle90Result {
  startDate: Date;
  today: Date;
  cycleDay: number;
  status: "upcoming" | "active" | "complete";
  currentPhase: CyclePhaseWindow | null;
  phases: CyclePhaseWindow[];
  cycleEndDate: Date;
  daysUntilStart: number;
  daysRemaining: number;
}

export const CYCLE_PHASES: readonly CyclePhaseDefinition[] = [
  {
    id: 1,
    startDay: 1,
    endDay: 30,
    title: "Fase 1 · Fondamenta",
    rangeLabel: "Giorni 1–30",
    summary:
      "Avvio del ciclo: costruisci basi solide su sonno, idratazione e riduzione dello stress.",
    habits: [
      "Priorità a sonno regolare e routine serale.",
      "Idratazione costante durante la giornata.",
      "Riduci alcol e fumo il più possibile.",
    ],
  },
  {
    id: 2,
    startDay: 31,
    endDay: 60,
    title: "Fase 2 · Consolidamento",
    rangeLabel: "Giorni 31–60",
    summary:
      "Stabilizza le abitudini e cura qualità nutrizionale, movimento e recupero.",
    habits: [
      "Mantieni attività fisica regolare.",
      "Cura pasti completi, con attenzione a verdure e fonti di zinco.",
      "Evita calore eccessivo nelle zone sensibili.",
    ],
  },
  {
    id: 3,
    startDay: 61,
    endDay: 90,
    title: "Fase 3 · Ottimizzazione",
    rangeLabel: "Giorni 61–90",
    summary:
      "Rifinisci la routine, osserva i progressi e tieni traccia senza salti.",
    habits: [
      "Continua il tracking quotidiano senza interruzioni.",
      "Usa domande mirate per capire cosa muove il tuo andamento.",
      "Se ti serve condividere un riepilogo, prepara un report chiaro.",
    ],
  },
] as const;

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseISODateLocal(value: string): Date | null {
  const match = ISO_DATE.exec(value);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

export function startOfLocalDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addLocalDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function diffLocalDays(from: Date, to: Date): number {
  const start = startOfLocalDay(from).getTime();
  const end = startOfLocalDay(to).getTime();
  return Math.round((end - start) / 86_400_000);
}

export function toISODateLocal(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayISODateLocal(now = new Date()): string {
  return toISODateLocal(now);
}

export function formatItalianDate(date: Date): string {
  return new Intl.DateTimeFormat("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function phaseForCycleDay(day: number): CyclePhaseDefinition | null {
  if (day < 1 || day > CYCLE_LENGTH_DAYS) return null;
  return (
    CYCLE_PHASES.find((phase) => day >= phase.startDay && day <= phase.endDay) ??
    null
  );
}

export function calculateCycle90(
  startISO: string,
  now = new Date(),
): Cycle90Result | null {
  const startDate = parseISODateLocal(startISO);
  if (!startDate) return null;

  const today = startOfLocalDay(now);
  const elapsed = diffLocalDays(startDate, today);
  const cycleDay = elapsed + 1;
  const cycleEndDate = addLocalDays(startDate, CYCLE_LENGTH_DAYS - 1);

  let status: Cycle90Result["status"] = "active";
  if (cycleDay < 1) status = "upcoming";
  if (cycleDay > CYCLE_LENGTH_DAYS) status = "complete";

  const phases = CYCLE_PHASES.map((phase) => {
    const phaseStart = addLocalDays(startDate, phase.startDay - 1);
    const phaseEnd = addLocalDays(startDate, phase.endDay - 1);
    const isCurrent =
      status === "active" &&
      cycleDay >= phase.startDay &&
      cycleDay <= phase.endDay;
    const isComplete = status === "complete" || cycleDay > phase.endDay;

    return {
      ...phase,
      startDate: phaseStart,
      endDate: phaseEnd,
      isCurrent,
      isComplete,
    };
  });

  return {
    startDate,
    today,
    cycleDay,
    status,
    currentPhase: phases.find((phase) => phase.isCurrent) ?? null,
    phases,
    cycleEndDate,
    daysUntilStart: Math.max(0, -elapsed),
    daysRemaining:
      status === "active" ? Math.max(0, CYCLE_LENGTH_DAYS - cycleDay) : 0,
  };
}
