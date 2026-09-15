"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import useIdioma from "../../hook/useIdioma";
import { Envelope, Twitter, Whatsapp, Linkedin } from "./icons/";

const Github = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24" aria-hidden="true">
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
  </svg>
);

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
                  src="/images/Jose_G_Grillo.webp"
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
                <Link href={contactLinks?.linkedin} target="_blank" aria-label="LinkedIn" className="text-white/60 hover:text-yellow transition-colors"><Linkedin /></Link>
                <Link href={contactLinks?.github} target="_blank" aria-label="GitHub" className="text-white/60 hover:text-yellow transition-colors"><Github /></Link>
                <Link href={contactLinks?.email} target="_blank" aria-label="Email" className="text-white/60 hover:text-yellow transition-colors"><Envelope /></Link>
                <Link href={contactLinks?.whatsapp} target="_blank" aria-label="WhatsApp" className="text-white/60 hover:text-yellow transition-colors"><Whatsapp /></Link>
                <Link href={contactLinks?.twitter} target="_blank" aria-label="X" className="text-white/60 hover:text-yellow transition-colors"><Twitter /></Link>
              </motion.div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProfileSheet;
