import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DentaMail — Communiquez avec vos patients",
  description: "La plateforme SaaS qui permet aux dentistes au Maroc de gérer leurs patients et de communiquer avec eux par email. Simple, professionnel, efficace.",
  keywords: "dentiste, maroc, email, patients, communication, SaaS, cabinet dentaire",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
