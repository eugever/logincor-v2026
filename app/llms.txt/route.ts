// /llms.txt — resumen de la empresa para modelos de lenguaje (ChatGPT, Claude,
// Perplexity, Gemini…). La lista de cobertura se genera desde los mismos datos
// del mapa, así nunca queda desactualizada respecto de la web.
import { LLMS_BASE } from "./content";
import { PROVINCES, SITE_URL, TOTAL_LOCALITIES, provinceSummary } from "@/app/lib/localities";

export const dynamic = "force-static";

function coverageSection(): string {
  const lines: string[] = [
    "",
    "## Cobertura detallada por provincia y localidad",
    "",
    `LOGINCOR entrega en ${TOTAL_LOCALITIES} localidades de ${PROVINCES.length} provincias. Página de cobertura: ${SITE_URL}/cobertura`,
    "",
  ];
  for (const p of PROVINCES) {
    const { salidas, entregas } = provinceSummary(p);
    lines.push(`### ${p.name} (${p.localities.length} localidades)`);
    lines.push(`- Página: ${SITE_URL}/cobertura/${p.slug}`);
    lines.push(`- Salidas: ${salidas.join(" / ")}`);
    lines.push(`- Plazo de entrega: ${entregas.join(" / ")}`);
    lines.push(`- Localidades: ${p.localities.map((l) => l.name).join(", ")}`);
    lines.push("");
  }
  return lines.join("\n");
}

export function GET() {
  return new Response(LLMS_BASE.trimEnd() + "\n" + coverageSection(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
