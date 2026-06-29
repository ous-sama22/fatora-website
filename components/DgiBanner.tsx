/**
 * DgiBanner — highlights the DGI 2026 e-invoicing mandate as an urgency hook.
 */
export default function DgiBanner() {
  return (
    <div className="border-y border-amber-200 bg-amber-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-3 text-center sm:flex-row sm:justify-center sm:text-left">
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-200/70 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-900">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-current"
          >
            <path d="M12 2L1 21h22L12 2zm0 4.5L19.5 19h-15L12 6.5zM11 10v5h2v-5h-2zm0 6v2h2v-2h-2z" />
          </svg>
          Échéance 2026
        </span>
        <p className="text-sm text-amber-900">
          La <strong>facture électronique</strong> devient obligatoire pour les
          entreprises au Maroc dès <strong>2026</strong> (DGI). Fatora est déjà
          prêt — anticipez la réforme sans stress.
        </p>
      </div>
    </div>
  );
}
