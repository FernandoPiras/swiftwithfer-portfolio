import {
  computeQuoteTotals,
  formatEuro,
  formatItalianDate,
  formatQuantity,
  lineNet,
  parseDecimal,
  type QuoteDraft,
  type QuoteParty,
  FORFETTARIO_LEGAL_NOTICE,
} from "@/lib/preventivo-quote";

const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const MARGIN_X = 48;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

function toWinAnsi(input: string): string {
  let out = "";
  for (const char of input) {
    const code = char.charCodeAt(0);
    if (char === "€") {
      out += "EUR";
      continue;
    }
    if (char === "–" || char === "—") {
      out += "-";
      continue;
    }
    if (char === "’" || char === "‘") {
      out += "'";
      continue;
    }
    if (char === "“" || char === "”") {
      out += '"';
      continue;
    }
    if (code === 9 || code === 10 || code === 13) {
      out += " ";
      continue;
    }
    if (code >= 32 && code <= 126) {
      out += char;
      continue;
    }
    if (code >= 160 && code <= 255) {
      out += char;
      continue;
    }
    out += "?";
  }
  return out;
}

function escapePdf(text: string): string {
  return toWinAnsi(text)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, fontSize: number, maxWidth: number): string[] {
  const words = toWinAnsi(text).split(/\s+/).filter(Boolean);
  if (!words.length) return [""];
  const maxChars = Math.max(8, Math.floor(maxWidth / (fontSize * 0.5)));
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxChars) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

class PdfDoc {
  private pages: string[][] = [[]];
  private y = 792;

  private get ops(): string[] {
    return this.pages[this.pages.length - 1];
  }

  private ensure(space: number) {
    if (this.y - space < 64) {
      this.pages.push([]);
      this.y = 792;
    }
  }

  text(
    value: string,
    options: {
      x?: number;
      size?: number;
      bold?: boolean;
      color?: [number, number, number];
    } = {},
  ) {
    const size = options.size ?? 10;
    this.ensure(size + 4);
    const font = options.bold ? "F2" : "F1";
    const [r, g, b] = options.color ?? [0.08, 0.08, 0.1];
    const x = options.x ?? MARGIN_X;
    this.ops.push(
      `BT /${font} ${size} Tf ${r} ${g} ${b} rg 1 0 0 1 ${x.toFixed(2)} ${this.y.toFixed(2)} Tm (${escapePdf(value)}) Tj ET`,
    );
    this.y -= size + 4;
  }

  paragraph(value: string, size = 9, maxWidth = CONTENT_WIDTH) {
    for (const line of wrapText(value, size, maxWidth)) {
      this.text(line, { size });
    }
  }

  gap(amount = 8) {
    this.y -= amount;
  }

  rule() {
    this.ensure(10);
    this.ops.push(
      `0.75 0.75 0.78 RG 0.6 w ${MARGIN_X} ${this.y.toFixed(2)} m ${PAGE_WIDTH - MARGIN_X} ${this.y.toFixed(2)} l S`,
    );
    this.y -= 12;
  }

  row(left: string, right: string, bold = false) {
    this.ensure(16);
    const font = bold ? "F2" : "F1";
    this.ops.push(
      `BT /${font} 10 Tf 0.08 0.08 0.1 rg 1 0 0 1 ${MARGIN_X} ${this.y.toFixed(2)} Tm (${escapePdf(left)}) Tj ET`,
    );
    const rightWidth = toWinAnsi(right).length * 5.2;
    const rightX = PAGE_WIDTH - MARGIN_X - rightWidth;
    this.ops.push(
      `BT /${font} 10 Tf 0.08 0.08 0.1 rg 1 0 0 1 ${rightX.toFixed(2)} ${this.y.toFixed(2)} Tm (${escapePdf(right)}) Tj ET`,
    );
    this.y -= 15;
  }

