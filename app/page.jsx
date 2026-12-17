import Image from "next/image";
import { links } from "./data/links";

const externalLinkProps = {
  target: "_blank",
  rel: "noopener",
};

const navigationItems = [
  { label: "Para tu negocio", href: links.navigation.business },
  { label: "Productos", href: links.navigation.products },
  { label: "Trayectoria", href: links.navigation.trajectory },
  { label: "Contacto", href: links.navigation.contact },
];

const businessItems = [
  {
    number: "1",
    title: "Reservas por WhatsApp y Telegram",
    description:
      "El cliente elige servicio, día y hora, y el bot confirma. Si no puede resolver, avisa a una persona con todo el contexto. Prototipo hecho para un salón de belleza.",
  },
  {
    number: "2",
    title: "Pedidos por QR en la mesa",
    description:
      "Cada comensal pide desde su móvil y la cocina recibe la comanda ordenada. Prototipo.",
  },
  {
    number: "3",
    title: "Automatización con IA",
    description:
      "Las tareas que se repiten cada día, resueltas con flujos automáticos que tú controlas.",
  },
  {
    number: "4",
    title: "Páginas web",
    description:
      "Una web clara y rápida para tu negocio, como la que estás viendo.",
  },
];

const timelineItems = [
  {
    period: "Hoy · Tenerife",
    description: "Constructor de productos digitales con IA",
  },
  {
    period: "2016 a 2026",
    description: "Asesor inmobiliario independiente en Venezuela",
  },
  {
    period: "2009 a 2015",
    description: "Gerente y propietario, Inversiones Ferrecricket C.A.",
  },
  {
    period: "2006 a 2009",
    description: "Gerente, Stop Ferretero C.A.",
  },
  {
    period: "1993 a 2006",
    description:
      "Gerente y propietario, Transporte El Grillo C.A., subcontratista de PDVSA",
  },
];

const workItems = [
  { label: "Automatización", value: "n8n" },
  { label: "Base de datos", value: "PostgreSQL" },
  { label: "Código", value: "Next.js, React, TypeScript" },
  { label: "Servidores", value: "Docker, Cloudflare" },
  {
    label: "IA",
    value: "Gemini, Llama y OpenAI; agentes y flujos automáticos",
  },
];

const earlyProjectContent = {
  colibric: {
    name: "Colibric",
    description:
      "Compara precios de productos básicos entre supermercados locales.",
  },
  "real-estate": {
    name: "Plataforma inmobiliaria",
    description: "Proyecto personal para mostrar propiedades.",
  },
  "airbnb-clone": {
    name: "Clon de Airbnb",
    description: "Reservas de inmuebles, con Next.js, React y MongoDB.",
  },
  "trello-clone": {
    name: "Clon de Trello",
    description: "Tableros de tareas, con Next.js, MongoDB, Prisma y Stripe.",
  },
  "landing-page": {
    name: "Landing page",
    description: "Página de presentación con React, Next.js y Tailwind.",
  },
  "law-firm-landing": {
    name: "Landing para despacho de abogados",
    description: "Página de presentación con React, Next.js y Tailwind.",
  },
  "camping-platform": {
    name: "Plataforma de camping",
    description: "Interfaz adaptable a móvil para destinos y guías de camping.",
  },
  "sewing-books": {
    name: "Libros de costura",
    description: "Proyecto familiar: web, marketing, diseño y edición.",
  },
};

