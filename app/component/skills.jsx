"use client";
import React, { useState } from "react";
import useIdioma from "../../hook/useIdioma";


const Skills = () => {
  const [activeTab, setActiveTab] = useState("ai");
  const idioma = useIdioma();
  const data2 = idioma.idioma.skills;

  const setBg = (active) => (activeTab === active ? "bg-black text-white" : "bg-grey text-gray-600");

  const tabs = (
    <div className='flex flex-wrap gap-2 mb-6 justify-center'>
      {[
        { id: "ai", label: "AI & Automation" },
        { id: "fullstack", label: "Full-Stack" },
        { id: "strategy", label: "Strategy & Soft" }
      ].map((el) => (
        <button
          key={el.id}
          type='button'
          className={`px-4 py-2 rounded-xl font-bold transition-all text-sm shadow-sm ${setBg(el.id)}`}
          onClick={() => setActiveTab(el.id)}
        >
          {el.label}
        </button>
      ))}
    </div>
  );

  const content = (
    <ul className="flex flex-row flex-wrap justify-center gap-3 py-4 list-none">
      {data2[activeTab]?.map(({ icon, text }, i) => (
        <li key={i} className="skill flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <span className="text-xl"> {icon}</span>
          <span className="text-sm font-medium text-gray-700">{text}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="p-4 md:p-8 bg-gray-50/50 rounded-3xl mt-10">
      <h2 className='mb-8 text-center font-bold text-black underline decoration-4 text-2xl'>{data2.title}</h2>
      {tabs}
      <div className="min-h-[200px]">
        {content}
      </div>
    </div>
  );
};


export default Skills;
