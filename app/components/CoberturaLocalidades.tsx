// Server Component — se renderiza en el HTML inicial para que Google, Bing y
// los crawlers de IA (GPTBot, ClaudeBot, PerplexityBot…) lean TODAS las
// localidades, aunque el mapa interactivo se cargue solo en el navegador.
import Link from "next/link";
import { PROVINCES, TOTAL_LOCALITIES, provinceSummary } from "@/app/lib/localities";

export default function CoberturaLocalidades() {
  return (
    <div className="mt-10" id="localidades">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
        <div>
          <h3 className="font-brand text-2xl font-black text-white">
            Localidades con cobertura por provincia
          </h3>
          <p className="text-zinc-400 text-sm mt-1">
            {TOTAL_LOCALITIES} localidades en {PROVINCES.length} provincias. Tocá una provincia para ver
            frecuencias de salida y plazos de entrega.
          </p>
        </div>
        <Link
          href="/cobertura"
          className="text-sm font-semibold hover:underline shrink-0"
          style={{ color: "#E94E1B" }}
        >
          Ver cobertura completa →
        </Link>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {PROVINCES.map((p) => {
          const { salidas, entregas } = provinceSummary(p);
          return (
            <details
              key={p.slug}
              className="group rounded-xl px-4 py-3"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <summary className="flex items-center justify-between cursor-pointer list-none select-none">
                <h4 className="text-white font-semibold">
                  Envíos a {p.name}
                  <span className="ml-2 text-xs font-mono text-zinc-500">
                    {p.localities.length} localidades
                  </span>
                </h4>
                <span className="text-zinc-500 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
              </summary>

              <div className="pt-3 text-sm">
                <p className="text-zinc-400 mb-3">
                  Salidas: <span className="text-zinc-200">{salidas.join(" / ")}</span> · Entrega:{" "}
                  <span className="text-zinc-200">{entregas.join(" / ")}</span>
                </p>
                <ul className="columns-2 md:columns-3 gap-4 text-zinc-300">
                  {p.localities.map((l) => (
                    <li key={l.name} className="break-inside-avoid py-0.5">
                      {l.name}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/cobertura/${p.slug}`}
                  className="inline-block mt-3 text-xs font-semibold hover:underline"
                  style={{ color: "#E94E1B" }}
                >
                  Transporte de cargas a {p.name} →
                </Link>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
