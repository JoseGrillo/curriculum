import { TbBrandNextjs } from 'react-icons/tb';
import { DiReact, DiNodejs, DiGithubFull } from 'react-icons/di';
import { SiTailwindcss, SiTypescript, SiMongodb, SiPrisma } from 'react-icons/si';

export default {
  aboutMe: {

    title: "Quién soy",
    body: [
      "Ingeniero Full-Stack con enfoque en la arquitectura de soluciones inteligentes. Especializado en la orquestación de flujos de trabajo con IA y la automatización de procesos críticos de negocio. Mi enfoque combina la robustez del desarrollo tradicional con la agilidad de las herramientas No-Code/Low-Code para entregar productos de alto impacto en tiempo récord.",
      "Soy un constructor autodidacta y pragmático que ha liderado negocios reales y ahora aplica esa misma mentalidad estratégica al software. No solo construyo plataformas — construyo la lógica que las hace pensar.",
    ],
  },
  personalData: {
    id: "es",//en
    name: "Jose Grillo",
    role: "AI Full-Stack Engineer | Orquestación y Automatización",
    education: [
      "Tecnico en Informatica, Univ. Tecnologica del Centro (1988-1990)",
      "Abogado, Univ.. Bolivariana de Venezuela (2005-2010)",
    ],
    contactLinks: [
      "mailto:grillo.jg@gmail.com",
      "https://twitter.com/grillojg",
      "https://wa.me/584121091522",
      "https://discord.gg/CkbQ5XUM5w"
    ],
  },
  professionalData: {
    title: "Experiencia profesional",
    experiences: [
      {
        role: "Asesor Inmobiliario Independiente. (2016-Present)",
        description:
          "Como Asesor Inmobiliario Independiente soy un profesional especializado en aconsejar, gestionar y mediar en operaciones de compra, venta o alquiler de inmuebles.Este rol requiere habilidades de comunicación, conocimiento del mercado inmobiliario, capacidad de negociación y visión estratégica para lograr objetivos de venta y satisfacer las necesidades de los clientes. Como Asesor Inmobiliario Independiente, ofrezco servicios personalizados y transparentes, garantizando la calidad en cada una de las etapas del proceso inmobiliario para lograr la satisfacción de mis clientes",
        current: true,
      },

      {
        role: "Gerente, Inversiones Ferrecricket C.A. (2009-2015)",
        description:
          "Gerente y Dueño de la ferretería Inversiones Ferrecricket C.A, con experiencia en liderar y dirigir una empresa exitosa. He desarrollado habilidades en la gestión de personal, control de inventario, estrategias de marketing y ventas, así como en la elaboración de presupuestos y reportes financieros. Mi enfoque se centra en garantizar una excelente atención al cliente, promoviendo relaciones comerciales duraderas. Disfruto de trabajar en equipo y estoy comprometido con el éxito de mi empresa y el crecimiento profesional de mi equipo de trabajo",
        current: false,
      },
      {
        role: "Gerente, Stop Ferretero C.A. (2006-2009)",
        description:
          "Gerente altamente capacitado con experiencia en liderar el equipo de trabajo para lograr los objetivos de venta y la satisfacción al cliente.He desarrollado habilidades en el manejo de inventario, experiencia en la planificación de estrategias de marketing y técnicas de ventas efectivas para aumentar la clientela y el volumen de ventas .Además, he supervisado el flujo de caja, el control de costos y la elaboración de reportes financieros en la empresa. Mi enfoque se centra en el servicio al cliente excepcional y la atención al detalle para garantizar una excelente experiencia de compra en la ferretería.Me considero un líder motivacional, capaz de gestionar y dirigir el equipo en situaciones difíciles y con capacidad de adaptación a los cambios en el mercado.",
        current: false,
      },
      {
        role: "Gerente y dueño, Transporte El Grillo C.A (1993-2006)",
        description:
          "Gerente y Dueño de una empresa de transporte altamente capacitado con experiencia en prestar servicios a subcontratistas de PDVSA. He desarrollado habilidades en el manejo del personal, el transporte de mercancías y mercaderías, así como en la elaboración de presupuestos y reportes financieros.Mi enfoque se centra en garantizar una excelente atención al cliente, promoviendo relaciones comerciales duraderas.Además, como dueño de la empresa, estoy comprometido con el crecimiento y la expansión del negocio de transporte, con la finalidad de brindar una oferta de servicios de alta calidad y competitivos dentro del mercado.Disfruto trabajar en equipo y estoy comprometido con los objetivos y metas de la empresa bajo mi liderazgo.",
        current: false,
      },
    ],
  },
  proyectos: {
    title: "Proyectos",
    proyecto: [
      {
        id: 'world-0',
        imgUrl: '/images/colibric.webp',
        title: 'Colibric',
        descripcion: "Elaboración de un side project  que permita a los usuarios comparar precios y ahorrar en sus compras de productos básicos en supermercados locales, al mismo tiempo que brinda una herramienta para que los supermercados puedan promover sus productos y ofertas de manera efectiva. Buscamos crear un círculo virtuoso que beneficie tanto a los usuarios como a los supermercados locales, impulsando de esta manera el crecimiento de ambos grupos.",
        codigo: "",
        fuente: "https://colibric.es/",
        activo: false,
      },
      {
        id: 'world-0-A',
        imgUrl: '/images/trello.webp',
        title: 'Trello',
        descripcion: "Desarrollé un clon de Trello utilizando las siguientes tecnologías: Next.js 14,  Server Actions, React, Mongodb,   Prisma, Stripe, Tailwind.  La aplicación incluye todas las características básicas de Trello, como espacios de trabajo, tableros, listas, tarjetas, registros de auditoría/actividad y roles de miembros.  Suscripción de Stripe para cada organización para desbloquear tableros ilimitados",
        codigo: "",
        fuente: "https://next13-trello-mu.vercel.app",
        activo: false,
      },
      {
        id: 'world-1',
        imgUrl: '/images/landing-tailwind.webp',
        title: 'Landing Page',
        descripcion: "Elaboración de un proyecto de Landing Page visualmente atractiva gracias a la integración del diseño de Tailwind, sino que también fue altamente funcional, ya que se permitía enviar correos electrónicos para contactar de forma fácil y segura.  Para lograr este objetivo, tuve que trabajar con varias tecnologías diferentes, incluyendo React, Tailwind, y Next.js.También utilicé mi experiencia en diseño web para asegurarme de que la página tuviera un aspecto profesional y fácil de navegar.",
        codigo: "https://github.com/JoseGrillo/03-landing_tailwind_next",
        fuente: "https://03-landing-tailwind-next.vercel.app/",
        activo: true,
      },
      {
        id: 'world-2',
        imgUrl: '/images/reser-inmueble.webp',
        title: 'Clon de Airbnb',
        descripcion: "Diseñé y creé una página web clon de AIRBNB desde cero, que ofrece una forma accesible y económica de publicar, promocionar y reservar alojamiento en línea. Implementé las tecnologías de vanguardia Next.js, React, MongoDB y Tailwind para asegurar una experiencia de usuario innovadora y a la altura de las expectativas. Soy un apasionado de la creación de soluciones únicas y eficientes que hacen posible los proyectos más ambiciosos y estoy dispuesto a enfrentar nuevos desafíos",
        codigo: "https://github.com/JoseGrillo/09.-airbnb-video",
        fuente: "https://reser-inmueble.vercel.app/",
        activo: true,
      },
      {
        id: 'world-3',
        imgUrl: '/images/landing-01.webp',
        title: 'Landing Page',
        descripcion: "En este proyecto se diseño una página web para un bufete de abogados, que permitió una comunicación efectiva con los clientes y una gestión de casos más eficiente. Utilicé tecnologías como REACT, NEXT.JS, TAILWIND para crear una plataforma que responde a las necesidades específicas del cliente. Soy capaz de trabajar en equipo y diseñar soluciones web innovadoras para cumplir con los objetivos de los clientes.",
        codigo: "",
        fuente: "https://landing-01.vercel.app/",
        activo: false,
      },
      {
        id: 'world-4',
        imgUrl: '/images/casas-maturin.webp',
        title: 'Inmobiliaria',
        descripcion: "Como corredor inmobiliario, he desarrollado un blog donde muestro las casas que promuevo para la venta y alquiler de mis clientes. Gracias a mi experiencia en marketing digital, he sido capaz de crear una plataforma que permite una exposición efectiva de las propiedades y una comunicación más cercana con los potenciales compradores y arrendatarios. Soy capaz de trabajar de manera independiente y utilizar mi conocimiento en tecnología web para atraer más clientes y cerrar más negocios",
        codigo: "",
        fuente: "https://casas-maturin.blogspot.com/",
        activo: false,
      },
      {
        id: 'world-5',
        imgUrl: '/images/librosdecostura.webp',
        title: 'Venta de Libros de Costura',
        descripcion: "Además de desarrollar un blog en Bloguer para mi madre para promocionar sus libros, también me encargué personalmente de la edición de los libros en formato impreso y digital. Toda la parte gráfica fue diseñada por mí, utilizando mis habilidades en diseño web y marketing digital para asegurarme de que el contenido de los libros estuviera presentado de manera clara y atractiva. Es por eso que estoy orgulloso de decir que no solo creé una plataforma donde mi madre pudiera presentar sus conocimientos de corte, costura y confección, sino que también diseñé y edité los libros que la hicieron llegar a un público más amplio tanto digital como físico. Esta experiencia me permitió desarrollar mi creatividad y habilidades técnicas, y espero poder aplicarlas en proyectos futuros.",
        codigo: "",
        fuente: "https://librosdecostura.blogspot.com/p/coser.html",
        activo: false,
      },
      {
        id: 'world-diagnosta',
        imgUrl: '/images/diagnosta.webp',
        title: 'DIAGNOSTA — Sistema de Inteligencia de Salud con IA',
        descripcion: "Hackathon CubePath 2026. Construí una clínica digital para APIs: en lugar de solo reportar que una API falló, DIAGNOSTA utiliza una Arquitectura de IA Escalonada (Gemini Flash + Llama 3 70B vía Groq) para generar diagnósticos forenses en lenguaje humano, explicando por qué falló y prediciendo cuándo volverá a ocurrir. Orquestado con n8n como motor autónomo de monitoreo, desplegado en un VPS Nano con Coolify para soberanía total de datos con CI/CD.",
        codigo: "https://github.com/botGrilo/diagnosta",
        fuente: "https://youtu.be/sXx-ZUWwUrQ",
        activo: true,
      },
      {
        id: 'world-6',
        imgUrl: '/images/curriculum.webp',
        title: 'Curriculum vitae',
        descripcion: "En este proyecto, tuve la oportunidad de desarrollar una página web para mostrar mi currículum  utilizando las tecnologías React, Next, Tailwind y Zustand. Una de las características más destacadas de esta página web fue la capacidad de cambiar el idioma de la página de Español a Inglés y viceversa con un solo clic.  En resumen, gracias a estas tecnologías pude crear una página web atractiva y funcional que mostraba mi currículum y ofrecía la posibilidad de cambiar de idioma, lo que me permite llegar a una audiencia más amplia y mejorar mi presencia en línea. ",
        codigo: "",
        fuente: "",
        activo: false,
      },
      {
        id: 'world-7',
        imgUrl: '/images/Hilink.webp',
        title: 'Zona de acampada',
        descripcion: "En este proyecto, procedi a la creación de una interfaz de usuario elegante que también funciona a la perfección con varias secciones como Heroe, campamentos a explorar, guia de viajes. ",
        codigo: "",
        fuente: "https://hilink-ten.vercel.app/",
        activo: false,
      },
    ],

  },
  skills: {
    title: "Especialidades Técnicas",
    ai: [
      { icon: "🤖", text: "AI Agents & Orchestration (n8n)" },
      { icon: "🧠", text: "LLM Integration (OpenAI, Gemini, Llama)" },
      { icon: "⚡", text: "Prompt Engineering & RAG" },
      { icon: "🔗", text: "LangChain & Flowise" },
      { icon: "🔧", text: "Automation Architectures" },
    ],
    fullstack: [
      { icon: <TbBrandNextjs />, text: "Next.js (App Router)" },
      { icon: <DiReact />, text: "React" },
      { icon: <SiTypescript />, text: "TypeScript" },
      { icon: <DiNodejs size="1.7rem" />, text: "Node.js & Express" },
      { icon: <SiPrisma />, text: "ORM (Prisma, Drizzle)" },
      { icon: <SiTailwindcss />, text: "Tailwind CSS" },
      { icon: <SiMongodb />, text: "Bases de Datos (MongoDB, PostgreSQL)" },
      { icon: <DiGithubFull size="1.7rem" />, text: "CI/CD & Git" },
    ],
    strategy: [
      { icon: "⚖️", text: "AI Compliance & Legal Tech (Abogado)" },
      { icon: "💼", text: "Gestión de Producto & Negocios" },
      { icon: "💬", text: "Comunicación Estratégica" },
      { icon: "🚀", text: "Metodologías Ágiles" },
    ],
  },
  miSeo: {
    title: "MEJORANDO LA CALIDAD Y RENDIMIENTO EN MI  WEB",
    body: [
      "Me enorgullece compartir los resultados de mi trabajo en SEO y optimización en el sitio web https://josegrillo.vercel.app/. Gracias a una estrategia integral y una optimización de contenido adecuada, logré mejorar significativamente el posicionamiento orgánico de la página y la experiencia del usuario. Si estás interesado en conocer más detalles sobre mis estrategias y logros en SEO, ¡no dudes en contactarme!",
    ],
  },

} 
