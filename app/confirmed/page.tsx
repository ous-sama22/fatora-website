import Link from "next/link";
import DownloadButton from "@/components/DownloadButton";

/**
 * Landing target for the Supabase email confirmation link.
 *
 * Fatora is a desktop app with no web session — this page exists purely so
 * Supabase Auth has a real, public HTTPS URL to redirect to after a user
 * clicks "Confirm your email". It does not read any Supabase tokens itself;
 * confirmation already happened server-side by the time the browser lands
 * here. The user simply returns to Fatora (or downloads it) afterward.
 */
export default function ConfirmedPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-600">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-8 w-8 fill-none stroke-current"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </div>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900">
        Adresse e-mail confirmée
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Votre compte Fatora est activé et votre essai gratuit de 30 jours a
        commencé. Retournez dans l&apos;application Fatora sur votre
        ordinateur et connectez-vous pour continuer.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <DownloadButton label="Télécharger Fatora" />
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </section>
  );
}
