"use client"
import React, { useId } from "react";
import Skills from "./skills";
import useIdioma from "../../hook/useIdioma";


const AboutMe = () => {
  const idioma = useIdioma();
  const { title, body } = idioma.idioma.aboutMe;

  return (
    <section>
      <h2 className='mb-8 text-center font-bold  text-black underline decoration-4'> {title} </h2>
      <div className="h-2 bg-green" />
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 mb-10 overflow-hidden relative">
        {/* Decoración sutil */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow/10 rounded-full -mr-16 -mt-16 blur-3xl" />
        
        {body?.map((el, i) => (
          <p key={i} className='mb-6 text-xl text-gray-700 leading-relaxed font-medium relative'>
            {el}
          </p>
        ))}

        <div className="mt-8 pt-8 border-t border-gray-100">
          <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-4">Core Tech Stack</p>
          <div className="flex flex-wrap gap-4 text-3xl text-gray-800">
            <span title="n8n AI Orchestration" className="hover:scale-125 transition-transform cursor-help">🤖</span>
            <span title="OpenAI / Gemini" className="hover:scale-125 transition-transform cursor-help">🧠</span>
            <span title="Next.js" className="hover:scale-125 transition-transform cursor-help">▲</span>
            <span title="Docker & Infra" className="hover:scale-125 transition-transform cursor-help">🐋</span>
            <span title="TypeScript" className="hover:scale-125 transition-transform cursor-help">🟦</span>
          </div>
        </div>
      </div>
      <div className="h-2 bg-green" />
      <Skills />
    </section>
  );
};

export default AboutMe;


