import type { Metadata } from "next";
import PricingTable from "@/components/PricingTable";
import DgiBanner from "@/components/DgiBanner";

export const metadata: Metadata = {
  title: "Tarifs — Fatora",
  description:
    "Plans Fatora : Gratuit, Pro Mensuel 49 MAD, Pro Annuel 399 MAD, et À Vie. Essai gratuit 30 jours. Paiement par virement via WhatsApp.",
};

export default function PricingPage() {
  return (
    <>
      <DgiBanner />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Des tarifs clairs, adaptés au Maroc
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Commencez gratuitement, passez au Pro quand vous êtes prêt. Essai
            gratuit de 30 jours sur toutes les fonctions Pro.
          </p>
        </div>

        <div className="mt-14">
          <PricingTable />
        </div>
      </section>
    </>
  );
}
