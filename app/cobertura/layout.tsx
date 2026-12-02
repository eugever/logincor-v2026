import Image from "next/image";
import Link from "next/link";
import RetiroButton from "../components/RetiroButton";

export default function CoberturaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid-texture min-h-screen">
      <header className="border-b px-6 py-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <nav className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link href="/" aria-label="LOGINCOR — Inicio">
            <Image src="/logo.svg" alt="Logincor - Transporte y Logística Industrial" width={180} height={41} priority />
          </Link>
          <div className="flex items-center gap-5 text-sm text-zinc-400">
            <Link href="/" className="hidden sm:inline hover:text-white transition-colors">Inicio</Link>
            <Link href="/cobertura" className="hidden sm:inline hover:text-white transition-colors">Cobertura</Link>
            <a
              href="https://logincor.sytes.net/logincor/trackingweb.asp"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline hover:text-white transition-colors"
            >
              Seguí tu envío
            </a>
            <RetiroButton variant="nav" />
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">{children}</main>

      <footer className="px-6 py-12 mt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <span>© 2026 LOGINCOR · Transporte y Logística Industrial</span>
          <span className="font-mono">Casa Central: Av. de Circunvalación Agustín Tosco 5000, Córdoba · 0351 7000710</span>
        </div>
      </footer>
    </div>
  );
}
