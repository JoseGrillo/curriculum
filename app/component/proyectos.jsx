"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import useIdioma from "../../hook/useIdioma";

const ButtonProyect = ({ href, text, primary = true }) => {
  if (!href) return null;

  return (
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
};

const ProjectBadge = ({ children, dark = false }) => (
  <span
    className={`text-[10px] md:text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full ${
      dark ? "bg-black text-white" : "border border-gray-300 text-gray-700"
    }`}
  >
    {children}
  </span>
);

const Proyectos = () => {
  const idioma = useIdioma();
  const { title, proyecto, featuredLabels } = idioma.idioma.proyectos;

  const L = featuredLabels || {};
  const lv = L.vyvoc || {};
  const ld = L.diagnosta || {};
  const ls = L.selected || {};

  const vyvoc = proyecto.find((p) => p.id === "world-vyvoc");
  const diagnosta = proyecto.find((p) => p.id === "world-diagnosta");

  const rest = proyecto.filter(
    (p) =>
      p.id !== "world-vyvoc" &&
      p.id !== "world-diagnosta" &&
      (p.fuente || p.codigo)
  );

  return (
    <section className="px-2 py-4 md:px-6 md:py-8">
      <h2 className="mb-12 text-center font-bold text-black underline decoration-4 text-3xl md:text-4xl">
        {title}
      </h2>

      {vyvoc && (
        <div className="w-full mb-12">
          <div className="w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
            <div className="flex flex-wrap items-center gap-3 px-6 py-5 bg-gray-50/50 border-b border-gray-100">
              <ProjectBadge dark>{lv.status}</ProjectBadge>
              <ProjectBadge>{lv.type}</ProjectBadge>
              <ProjectBadge>{lv.category}</ProjectBadge>
            </div>

            <div className="relative w-full h-64 md:h-[450px]">
              <Image
                src={vyvoc.imgUrl}
                alt={vyvoc.title}
                fill
                style={{ objectFit: "cover", objectPosition: "top" }}
                sizes="(max-width: 768px) 100vw, 1000px"
                priority
                fetchPriority="high"
              />
            </div>

            <div className="p-6 md:p-10 text-left">
              <p className="text-xs md:text-sm uppercase tracking-widest text-gray-400 font-bold mb-4">
                {lv.buildingNow}
              </p>

              <h3 className="text-gray-900 font-bold text-3xl md:text-4xl mb-6">
                {vyvoc.title}
              </h3>

              <p className="text-gray-700 text-lg md:text-xl mb-8 leading-relaxed">
                {vyvoc.descripcion}
              </p>

              <div className="flex flex-wrap gap-4">
                <ButtonProyect
                  href="https://pruebas.vyvoc.com/maturin"
                  text={`▶ ${lv.action}`}
                  primary
                />
                <ButtonProyect
                  href={vyvoc.fuente}
                  text={`🌐 ${lv.website}`}
                  primary={false}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {diagnosta && (
        <div className="w-full mb-16">
          <div className="w-full bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
            <div className="flex flex-wrap items-center gap-3 px-6 py-5 bg-gray-50/50 border-b border-gray-100">
              <ProjectBadge>{ld.type}</ProjectBadge>

              <Link
                href="https://github.com/midudev/hackaton-cubepath-2026/issues/144"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] md:text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-black text-yellow-400 hover:bg-gray-800 transition-colors"
              >
                🏆 {ld.hackathon}
              </Link>
            </div>

            <div className="flex flex-col md:flex-row">
              <div className="relative w-full md:w-1/2 h-64 md:h-[360px]">
                <Image
                  src={diagnosta.imgUrl}
                  alt={diagnosta.title}
                  fill
                  style={{ objectFit: "cover", objectPosition: "top" }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="p-6 md:p-8 flex flex-col justify-center md:w-1/2">
                <h3 className="text-gray-900 font-bold text-2xl md:text-3xl mb-5">
                  {diagnosta.title}
                </h3>

                <p className="text-gray-700 text-base md:text-lg mb-7 leading-relaxed">
                  {diagnosta.descripcion}
                </p>

                <div className="flex flex-wrap gap-3">
                  <ButtonProyect
                    href={diagnosta.fuente}
                    text={`▶ ${ld.demo}`}
                    primary
                  />
                  <ButtonProyect
                    href={diagnosta.codigo}
                    text={`</> ${ld.code}`}
                    primary={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {rest.length > 0 && (
        <details className="group border-t border-gray-200 pt-8">
          <summary className="cursor-pointer list-none flex items-center gap-3 text-gray-500 hover:text-gray-900 transition-colors">
            <span className="text-xl leading-none transition-transform group-open:rotate-90">
              ›
            </span>
            <span className="text-base font-bold">{ls.toggle}</span>
            <span className="text-sm text-gray-400">({rest.length})</span>
          </summary>

          <div className="mt-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              {ls.title}
            </h3>
            <p className="text-gray-500 mt-2 mb-8">{ls.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              {rest.map(({ id, imgUrl, title, descripcion, codigo, fuente, activo }) => (
                <div key={id} className="w-full">
                  <div className="w-full bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 flex flex-col h-full transform transition-all hover:shadow-2xl">
                    <div className="px-6 py-5 bg-gray-50/30 border-b border-gray-50">
                      <h4 className="text-gray-900 font-bold text-xl md:text-2xl">
                        {title}
                      </h4>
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
                      <p className="text-gray-600 text-base mb-8 flex-1 leading-relaxed">
                        {descripcion}
                      </p>

                      <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-50">
                        <ButtonProyect href={fuente} text={ls.demo} primary />
                        {activo && (
                          <ButtonProyect
                            href={codigo}
                            text={ls.code}
                            primary={false}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </details>
      )}
    </section>
  );
};

export default Proyectos;
