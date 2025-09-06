import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-rose-50 to-pink-50 text-center px-4">
      {/* Mensaje arriba */}
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-rose-500 font-medium mb-2"
      >
        Para ti, con todo mi amor ✨
      </motion.p>

      {/* Título */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-4xl sm:text-5xl font-extrabold text-gray-800"
      >
        ¡Feliz Cumpleaños! <span className="ml-2">❤️</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-gray-600 mt-2"
      >
        Desliza para empezar esta sorpresa.
      </motion.p>

      {/* Foto estilo Polaroid */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-8"
      >
        <div className="bg-white shadow-lg rounded-sm p-2 pb-6 w-56 sm:w-64 transform rotate-[-1.5deg] hover:rotate-0 transition-transform duration-300">
          <img
            src="/photos/portada.jpg" // 👈 asegúrate que esté en public/photos
            alt="Nosotros"
            className="w-full h-72 object-cover"
          />
          <p className="text-sm text-gray-700 font-medium mt-3">
            Tú & Yo 💕
          </p>
        </div>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-10 flex justify-center"
      >
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex items-start justify-center p-1">
          <motion.div
            className="w-2 h-2 bg-gray-400 rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
