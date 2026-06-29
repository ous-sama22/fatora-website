import WhatsAppLink from "./WhatsAppLink";

interface Plan {
  name: string;
  price: string;
  period: string;
  /** Optional original price shown struck-through (promo). */
  oldPrice?: string;
  badge?: string;
  highlighted?: boolean;
  tagline: string;
  features: { label: string; included: boolean }[];
  cta: string;
}

const plans: Plan[] = [
  {
    name: "Gratuit",
    price: "0",
    period: "MAD",
    tagline: "Pour démarrer et tester l'essentiel.",
    cta: "Commencer gratuitement",
    features: [
      { label: "10 factures / mois", included: true },
      { label: "1 entreprise", included: true },
      { label: "20 clients", included: true },
      { label: "Devis & factures conformes", included: true },
      { label: "Filigrane « Créé avec Fatora »", included: true },
      { label: "Export DGI", included: false },
      { label: "Modèle arabe", included: false },
      { label: "Gestion de stock", included: false },
      { label: "Caisse", included: false },
    ],
  },
  {
    name: "Pro Mensuel",
    price: "49",
    period: "MAD / mois",
    highlighted: true,
    badge: "Le plus populaire",
    tagline: "Tout l'illimité, sans engagement.",
    cta: "Choisir Pro Mensuel",
    features: [
      { label: "Factures illimitées", included: true },
      { label: "Clients & entreprises illimités", included: true },
      { label: "Sans filigrane", included: true },
      { label: "Gestion de stock", included: true },
      { label: "Caisse", included: true },
      { label: "Export DGI 2026", included: true },
      { label: "Modèle arabe (FR/AR)", included: true },
      { label: "Support prioritaire", included: true },
    ],
  },
  {
    name: "Pro Annuel",
    price: "399",
    period: "MAD / an",
    badge: "Économisez ~2 mois",
    tagline: "La formule Pro, avec deux mois offerts.",
    cta: "Choisir Pro Annuel",
    features: [
      { label: "Tout le plan Pro", included: true },
      { label: "≈ 2 mois offerts", included: true },
      { label: "Sans filigrane", included: true },
      { label: "Gestion de stock & caisse", included: true },
      { label: "Export DGI 2026", included: true },
      { label: "Modèle arabe (FR/AR)", included: true },
      { label: "Support prioritaire", included: true },
    ],
  },
  {
    name: "À Vie",
    price: "490",
    oldPrice: "690",
    period: "MAD une seule fois",
    badge: "Promo lancement",
    tagline: "Payez une fois, profitez pour toujours.",
    cta: "Acheter à vie",
    features: [
      { label: "Toutes les fonctions débloquées", included: true },
      { label: "À vie, sans abonnement", included: true },
      { label: "Sans filigrane", included: true },
      { label: "Gestion de stock & caisse", included: true },
      { label: "Export DGI 2026", included: true },
      { label: "Modèle arabe (FR/AR)", included: true },
      { label: "Mises à jour incluses", included: true },
    ],
  },
];

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="mt-0.5 h-5 w-5 flex-none fill-none stroke-brand-600"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="mt-0.5 h-5 w-5 flex-none fill-none stroke-slate-300"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

export default function PricingTable() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md ${
              plan.highlighted
                ? "border-brand-500 ring-2 ring-brand-500"
                : "border-slate-200"
            }`}
          >
            {plan.badge && (
              <span
                className={`absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-semibold ${
                  plan.highlighted
                    ? "bg-brand-600 text-white"
                    : "bg-amber-400 text-amber-950"
                }`}
              >
                {plan.badge}
              </span>
            )}

            <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
            <p className="mt-1 min-h-[2.5rem] text-sm text-slate-500">
              {plan.tagline}
            </p>

            <div className="mt-4 flex items-end gap-2">
              {plan.oldPrice && (
                <span className="text-lg font-medium text-slate-400 line-through">
                  {plan.oldPrice}
                </span>
              )}
              <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                {plan.price}
              </span>
              <span className="pb-1 text-sm font-medium text-slate-500">
                {plan.period}
              </span>
            </div>

            <ul className="mt-6 flex-1 space-y-3 text-sm">
              {plan.features.map((f) => (
                <li
                  key={f.label}
                  className={`flex gap-2 ${
                    f.included ? "text-slate-700" : "text-slate-400"
                  }`}
                >
                  {f.included ? <CheckIcon /> : <CrossIcon />}
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>

            <WhatsAppLink
              className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                plan.highlighted
                  ? "bg-brand-600 text-white hover:bg-brand-700"
                  : "border border-brand-600 text-brand-700 hover:bg-brand-50"
              }`}
              message={`Bonjour, je souhaite souscrire au plan « ${plan.name} » de Fatora et régler par virement.`}
            >
              {plan.cta}
            </WhatsAppLink>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-brand-50 p-6 text-center">
        <p className="text-base font-semibold text-brand-900">
          Essai gratuit de 30 jours sur toutes les fonctions Pro.
        </p>
        <p className="mt-2 text-sm text-brand-800">
          Le paiement se fait par virement bancaire. Contactez-nous sur WhatsApp
          pour activer votre licence après le virement.
        </p>
        <div className="mt-4 flex justify-center">
          <WhatsAppLink message="Bonjour, je souhaite régler ma licence Fatora par virement." />
        </div>
      </div>
    </div>
  );
}
