import { useEffect, useRef } from "react";
import Hero from "./components/Hero";
import Cake from "./components/Cake";
import FlipGallery from "./components/FlipGallery";
import Envelope from "./components/Envelope";

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const tryPlay = () => {
      const a = audioRef.current;
      if (!a) return;

      a.currentTime = 25;                 // ⏩ arranca en el segundo 25
      a.volume = 1;
      a.play().catch(() => {
        // Si el navegador bloquea el autoplay, habilitamos el “fallback”:
        const onFirstInteract = () => {
          a.currentTime = 25;
          a.play().catch(() => {});
          window.removeEventListener("pointerdown", onFirstInteract);
          window.removeEventListener("keydown", onFirstInteract);
        };
        window.addEventListener("pointerdown", onFirstInteract, { once: true });
        window.addEventListener("keydown", onFirstInteract, { once: true });
      });
    };

    // Intento de autoplay apenas carga:
    const t = setTimeout(tryPlay, 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-pink-50 to-rose-50">
      {/* Música de fondo */}
      <audio
        ref={audioRef}
        src="/sounds/mananitas.mp3"
        loop
        preload="auto"
        playsInline
      />

      <Hero />
      <Cake />
      <FlipGallery />
      <Envelope />
    </div>
  );
}
