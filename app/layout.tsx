import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Global Climate Chronicle",
  description: "Where Data Becomes Climate Journalism - Daily weather analytics from 100+ cities worldwide",
  keywords: ["weather", "climate", "global", "analytics", "newspaper"],
  openGraph: {
    title: "The Global Climate Chronicle",
    description: "Where Data Becomes Climate Journalism",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-paper-100 text-ink-900">
        {children}
      </body>
    </html>
  );
}