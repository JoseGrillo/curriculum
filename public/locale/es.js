import { TbBrandNextjs } from 'react-icons/tb';
import { DiReact, DiNodejs, DiGithubFull } from 'react-icons/di';
import {
  SiTailwindcss,
  SiTypescript,
  SiMongodb,
  SiPrisma,
} from 'react-icons/si';

export default {
  aboutMe: {
    title: "Quién soy",
    body: [
      "Construyo productos digitales a partir de problemas reales de negocio. Combino desarrollo Full-Stack, IA aplicada, automatización y pensamiento de producto para convertir ideas ambiguas en soluciones funcionales.",
      "Trabajo con IA como multiplicador de ingeniería: arquitectura, desarrollo, debugging, validación, automatización y despliegue. Pero la responsabilidad sobre las decisiones técnicas y el producto final sigue siendo mía.",
      "Actualmente construyo VYVOC, una plataforma hiperlocal que conecta personas que buscan algo con negocios y personas que lo ofrecen.",
    ],
  },

  personalData: {
    id: "es",
    name: "Jose Grillo",
    role: "AI Product Builder · AI-Native Full-Stack Engineer",

    education: [
      "Técnico en Informática, Univ. Tecnológica del Centro (1988-1990)",
      "Abogado, Universidad Bolivariana de Venezuela (2005-2010)",
    ],

    availability: "Remoto · LATAM / USA",

    contactLinks: {
      email: "mailto:grillo.jg@gmail.com",
      linkedin: "https://www.linkedin.com/in/jose-grillo-68b31b38/",
      github: "https://github.com/JoseGrillo",
      twitter: "https://twitter.com/grillojg",
      whatsapp: "https://wa.me/584121091522",
    },

    sidebar: {
      contact: "Contacto",
      availability: "Disponibilidad",
      education: "Formación",
      downloadCv: "Descargar CV",
      language: "Idioma",
      expand: "Abrir panel",
      collapse: "Cerrar panel",
    },
  },

  professionalData: {
    title: "Experiencia profesional",

    experiences: [
      {
        role: "Constructor de Productos Digitales e IA. (Actualidad)",
        description:
          "Desarrollo productos digitales orientados a resolver problemas reales de negocio. Combino arquitectura Full-Stack, IA generativa, agentes, automatización, bases de datos e infraestructura para llevar ideas desde el concepto hasta productos funcionales desplegados en producción o beta.",
        current: true,
      },

      {
        role: "Asesor Inmobiliario Independiente. (2016-Present)",
        description:
          "Gestión independiente de operaciones inmobiliarias de compra, venta y alquiler. Desarrollo de estrategias comerciales, negociación, captación de clientes y comunicación directa, combinando experiencia de negocio con herramientas digitales para mejorar la exposición y gestión de oportunidades.",
        current: true,
      },

      {
        role: "Gerente y dueño, Inversiones Ferrecricket C.A. (2009-2015)",
        description:
          "Dirección integral de una empresa de ferretería, incluyendo gestión de personal, inventario, compras, ventas, marketing, atención al cliente, presupuestos y control financiero. Esta experiencia me dio una visión práctica de cómo funcionan los negocios y de los problemas que la tecnología debe resolver.",
        current: false,
      },

      {
        role: "Gerente, Stop Ferretero C.A. (2006-2009)",
        description:
          "Gestión de operaciones comerciales, inventario, ventas, atención al cliente, costos y flujo de caja. Responsable de estrategias para aumentar ventas y mejorar la operación del negocio.",
        current: false,
      },

      {
        role: "Gerente y dueño, Transporte El Grillo C.A. (1993-2006)",
        description:
          "Dirección de una empresa de transporte dedicada a servicios para subcontratistas de PDVSA. Gestión de personal, operaciones, clientes, presupuestos y control financiero.",
        current: false,
      },
    ],
  },

  proyectos: {
    title: "Proyectos destacados",

    featuredLabels: {
      vyvoc: {
        status: "Producto actual",
        type: "AI-Native",
        category: "Plataforma hiperlocal",
        buildingNow: "Construyendo ahora",
        action: "Probar la beta",
        website: "Sitio web",
        code: "Código",
      },

      diagnosta: {
        type: "Ingeniería de IA",
        hackathon: "Hackathon CubePath 2026",
        demo: "Ver video",
        code: "Código",
        issue: "Hackathon",
      },

      selected: {
        title: "Trabajo anterior",
        description:
          "Proyectos previos a mi etapa AI-native. Se conservan como historial.",
        toggle: "Ver trabajo anterior",
        demo: "Demo",
        code: "Código",
      },
    },

    proyecto: [
      {
        id: "world-vyvoc",
        imgUrl: "/images/vyvoc.webp",
        title: "VYVOC — Plataforma Hiperlocal con IA",
        descripcion:
          "Producto propio actualmente en beta. VYVOC es una plataforma hiperlocal que conecta personas que buscan productos o servicios con negocios y personas que los ofrecen. Construido de extremo a extremo: arquitectura de producto, UX, búsqueda hiperlocal, descubrimiento geográfico, autenticación, negocios, productos, clasificados, automatizaciones e infraestructura. Stack: Next.js, React, TypeScript, PostgreSQL, Docker, n8n, Cloudflare y VPS.",
        codigo: "",
        fuente: "https://vyvoc.com/",
        activo: true,
      },

      {
        id: "world-diagnosta",
        imgUrl: "/images/diagnosta.webp",
        title: "DIAGNOSTA — Plataforma de Diagnóstico con IA",
        descripcion:
          "Proyecto desarrollado para CubePath Hackathon 2026. Sistema de diagnóstico forense para APIs que utiliza una arquitectura de IA escalonada con Gemini Flash y Llama 3 70B vía Groq. n8n funciona como motor autónomo de monitoreo y automatización. Desplegado en VPS con Coolify y CI/CD.",
        codigo: "https://github.com/botGrilo/diagnosta",
        fuente: "https://youtu.be/sXx-ZUWwUrQ",
        activo: true,
      },

      {
        id: "world-colibric",
        imgUrl: "/images/colibric.webp",
        title: "Colibric",
        descripcion:
          "Side project orientado a comparar precios de productos básicos en supermercados locales y ayudar a los consumidores a encontrar mejores oportunidades de compra. Conceptualmente conecta oferta, demanda y comercios locales.",
        codigo: "",
        fuente: "https://colibric.es/",
        activo: false,
      },

      {
        id: "world-trello",
        imgUrl: "/images/trello.webp",
        title: "Trello Clone",
        descripcion:
          "Clon funcional de Trello desarrollado con Next.js, React, MongoDB, Prisma, Stripe y Tailwind CSS. Incluye organizaciones, tableros, listas, tarjetas, actividad, roles y suscripciones.",
        codigo: "",
        fuente: "https://next13-trello-mu.vercel.app",
        activo: false,
      },

      {
        id: "world-airbnb",
        imgUrl: "/images/reser-inmueble.webp",
        title: "Clon de Airbnb",
        descripcion:
          "Aplicación de reservas desarrollada desde cero con Next.js, React, MongoDB y Tailwind CSS. Proyecto utilizado para profundizar en arquitectura Full-Stack, gestión de datos y experiencia de usuario.",
        codigo: "https://github.com/JoseGrillo/09.-airbnb-video",
        fuente: "https://reser-inmueble.vercel.app/",
        activo: true,
      },

      {
        id: "world-landing",
        imgUrl: "/images/landing-tailwind.webp",
        title: "Landing Page",
        descripcion:
          "Proyecto Full-Stack desarrollado con React, Next.js y Tailwind CSS, incluyendo diseño responsive y funcionalidad para contacto.",
        codigo: "https://github.com/JoseGrillo/03-landing_tailwind_next",
        fuente: "https://03-landing-tailwind-next.vercel.app/",
        activo: true,
      },

      {
        id: "world-inmobiliaria",
        imgUrl: "/images/casas-maturin.webp",
        title: "Plataforma Inmobiliaria",
        descripcion:
          "Proyecto propio para presentar propiedades inmobiliarias y generar oportunidades comerciales mediante presencia digital y contenido orientado a clientes reales.",
        codigo: "",
        fuente: "https://casas-maturin.blogspot.com/",
        activo: false,
      },

      {
        id: "world-law",
        imgUrl: "/images/landing-01.webp",
        title: "Landing Page — Bufete de Abogados",
        descripcion:
          "Diseño y desarrollo de una página web orientada a comunicación con clientes y presentación profesional de servicios utilizando React, Next.js y Tailwind CSS.",
        codigo: "",
        fuente: "https://landing-01.vercel.app/",
        activo: false,
      },

      {
        id: "world-books",
        imgUrl: "/images/librosdecostura.webp",
        title: "Libros de Costura",
        descripcion:
          "Proyecto familiar que combinó desarrollo web, marketing digital, diseño gráfico y edición de publicaciones impresas y digitales.",
        codigo: "",
        fuente: "https://librosdecostura.blogspot.com/p/coser.html",
        activo: false,
      },

      {
        id: "world-curriculum",
        imgUrl: "/images/curriculum.webp",
        title: "Este Curriculum",
        descripcion:
          "CV web desarrollado con React, Next.js, Tailwind CSS y Zustand, incluyendo soporte bilingüe español/inglés.",
        codigo: "",
        fuente: "",
        activo: false,
      },

      {
        id: "world-camping",
        imgUrl: "/images/Hilink.webp",
        title: "Zona de Acampada",
        descripcion:
          "Interfaz web responsive orientada a explorar campamentos, destinos y guías de viaje.",
        codigo: "",
        fuente: "https://hilink-ten.vercel.app/",
        activo: false,
      },
    ],
  },

  skills: {
    title: "Especialidades Técnicas",

    ai: [
      { icon: "🤖", text: "AI Agents & Orchestration" },
      { icon: "🧠", text: "LLM Integration — OpenAI, Gemini, Llama" },
      { icon: "⚡", text: "Prompt Engineering & RAG" },
      { icon: "🔗", text: "AI Workflows & Automation" },
      { icon: "🔧", text: "AI-Native Development" },
    ],

    fullstack: [
      { icon: <TbBrandNextjs />, text: "Next.js / App Router" },
      { icon: <DiReact />, text: "React" },
      { icon: <SiTypescript />, text: "TypeScript" },
      { icon: <DiNodejs size="1.7rem" />, text: "Node.js" },
      { icon: <SiPrisma />, text: "Prisma / Drizzle" },
      { icon: <SiTailwindcss />, text: "Tailwind CSS" },
      { icon: <SiMongodb />, text: "PostgreSQL / MongoDB" },
      { icon: <DiGithubFull size="1.7rem" />, text: "Git / CI-CD" },
    ],

    strategy: [
      { icon: "🎯", text: "Product Thinking" },
      { icon: "💼", text: "Business & Operations" },
      { icon: "🏗️", text: "Solution Architecture" },
      { icon: "🚀", text: "End-to-End Product Delivery" },
    ],
  },

  miSeo: {
    title: "Calidad y rendimiento web",
    body: [
      "Me interesa construir productos que no solo funcionen, sino que sean rápidos, claros, mantenibles y útiles para las personas que los utilizan.",
    ],
  },
};
