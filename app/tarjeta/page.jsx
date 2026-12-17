import Image from "next/image";
import { links } from "../data/links";
import { OG_IMAGE } from "../data/og";

// The card defines its own openGraph and twitter blocks: Next replaces these
// nested objects per top-level key, so anything omitted would silently be
// dropped instead of inherited (that is how og:url used to point to the home).
const CARD_TITLE = "José Gregorio Grillo · Tarjeta de contacto · Tenerife";
const CARD_DESCRIPTION =
  "Tarjeta de contacto de José Gregorio Grillo: QR, WhatsApp, teléfono, correo, web, reseñas de Google y proyectos.";

export const metadata = {
  title: CARD_TITLE,
  description: CARD_DESCRIPTION,
  alternates: {
    canonical: "/tarjeta",
  },
  openGraph: {
    type: "profile",
    url: "/tarjeta",
    siteName: "José Gregorio Grillo",
    title: CARD_TITLE,
    description: CARD_DESCRIPTION,
    locale: "es_ES",
    firstName: "José Gregorio",
    lastName: "Grillo",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@grillojg",
    creator: "@grillojg",
    title: CARD_TITLE,
    description: CARD_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const externalLinkProps = {
  target: "_blank",
  rel: "noopener",
};

const googleLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
};

const buttonBase =
  "flex min-h-[56px] items-center justify-center rounded-lg px-5 text-center font-bold";
const outlineButton = `${buttonBase} border-2 border-tinta`;

export default function ContactCard() {
  return (
    <div className="mx-auto max-w-[480px] px-5 pb-10 pt-7">
      <p className="text-[18px] font-bold uppercase tracking-[0.06em] text-texto-suave">
        Mi tarjeta
      </p>

      <div className="mb-2 mt-4 flex items-center gap-4">
        <Image
          src="/images/foto-jose-oval.webp"
          alt="José Gregorio Grillo"
          width={910}
          height={1088}
          sizes="92px"
          className="h-auto w-[92px] flex-none object-contain"
        />
        <div>
          <h1 className="font-display text-[34px] font-semibold leading-[1.1]">
            José Gregorio Grillo
          </h1>
          <p className="text-[20px] text-texto">
            Herramientas digitales para negocios · Tenerife
          </p>
        </div>
      </div>

      <section
        id="qr"
        aria-labelledby="qr-title"
        className="mt-5 flex scroll-mt-4 flex-col items-center gap-3 py-2"
      >
        <h2
          id="qr-title"
          className="text-center font-display text-[28px] font-semibold leading-[1.15]"
        >
          Escanéalo y guarda mi contacto
        </h2>
        <Image
          src={links.assets.qrCard}
          alt="Código QR que abre josegrillo.vercel.app/tarjeta"
          width={370}
          height={370}
          unoptimized
          sizes="(max-width: 480px) calc(100vw - 40px), 320px"
          className="h-auto w-full max-w-[320px]"
        />
        <a
          href={links.navigation.site}
          {...externalLinkProps}
          className="flex min-h-[48px] items-center text-[22px] font-bold underline underline-offset-4"
        >
          josegrillo.vercel.app
        </a>
      </section>

      <section aria-label="Contacto" className="mt-6 flex flex-col gap-3">
        <a
          href={links.contact.whatsappCard}
          {...externalLinkProps}
          className={`${buttonBase} bg-tinta text-papel`}
        >
          Escríbeme por WhatsApp
        </a>
        <a href={links.contact.phoneHref} className={outlineButton}>
          Llámame · {links.contact.phoneDisplay}
        </a>
        <a href={links.contact.emailHref} className={outlineButton}>
          Escríbeme por correo
        </a>
        <a
          href={links.contact.vcf}
          download
          className={`${buttonBase} bg-ocre text-tinta`}
        >
          Guardar contacto
        </a>
        <p className="text-[19px] leading-[1.4] text-texto">
          Toca "Guardar contacto" y quedo en tu agenda con teléfono, correo y
          web.
        </p>
        <div className="border-t border-linea pt-4 text-center text-[19px] leading-[1.5] text-texto">
          <a
            href={links.contact.phoneHref}
            className="block min-h-[44px] font-bold leading-[44px] underline underline-offset-4"
          >
            {links.contact.phoneDisplay}
          </a>
          <a
            href={links.contact.emailHref}
            className="block min-h-[44px] font-bold leading-[44px] underline underline-offset-4"
          >
            grilotenerife@gmail.com
          </a>
          <div>Tenerife · presencial o a distancia</div>
        </div>
      </section>

      <section aria-label="Google" className="mt-6 flex flex-col gap-3">
        <h2 className="text-[18px] font-bold uppercase tracking-[0.06em] text-texto-suave">
          Google
        </h2>
        <a href={links.google.ficha} {...googleLinkProps} className={outlineButton}>
          Ver en Google
        </a>
        <a
          href={links.google.resena}
          {...googleLinkProps}
          className={`${buttonBase} bg-ocre text-tinta`}
        >
          Déjame una reseña en Google
        </a>
      </section>

      <section aria-label="Más de mí" className="mt-7 flex flex-col gap-3">
        <h2 className="mb-0 mt-7 text-[18px] font-bold uppercase tracking-[0.06em] text-texto-suave">
          Más de mí
        </h2>
        <a
          href={links.navigation.site}
          {...externalLinkProps}
          className={outlineButton}
        >
          Ver mi web completa
        </a>
        <a href={links.contact.cv} download className={outlineButton}>
          Descargar mi CV
        </a>
      </section>

      <section aria-label="Mis trabajos" className="mt-7 flex flex-col gap-3">
        <h2 className="mb-0 mt-7 text-[18px] font-bold uppercase tracking-[0.06em] text-texto-suave">
          Mis trabajos
        </h2>
        <a
          href={links.products.vyvocDemo}
          {...externalLinkProps}
          className={outlineButton}
        >
          VYVOC · demo
        </a>
        <a
          href={links.products.vyvocTikTok}
          {...externalLinkProps}
          className={outlineButton}
        >
          VYVOC · canal de TikTok
        </a>
        <a
          href={links.products.botgriloYoutube}
          {...externalLinkProps}
          className={outlineButton}
        >
          botgrilo · canal de YouTube
        </a>
        <a
          href={links.products.diagnostaVideo}
          {...externalLinkProps}
          className={outlineButton}
        >
          DIAGNOSTA · video del hackathon
        </a>
      </section>

      <div className="mt-8 border-t border-linea pt-6">
        <button
          type="button"
          disabled
          className="flex min-h-[56px] w-full cursor-not-allowed items-center justify-center rounded-lg border-2 border-dashed border-boton-borde bg-boton-apagado px-4 text-center text-[22px] font-bold text-texto-suave"
        >
          Mostrar QR de botgrilo
        </button>
        <p className="mt-2 text-[18px] text-texto-suave">
          Activo cuando exista la demo de botgrilo.
        </p>
      </div>
    </div>
  );
}
