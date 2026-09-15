"use client";

import React from "react";
import Skills from "./skills";
import useIdioma from "../../hook/useIdioma";

const AboutMe = () => {
  const idioma = useIdioma();
  const { title, body } = idioma.idioma.aboutMe;

  return (
    <section>
      <h2 className="mb-8 text-center font-bold text-black underline decoration-4">
        {title}
      </h2>

      <div className="h-2 bg-green" />

      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 mb-10 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow/10 rounded-full -mr-16 -mt-16 blur-3xl" />

        <div className="relative">
          <div className="mb-6">
            <p className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-2">
              AI Product Builder · AI-Native Full-Stack Engineer
            </p>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
              AI Agents · Automation · Product Engineering
            </h3>
          </div>

          {body?.map((el, i) => (
            <p
              key={i}
              className="mb-6 text-xl text-gray-700 leading-relaxed font-medium"
            >
              {el}
            </p>
          ))}

          <div className="mt-8 pt-8 border-t border-gray-100">
            <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-4">
              How I Build
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                "Understand",
                "Design",
                "Build",
                "Automate",
                "Validate",
                "Deploy",
              ].map((step, index) => (
                <React.Fragment key={step}>
                  <span className="px-4 py-2 rounded-full bg-gray-50 border border-gray-200 text-sm font-semibold text-gray-700">
                    {index + 1}. {step}
                  </span>

                  {index < 5 && (
                    <span className="hidden md:flex items-center text-gray-300">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-100">
            <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-4">
              Core Stack
            </p>

            <div className="flex flex-wrap gap-3">
              {[
                "Next.js",
                "React",
                "TypeScript",
                "PostgreSQL",
                "n8n",
                "Docker",
                "AI / LLMs",
                "Cloudflare",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-2 rounded-lg bg-gray-50 border border-gray-200 text-sm font-medium text-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="h-2 bg-green" />

      <Skills />
    </section>
  );
};

export default AboutMe;
