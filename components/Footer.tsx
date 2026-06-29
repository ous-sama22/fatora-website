import Link from "next/link";
import WhatsAppLink from "./WhatsAppLink";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-base font-black text-white">
                F
              </span>
              <span className="text-lg font-extrabold text-slate-900">
                Fatora
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-slate-500">
              Logiciel de facturation Windows, hors-ligne, prêt pour la facture
              électronique DGI 2026. Conçu pour les auto-entrepreneurs et TPE au
              Maroc.
            </p>
          </div>

          <nav className="flex flex-col gap-2 text-sm">
            <span className="font-semibold text-slate-900">Navigation</span>
            <Link href="/" className="text-slate-500 hover:text-brand-700">
              Accueil
            </Link>
            <Link
              href="/pricing"
              className="text-slate-500 hover:text-brand-700"
            >
              Tarifs
            </Link>
            <Link
              href="/#telecharger"
              className="text-slate-500 hover:text-brand-700"
            >
              Télécharger
            </Link>
          </nav>

          <div className="flex flex-col gap-2 text-sm">
            <span className="font-semibold text-slate-900">Contact</span>
            <WhatsAppLink>WhatsApp</WhatsAppLink>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-sm text-slate-400">
          © {year} Fatora
        </div>
      </div>
    </footer>
  );
}
