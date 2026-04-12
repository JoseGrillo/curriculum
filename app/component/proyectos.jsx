"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import useIdioma from "../../hook/useIdioma";

const FEATURED_ID = 'world-diagnosta';

const ButtonProyect = ({ href, text, primary = true }) => (
  <Link
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-md active:scale-95 text-sm md:text-base w-full md:w-auto ${
      primary 
        ? "bg-black text-white hover:bg-gray-800 shadow-gray-200" 
        : "border-2 border-black text-black hover:bg-black hover:text-white"
    }`}
  >
    {text}
  </Link>
);

const Proyectos = () => {
  const idioma = useIdioma();
  const { title, proyecto } = idioma.idioma.proyectos;

  const featured = proyecto.find((p) => p.id === FEATURED_ID);
  const rest = proyecto.filter((p) => p.id !== FEATURED_ID);

  return (
    <section className="px-2 py-4 md:px-6 md:py-8">
      <h2 className='mb-12 text-center font-bold text-black underline decoration-4 text-3xl md:text-4xl'>{title}</h2>

      {/* ── DIAGNOSTA — Card Destacada ── */}
      {featured && (
        <div className="w-full mb-12">
          <div className="w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col">
            {/* Badge bar */}
            <div className="flex flex-wrap items-center gap-3 px-6 py-5 bg-gray-50/50 border-b border-gray-100">
              <Link 
                href="https://github.com/midudev/hackaton-cubepath-2026/issues/144"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] md:text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-black text-yellow-400 hover:bg-gray-800 transition-colors"
              >
                🏆 Hackathon CubePath 2026
              </Link>
              <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-black text-black">
                AI Orchestration
              </span>
            </div>

            {/* Content Body */}
            <div className="flex flex-col">
              {/* Imagen (Ahora igual que el resto: cover) */}
              <div className="relative w-full h-64 md:h-[450px]">
                <Image
                  src={featured.imgUrl}
                  alt={featured.title}
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'top' }}
                  sizes="(max-width: 768px) 100vw, 800px"
                  priority
                  fetchPriority="high"
                />
              </div>

              <div className="p-6 md:p-10 text-left">
                <h3 className="text-gray-900 font-bold text-3xl md:text-4xl mb-6">{featured.title}</h3>
                <p className="text-gray-700 text-lg md:text-xl mb-8 leading-relaxed">
                  {featured.descripcion}
                </p>
                <div className="flex flex-wrap gap-4">
                  <ButtonProyect href={featured.fuente} text="▶ Ver Demo" primary />
                  <ButtonProyect href={featured.codigo} text="</> Código" primary={false} />
                  <ButtonProyect 
                    href="https://github.com/midudev/hackaton-cubepath-2026/issues/144" 
                    text="🏆 Hackathon Issue" 
                    primary={false} 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Resto de proyectos — Grid Re-diseñado ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        {rest.map(({ id, imgUrl, title, descripcion, codigo, fuente, activo }) => (
          <div key={id} className="w-full">
            <div className="w-full bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 flex flex-col h-full transform transition-all hover:shadow-2xl">
              <div className="px-6 py-5 bg-gray-50/30 border-b border-gray-50">
                <h2 className="text-gray-900 font-bold text-xl md:text-2xl">{title}</h2>
              </div>
              <div className="relative w-full h-56">
                <Image
                  src={imgUrl}
                  alt={title}
                  fill
                  style={{ objectFit: "cover", objectPosition: "top" }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-gray-600 text-base mb-8 flex-1 leading-relaxed">{descripcion}</p>
                <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-50">
                  {fuente && <ButtonProyect href={fuente} text="Demo" primary />}
                  {activo && codigo && <ButtonProyect href={codigo} text="Código" primary={false} />}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Proyectos;





