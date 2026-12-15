import "./global.css";
import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Fraunces } from "next/font/google";
import { links } from "./data/links";

const fraunces = Fraunces({
  weight: ["400", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const atkinson = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-atkinson",
});

const SITE_URL = "https://josegrillo.vercel.app";

const META_TITLE = "José Grillo · Herramientas digitales para negocios · Tenerife";
const META_DESCRIPTION =
  "Construyo las herramientas digitales que tu negocio necesita. Tenerife · disponible ahora · presencial o remoto.";

export const viewport: Viewport = {
  colorScheme: "only light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: META_TITLE,
  description: META_DESCRIPTION,

  keywords: [
    "Herramientas digitales para negocios",
    "Tenerife",
    "Reservas",
    "Pedidos por QR",
    "Automatización",
    "Páginas web",
    "VYVOC",
    "botgrilo",
    "DIAGNOSTA",
    "José Grillo",
  ],

  authors: [{ name: "José Grillo", url: SITE_URL }],
  creator: "José Grillo",

  alternates: {
    canonical: SITE_URL,
  },

  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "José Grillo",
    title: META_TITLE,
    description: META_DESCRIPTION,
    locale: "es_ES",
    images: [
      {
        url: "/images/og-jose-grillo.jpg",
        width: 1200,
        height: 630,
        alt: "José Grillo · Herramientas digitales para negocios, Tenerife",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@grillojg",
    creator: "@grillojg",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: ["/images/og-jose-grillo.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: "67dW8fkF0qzhLWdLgAQqp5C2WrWpmGV3nYUYhgiWFAU",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "José Grillo",
  url: SITE_URL,
  image: `${SITE_URL}/images/Jose_G_Grillo.webp`,
  jobTitle: "Desarrollador de herramientas digitales para negocios",
  telephone: links.contact.phone,
  email: links.contact.email,
  description: META_DESCRIPTION,
  knowsAbout: [
    "n8n",
    "PostgreSQL",
    "Next.js",
    "React",
    "TypeScript",
    "Docker",
    "Cloudflare",
    "Gemini",
    "Llama",
    "OpenAI",
  ],
  sameAs: [links.social.linkedin, links.social.github, links.social.x],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${atkinson.variable}`}
    >
      <body className="bg-papel text-tinta font-sans text-base antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <main>{children}</main>
      </body>
    </html>
  );
}
