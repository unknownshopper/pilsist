import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PILSIST",
  description:
    "Sistemas de gestión, certificación, capacitación y evaluación de competencias para organizaciones.",
  metadataBase: new URL("https://pilsist.pages.dev"),
  applicationName: "PILSIST",
  referrer: "origin-when-cross-origin",
  keywords: [
    "sistemas de gestión",
    "certificación",
    "auditorías",
    "capacitación",
    "desarrollo de competencias",
    "evaluaciones psicométricas",
    "reclutamiento",
    "vacantes",
  ],
  authors: [{ name: "PILSIST" }],
  creator: "PILSIST",
  publisher: "PILSIST",
  category: "business",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "PILSIST",
    description:
      "Sistemas de gestión, certificación, capacitación y evaluación de competencias para organizaciones.",
    url: "/",
    siteName: "PILSIST",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PILSIST",
    description:
      "Sistemas de gestión, certificación, capacitación y evaluación de competencias para organizaciones.",
  },
  other: {
    "format-detection": "telephone=no",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const baseUrl = "https://pilsist.pages.dev";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "PILSIST",
        url: baseUrl,
        sameAs: [],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: "contacto@pilsist.com",
            availableLanguage: ["es"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "PILSIST",
        publisher: {
          "@id": `${baseUrl}/#organization`,
        },
        inLanguage: "es-MX",
      },
    ],
  };

  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
