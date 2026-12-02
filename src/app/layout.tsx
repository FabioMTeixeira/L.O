import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import localFont from "next/font/local";
import { LenisProvider } from "@/components/lenis-provider";
import { BUSINESS } from "@/data/business";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const petricorCaligrafia = localFont({
  src: "../../public/fonts/PetricorCaligrafia.woff2",
  variable: "--font-caligrafia",
  weight: "100 600",
  display: "swap",
});

const petricor = localFont({
  src: "../../public/fonts/Petricor.woff2",
  variable: "--font-handwriting",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BUSINESS.displayName} | Instalação, Limpeza e Elétrica 24h em Jacareí`,
  description:
    "L.O Ar Condicionado e Elétrica em Jacareí - SP. Instalação split com vácuo digital, higienização protegida, manutenção 24 horas e elétrica dedicada. Nota 5,0 ★ no Google.",
  keywords: [
    "ar condicionado Jacareí",
    "instalação ar condicionado Jacareí",
    "manutenção ar condicionado 24 horas",
    "limpeza ar condicionado Vila Machado",
    "L.O Ar Condicionado e Elétrica",
    "L.O Climatização",
  ],
  openGraph: {
    title: `${BUSINESS.displayName} · Nota 5,0 ★ em Jacareí - SP`,
    description:
      "Instalação, higienização protegida, manutenção e elétrica dedicada com atendimento 24 horas em Jacareí e região.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: BUSINESS.legalName,
    alternateName: BUSINESS.displayName,
    telephone: BUSINESS.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: "R. Salim Daher, 213 - Vila Machado",
      addressLocality: "Jacareí",
      addressRegion: "SP",
      postalCode: "12321-240",
      addressCountry: "BR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "53",
    },
  };

  return (
    <html
      lang="pt-BR"
      className={`${dmSans.variable} ${syne.variable} ${petricorCaligrafia.variable} ${petricor.variable} dark`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
