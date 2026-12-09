import { useState } from 'react';
import Portrait from './Portrait';
import { TEACHER } from '../data/characters';
import { DIFFICULTY_BADGES } from '../lib/gameLogic';
import { playSound } from '../lib/audio';
import { useTypewriter } from '../hooks/useTypewriter';

const TAB_ACTIVE = {
  notebook: 'desk-tab active bg-amber-100 text-stone-900 font-bold text-xs sm:text-sm py-3 px-2 rounded-t-2xl border-t-2 border-x-2 border-amber-300 flex items-center justify-center gap-1.5 cursor-pointer',
  prefectura: 'desk-tab active bg-white text-slate-900 font-bold text-xs sm:text-sm py-3 px-2 rounded-t-2xl border-t-2 border-x-2 border-slate-300 flex items-center justify-center gap-1.5 cursor-pointer',
  history: 'desk-tab active bg-slate-900 text-amber-300 font-bold text-xs sm:text-sm py-3 px-2 rounded-t-2xl border-t-2 border-x-2 border-slate-700 flex items-center justify-center gap-1.5 cursor-pointer',
};
const TAB_IDLE =
  'desk-tab bg-stone-800 text-stone-300 hover:bg-stone-700 font-bold text-xs sm:text-sm py-3 px-2 rounded-t-2xl border-t border-x border-stone-600 flex items-center justify-center gap-1.5 cursor-pointer';

const TABS = [
  { id: 'notebook', icon: '📓', label: 'Cuadernillo' },
  { id: 'prefectura', icon: '📋', label: 'Prefectura' },
  { id: 'history', icon: '🗂️', label: 'Historial' },
];

