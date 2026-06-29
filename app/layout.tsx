import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Fatora — Facturation simple, prête pour la DGI 2026",
  description:
    "Logiciel de facturation Windows hors-ligne pour auto-entrepreneurs et TPE au Maroc. Factures conformes TVA/ICE, devis, stock, caisse, export DGI 2026. Essai gratuit 30 jours.",
  keywords: [
    "facturation Maroc",
    "logiciel facture",
    "DGI 2026",
    "facture électronique",
    "auto-entrepreneur",
    "TPE Maroc",
    "Fatora",
  ],
  openGraph: {
    title: "Fatora — Facturation simple, prête pour la DGI 2026",
    description:
      "Facturation Windows hors-ligne pour auto-entrepreneurs et TPE au Maroc. Prêt pour la facture électronique DGI 2026.",
    type: "website",
    locale: "fr_MA",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
