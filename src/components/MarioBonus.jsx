import { useEffect, useRef, useState } from 'react';
import { MarioEngine } from '../lib/marioEngine';
import { loadTransparentSprite } from '../lib/photos';
import { BONUS_RUNNER } from '../data/characters';

export default function MarioBonus({ onFinish }) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  const [time, setTime] = useState(24.0);
  const [stamps, setStamps] = useState(0);
  const [lives, setLives] = useState(3);

  useEffect(() => {
    const opts = {
      runner: BONUS_RUNNER,
      runnerImg: null,
      onTime: setTime,
      onStamps: setStamps,
      onLives: setLives,
      onFinish: (result) => onFinishRef.current(result),
    };
    const engine = new MarioEngine(canvasRef.current, opts);
    engineRef.current = engine;
    engine.start();

    loadTransparentSprite(BONUS_RUNNER.photos).then((img) => {
      opts.runnerImg = img;
    });

    return () => engine.stop();
  }, []);

  /* Botones táctiles */
  const touch = (name) => ({
    onPointerDown: (e) => { e.preventDefault(); engineRef.current?.setKey(name, true); },
    onPointerUp: (e) => { e.preventDefault(); engineRef.current?.setKey(name, false); },
    onPointerLeave: (e) => { e.preventDefault(); engineRef.current?.setKey(name, false); },
    onPointerCancel: (e) => { e.preventDefault(); engineRef.current?.setKey(name, false); },
  });

  return (
    <div className="fixed inset-0 z-50 w-screen h-screen bg-sky-950 flex flex-col justify-between overflow-hidden">
      <div className="w-full bg-stone-950/90 border-b-2 border-amber-500/70 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 z-20">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-300 font-display font-bold text-sm">
            🎮 Pasillo 5DV • Pantalla Completa
          </span>
          <span className="text-xs sm:text-sm text-stone-200 font-semibold">Sprite: {BONUS_RUNNER.name}</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="bg-stone-900 border border-stone-700 rounded-xl px-3 py-1 text-center">
            <span className="text-[10px] uppercase text-stone-400 block">Tiempo</span>
            <span className="font-display font-bold text-base sm:text-lg text-amber-300">{time.toFixed(1)}s</span>
          </div>
          <div className="bg-stone-900 border border-stone-700 rounded-xl px-3 py-1 text-center">
            <span className="text-[10px] uppercase text-stone-400 block">Sellos</span>
            <span className="font-display font-bold text-base sm:text-lg text-emerald-400">{stamps}</span>
          </div>
          <div className="bg-stone-900 border border-stone-700 rounded-xl px-3 py-1 text-center">
            <span className="text-[10px] uppercase text-stone-400 block">Vidas</span>
            <span className="font-display font-bold text-base sm:text-lg text-rose-400">{Math.max(0, lives)} ❤️</span>
          </div>
          <button
            onClick={() => engineRef.current?.finish('salir')}
            className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-xs font-bold text-stone-200 cursor-pointer"
          >
            Terminar
          </button>
        </div>
      </div>

      <div className="relative flex-1 w-full h-full overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />

        <div className="absolute bottom-3 inset-x-3 flex flex-wrap items-center justify-between gap-3 pointer-events-none z-20">
          <div className="pointer-events-auto bg-stone-950/80 border border-stone-700/80 rounded-xl px-3.5 py-2 text-xs text-stone-200 backdrop-blur-sm">
            <strong className="text-amber-300">A / D</strong> o <strong className="text-amber-300">◀ / ▶</strong> caminar •{' '}
            <strong className="text-amber-300">Espacio / W / ▲</strong> saltar • Pisa enemigos o golpea{' '}
            <strong className="text-amber-300">?</strong>
          </div>
          <div className="pointer-events-auto flex items-center gap-2">
            <button {...touch('left')} className="px-4 py-3 rounded-xl bg-stone-900/90 active:bg-amber-600 border border-stone-600 font-bold text-base shadow-lg cursor-pointer">◀</button>
            <button {...touch('right')} className="px-4 py-3 rounded-xl bg-stone-900/90 active:bg-amber-600 border border-stone-600 font-bold text-base shadow-lg cursor-pointer">▶</button>
            <button {...touch('jump')} className="px-5 py-3 rounded-xl bg-emerald-600/95 active:bg-emerald-500 text-white font-display font-bold text-sm sm:text-base shadow-lg cursor-pointer">SALTAR ⬆</button>
          </div>
        </div>
      </div>
    </div>
  );
}
