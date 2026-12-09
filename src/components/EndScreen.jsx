import { getRank } from '../lib/gameLogic';

export default function EndScreen({ score, correct, total, bestStreak, log, onRepeat, onMenu }) {
  const rank = getRank(correct, total);

  return (
    <div className="w-full max-w-3xl my-auto bg-stone-900/95 border-2 border-amber-600/70 rounded-3xl p-6 sm:p-10 shadow-2xl">
      <div className="text-center border-b border-stone-700 pb-6">
        <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
          Acta de Calificaciones • CETis 58
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">Reporte del Profe Cristian Romero</h2>
        <p className="font-display text-xl sm:text-2xl font-bold text-amber-400 mt-2">{rank.title}</p>
        <p className="text-sm text-stone-300 mt-1 max-w-xl mx-auto">{rank.desc}</p>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 my-6">
        <div className="bg-black/40 border border-stone-700 rounded-2xl p-4 text-center">
          <span className="text-xs text-stone-400 uppercase block">Puntaje Final</span>
          <span className="font-display text-2xl sm:text-3xl font-bold text-emerald-400 mt-1 block">{score} pts</span>
        </div>
        <div className="bg-black/40 border border-stone-700 rounded-2xl p-4 text-center">
          <span className="text-xs text-stone-400 uppercase block">Aciertos</span>
          <span className="font-display text-2xl sm:text-3xl font-bold text-amber-300 mt-1 block">{correct} / {total}</span>
        </div>
        <div className="bg-black/40 border border-stone-700 rounded-2xl p-4 text-center">
          <span className="text-xs text-stone-400 uppercase block">Mejor Racha</span>
          <span className="font-display text-2xl sm:text-3xl font-bold text-orange-400 mt-1 block">{bestStreak} 🔥</span>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">Resumen de alumnos revisados:</h3>
        <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
          {log.map((item, i) => (
            <div key={i} className="flex items-center justify-between bg-black/40 border border-stone-700/80 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm">
              <div>
                <span className="font-bold text-white">{item.name}</span>
                <span className="block text-[11px] text-stone-400">
                  {item.truth ? 'Era verdad' : 'Era mentira'} • Decidiste: {item.believed ? 'Creerle' : 'No creerle'}
                </span>
              </div>
              <span className="text-lg">{item.correct ? '✅' : '❌'}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button onClick={onRepeat} className="py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-base shadow-lg transition cursor-pointer">
          🔄 Repetir Dificultad
        </button>
        <button onClick={onMenu} className="py-3.5 px-5 rounded-2xl bg-stone-700 hover:bg-stone-600 text-white font-display font-bold text-base shadow-lg transition cursor-pointer">
          🎛️ Cambiar Dificultad
        </button>
      </div>
    </div>
  );
}
