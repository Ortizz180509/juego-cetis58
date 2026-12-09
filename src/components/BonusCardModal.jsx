import Portrait from './Portrait';
import { BONUS_RUNNER } from '../data/characters';

export default function BonusCardModal({ onSkip, onPlay }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-gradient-to-b from-stone-900 to-stone-950 border-2 border-amber-400 rounded-3xl max-w-md w-full p-6 shadow-2xl text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
          <span>🎮 Nivel Bonus • Pantalla Completa</span>
        </div>

        <div className="w-24 h-24 mx-auto rounded-2xl overflow-hidden border-2 border-amber-400 bg-stone-800 mb-3 portrait-slot">
          <Portrait names={BONUS_RUNNER.photos} svg={BONUS_RUNNER.svg} />
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">¡Nivel de Sellos con Sprites!</h3>
        <p className="text-sm text-stone-300 mt-2 leading-relaxed">
          ¡Sprite de Joseph en pantalla completa! Salta entre plataformas, golpea bloques '?' para sacar sellos y llega a la meta.
        </p>

        <div className="grid grid-cols-2 gap-3 mt-6">
          <button onClick={onSkip} className="py-3 px-4 rounded-2xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-stone-200 font-bold text-sm transition cursor-pointer">
            Seguir directo ➔
          </button>
          <button onClick={onPlay} className="py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 hover:brightness-105 text-stone-950 font-display font-bold text-base shadow-lg transition cursor-pointer">
            ▶ Jugar Nivel
          </button>
        </div>
      </div>
    </div>
  );
}
