import Link from "next/link";
import DgiBanner from "@/components/DgiBanner";
import DownloadButton from "@/components/DownloadButton";

const valueProps = [
  {
    title: "100% hors-ligne",
    desc: "Travaillez sans connexion. Vos données restent sur votre PC Windows, toujours disponibles.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Factures conformes TVA / ICE",
    desc: "Mentions légales, ICE, IF et TVA aux taux marocains (0, 7, 10, 14, 20 %) gérés automatiquement.",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    title: "Devis & conversion",
    desc: "Créez des devis et convertissez-les en factures en un clic, sans ressaisie.",
    icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  },
  {
    title: "Gestion de stock",
    desc: "Suivez vos quantités, décrémentées automatiquement à chaque facture émise.",
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  },
  {
    title: "Caisse & rapports",
    desc: "Chiffre d'affaires, TVA collectée et synthèses par période, calculés en local.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    title: "Modèles FR / AR",
    desc: "Imprimez vos documents en français ou en arabe, avec une mise en page soignée.",
    icon: "M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129",
  },
  {
    title: "Export DGI 2026",
    desc: "Générez la facture électronique au format conforme attendu par la réforme DGI 2026.",
    icon: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4",
  },
  {
    title: "Sauvegarde simple",
    desc: "Exportez et restaurez toutes vos données dans un seul fichier, en toute sécurité.",
    icon: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4",
  },
];

export default async function HomePage() {
  return (
    <>
      <DgiBanner />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl"
        />
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-medium text-brand-700">
              Logiciel de facturation pour le Maroc
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl">
              La facturation simple,{" "}
              <span className="text-brand-600">prête pour la DGI 2026</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
              Fatora est le logiciel de facturation Windows{" "}
              <strong>hors-ligne</strong> pensé pour les auto-entrepreneurs et
              TPE au Maroc. Créez des factures conformes, gérez devis, stock et
              caisse, et anticipez la facture électronique 2026 — sans
              connexion.
            </p>

            <div
              id="telecharger"
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <DownloadButton />
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Voir les tarifs
              </Link>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Essai gratuit 30 jours · Aucune carte requise · Fonctionne sur
              Windows
            </p>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Tout ce qu'il faut pour facturer sereinement
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Une seule application, installée sur votre PC, qui couvre toute
            votre facturation au quotidien.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((vp) => (
            <div
              key={vp.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-300 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-none stroke-current"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={vp.icon} />
                </svg>
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                {vp.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {vp.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DGI urgency callout */}
      <section className="bg-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            La facture électronique arrive en 2026
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            La DGI rend la facturation électronique obligatoire. Avec Fatora,
            vous êtes déjà conforme : exportez vos factures au bon format et
            évitez la précipitation de dernière minute.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <div id="telecharger-2">
              <DownloadButton label="Télécharger Fatora gratuitement" />
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-xl border border-slate-600 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-slate-800"
            >
              Comparer les offres
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
