import type { Metadata } from "next";
import Link from "next/link";
import { PROVINCES, SITE_URL, TOTAL_LOCALITIES, provinceSummary } from "@/app/lib/localities";

const url = `${SITE_URL}/cobertura`;

export const metadata: Metadata = {
  title: "Cobertura nacional: localidades y provincias donde entregamos",
  description: `LOGINCOR entrega en ${TOTAL_LOCALITIES} localidades de ${PROVINCES.length} provincias de Argentina desde Córdoba y Buenos Aires. Consultá frecuencias de salida y plazos de entrega por provincia y localidad.`,
  alternates: { canonical: url },
  openGraph: {
    title: "Cobertura nacional | LOGINCOR",
    description: `${TOTAL_LOCALITIES} localidades en ${PROVINCES.length} provincias de Argentina.`,
    url,
    type: "website",
    locale: "es_AR",
    siteName: "LOGINCOR",
  },
};

export default function CoberturaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "@id": `${url}#provincias`,
        name: "Provincias con cobertura de LOGINCOR",
        numberOfItems: PROVINCES.length,
        itemListElement: PROVINCES.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `Envíos a ${p.name}`,
          url: `${SITE_URL}/cobertura/${p.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Cobertura", item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="mb-12">
        <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: "#E94E1B" }}>
          Red de distribución
        </p>
        <h1 className="font-brand text-4xl md:text-5xl font-black text-white leading-tight mb-5">
          Cobertura nacional de LOGINCOR
        </h1>
        <p className="text-lg text-zinc-400 max-w-3xl leading-relaxed">
          Desde nuestro centro de distribución en Córdoba y nuestro depósito en Buenos Aires entregamos en{" "}
          <strong className="text-white">{TOTAL_LOCALITIES} localidades de {PROVINCES.length} provincias</strong> de
          Argentina. Elegí una provincia para ver frecuencias de salida, plazos de entrega y todas sus localidades.
        </p>
      </section>

      <div className="space-y-10">
        {PROVINCES.map((p) => {
          const { salidas, entregas } = provinceSummary(p);
          return (
            <section key={p.slug} aria-labelledby={`prov-${p.slug}`}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                <h2 id={`prov-${p.slug}`} className="font-brand text-2xl font-black text-white">
                  <Link href={`/cobertura/${p.slug}`} className="hover:underline">
                    Envíos a {p.name}
                  </Link>
                </h2>
                <p className="text-xs font-mono text-zinc-500">
                  {p.localities.length} localidades · Salidas: {salidas.join(" / ")} · Entrega: {entregas.join(" / ")}
                </p>
              </div>
              <ul
                className="columns-2 md:columns-4 gap-6 rounded-2xl p-5 text-sm text-zinc-300"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                {p.localities.map((l) => (
                  <li key={l.name} className="break-inside-avoid py-0.5">
                    {l.name}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
