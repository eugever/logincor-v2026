import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RetiroButton from "../../components/RetiroButton";
import {
  PROVINCES,
  SITE_URL,
  getProvinceBySlug,
  provinceSummary,
} from "@/app/lib/localities";

// Solo existen las provincias con cobertura; cualquier otro slug → 404
export const dynamicParams = false;

export function generateStaticParams() {
  return PROVINCES.map((p) => ({ provincia: p.slug }));
}

type Props = { params: Promise<{ provincia: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { provincia } = await params;
  const p = getProvinceBySlug(provincia);
  if (!p) return {};

  const ejemplos = p.localities.slice(0, 6).map((l) => l.name).join(", ");
  const url = `${SITE_URL}/cobertura/${p.slug}`;
  const title = `Envíos y transporte de cargas a ${p.name} desde Córdoba y Buenos Aires`;
  const description =
    `LOGINCOR llega a ${p.localities.length} localidades de ${p.name}: ${ejemplos} y más. ` +
    `Transporte de cargas, pallets y paquetería con retiro a domicilio, seguimiento satelital y avisos por WhatsApp.`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | LOGINCOR`, description, url, type: "website", locale: "es_AR", siteName: "LOGINCOR" },
  };
}

export default async function ProvinciaPage({ params }: Props) {
  const { provincia } = await params;
  const p = getProvinceBySlug(provincia);
  if (!p) notFound();

  const { salidas, entregas } = provinceSummary(p);
  const url = `${SITE_URL}/cobertura/${p.slug}`;
  const otras = PROVINCES.filter((o) => o.slug !== p.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servicio`,
        name: `Transporte de cargas y envíos a ${p.name}`,
        serviceType: "Transporte de cargas",
        provider: { "@id": `${SITE_URL}/#organization` },
        url,
        description: `Envíos de cargas, pallets y paquetería a ${p.localities.length} localidades de ${p.name}, Argentina. Salidas: ${salidas.join(" / ")}. Entrega: ${entregas.join(" / ")}.`,
        areaServed: [
          { "@type": "State", name: p.name, addressCountry: "AR" },
          ...p.localities.map((l) => ({
            "@type": "City",
            name: l.name,
            containedInPlace: { "@type": "State", name: p.name },
          })),
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Cobertura", item: `${SITE_URL}/cobertura` },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Ruta" className="text-xs font-mono text-zinc-500 mb-8">
        <Link href="/" className="hover:text-white">Inicio</Link> /{" "}
        <Link href="/cobertura" className="hover:text-white">Cobertura</Link> /{" "}
        <span className="text-zinc-300">{p.name}</span>
      </nav>

      <section className="mb-12">
        <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: "#E94E1B" }}>
          Cobertura en {p.name}
        </p>
        <h1 className="font-brand text-4xl md:text-5xl font-black text-white leading-tight mb-5">
          Envíos y transporte de cargas a {p.name}
        </h1>
        <p className="text-lg text-zinc-400 max-w-3xl leading-relaxed">
          LOGINCOR transporta cargas desde Buenos Aires y Córdoba a{" "}
          <strong className="text-white">{p.localities.length} localidades de {p.name}</strong>. Retiramos en
          domicilio, despachamos desde nuestro centro de distribución en Córdoba y te avisamos por WhatsApp y mail
          en cada etapa del envío, con seguimiento satelital de la flota.
        </p>

        <dl className="grid sm:grid-cols-3 gap-4 mt-8 max-w-3xl">
          <div className="bento-card rounded-xl p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
            <dt className="text-xs font-mono uppercase text-zinc-500">Salidas</dt>
            <dd className="text-white font-semibold mt-1">{salidas.join(" / ")}</dd>
          </div>
          <div className="bento-card rounded-xl p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
            <dt className="text-xs font-mono uppercase text-zinc-500">Plazo de entrega</dt>
            <dd className="text-white font-semibold mt-1">{entregas.join(" / ")}</dd>
          </div>
          <div className="bento-card rounded-xl p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
            <dt className="text-xs font-mono uppercase text-zinc-500">Localidades</dt>
            <dd className="text-white font-semibold mt-1">{p.localities.length}</dd>
          </div>
        </dl>

        <div className="mt-8">
          <RetiroButton variant="hero" />
        </div>
      </section>

      <section className="mb-14" aria-labelledby="lista-localidades">
        <h2 id="lista-localidades" className="font-brand text-2xl font-black text-white mb-4">
          Localidades de {p.name} donde entregamos
        </h2>
        <ul
          className="columns-2 md:columns-3 lg:columns-4 gap-6 rounded-2xl p-6 text-zinc-300"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          {p.localities.map((l) => (
            <li key={l.name} className="break-inside-avoid py-1">
              {l.name}
            </li>
          ))}
        </ul>
        <p className="text-sm text-zinc-500 mt-4">
          ¿Tu localidad de {p.name} no está en la lista? Consultanos por WhatsApp o al 0351 7000710: muchas veces
          podemos coordinar la entrega igual.
        </p>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-brand text-2xl font-black text-white mb-4">Preguntas frecuentes sobre envíos a {p.name}</h2>
        <div className="space-y-5 text-zinc-400">
          <div>
            <h3 className="text-white font-semibold">¿Cuánto tarda un envío a {p.name}?</h3>
            <p>
              Las salidas hacia {p.name} son {salidas.join(" / ").toLowerCase()} y el plazo de entrega es{" "}
              {entregas.join(" / ").toLowerCase()} desde el despacho en Córdoba.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold">¿Qué tipo de cargas llevan a {p.name}?</h3>
            <p>
              Cajas, pallets, bidones, IBC, tambores, rollos, cargas voluminosas y envíos de e-commerce, para empresas
              y particulares. Con póliza de carga transportada de Federación Patronal al contratar el seguro.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold">¿Cómo sigo mi envío?</h3>
            <p>
              Te avisamos por WhatsApp y mail cuando recibimos la carga, cuando sale en viaje, cuando llega al centro de
              distribución, cuando sale a reparto y cuando se entrega, con remitos firmados.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="otras-provincias">
        <h2 id="otras-provincias" className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-4">
          Otras provincias con cobertura
        </h2>
        <div className="flex flex-wrap gap-2">
          {otras.map((o) => (
            <Link
              key={o.slug}
              href={`/cobertura/${o.slug}`}
              className="text-sm text-zinc-300 hover:text-white rounded-full px-3 py-1"
              style={{ border: "1px solid rgba(255,255,255,0.1)" }}
            >
              {o.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
