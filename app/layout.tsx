import "./global.css";
import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Fraunces } from "next/font/google";
import { SITE_URL, links } from "./data/links";
import { OG_IMAGE } from "./data/og";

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

const META_TITLE = "José Gregorio Grillo · Webs y automatización · Tenerife";
const SOCIAL_TITLE =
  "José Gregorio Grillo · Webs y automatización para negocios · Tenerife";
const META_DESCRIPTION =
  "Construyo las herramientas digitales que tu negocio necesita. Tenerife · disponible ahora · presencial o remoto.";

export const viewport: Viewport = {
  colorScheme: "only light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: META_TITLE,
  description: META_DESCRIPTION,

  authors: [{ name: "José Gregorio Grillo", url: SITE_URL }],
  creator: "José Gregorio Grillo",

  alternates: {
    canonical: SITE_URL,
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "José Gregorio Grillo",
    title: SOCIAL_TITLE,
    description: META_DESCRIPTION,
    locale: "es_ES",
    images: [OG_IMAGE],
  },

  twitter: {
    card: "summary_large_image",
    site: "@grillojg",
    creator: "@grillojg",
    title: SOCIAL_TITLE,
    description: META_DESCRIPTION,
    images: [OG_IMAGE.url],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },

  verification: {
    google: "lfYru5NNa1FoaZ7qrfRJVA09WlMpqJBGWdR8JPoNtrI",
  },
};

const PERSON_ID = `${SITE_URL}/#jose-gregorio-grillo`;
const SERVICE_ID = `${SITE_URL}/#servicios-digitales`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "José Gregorio Grillo",
      alternateName: "José Grillo",
      url: `${SITE_URL}/`,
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
      sameAs: [
        links.social.linkedin,
        links.social.github,
        links.social.x,
        links.google.ficha,
      ],
      worksFor: { "@id": SERVICE_ID },
    },
    {
      "@type": "ProfessionalService",
      "@id": SERVICE_ID,
      name: "José Gregorio Grillo",
      url: `${SITE_URL}/`,
      telephone: links.contact.phone,
      email: links.contact.email,
      founder: { "@id": PERSON_ID },
      sameAs: [links.google.ficha],
      areaServed: [
        "Icod de los Vinos",
        "Garachico",
        "Los Realejos",
        "Puerto de la Cruz",
        "La Orotava",
        "Santa Cruz de Tenerife",
        "El Tanque",
        "Los Silos",
        "La Guancha",
        "San Juan de la Rambla",
        "Buenavista del Norte",
      ],
    },
    // WebSite con name: es la señal principal del nombre del sitio en Google
    // (og:site_name y <title> son secundarias). url sale de SITE_URL, así que
    // un cambio de dominio solo se toca en app/data/links.js.
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "José Gregorio Grillo",
      alternateName: ["José Grillo", "josegrillo.vercel.app"],
      url: SITE_URL,
      inLanguage: "es",
      publisher: { "@id": SERVICE_ID },
    },
  ],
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <main>{children}</main>
      </body>
    </html>
  );
}
