import { useState } from "react";
import { motion } from "framer-motion";

type Card = { src: string; caption: string };

const photos: Card[] = [
  {
    src: "/photos/f1.jpg",
    caption:
      "Un año más celebrando tu vida y lo afortunada que soy de tenerte a mi lado. ¡Feliz cumpleaños, corazón de melón!",
  },
  {
    src: "/photos/f2.jpg",
    caption:
      "Eres la luz de mis días, gracias por estar, quiero pasar este y todos los cumpleaños que nos faltan a tu lado. Te amo.",
  },
  {
    src: "/photos/f3.jpg",
    caption:
      "Eres el mejor regalo que la vida me ha dado, y hoy celebro lo increíble que eres. ¡Feliz vida!",
  },
  {
    src: "/photos/f4.jpg",
    caption:
      "Sin dudas, mi lugar favorito siempre será a tu lado. Brindo por ti, por nosotros y por todo lo que viene. Te lleno de besos y abrazos aún a la distancia.",
  },
  {
    src: "/photos/f5.jpg",
    caption:
      "Cada foto es un recuerdo, y cada recuerdo contigo es felicidad. Que este año te traiga sueños cumplidos, mucha más alegría y amor. Te adoro, mi niño lindo.",
  },
   {
    src: "/photos/f6.jpg",
    caption:
      "Te extraño todos los días mi cielo, me encantaría poder abrazarte y decirte lo mucho que te amo en persona pero agradezco infinitamente por tenerte a mi lado y compartir un cumpleaños más juntitos",
  },
];

type FlipCardProps = { src: string; caption: string; index: number };

function FlipCard({ src, caption, index }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative h-60 sm:h-72 w-full perspective" aria-label={`Foto ${index + 1}`}>
      <motion.button
        onClick={() => setFlipped((v) => !v)}
        className="relative h-full w-full focus:outline-none"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55 }}
      >
        {/* Frente (foto) */}
        <div
          className="absolute inset-0 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100 shadow-sm"
          style={{ backfaceVisibility: "hidden" }}
        >
          <img
            src={src}
            alt="Nuestros recuerdos"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Reverso (mensaje) */}
        <div
          className="absolute inset-0 rounded-xl bg-white border border-neutral-200 p-4 grid place-items-center shadow-sm"
          style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
        >
          <p className="text-center text-neutral-700 leading-relaxed">{caption}</p>
          <span className="absolute bottom-3 text-xs text-neutral-400">Toca para volver</span>
        </div>
      </motion.button>

      <style>{`.perspective { perspective: 1000px; }`}</style>
    </div>
  );
}

export default function FlipGallery() {
  return (
    <section className="px-5 py-14 max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-extrabold">📸 Nuestras fotos favoritas</h2>
        <p className="text-sm text-neutral-600">
          Toca una foto para leer el mensajito detrás
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {photos.map((p, i) => (
          <FlipCard key={i} index={i} {...p} />
        ))}
      </div>
    </section>
  );
}