/* Escritorio de revisión. Se monta de nuevo en cada turno (key) para reiniciar pestaña, texto y animación. */
function Desk({ student, locked, stamp, onDecision }) {
  const [tab, setTab] = useState('notebook');
  const { shown, done, finish } = useTypewriter(student.excuse);

  const switchTab = (t) => {
    playSound('paper');
    setTab(t);
  };

  const decide = (believed) => {
    if (locked) return;
    finish();
    onDecision(believed);
  };

  return (
    <main className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      {/* ---------- Alumno ---------- */}
      <section className="lg:col-span-5 bg-gradient-to-b from-stone-800/95 to-stone-900/95 border-2 border-amber-900/80 rounded-3xl p-5 flex flex-col justify-between shadow-2xl relative overflow-hidden">
        <div className="student-enter relative z-10 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-3 gap-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/35 text-amber-200 text-xs font-bold">
              {student.group}
            </span>
            <span className="px-3 py-1 rounded-full bg-rose-950/80 border border-rose-400/40 text-rose-200 text-xs font-bold">
              Sellos: {student.stamps} / 8
            </span>
          </div>

          <div className="portrait-slot w-40 h-44 sm:w-44 sm:h-48 rounded-2xl bg-gradient-to-b from-sky-200/20 to-black/50 border-2 border-amber-500/60 p-1.5 shadow-inner flex items-center justify-center mb-3 overflow-hidden">
            <div className="w-full h-full rounded-xl overflow-hidden flex items-center justify-center">
              <Portrait names={student.photos} svg={student.svg} />
            </div>
          </div>

          <h2 className="font-display text-2xl font-bold text-white text-center leading-tight">{student.name}</h2>
          <p className="text-xs text-amber-300/85 italic text-center mt-1">"{student.visual}"</p>
        </div>

        <div onClick={finish} className="relative z-10 mt-4 bg-white text-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl border-2 border-slate-300 cursor-pointer">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-800">🗣️ Excusa del alumno:</span>
            {!done && <span className="text-[10px] text-slate-400">Clic para acelerar</span>}
          </div>
          <p className="text-sm sm:text-base leading-relaxed font-medium text-slate-800 min-h-[78px]">{shown}</p>
        </div>

        <div className="relative z-10 mt-5 pt-4 border-t border-stone-700/80">
          <div className="grid grid-cols-2 gap-3">
            <button
              disabled={locked}
              onClick={() => decide(true)}
              className="btn-stamp-accept text-white font-display font-bold py-3.5 px-3 rounded-2xl flex flex-col items-center justify-center gap-0.5 cursor-pointer"
            >
              <span className="text-base sm:text-lg">✅ CREERLE</span>
              <span className="text-[11px] font-sans font-semibold opacity-95">Poner Sello</span>
            </button>
            <button
              disabled={locked}
              onClick={() => decide(false)}
              className="btn-stamp-reject text-white font-display font-bold py-3.5 px-3 rounded-2xl flex flex-col items-center justify-center gap-0.5 cursor-pointer"
            >
              <span className="text-base sm:text-lg">❌ NO CREERLE</span>
              <span className="text-[11px] font-sans font-semibold opacity-95">Rechazar Excusa</span>
            </button>
          </div>
        </div>
      </section>

      {/* ---------- Evidencias ---------- */}
      <section className="lg:col-span-7 flex flex-col">
        <div className="grid grid-cols-3 gap-2 px-2">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => switchTab(t.id)} className={tab === t.id ? TAB_ACTIVE[t.id] : TAB_IDLE}>
              <span>{t.icon}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 bg-amber-950/65 border-2 border-amber-800/80 rounded-b-3xl rounded-tr-3xl p-4 sm:p-6 shadow-2xl relative min-h-[390px] flex flex-col">
          {stamp && (
            <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none bg-black/15 rounded-3xl">
              <div
                className="stamp-mark text-3xl sm:text-5xl"
                style={{ color: stamp === 'accept' ? '#15803d' : '#b91c1c' }}
              >
                {stamp === 'accept' ? 'SELLADO' : 'RECHAZADO'}
              </div>
            </div>
          )}

          {tab === 'notebook' && (
            <div className="notebook-paper flex-1 rounded-2xl p-5 pl-11 sm:pl-14 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between border-b-2 border-slate-400 pb-2 mb-4 gap-2">
                  <div>
                    <span className="text-[11px] font-typewriter uppercase text-slate-500 block">EVIDENCIA FÍSICA • REVISIÓN DE SELLOS</span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-800">Cuadernillo del Alumno</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-white text-xs font-typewriter font-bold">
                    Estado: {student.notebook.condition}
                  </span>
                </div>

                <div className="space-y-3 font-typewriter text-sm sm:text-base text-slate-800">
                  <div className="bg-white/75 p-3.5 rounded-xl border border-slate-300">
                    <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Revisión de hojas, tinta y actividades:</span>
                    <p className="leading-relaxed">{student.notebook.details}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-300">
                <span className="text-xs font-typewriter font-bold text-slate-600 uppercase block mb-2">
                  Control visual de sellos (8 actividades):
                </span>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {student.notebook.pattern.map((stamped, i) =>
                    stamped === 1 ? (
                      <div key={i} className="h-10 rounded-lg border-2 border-emerald-700 bg-emerald-100 flex flex-col items-center justify-center text-emerald-800 font-typewriter font-bold text-[10px]">
                        <span>#{i + 1}</span>
                        <span>✔</span>
                      </div>
                    ) : (
                      <div key={i} className="h-10 rounded-lg border border-dashed border-slate-400 bg-white/70 flex flex-col items-center justify-center text-slate-400 font-typewriter text-[10px]">
                        <span>#{i + 1}</span>
                        <span>—</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === 'prefectura' && (
            <div className="clipboard-paper flex-1 rounded-2xl p-5 flex flex-col justify-between border-t-8 border-rose-900">
              <div>
                <div className="flex items-center justify-between border-b-2 border-slate-300 pb-3 mb-4">
                  <div>
                    <span className="text-[11px] font-typewriter uppercase text-rose-800 font-bold block">REGISTRO OFICIAL • CETIS 58</span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">Bitácora de Prefectura y Trabajo Social</h3>
                  </div>
                  <span className="text-2xl">📎</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-100 border-l-4 border-rose-800 font-typewriter text-sm sm:text-base text-slate-800 leading-relaxed">
                  {student.prefecture}
                </div>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-amber-100 border border-amber-300 text-xs text-amber-950 font-medium">
                💡 <strong>Nota:</strong> Los oficios de comisión, justificantes médicos y reportes de asistencia quedan asentados aquí.
              </div>
            </div>
          )}

          {tab === 'history' && (
            <div className="bg-slate-900 text-slate-100 flex-1 rounded-2xl p-5 border border-slate-700 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-4">
                  <div>
                    <span className="text-[11px] uppercase text-amber-400 font-bold tracking-wider block">SEGUIMIENTO DEL PARCIAL</span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">Historial del Alumno en Clase</h3>
                  </div>
                  <span className="text-2xl">🗂️</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700 text-sm sm:text-base text-slate-200 leading-relaxed">
                  {student.history}
                </div>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-slate-800/70 border border-slate-700 text-xs text-slate-300">
                🔍 <strong>Tip del Profe Cristian:</strong> Revisa si el comportamiento del alumno coincide con su historial o si intenta aprovecharse de un descuido.
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default function GameScreen({
  difficulty, student, turnKey, index, total, score, streak,
  locked, stamp, muted, onToggleMute, onExit, onDecision,
}) {
  const badge = DIFFICULTY_BADGES[difficulty];

  return (
    <div className="w-full max-w-6xl flex flex-col gap-4 my-auto">
      <header className="bg-stone-900/95 border border-amber-800/70 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="portrait-slot w-11 h-11 rounded-xl overflow-hidden border border-amber-400/70 bg-stone-800 shrink-0">
            <Portrait names={TEACHER.photos} svg={TEACHER.svg} />
          </div>
          <div>
            <span className="text-[11px] text-amber-300 block font-bold uppercase tracking-wider">CETis 58 • Escritorio Docente</span>
            <span className="font-display font-bold text-sm sm:text-base text-white">Profe Cristian Romero</span>
          </div>
          <div className={badge.className}>{badge.label}</div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="bg-black/45 px-3 py-1.5 rounded-xl border border-stone-700 text-center">
            <span className="text-[10px] uppercase tracking-wider text-stone-400 block">Turno</span>
            <span className="font-display font-bold text-sm sm:text-base text-amber-200">{Math.min(index + 1, total)} / {total}</span>
          </div>
          <div className="bg-black/45 px-3 py-1.5 rounded-xl border border-stone-700 text-center">
            <span className="text-[10px] uppercase tracking-wider text-stone-400 block">Puntos</span>
            <span className="font-display font-bold text-sm sm:text-base text-emerald-400">{score}</span>
          </div>
          <div className="bg-black/45 px-3 py-1.5 rounded-xl border border-stone-700 text-center">
            <span className="text-[10px] uppercase tracking-wider text-stone-400 block">Racha</span>
            <span className="font-display font-bold text-sm sm:text-base text-orange-400">{streak} 🔥</span>
          </div>
          <button
            onClick={onToggleMute}
            title="Silenciar o activar sonido"
            className="p-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-amber-200 transition cursor-pointer"
          >
            {muted ? '🔇' : '🔊'}
          </button>
          <button onClick={onExit} className="p-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-stone-300 text-xs font-bold transition cursor-pointer">
            Salir
          </button>
        </div>
      </header>

      <Desk key={turnKey} student={student} locked={locked} stamp={stamp} onDecision={onDecision} />
    </div>
  );
}
