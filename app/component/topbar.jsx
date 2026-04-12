"use client";
import { useState } from "react";
import Image from "next/image";
import useIdioma from "../../hook/useIdioma";
import ProfileSheet from "./profile-sheet";

const Topbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const idioma = useIdioma();
  const { name, role } = idioma.idioma.personalData;

  return (
    <>
      {/* ── Topbar fija mobile-only ── */}
      <header
        className="sm:hidden fixed top-0 left-0 right-0 z-30 bg-black shadow-md"
        style={{ height: "64px" }}
      >
        <div className="flex items-center justify-between h-full px-4">

          {/* Izquierda: avatar + nombre + rol */}
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Ver perfil completo"
            className="flex items-center gap-3 text-left group"
          >
            <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-yellow flex-shrink-0 group-hover:ring-4 transition-all duration-200">
              <Image
                src="/images/Jose_G_Grillo.webp"
                alt={name}
                fill
                style={{ objectFit: "cover" }}
                priority
                fetchPriority="high"
                sizes="40px"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-sm leading-tight">{name}</span>
              <span className="text-yellow text-xs leading-tight line-clamp-1 max-w-[180px]">
                {role}
              </span>
            </div>
          </button>

          {/* Derecha: botón hamburguesa */}
          <button
            id="topbar-menu-btn"
            onClick={() => setIsOpen(true)}
            aria-label="Abrir menú de perfil"
            className="flex flex-col gap-[5px] p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <span className="block w-5 h-0.5 bg-yellow rounded" />
            <span className="block w-5 h-0.5 bg-yellow rounded" />
            <span className="block w-5 h-0.5 bg-yellow rounded" />
          </button>

        </div>
      </header>

      {/* Sheet del perfil completo */}
      <ProfileSheet isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export default Topbar;