  build(): Uint8Array {
    const pageCount = this.pages.length;
    const objects: string[] = [];
    const add = (body: string) => {
      objects.push(body);
      return objects.length;
    };

    const catalogId = add("<< /Type /Catalog /Pages 2 0 R >>");
    const pagesId = add("PAGES_PLACEHOLDER");
    const fontRegularId = add(
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    );
    const fontBoldId = add(
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    );

    const pageIds: number[] = [];
    this.pages.forEach((ops, index) => {
      const footer = `BT /F1 8 Tf 0.4 0.4 0.43 rg 1 0 0 1 ${MARGIN_X} 36 Tm (${escapePdf("Creato con PreventivoRapido PRO per iOS")}) Tj ET`;
      const pageLabel = `BT /F1 8 Tf 0.4 0.4 0.43 rg 1 0 0 1 ${PAGE_WIDTH - MARGIN_X - 40} 36 Tm (${escapePdf(`${index + 1}/${pageCount}`)}) Tj ET`;
      const stream = [...ops, footer, pageLabel].join("\n");
      const contentId = add(
        `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
      );
      const pageId = add(
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> >>`,
      );
      pageIds.push(pageId);
    });

    objects[pagesId - 1] =
      `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageCount} >>`;

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objects.forEach((body, index) => {
      offsets.push(pdf.length);
      pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
    });
    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += "0000000000 65535 f \n";
    for (let i = 1; i <= objects.length; i += 1) {
      pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i += 1) {
      bytes[i] = pdf.charCodeAt(i) & 0xff;
    }
    return bytes;
  }
}

function partyLines(label: string, party: QuoteParty): string[] {
  const lines = [label, party.name || "—"];
  if (party.address) lines.push(party.address);
  if (party.vat) lines.push(`P.IVA ${party.vat}`);
  if (party.taxCode) lines.push(`C.F. ${party.taxCode}`);
  if (party.email) lines.push(party.email);
  if (party.phone) lines.push(party.phone);
  return lines;
}

export function buildPreventivoPdf(draft: QuoteDraft): Uint8Array {
  const totals = computeQuoteTotals(draft);
  const doc = new PdfDoc();

  doc.text("PREVENTIVO", { size: 18, bold: true });
  doc.text(
    `N. ${draft.number || "—"}  ·  ${formatItalianDate(draft.date)}`,
    { size: 10 },
  );
  doc.gap(6);
  doc.rule();

  for (const line of partyLines("Mittente", draft.sender)) {
    doc.text(line, { size: line === "Mittente" ? 9 : 10, bold: line === "Mittente" });
  }
  doc.gap(6);
  for (const line of partyLines("Cliente", draft.client)) {
    doc.text(line, { size: line === "Cliente" ? 9 : 10, bold: line === "Cliente" });
  }
  doc.gap(8);
  doc.rule();

  doc.text("Voci", { size: 11, bold: true });
  draft.lines.forEach((line, index) => {
    const vat = draft.forfettario ? 0 : line.vatRate;
    const net = lineNet(line);
    doc.paragraph(
      `${index + 1}. ${line.description || "Voce senza descrizione"}`,
      10,
    );
    doc.text(
      `${formatQuantity(parseDecimal(line.quantity))} x ${formatEuro(parseDecimal(line.unitPrice))}  ·  IVA ${vat}%  ·  ${formatEuro(net)}`,
      { size: 9, color: [0.28, 0.28, 0.32] },
    );
  });

  doc.gap(4);
  doc.rule();
  doc.row("Imponibile", formatEuro(totals.imponibile));
  doc.row("IVA", formatEuro(totals.iva));
  if (totals.stampDuty > 0) {
    doc.row("Imposta di bollo", formatEuro(totals.stampDuty));
  }
  doc.row("Totale", formatEuro(totals.total), true);
  if (totals.ritenuta > 0) {
    doc.row("Ritenuta d'acconto 20%", `- ${formatEuro(totals.ritenuta)}`);
    doc.row("Netto a pagare", formatEuro(totals.netto), true);
  }

  if (draft.forfettario) {
    doc.gap(8);
    doc.paragraph(FORFETTARIO_LEGAL_NOTICE, 8);
  }

  if (draft.notes.trim()) {
    doc.gap(8);
    doc.text("Note", { size: 10, bold: true });
    doc.paragraph(draft.notes.trim(), 9);
  }

  doc.gap(10);
  doc.paragraph(
    "Documento generato a scopo operativo. Verifica importi, regime fiscale e diciture prima dell'invio al cliente. Non è un invio al Sistema di Interscambio.",
    8,
  );

  return doc.build();
}

export function downloadPreventivoPdf(draft: QuoteDraft) {
  const bytes = buildPreventivoPdf(draft);
  const copy = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(copy).set(bytes);
  const blob = new Blob([copy], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const safeClient = (draft.client.name || "cliente")
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  link.href = url;
  link.download = `preventivo-${safeClient || "cliente"}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
