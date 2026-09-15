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
    title: "Who I am",
    body: [
      "I build digital products around real business problems. I combine full-stack engineering, applied AI, automation and product thinking to turn ambiguous ideas into working solutions.",
      "I use AI as an engineering multiplier across architecture, development, debugging, validation, automation and deployment. I remain responsible for the technical decisions and the final product.",
      "I am currently building VYVOC, a hyperlocal platform connecting people looking for something with businesses and individuals offering it.",
    ],
  },

  personalData: {
    id: "en",
    name: "Jose Grillo",
    role: "AI Product Builder · AI-Native Full-Stack Engineer",

    education: [
      "Computer Technician, Universidad Tecnológica del Centro (1988-1990)",
      "Lawyer, Universidad Bolivariana de Venezuela (2005-2010)",
    ],

    availability: "Remote · LATAM / USA",

    contactLinks: {
      email: "mailto:grillo.jg@gmail.com",
      linkedin: "https://www.linkedin.com/in/jose-grillo-68b31b38/",
      github: "https://github.com/JoseGrillo",
      twitter: "https://twitter.com/grillojg",
      whatsapp: "https://wa.me/584121091522",
    },

    sidebar: {
      contact: "Contact",
      availability: "Availability",
      education: "Education",
      downloadCv: "Download CV",
      language: "Language",
      expand: "Open panel",
      collapse: "Close panel",
    },
  },

  professionalData: {
    title: "Professional Experience",

    experiences: [
      {
        role: "Digital Product & AI Builder. (Present)",
        description:
          "I build digital products focused on solving real business problems. I combine full-stack architecture, generative AI, agents, automation, databases and infrastructure to take ideas from concept to functional products deployed in production or beta.",
        current: true,
      },

      {
        role: "Independent Real Estate Advisor. (2016-Present)",
        description:
          "Independent management of real estate purchase, sale and rental operations. I work across client acquisition, negotiation, commercial strategy and direct communication, combining business experience with digital tools to improve exposure and opportunity management.",
        current: true,
      },

      {
        role: "Manager & Owner, Inversiones Ferrecricket C.A. (2009-2015)",
        description:
          "Led a hardware retail business, managing personnel, inventory, purchasing, sales, marketing, customer service, budgeting and financial control. This experience gave me a practical understanding of how businesses operate and the problems technology should solve.",
        current: false,
      },

      {
        role: "Manager, Stop Ferretero C.A. (2006-2009)",
        description:
          "Managed commercial operations, inventory, sales, customer service, costs and cash flow. Responsible for strategies focused on increasing sales and improving business operations.",
        current: false,
      },

      {
        role: "Manager & Owner, Transporte El Grillo C.A. (1993-2006)",
        description:
          "Managed a transportation company providing services to PDVSA subcontractors. Responsible for personnel, operations, customers, budgeting and financial control.",
        current: false,
      },
    ],
  },

  proyectos: {
    title: "Featured Projects",

    featuredLabels: {
      vyvoc: {
        status: "Current product",
        type: "AI-Native",
        category: "Hyperlocal platform",
        buildingNow: "Building now",
        action: "Try the beta",
        website: "Website",
        code: "Code",
      },

      diagnosta: {
        type: "AI engineering",
        hackathon: "CubePath Hackathon 2026",
        demo: "Watch video",
        code: "Code",
        issue: "Hackathon",
      },

      selected: {
        title: "Earlier work",
        description:
          "Projects from before my AI-native work. Kept for reference.",
        toggle: "View earlier work",
        demo: "Demo",
        code: "Code",
      },
    },

    proyecto: [
      {
        id: "world-vyvoc",
        imgUrl: "/images/vyvoc.webp",
        title: "VYVOC — AI-Native Hyperlocal Platform",
        descripcion:
          "My current product in beta. VYVOC connects people looking for products or services with businesses and individuals offering them. Built from scratch across product architecture, UX, hyperlocal search, geographic discovery, authentication, business, product and classified models, automation and infrastructure. Stack: Next.js, React, TypeScript, PostgreSQL, Docker, n8n, Cloudflare and VPS.",
        codigo: "",
        fuente: "https://vyvoc.com/",
        activo: true,
      },

      {
        id: "world-diagnosta",
        imgUrl: "/images/diagnosta.webp",
        title: "DIAGNOSTA — AI Diagnostic Platform",
        descripcion:
          "Built for the CubePath Hackathon 2026. A forensic API diagnostic system using a tiered AI architecture with Gemini Flash and Llama 3 70B via Groq. n8n acts as the autonomous monitoring and automation engine. Deployed on a VPS with Coolify and CI/CD.",
        codigo: "https://github.com/botGrilo/diagnosta",
        fuente: "https://youtu.be/sXx-ZUWwUrQ",
        activo: true,
      },

      {
        id: "world-colibric",
        imgUrl: "/images/colibric.webp",
        title: "Colibric",
        descripcion:
          "A side project designed to help consumers compare prices of essential products across local supermarkets while giving retailers a tool to promote their products and offers. The concept connects local supply, demand and commerce.",
        codigo: "",
        fuente: "https://colibric.es/",
        activo: false,
      },

      {
        id: "world-trello",
        imgUrl: "/images/trello.webp",
        title: "Trello Clone",
        descripcion:
          "Functional Trello clone built with Next.js, React, MongoDB, Prisma, Stripe and Tailwind CSS. Includes organizations, boards, lists, cards, activity logs, member roles and subscriptions.",
        codigo: "",
        fuente: "https://next13-trello-mu.vercel.app",
        activo: false,
      },

      {
        id: "world-airbnb",
        imgUrl: "/images/reser-inmueble.webp",
        title: "Airbnb Clone",
        descripcion:
          "Full-stack booking application built from scratch with Next.js, React, MongoDB and Tailwind CSS. Developed to deepen experience in application architecture, data management and user experience.",
        codigo: "https://github.com/JoseGrillo/09.-airbnb-video",
        fuente: "https://reser-inmueble.vercel.app/",
        activo: true,
      },

      {
        id: "world-landing",
        imgUrl: "/images/landing-tailwind.webp",
        title: "Landing Page",
        descripcion:
          "Full-stack web project built with React, Next.js and Tailwind CSS, including responsive design and contact functionality.",
        codigo: "https://github.com/JoseGrillo/03-landing_tailwind_next",
        fuente: "https://03-landing-tailwind-next.vercel.app/",
        activo: true,
      },

      {
        id: "world-inmobiliaria",
        imgUrl: "/images/casas-maturin.webp",
        title: "Real Estate Platform",
        descripcion:
          "Personal project created to showcase real estate properties and generate commercial opportunities through digital presence and client-oriented content.",
        codigo: "",
        fuente: "https://casas-maturin.blogspot.com/",
        activo: false,
      },

      {
        id: "world-law",
        imgUrl: "/images/landing-01.webp",
        title: "Law Firm Landing Page",
        descripcion:
          "Professional website designed to improve client communication and service presentation using React, Next.js and Tailwind CSS.",
        codigo: "",
        fuente: "https://landing-01.vercel.app/",
        activo: false,
      },

      {
        id: "world-books",
        imgUrl: "/images/librosdecostura.webp",
        title: "Sewing Books",
        descripcion:
          "Family project combining web development, digital marketing, graphic design and editing of printed and digital publications.",
        codigo: "",
        fuente: "https://librosdecostura.blogspot.com/p/coser.html",
        activo: false,
      },

      {
        id: "world-curriculum",
        imgUrl: "/images/curriculum.webp",
        title: "This Curriculum",
        descripcion:
          "Personal CV website built with React, Next.js, Tailwind CSS and Zustand, including Spanish/English language switching.",
        codigo: "",
        fuente: "",
        activo: false,
      },

      {
        id: "world-camping",
        imgUrl: "/images/Hilink.webp",
        title: "Camping Platform",
        descripcion:
          "Responsive web interface designed around exploring camping destinations, travel guides and outdoor experiences.",
        codigo: "",
        fuente: "https://hilink-ten.vercel.app/",
        activo: false,
      },
    ],
  },

  skills: {
    title: "Technical Expertise",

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
    title: "Web Quality & Performance",
    body: [
      "I care about building products that are not only functional, but also fast, clear, maintainable and useful to the people who use them.",
    ],
  },
};
