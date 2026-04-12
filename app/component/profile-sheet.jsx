"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import useIdioma from "../../hook/useIdioma";
import { Envelope, Twitter, Whatsapp, Discord } from "./icons/";

const ProfileSheet = ({ isOpen, onClose }) => {
  const idioma = useIdioma();
  const { name, role, education, contactLinks } = idioma.idioma.personalData;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Backdrop con blur ── */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm sm:hidden"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* ── Sheet animado desde arriba ── */}
          <motion.div
            key="sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Perfil completo"
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed top-0 left-0 right-0 z-50 bg-black text-white rounded-b-3xl shadow-2xl sm:hidden overflow-y-auto max-h-[92vh]"
          >
            {/* Close row */}
            <div className="flex justify-end px-5 pt-4 pb-1">
              <button
                onClick={onClose}
                aria-label="Cerrar perfil"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all text-lg leading-none"
              >
                ✕
              </button>
            </div>

            {/* ── Contenido del perfil ── */}
            <div className="flex flex-col items-center px-6 pb-10 gap-5">

              {/* Foto */}
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                className="relative w-28 h-28 rounded-full overflow-hidden ring-4 ring-yellow shadow-lg"
              >
                <Image
                  src="/images/Jose_G_Grillo.jpg"
                  alt={name}
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                />
              </motion.div>

              {/* Nombre y rol */}
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <h2 className="text-2xl font-bold text-white tracking-tight">{name}</h2>
                <p className="text-yellow text-sm mt-1 leading-snug">{role}</p>
              </motion.div>

              {/* Divider */}
              <div className="w-full h-px bg-white/10" />

              {/* Educación */}
              <motion.div
                className="w-full space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-white/40 text-xs uppercase tracking-[0.15em] mb-3">Educación</p>
                {education.map((edu, i) => (
                  <p key={i} className="text-white/80 text-sm leading-relaxed">{edu}</p>
                ))}
              </motion.div>

              {/* Divider */}
              <div className="w-full h-px bg-white/10" />

              {/* Toggle idioma */}
              <motion.div
                className="flex gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
              >
                <button
                  id="lang-en"
                  onClick={() => { idioma.ingles(); onClose(); }}
                  className="px-5 py-1.5 rounded-full border border-yellow text-yellow text-sm font-semibold hover:bg-yellow hover:text-black transition-all"
                >
                  EN
                </button>
                <button
                  id="lang-es"
                  onClick={() => { idioma.español(); onClose(); }}
                  className="px-5 py-1.5 rounded-full border border-yellow text-yellow text-sm font-semibold hover:bg-yellow hover:text-black transition-all"
                >
                  ES
                </button>
              </motion.div>

              {/* Contactos */}
              <motion.div
                className="flex gap-5 mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Link href={contactLinks?.[0]} target="_blank" aria-label="Email" className="text-white/60 hover:text-yellow transition-colors"><Envelope /></Link>
                <Link href={contactLinks?.[1]} target="_blank" aria-label="Twitter" className="text-white/60 hover:text-yellow transition-colors"><Twitter /></Link>
                <Link href={contactLinks?.[2]} target="_blank" aria-label="WhatsApp" className="text-white/60 hover:text-yellow transition-colors"><Whatsapp /></Link>
                <Link href={contactLinks?.[3]} target="_blank" aria-label="Discord" className="text-white/60 hover:text-yellow transition-colors"><Discord /></Link>
              </motion.div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProfileSheet;