const socialItems = [
  { label: "LinkedIn", href: links.social.linkedin },
  { label: "GitHub", href: links.social.github },
  { label: "X", href: links.social.x },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-linea bg-papel lg:static">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 lg:px-10 lg:py-5">
          <div className="font-display text-[24px] font-semibold lg:text-[28px]">
            José Gregorio Grillo
          </div>

          <nav
            aria-label="Navegación principal"
            className="hidden flex-wrap gap-[26px] text-[20px] lg:flex"
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[48px] items-center text-texto-suave"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={links.contact.cv}
              download
              className="hidden min-h-[48px] items-center rounded-lg border-2 border-tinta px-5 text-[19px] font-bold lg:inline-flex"
            >
              Descargar CV
            </a>
            <a
              href={links.navigation.cardQr}
              className="inline-flex min-h-[48px] items-center rounded-lg bg-tinta px-[18px] text-[18px] font-bold text-papel lg:hidden"
            >
              Mi QR
            </a>
            <a
              href={links.navigation.card}
              className="hidden min-h-[48px] items-center rounded-lg bg-tinta px-5 text-[19px] font-bold text-papel lg:inline-flex"
            >
              Mi tarjeta
            </a>
          </div>
        </div>
      </header>

      <section
        aria-labelledby="hero-title"
        className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 pb-5 pt-7 lg:flex-row lg:items-center lg:gap-14 lg:px-10 lg:pb-8 lg:pt-16"
      >
        <div className="min-w-0 flex-1">
          <p className="text-[18px] font-bold uppercase tracking-[0.04em] text-texto-suave lg:text-[20px]">
            Tenerife · disponible ahora · presencial o remoto
          </p>
          <h1
            id="hero-title"
            className="mb-6 mt-3.5 font-display text-[40px] font-semibold leading-[1.08] lg:mb-6 lg:mt-5 lg:text-[64px] lg:leading-[1.06]"
          >
            Webs, tarjetas QR y automatización para negocios en Tenerife.
          </h1>
          <p className="mb-6 max-w-[600px] text-[22px] text-texto lg:mb-8 lg:text-[24px]">
            Fui dueño y también empleado: conozco un negocio desde los dos lados
            del mostrador. Dirigí ferreterías y una empresa de transporte durante
            20 años. Hoy construyo el software que me hubiera gustado tener y,
            cuando no existe lo que hace falta, lo creo yo: así nació VYVOC.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <a
              href={links.contact.whatsapp}
              {...externalLinkProps}
              className="inline-flex min-h-[60px] items-center justify-center rounded-lg bg-ocre px-7 text-center text-[22px] font-bold text-tinta"
            >
              Escríbeme por WhatsApp
            </a>
            <a
              href={links.navigation.cardQr}
              className="inline-flex min-h-[56px] items-center justify-center rounded-lg border-2 border-tinta px-5 text-center text-[20px] font-bold sm:min-h-[48px] sm:w-auto sm:rounded-none sm:border-0 sm:px-0 sm:underline sm:underline-offset-4"
            >
              Mostrar mi QR
            </a>
          </div>
        </div>

        <div className="mx-auto w-[84%] min-w-0 lg:mx-0 lg:w-[380px] lg:flex-none">
          <Image
            src="/images/foto-jose-oval.webp"
            alt="José Gregorio Grillo"
            width={910}
            height={1088}
            priority
            sizes="(max-width: 1023px) 84vw, 380px"
            className="h-auto w-full object-contain"
          />
          <p className="mt-2 text-center text-[19px] text-texto-suave">
            José Gregorio Grillo, Icod de los Vinos
          </p>
        </div>
      </section>

      <section
        aria-label="Dos caminos"
        className="mx-auto grid max-w-[1200px] gap-3.5 px-5 pb-10 pt-2 lg:grid-cols-2 lg:gap-6 lg:px-10 lg:pb-[72px] lg:pt-4"
      >
        <a
          href={links.navigation.business}
          className="flex min-h-[104px] flex-col justify-center gap-1 rounded-lg bg-tinta px-[22px] py-5 text-papel lg:min-h-[150px] lg:gap-1.5 lg:px-8 lg:py-7"
        >
          <span className="font-display text-[30px] font-semibold leading-[1.15] lg:text-[34px]">
            ¿Tienes un negocio? Esto te puede interesar
          </span>
          <span className="text-[19px] lg:text-[20px]">
            Reservas, pedidos por QR, automatización, páginas web y mucho más.
            Míralo aquí ↓
          </span>
        </a>
        <a
          href={links.navigation.trajectory}
          className="flex min-h-[104px] flex-col justify-center gap-1 rounded-lg border-2 border-tinta px-[22px] py-5 lg:min-h-[150px] lg:gap-1.5 lg:px-8 lg:py-7"
        >
          <span className="font-display text-[30px] font-semibold leading-[1.15] lg:text-[34px]">
            ¿Quieres contratarme? Mira lo que traigo
          </span>
          <span className="text-[19px] lg:text-[20px]">
            Dueño, gerente y constructor de productos digitales. Mira mi
            trayectoria y mi CV ↓
          </span>
        </a>
      </section>

      <section id="hago" aria-labelledby="hago-title" className="border-t border-linea">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-11 lg:grid-cols-[1fr_2fr] lg:gap-14 lg:px-10 lg:py-[72px]">
          <div>
            <h2
              id="hago-title"
              className="mb-3 font-display text-[36px] font-semibold leading-[1.1] lg:mb-4 lg:text-[44px]"
            >
              Para tu negocio
            </h2>
            <p className="max-w-[400px] text-texto">
              Lo que puedo construir para tu negocio. Los bots de hoy son
              prototipos que te enseño en vivo: tú me cuentas cómo trabajas.
            </p>
            <a
              href={links.navigation.cardQr}
              aria-label="Mi tarjeta: escanea el código QR o toca aquí"
              className="mt-8 hidden max-w-[320px] flex-col items-center gap-3 rounded-lg border-2 border-tinta px-5 py-6 text-center lg:flex"
            >
              <span className="font-display text-[28px] font-semibold leading-[1.1]">
                Mi tarjeta
              </span>
              <span className="block w-[200px] py-2">
                <Image
                  src={links.assets.qrCard}
                  alt="Código QR que abre josegrillo.vercel.app/tarjeta"
                  width={200}
                  height={200}
                  unoptimized
                  sizes="200px"
                  className="h-auto w-full"
                />
              </span>
              <span className="text-[19px] leading-[1.35]">
                Escanéala con tu móvil o toca aquí.
              </span>
            </a>
          </div>
          <div>
            {businessItems.map((item, index) => (
              <div
                key={item.number}
                className={`flex gap-4 py-[22px] lg:gap-6 lg:py-7 ${
                  index === 0 ? "pt-0" : ""
                } ${index < businessItems.length - 1 ? "border-b border-linea" : "pb-0"}`}
              >
                <div className="min-w-7 font-display text-[36px] font-semibold text-ocre-oscuro lg:min-w-12 lg:text-[44px]">
                  {item.number}
                </div>
                <div>
                  <h3 className="text-[24px] font-bold lg:text-[26px]">
                    {item.title}
                  </h3>
                  <p className="text-texto">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="productos"
        aria-labelledby="productos-title"
        className="border-t border-linea"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-11 lg:px-10 lg:py-[72px]">
          <h2
            id="productos-title"
            className="mb-6 font-display text-[36px] font-semibold leading-[1.1] lg:mb-8 lg:text-[44px]"
          >
            Productos propios
          </h2>

          <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
            <article className="flex flex-col gap-4 self-start rounded-lg bg-tinta p-6 text-papel lg:gap-[18px] lg:p-9">
              <div>
                <p className="text-[18px] font-bold uppercase tracking-[0.06em] text-ocre">
                  En pruebas
                </p>
                <h3 className="font-display text-[44px] font-semibold leading-[1.1] lg:text-[56px]">
                  VYVOC
                </h3>
              </div>
              <p className="max-w-[600px]">
                Plataforma hiperlocal con IA que conecta a quien busca con
                negocios y particulares. Es el producto más avanzado: ya se puede
                recorrer.
              </p>
              {/* TODO: Add the real VYVOC screenshot when Goyo provides it. */}
              <p className="text-[19px] text-linea">
                Hecho con Next.js, PostgreSQL, Docker, n8n y Cloudflare.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={links.products.vyvocDemo}
                  {...externalLinkProps}
                  className="inline-flex min-h-[56px] items-center justify-center rounded-lg bg-ocre px-6 text-center text-[20px] font-bold text-tinta lg:min-h-[52px]"
                >
                  Ver la demo
                </a>
                <a
                  href={links.products.vyvocTikTok}
                  {...externalLinkProps}
                  className="inline-flex min-h-[56px] items-center justify-center rounded-lg border-2 border-papel px-6 text-center text-[20px] font-bold lg:min-h-[52px]"
                >
                  Ver el canal en TikTok
                </a>
              </div>
              <p className="text-[18px] text-linea">
                Entorno de pruebas, con negocios de Maturín (Venezuela).
              </p>
            </article>

            <div className="flex flex-col gap-6">
              <article className="flex flex-1 flex-col gap-3 rounded-lg border-2 border-tinta p-5 lg:p-7">
                <div className="flex items-center gap-4">
                  <Image
                    src="/images/mascota-botgrilo.webp"
                    alt="Mascota de BotGrilo"
                    width={280}
                    height={300}
                    sizes="64px"
                    className="h-16 w-16 flex-none rounded-full border border-linea bg-white object-cover"
                  />
                  <div>
                    <p className="text-[18px] font-bold uppercase tracking-[0.06em] text-ocre-oscuro">
                      Prototipo
                    </p>
                    <h3 className="font-display text-[32px] font-semibold leading-[1.1] lg:text-[36px]">
                      botgrilo
                    </h3>
                  </div>
                </div>
                <p className="text-texto">
                  Pedidos por QR para negocios con servicio de mesa. La cocina
                  recibe el pedido al instante, con número y hora.
                </p>
                <button
                  type="button"
                  disabled
                  className="min-h-[56px] cursor-not-allowed rounded-lg border-2 border-dashed border-boton-borde bg-boton-apagado px-4 text-center text-[19px] font-bold text-texto-suave lg:min-h-[52px] lg:text-left"
                >
                  Probar el prototipo · próximamente
                </button>
                <a
                  href={links.products.botgriloYoutube}
                  {...externalLinkProps}
                  className="inline-flex min-h-[48px] items-center text-[20px] font-bold underline underline-offset-4"
                >
                  Ver videos en YouTube →
                </a>
              </article>

              <article className="flex flex-1 flex-col gap-2 rounded-lg border-2 border-tinta p-5 lg:p-7">
                <p className="text-[18px] font-bold uppercase tracking-[0.06em] text-ocre-oscuro">
                  Hackathon CubePath 2026
                </p>
                <h3 className="font-display text-[32px] font-semibold leading-[1.1] lg:text-[36px]">
                  DIAGNOSTA
                </h3>
                <p className="text-texto">
                  Diagnóstico de APIs con IA. Usa Gemini, Llama (con Groq) y
                  n8n. Código privado, con demo en video.
                </p>
                <a
                  href={links.products.diagnostaVideo}
                  {...externalLinkProps}
                  className="inline-flex min-h-[48px] items-center text-[20px] font-bold underline underline-offset-4"
                >
                  Ver el video →
                </a>
                <a
                  href={links.products.diagnostaHackathon}
                  {...externalLinkProps}
                  className="inline-flex min-h-[48px] items-center text-[20px] font-bold underline underline-offset-4"
                >
                  Ver la entrada del hackathon →
                </a>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section
        id="trayectoria"
        aria-labelledby="trayectoria-title"
        className="bg-tinta text-papel"
      >
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 pb-10 pt-11 lg:grid-cols-[1fr_2fr] lg:gap-14 lg:px-10 lg:pb-10 lg:pt-[72px]">
          <div>
            <h2
              id="trayectoria-title"
              className="mb-3.5 font-display text-[36px] font-semibold leading-[1.1] lg:mb-4 lg:text-[44px]"
            >
              Mi trayectoria
            </h2>
            <p className="mb-6 text-linea lg:mb-7">
              20 años dirigiendo negocios. Entiendo la operación de un negocio
              antes de escribir una línea de código.
            </p>
            <a
              href={links.contact.cv}
              download
              className="inline-flex min-h-[56px] items-center justify-center rounded-lg bg-ocre px-7 text-[20px] font-bold text-tinta"
            >
              Descargar CV
            </a>
          </div>
          <div>
            {timelineItems.map((item, index) => (
              <div
                key={item.period}
                className={`py-3.5 md:grid md:grid-cols-[160px_1fr] md:gap-6 lg:py-4 ${
                  index < timelineItems.length - 1
                    ? "border-b border-linea-oscura"
                    : ""
                }`}
              >
                <div className="font-bold text-ocre">{item.period}</div>
                <div>{item.description}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 pb-11 lg:grid-cols-[3fr_2fr] lg:gap-12 lg:px-10 lg:pb-[72px]">
          <div>
            <h3 className="mb-3 font-display text-[32px] font-semibold">
              Con qué trabajo
            </h3>
            {workItems.map((item, index) => (
              <div
                key={item.label}
                className={`py-3 md:grid md:grid-cols-[160px_1fr] md:gap-6 ${
                  index < workItems.length - 1
                    ? "border-b border-linea-oscura"
                    : ""
                }`}
              >
                <div className="font-bold text-ocre">{item.label}</div>
                <div>{item.value}</div>
              </div>
            ))}
          </div>
          <div>
            <h3 className="mb-4 font-display text-[32px] font-semibold">
              Cómo trabajo
            </h3>
            <p className="text-linea">
              Entender → diseñar → construir → automatizar → validar → desplegar.
            </p>
          </div>
        </div>
      </section>

      <section id="empece" aria-labelledby="empece-title" className="border-t border-linea">
        <div className="mx-auto max-w-[1200px] px-5 py-11 lg:px-10 lg:py-[72px]">
          <h2
            id="empece-title"
            className="mb-3 font-display text-[36px] font-semibold leading-[1.1] lg:text-[44px]"
          >
            Cómo empecé
          </h2>
          <p className="mb-8 max-w-[720px] text-texto">
            Mis primeros proyectos, de antes de trabajar con IA.
          </p>
          <div className="grid lg:grid-cols-2 lg:gap-x-14">
            {links.earlyProjects.map((project) => {
              const content = earlyProjectContent[project.id];

              return (
                <article key={project.id} className="border-t border-linea py-5">
                  <h3 className="text-[26px] font-bold">{content.name}</h3>
                  <p className="text-texto">{content.description}</p>
                  {project.available !== false && (
                    <a
                      href={project.url}
                      {...externalLinkProps}
                      className="inline-flex min-h-[48px] items-center text-[20px] font-bold underline underline-offset-4"
                    >
                      Abrir →
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="contacto"
        aria-labelledby="contacto-title"
        className="border-t border-linea"
      >
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 pb-8 pt-11 lg:grid-cols-2 lg:gap-14 lg:px-10 lg:pt-[72px]">
          <div>
            <h2
              id="contacto-title"
              className="mb-4 font-display text-[36px] font-semibold leading-[1.1] lg:text-[44px]"
            >
              Hablemos
            </h2>
            <p className="text-texto">
              Cuéntame cómo funciona tu negocio y vemos qué se puede automatizar.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={links.contact.whatsapp}
              {...externalLinkProps}
              className="inline-flex min-h-[60px] items-center justify-center rounded-lg bg-ocre px-5 text-center text-[22px] font-bold text-tinta lg:px-7"
            >
              WhatsApp · {links.contact.phoneDisplay}
            </a>
            <a
              href={links.contact.phoneHref}
              className="inline-flex min-h-[60px] items-center justify-center rounded-lg border-2 border-tinta px-5 text-center text-[20px] font-bold lg:px-7"
            >
              Llamar · {links.contact.phoneDisplay}
            </a>
            <a
              href={links.contact.emailHref}
              className="inline-flex min-h-[60px] items-center justify-center rounded-lg border-2 border-tinta px-5 text-center text-[20px] font-bold lg:px-7"
            >
              grilotenerife@gmail.com
            </a>
            <p className="text-[19px] text-texto">
              Tenerife · presencial o a distancia
            </p>
          </div>
        </div>
        <nav
          aria-label="Redes sociales"
          className="mx-auto flex max-w-[1200px] flex-wrap gap-x-6 gap-y-2 px-5 pb-8 text-[18px] lg:px-10"
        >
          {socialItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              {...externalLinkProps}
              className="inline-flex min-h-[48px] items-center font-bold text-texto-suave underline underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </section>

      <footer className="border-t border-linea">
        <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-6 text-[18px] text-texto-suave lg:px-10">
          <p>José Gregorio Grillo · Icod de los Vinos, Tenerife · 2026</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={links.google.ficha}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border-2 border-tinta px-5 text-center text-[18px] font-bold text-tinta"
            >
              Ver en Google
            </a>
            <a
              href={links.google.resena}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-ocre px-5 text-center text-[18px] font-bold text-tinta"
            >
              Déjame una reseña en Google
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
