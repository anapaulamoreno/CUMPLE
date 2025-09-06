import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Envelope() {
  const [open, setOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpen = () => {
    if (open) return;
    setOpen(true);
    audioRef.current?.play().catch(() => {});
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-rose-50 to-pink-50">
      <h2 className="text-2xl font-bold text-center mb-8">💌 Una carta para ti</h2>

      <div className="relative mx-auto w-[320px] sm:w-[380px]" style={{ perspective: "1200px" }}>
        {/* sombra */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[320px] h-4 rounded-full bg-black/10 blur-lg" />

        {/* CONTENEDOR DEL SOBRE */}
        <div className="relative w-full h-[260px] select-none">
          {/* Bolsillo (parte trasera) */}
          <div className="absolute inset-0 rounded-b-xl rounded-t-md bg-rose-200 border border-rose-300 shadow z-0" />

          {/* Carta (inicia escondida y sube al abrir) */}
          <motion.div
            className="absolute left-4 right-4 bottom-3 top-[120px] rounded-md bg-white shadow-lg overflow-hidden border border-rose-200 z-10"
            initial={{ y: 0, opacity: 0, pointerEvents: "none" }}
            animate={{ y: open ? -95 : 0, opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: open ? 0.12 : 0 }}
          >
            <div className="h-full w-full overflow-y-auto p-4 text-neutral-700 leading-relaxed text-sm">
              <p className="whitespace-pre-line">
                Te mereces lo más bonito en el mundo hoy y todos los días. Feliz cumpleaños mi amorcito chulo❤{"\n\n"}
                Hoy vengo a desearte una feliz vida, llena de amor, de cariño, de alegría y paz, que cumplas todas tus metas y sigas brindando siempre esa luz a los demás que tanto te caracteriza, que siempre estés rodeado de la gente que te amamos y sigamos compartiendo juntos cada momento de tu vida.{"\n\n"}
                Agradezco siempre el poder coincidir, el que me permitieras conocerte, amarte y pasar tiempo juntos, ha sido el regalo más bonito que la vida me ha dado, el regalo más valioso, que cuido y atesoro con el alma entera y así seguirá siendo mientras me lo permitas ❤{"\n\n"}
                Eres esa persona que todos deberían de tener en su vida, quien te impulsa a salir adelante, en quien puedes confiar y a quien puedes recurrir si necesitas un consejo, soy la más afortunada de tenerte, de aprender de ti cada día, de crecer a tu lado y mejorar como persona día con día.{"\n\n"}
                Estoy muy orgullosa de ti mi amor, de la persona tan trabajadora que eres, del hijo, hermano, amigo tan atento y considerado, del novio tan cariñoso, amable, responsable, paciente y dedicado que siempre estás para mí. Admiro profundamente tu corazón tan noble y la manera en que siempre te esfuerzas por dar lo mejor de ti a quienes amas. Eres un ejemplo de constancia y bondad, y me inspiras a ser mejor cada día.{"\n\n"}
                Quiero que sepas al igual que lo haces conmigo, siempre estaré aquí para apoyarte, para animarte en cada meta, para abrazarte en los días difíciles y celebrar contigo todos tus logros. Te amo con todo mi corazón, y deseo que este nuevo año de vida sea tan increíble como lo mereces❤{"\n\n"}
                Que sean muchos más cumpleaños juntos, cumpliendo metas personales y de pareja, conociendo más lugares, probando nueva comida y dándonos besitos en todas partes, y amándonos en cada etapa de nuestras vidas, compartiendo y construyendo una vida juntos🥺❤, no hay nada que desee más que estar a tu lado, acompañándote en cada logro, en cada tropiezo en cada aprendizaje y felicidad, agradezco que compartas tu vida conmigo, que me hagas parte de ella y que decidas todos los días construir un futuro en el que estamos los dos 🥺❤{"\n\n"}
                Te amo con cada parte de mi corazón, de mi alma, de mi ser, mi niño lindo. Eres mi persona favorita en el mundo, mi compañero de aventuras, mi refugio y mi alegría❤ Gracias por estar, por permanecer y luchar cada día por nosotros, soy la más agradecida y afortunada de tenerte❤ te extraño con todo mi ser y no puedo esperar al día en el que estemos juntos para llenarte de besos y caricias.{"\n\n"}
                Felicidades a mi mundo entero! Mi amor por ti aumenta cada día, estás tatuado en mi vida y en mi corazón para siempre. 
                Te amo más de lo que imaginas ❤ y te mando muchos apapachos, abrazos y besitos, que seas muy feliz siempre!!❤
              </p>
            </div>
          </motion.div>

          {/* Labio/frente del bolsillo (tapa inferior que oculta la carta cuando está cerrada) */}
          <motion.div
            className="absolute left-0 right-0 top-[110px] h-[120px] bg-rose-200 border-x border-rose-300 z-20"
            initial={{ opacity: 1 }}
            animate={{ opacity: open ? 0 : 1 }}
            transition={{ duration: 0.35, delay: open ? 0.3 : 0 }}
          />

          {/* Solapa triangular (tapa superior) */}
          <motion.button
            type="button"
            aria-label="Abrir sobre"
            onClick={handleOpen}
            className="absolute top-0 left-0 right-0 h-[120px] z-30 cursor-pointer origin-top"
            style={{
              clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
              background: "linear-gradient(180deg,#fecdd3 0%, #fda4af 100%)",
              borderTopLeftRadius: 8,
              borderTopRightRadius: 8,
              border: "1px solid #fda4af",
              transformStyle: "preserve-3d",
            }}
            initial={false}
            animate={{ rotateX: open ? -180 : 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Sello */}
          <motion.div
            className="absolute top-[90px] left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-rose-500 shadow-inner z-40 grid place-items-center text-white text-sm font-bold"
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: open ? 0 : 1, scale: open ? 0.6 : 1 }}
            transition={{ duration: 0.35 }}
          >
            ❤
          </motion.div>
        </div>
      </div>

      {!open && (
        <button
          onClick={handleOpen}
          className="mt-6 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-sm px-5 py-2 shadow"
        >
          Abrir carta
        </button>
      )}

      {/* Sonido opcional */}
      <audio ref={audioRef} src="/sounds/open.mp3" preload="auto" />
    </section>
  );
}
