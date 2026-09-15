"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Envelope, Twitter, Linkedin, Whatsapp } from "./icons/";
import useIdioma from "../../hook/useIdioma";

const Github = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24" aria-hidden="true">
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
  </svg>
);

const Download = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20" aria-hidden="true">
    <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const idioma = useIdioma();
  const { name, role, education, contactLinks, availability, sidebar } =
    idioma.idioma.personalData;

  const t = sidebar || {};

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sidebar-w",
      collapsed ? "56px" : "320px"
    );
  }, [collapsed]);

  const links = [
    { href: contactLinks?.linkedin, label: "LinkedIn", icon: <Linkedin /> },
    { href: contactLinks?.github, label: "GitHub", icon: <Github /> },
    { href: contactLinks?.email, label: "Email", icon: <Envelope /> },
    { href: contactLinks?.whatsapp, label: "WhatsApp", icon: <Whatsapp /> },
    { href: contactLinks?.twitter, label: "X / Twitter", icon: <Twitter /> },
  ];

  return (
    <aside
      className="bg-black text-white hidden sm:flex flex-col fixed top-0 left-0 h-screen overflow-y-auto overflow-x-hidden transition-[width] duration-300 z-20"
      style={{ width: collapsed ? "56px" : "320px" }}
    >
      <div className="flex justify-end p-2 shrink-0">
        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? t.expand : t.collapse}
          aria-expanded={!collapsed}
          className="w-9 h-9 flex items-center justify-center rounded-lg text-yellow hover:bg-white/10 transition-colors text-lg leading-none"
        >
          {collapsed ? "»" : "«"}
        </button>
      </div>

      {collapsed ? (
        <div className="flex flex-col items-center gap-4 py-4">
          {links.map((l) =>
            l.href ? (
              <Link
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                className="text-white/60 hover:text-yellow transition-colors"
              >
                {l.icon}
              </Link>
            ) : null
          )}

          <a href="/cv-jose-grillo.pdf"
            download
            aria-label={t.downloadCv}
            className="text-white/60 hover:text-yellow transition-colors"
          >
            <Download />
          </a>

          <div className="w-6 h-px bg-white/15 my-1" />

          <button
            onClick={() => idioma.español()}
            className="text-[11px] font-bold text-white/60 hover:text-yellow transition-colors"
          >
            ES
          </button>
          <button
            onClick={() => idioma.ingles()}
            className="text-[11px] font-bold text-white/60 hover:text-yellow transition-colors"
          >
            EN
          </button>

          <p
            className="mt-3 text-[10px] tracking-[0.25em] text-white/25 uppercase whitespace-nowrap"
            style={{ writingMode: "vertical-rl" }}
          >
            AI Product Builder
          </p>
        </div>
      ) : (
        <div className="flex flex-col px-6 pb-8 gap-6">
          <div className="flex justify-center">
            <Image
              priority
              width={160}
              height={160}
              className="rounded-full w-[160px] h-[160px] object-cover ring-2 ring-yellow"
              src="/images/Jose_G_Grillo.webp"
              alt="Jose Gregorio Grillo Hernandez"
            />
          </div>

          <div className="text-center">
            <h1 className="font-bold text-xl leading-tight">{name}</h1>
            <p className="text-yellow text-sm mt-2 leading-snug">{role}</p>
          </div>

          <div className="text-center">
            <p className="text-white/40 text-[10px] uppercase tracking-[0.15em] mb-1">
              {t.availability}
            </p>
            <p className="text-white/85 text-sm">{availability}</p>
          </div>

          <a href="/cv-jose-grillo.pdf"
            download
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-yellow text-black text-sm font-bold hover:bg-white transition-colors"
          >
            <Download />
            {t.downloadCv}
          </a>

          <div className="h-px bg-white/10" />

          <div>
            <p className="text-white/40 text-[10px] uppercase tracking-[0.15em] mb-2 text-center">
              {t.contact}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {links.map((l) =>
                l.href ? (
                  <Link
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={l.label}
                    className="text-white/60 hover:text-yellow transition-colors"
                  >
                    {l.icon}
                  </Link>
                ) : null
              )}
            </div>
          </div>

          <div className="h-px bg-white/10" />

          <div>
            <p className="text-white/40 text-[10px] uppercase tracking-[0.15em] mb-2 text-center">
              {t.education}
            </p>
            {education?.map((edu, i) => (
              <p key={i} className="text-white/70 text-xs leading-relaxed text-center mb-1">
                {edu}
              </p>
            ))}
          </div>

          <div className="flex justify-center gap-2">
            <button
              onClick={() => idioma.español()}
              className="px-4 py-1.5 rounded-full border border-yellow text-yellow text-xs font-bold hover:bg-yellow hover:text-black transition-all"
            >
              ES
            </button>
            <button
              onClick={() => idioma.ingles()}
              className="px-4 py-1.5 rounded-full border border-yellow text-yellow text-xs font-bold hover:bg-yellow hover:text-black transition-all"
            >
              EN
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
