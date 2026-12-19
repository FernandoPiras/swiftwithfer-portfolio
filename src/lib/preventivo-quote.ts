export const STAMP_DUTY_THRESHOLD = 77.47;
export const STAMP_DUTY_AMOUNT = 2;
export const RITENUTA_RATE = 0.2;

export const FORFETTARIO_LEGAL_NOTICE =
  "Operazione effettuata ai sensi dell'art. 1, commi da 54 a 89, della Legge n. 190/2014 – Regime forfettario. Non soggetta ad IVA né a ritenuta alla fonte. Imposta di bollo da 2,00 euro assolta sull'originale per importi superiori a 77,47 euro.";

export const VAT_RATES = [0, 4, 5, 10, 22] as const;

export interface QuoteParty {
  name: string;
  vat: string;
  taxCode: string;
  address: string;
  email: string;
  phone: string;
}

export interface QuoteLine {
  id: string;
  description: string;
  quantity: string;
  unitPrice: string;
  vatRate: number;
}

export interface QuoteDraft {
  number: string;
  date: string;
  sender: QuoteParty;
  client: QuoteParty;
  lines: QuoteLine[];
  forfettario: boolean;
  ritenuta: boolean;
  notes: string;
}

export interface QuoteTotals {
  imponibile: number;
  iva: number;
  stampDuty: number;
  total: number;
  ritenuta: number;
  netto: number;
}

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function parseDecimal(raw: string): number {
  const normalized = raw.trim().replace(/\s/g, "").replace(",", ".");
  if (!normalized) return 0;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : 0;
}

export function sanitizeDecimalInput(raw: string): string {
  return raw.replace(/[^\d.,]/g, "");
}

export function formatEuro(value: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

export function formatQuantity(value: number): string {
  return new Intl.NumberFormat("it-IT", {
    maximumFractionDigits: 3,
  }).format(value);
}

export function lineNet(line: QuoteLine): number {
  return roundMoney(
    Math.max(0, parseDecimal(line.quantity)) *
      Math.max(0, parseDecimal(line.unitPrice)),
  );
}

export function computeQuoteTotals(draft: QuoteDraft): QuoteTotals {
  const imponibile = roundMoney(
    draft.lines.reduce((sum, line) => sum + lineNet(line), 0),
  );
  const iva = draft.forfettario
    ? 0
    : roundMoney(
        draft.lines.reduce(
          (sum, line) => sum + lineNet(line) * (Math.max(0, line.vatRate) / 100),
          0,
        ),
      );
  const stampDuty =
    draft.forfettario && imponibile > STAMP_DUTY_THRESHOLD
      ? STAMP_DUTY_AMOUNT
      : 0;
  const total = roundMoney(imponibile + iva + stampDuty);
  const ritenuta =
    !draft.forfettario && draft.ritenuta
      ? roundMoney(imponibile * RITENUTA_RATE)
      : 0;
  const netto = roundMoney(Math.max(0, total - ritenuta));

  return { imponibile, iva, stampDuty, total, ritenuta, netto };
}

export function emptyParty(): QuoteParty {
  return {
    name: "",
    vat: "",
    taxCode: "",
    address: "",
    email: "",
    phone: "",
  };
}

export function createLine(vatRate = 22): QuoteLine {
  return {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `riga-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    description: "",
    quantity: "1",
    unitPrice: "0",
    vatRate,
  };
}

export function todayISODate(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function formatItalianDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}
