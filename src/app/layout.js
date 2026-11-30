import { Gloock, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import PersonSchema from "./components/PersonSchema";

const gloock = Gloock({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gloock",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://contact.killian-lecrut.com"),
  title: "Killian Lecrut — développeur web indépendant en Guadeloupe",
  description: "Développeur web indépendant en Guadeloupe. Sites vitrines, boutiques en ligne et prise de rendez-vous pour les artisans, les commerçants et les indépendants.",
  keywords: [
    "Killian Lecrut",
    "Développeur web indépendant",
    "Guadeloupe",
    "Site vitrine",
    "Boutique en ligne",
    "Prise de rendez-vous",
    "Freelance",
  ],
  authors: [{ name: "Killian Lecrut" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Killian Lecrut — développeur web indépendant",
    description: "Sites vitrines, boutiques en ligne et prise de rendez-vous. Mes liens, mon contact.",
    url: 'https://contact.killian-lecrut.com',
    siteName: 'Killian Lecrut - Contact & Liens',
    images: [
      {
        url: '/logoK.png',
        width: 1200,
        height: 630,
        alt: "Killian Lecrut, développeur web indépendant",
      },
    ],
    locale: 'fr_FR',
    type: "profile",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Killian Lecrut — développeur web indépendant',
    description: 'Sites vitrines, boutiques en ligne et prise de rendez-vous.',
    images: ['/logoK.png'],
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon-16x16.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <PersonSchema />
      </head>
      <body className={`${gloock.variable} ${bricolage.variable}`}>
        {children}
      </body>
    </html>
  );
}