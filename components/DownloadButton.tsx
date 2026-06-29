import { getLatestRelease } from "@/lib/github";

interface DownloadButtonProps {
  /** Optional override for the button label when a download is available. */
  label?: string;
  className?: string;
}

/**
 * DownloadButton — server component.
 *
 * Resolves the latest Windows installer URL at build/ISR time via
 * `getLatestRelease()`. When no published `.exe` asset exists (or the GitHub
 * API errors), `getLatestRelease()` returns null and we render a disabled
 * "Téléchargement bientôt disponible" state — never a broken link.
 */
export default async function DownloadButton({
  label = "Télécharger gratuitement",
  className,
}: DownloadButtonProps) {
  const url = await getLatestRelease();

  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-base font-semibold shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-500";

  if (!url) {
    return (
      <span
        aria-disabled="true"
        className={`${base} cursor-not-allowed bg-slate-200 text-slate-500 ${
          className ?? ""
        }`}
        title="La version Windows sera bientôt disponible au téléchargement."
      >
        <DownloadIcon />
        Téléchargement bientôt disponible
      </span>
    );
  }

  return (
    <a
      href={url}
      className={`${base} bg-brand-600 text-white hover:bg-brand-700 ${
        className ?? ""
      }`}
    >
      <DownloadIcon />
      {label}
    </a>
  );
}

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-none stroke-current"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
    </svg>
  );
}
