import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { restaurant } from "@/lib/restaurant";
import { IMAGES, imageUrl } from "@/lib/images";
import MobileBottomBar from "@/components/MobileBottomBar";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = restaurant.domain;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Taş Kavurma Kartal | Türk Mutfağı & Kavurma",
    template: "%s | Taş Kavurma Kartal",
  },
  description:
    "Kartal Atalar'da Taş Kavurma. Türk mutfağının sevilen kavurma ve sıcak yemek lezzetlerini keşfedin. Menü, konum, sipariş ve iletişim bilgilerine ulaşın.",
  keywords: [
    "Kartal kavurma",
    "Kartal restoran",
    "İstanbul kavurma",
    "Atalar restoran",
    "Türk restoranı Kartal",
    "Kartal yemek",
    "Kartal et restoranı",
    "Taş Kavurma",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Taş Kavurma Kartal | Türk Mutfağı & Kavurma",
    description:
      "Kartal Atalar'da Taş Kavurma. Usta ellerden çıkan, sıcak servis edilen gerçek Türk kavurma lezzeti. Menü, konum, sipariş ve iletişim bilgilerine ulaşın.",
    url: siteUrl,
    siteName: "Taş Kavurma",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: imageUrl(IMAGES.hero, 1200, 630),
        width: 1200,
        height: 630,
        alt: "Taş Kavurma - Kartal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taş Kavurma Kartal | Türk Mutfağı & Kavurma",
    description:
      "Kartal Atalar'da Taş Kavurma. Türk mutfağının sevilen kavurma ve sıcak yemek lezzetlerini keşfedin.",
    images: [imageUrl(IMAGES.hero, 1200, 630)],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurant.name,
  servesCuisine: "Türk Mutfağı",
  priceRange: restaurant.priceRange,
  telephone: restaurant.phone.display,
  url: restaurant.domain,
  address: {
    "@type": "PostalAddress",
    streetAddress: restaurant.address.line1,
    addressLocality: "Kartal",
    addressRegion: "İstanbul",
    postalCode: "34862",
    addressCountry: "TR",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: restaurant.rating,
    reviewCount: restaurant.reviewCount,
  },
  acceptsReservations: "True",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-charcoal font-body pb-16 md:pb-0">
        {children}
        <MobileBottomBar />
      </body>
    </html>
  );
}
