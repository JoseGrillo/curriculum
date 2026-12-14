import "./global.css";
import type { Metadata } from "next";
import { Poppins, Merriweather, Oswald } from "next/font/google";
import SidebarWrapper from "./component/sidebar-wrapper";
import Topbar from "./component/topbar";

const poppins = Poppins({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
});

const merriweather = Merriweather({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-merriweather",
});

const oswald = Oswald({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-oswald",
});

const SITE_URL = "https://josegrillo.vercel.app";

const META_TITLE = "José Grillo · Herramientas digitales para negocios · Tenerife";
const META_DESCRIPTION =
  "Construyo las herramientas digitales que tu negocio necesita. Tenerife · disponible ahora · presencial o remoto.";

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
        url: "/images/Jose_G_Grillo.webp",
        width: 400,
        height: 400,
        alt: "José Grillo",
      },
    ],
  },

  twitter: {
    card: "summary",
    site: "@grillojg",
    creator: "@grillojg",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: ["/images/Jose_G_Grillo.webp"],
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
  telephone: "+34747007218",
  email: "grilotenerife@gmail.com",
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
    "https://www.linkedin.com/in/jose-grillo-68b31b38/",
    "https://github.com/JoseGrillo",
    "https://twitter.com/grillojg",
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
      style={{ "--sidebar-w": "320px" } as React.CSSProperties}
      className={`${poppins.variable} ${merriweather.variable} ${oswald.variable}`}
    >
      <body className="flex flex-col sm:flex-row bg-[#305378] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />

        <Topbar />
        <SidebarWrapper />

                <main className="grow-full p-4 pt-20 sm:pt-4 w-full sm:ml-[var(--sidebar-w)] transition-[margin] duration-300">
          {children}
        </main>
      </body>
    </html>
  );
}
