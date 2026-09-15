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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: "Jose Grillo — AI Product Builder & AI-Native Full-Stack Engineer",

  description:
    "Construyo productos AI-native de punta a punta: arquitectura, IA aplicada, automatización e infraestructura. Actualmente desarrollo VYVOC, plataforma hiperlocal en beta.",

  keywords: [
    "AI Product Builder",
    "AI-Native Engineer",
    "Full-Stack Engineer",
    "AI Agents",
    "n8n",
    "Next.js",
    "PostgreSQL",
    "Jose Grillo",
    "VYVOC",
  ],

  authors: [{ name: "Jose Grillo", url: SITE_URL }],
  creator: "Jose Grillo",

  alternates: {
    canonical: SITE_URL,
  },

  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Jose Grillo",
    title: "Jose Grillo — AI Product Builder & AI-Native Full-Stack Engineer",
    description:
      "De operador de negocios a constructor de productos AI-native. Actualmente construyo VYVOC, una plataforma hiperlocal en beta.",
    locale: "es_ES",
    images: [
      {
        url: "/images/Jose_G_Grillo.webp",
        width: 1200,
        height: 630,
        alt: "Jose Grillo — AI Product Builder",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@grillojg",
    creator: "@grillojg",
    title: "Jose Grillo — AI Product Builder & AI-Native Full-Stack Engineer",
    description:
      "Construyo productos AI-native de punta a punta. Actualmente: VYVOC, plataforma hiperlocal en beta.",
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
  name: "Jose Grillo",
  alternateName: "José Grillo",
  url: SITE_URL,
  image: `${SITE_URL}/images/Jose_G_Grillo.webp`,
  jobTitle: "AI Product Builder · AI-Native Full-Stack Engineer",
  email: "mailto:grillo.jg@gmail.com",
  description:
    "Constructor de productos digitales AI-native. Combino ingeniería full-stack, IA aplicada, automatización y experiencia real de negocio.",
  knowsAbout: [
    "AI Agents",
    "LLM Integration",
    "RAG",
    "Workflow Orchestration",
    "n8n",
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Docker",
    "Product Engineering",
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
