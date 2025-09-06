import { useEffect, useMemo, useState } from "react";
import confetti from "canvas-confetti";

const TOTAL = 28;
const ROWS = 14; // 14 atrás + 14 adelante

// Colores pastel de las velas
const COLORS = ["#F9A8D4","#FDBA74","#FDE68A","#86EFAC","#93C5FD","#C4B5FD"];

// ---- Vela individual (alta o pequeña) ----
function Candle({
  index,
  onOff,
  tall = false,
}: {
  index: number;
  onOff: (i: number) => void;
  tall?: boolean;
}) {
  const [off, setOff] = useState(false);

  const h = tall ? 72 : 56; // px
  const body = {
    height: h,
    width: 10,
    borderRadius: 6,
    background: `repeating-linear-gradient(
      45deg,
      ${COLORS[index % COLORS.length]},
      ${COLORS[index % COLORS.length]} 6px,
      #ffffff 6px,
      #ffffff 10px
    )`,
  } as React.CSSProperties;

  return (
    <button
      aria-label={`Apagar vela ${index + 1}`}
      onClick={() => {
        if (!off) {
          setOff(true);
          onOff(index);
        }
      }}
      className="relative mx-[3px] active:scale-95"
      style={{ height: h + 10, width: 10 }}
    >
      {/* mecha */}
      <span className={`absolute -top-2 left-1/2 -translate-x-1/2 h-3 w-[2px] bg-neutral-700 ${off ? "opacity-40" : ""}`} />

      {/* flama */}
      {!off && (
        <span
          className="absolute -top-5 left-1/2 -translate-x-1/2 h-4 w-3 rounded-full bg-gradient-to-b from-yellow-300 to-orange-500 drop-shadow-[0_0_6px_rgba(255,200,0,0.85)]"
          style={{ animation: "flicker 1.2s ease-in-out infinite", transformOrigin: "bottom center" }}
        />
      )}

      {/* cera redondeada */}
      <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-5 rounded-full bg-white/90" />
      {/* cuerpo rayado */}
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2" style={body} />
    </button>
  );
}

export default function Cake() {
  const [offCount, setOffCount] = useState(0);
  const done = offCount >= TOTAL;

  // 28 índices: 0..27
  const candles = useMemo(() => new Array(TOTAL).fill(0).map((_, i) => i), []);

  useEffect(() => {
    if (!done) return;
    const end = Date.now() + 1200;
    const tick = () => {
      confetti({ particleCount: 60, spread: 70, startVelocity: 40, origin: { y: 0.6 } });
      if (Date.now() < end) requestAnimationFrame(tick);
    };
    tick();
  }, [done]);

  return (
    <section className="px-4 py-14">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-extrabold">🎂 ¡Sopla las velitas mi amor!</h2>
        <p className="text-sm text-neutral-600">Toca cada una para apagarlas y pedir tu deseo</p>
      </div>

      {/* ESCENA */}
      <div className="relative mx-auto w-[340px] h-[270px]">
        {/* Fila trasera (14 altas) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-6 z-10 flex justify-between w-[290px]">
          {candles.slice(0, ROWS).map((i) => (
            <Candle key={i} index={i} tall onOff={() => setOffCount((c) => c + 1)} />
          ))}
        </div>

        {/* Fila delantera (14 pequeñas), un poco más abajo y con mayor z-index */}
        <div className="absolute left-1/2 -translate-x-1/2 top-10 z-20 flex justify-between w-[300px]">
          {candles.slice(ROWS).map((i) => (
            <Candle key={i} index={i} tall={false} onOff={() => setOffCount((c) => c + 1)} />
          ))}
        </div>

        {/* ---------- PASTEL REALISTA ---------- */}
        {/* plato */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[300px] h-6 rounded-full bg-neutral-200 shadow-inner" />
        {/* capa inferior (bizcocho) */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[300px] h-[130px] rounded-3xl bg-rose-200 border border-rose-300 shadow-md" />
        {/* betún superior */}
        <div className="absolute bottom-[170px] left-1/2 -translate-x-1/2 w-[260px] h-8 rounded-full bg-white shadow-sm z-10" />
        {/* goteos del betún */}
        <div className="absolute bottom-[150px] left-1/2 -translate-x-1/2 w-[260px] z-10 flex justify-between px-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <span
              key={i}
              className="block w-7 bg-white rounded-b-2xl shadow-sm"
              style={{ height: [22, 16, 26, 14, 20, 18, 24][i] }}
            />
          ))}
        </div>
        {/* chispitas */}
        <div className="absolute bottom-[178px] left-1/2 -translate-x-1/2 w-[240px] h-5 overflow-visible z-20 pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="absolute h-1 w-1 rounded-full"
              style={{
                background: COLORS[i % COLORS.length],
                left: `${(i * 12) % 240}px`,
                top: `${(i % 2) * 8}px`,
                opacity: 0.9,
              }}
            />
          ))}
        </div>
      </div>

      {/* Mensaje final */}
      {done && (
        <div className="mt-6 text-green-600 font-semibold text-center animate-bounce">
          ¡Velitas apagadas! 🎉 ¡Sigue bajando!
        </div>
      )}

      {/* keyframes flama */}
      <style>{`
        @keyframes flicker {
          0%   { transform: rotate(8deg)  scale(1);   opacity: .95; }
          50%  { transform: rotate(3deg)  scale(1.06); opacity: 1;   }
          100% { transform: rotate(8deg)  scale(1);   opacity: .9;  }
        }
      `}</style>
    </section>
  );
}
