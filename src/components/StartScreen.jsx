import { Link } from 'react-router-dom';
import Portrait from './Portrait';
import { TEACHER } from '../data/characters';

const LEVELS = [
  {
    id: 'facil',
    badge: 'Modo Fácil • 8',
    dot: '🟢',
    title: 'Mentiras Obvias',
    desc: 'Incluye a Farid, Javier, Cristian, Erick y Joseph en orden aleatorio con historias rotativas y nivel bonus.',
    btn: 'group text-left bg-gradient-to-b from-emerald-950/90 to-stone-950 hover:from-emerald-900/90 hover:to-stone-900 border-2 border-emerald-500/50 hover:border-emerald-400 rounded-2xl p-5 transition-all shadow-lg hover:-translate-y-1 cursor-pointer',
    badgeCls: 'px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase',
    titleCls: 'font-display text-xl font-bold text-white group-hover:text-emerald-200',
    descCls: 'text-xs text-emerald-100/80 mt-2 leading-relaxed',
  },
  {
    id: 'normal',
    badge: 'Modo Normal • 8',
    dot: '🟡',
    title: 'Buen Ojo Docente',
    desc: 'Con Farid, Javier, Cristian, Erick y Joseph más compañeros. Compara fechas, tinta, prefectura e historial.',
    btn: 'group text-left bg-gradient-to-b from-amber-900/80 to-stone-950 hover:from-amber-800/90 hover:to-stone-900 border-2 border-amber-500/50 hover:border-amber-400 rounded-2xl p-5 transition-all shadow-lg hover:-translate-y-1 cursor-pointer',
    badgeCls: 'px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 text-xs font-bold uppercase',
    titleCls: 'font-display text-xl font-bold text-white group-hover:text-amber-200',
    descCls: 'text-xs text-amber-100/80 mt-2 leading-relaxed',
  },
  {
    id: 'dificil',
    badge: 'Modo Difícil • 8',
    dot: '🔴',
    title: 'Colmillo Afilado',
    desc: 'Farid, Javier, Cristian, Erick y Joseph junto a otros casos con contradicciones sutiles y nivel con sprites.',
    btn: 'group text-left bg-gradient-to-b from-rose-950/90 to-stone-950 hover:from-rose-900/90 hover:to-stone-900 border-2 border-rose-500/50 hover:border-rose-400 rounded-2xl p-5 transition-all shadow-lg hover:-translate-y-1 cursor-pointer',
    badgeCls: 'px-2.5 py-0.5 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold uppercase',
    titleCls: 'font-display text-xl font-bold text-white group-hover:text-rose-200',
    descCls: 'text-xs text-rose-100/80 mt-2 leading-relaxed',
  },
];

const STEPS = [
  {
    icon: '🗣️',
    title: '1. Escucha al Alumno',
    body: 'Cada estudiante pasa a tu escritorio en orden aleatorio con su cuadernillo y te explica por qué le falta algún sello.',
  },
  {
    icon: '🔍',
    title: '2. Cruza las Evidencias',
    body: (
      <>
        Revisa su <strong>Cuadernillo</strong>, la <strong>Bitácora de Prefectura</strong> y el <strong>Historial</strong> antes de decidir.
      </>
    ),
  },
  {
    icon: '🎮',
    title: '3. Nivel Bonus en Pantalla Completa',
    body: (
      <>
        Cada 3 o 4 alumnos entra la tarjeta para jugar el nivel a pantalla completa con <strong>sprites de Joseph</strong>.
      </>
    ),
  },
];

/* Tarjeta que muestra la excusa traída de la API pública Excuser */
function ExcuserCard({ excuser, onRefresh }) {
  return (
    <div className="mt-6 bg-black/35 border border-sky-700/60 rounded-2xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
          🌐 Excusa del día • API Excuser
        </span>
        <button
          onClick={onRefresh}
          disabled={excuser.status === 'loading'}
          className="px-3 py-1 rounded-lg bg-sky-900/60 hover:bg-sky-800/70 border border-sky-600/60 text-sky-100 text-xs font-bold disabled:opacity-50 cursor-pointer"
        >
          🔄 Otra excusa
        </button>
      </div>

      {excuser.status === 'loading' && (
        <p className="text-sm text-stone-400 animate-pulse">Consultando excusa a la API…</p>
      )}

      {excuser.status === 'ok' && (
        <>
          <p className="text-sm sm:text-base text-stone-100 italic">"{excuser.excuse}"</p>
          <p className="text-[11px] text-stone-400 mt-2">
            Categoría: {excuser.category} • Fuente: Excuser (Public APIs). ¿Tú le creerías, Profe?
          </p>
        </>
      )}

      {excuser.status === 'error' && (
        <p className="text-sm text-rose-300">
          No se pudo conectar con la API de excusas. El juego funciona igual; intenta con "Otra excusa".
        </p>
      )}
    </div>
  );
}

export default function StartScreen({ onStart, excuser, onRefreshExcuse }) {
  return (
    <div className="w-full max-w-4xl my-auto bg-stone-900/95 border-2 border-amber-700/70 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-md">
      <div className="flex flex-col md:flex-row items-center gap-6 border-b border-amber-800/70 pb-6">
        <div className="portrait-slot w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-amber-200 to-amber-500 p-1 shadow-xl shrink-0 overflow-hidden border-2 border-amber-400">
          <Portrait names={TEACHER.photos} svg={TEACHER.svg} />
        </div>

        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/90 border border-amber-400/50 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
            <span>🏫 CETis 58 • Semana de Calificaciones</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-amber-100 tracking-tight">
            Profe Cristian Romero
          </h1>
          <p className="text-amber-200/90 text-base sm:text-lg mt-1 font-medium">
            Revisión de Cuadernillos, Sellos y Detección de Excusas + Nivel Mario en Pantalla Completa
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
        {STEPS.map((s) => (
          <div key={s.title} className="bg-black/35 border border-amber-800/50 rounded-2xl p-4">
            <div className="text-2xl mb-1">{s.icon}</div>
            <h3 className="font-bold text-amber-200 text-sm uppercase tracking-wide">{s.title}</h3>
            <p className="text-xs sm:text-sm text-amber-100/80 mt-1">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <h2 className="font-display text-xl font-bold text-center text-amber-200 mb-4">
          Selecciona el nivel de dificultad:
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {LEVELS.map((lv) => (
            <button key={lv.id} onClick={() => onStart(lv.id)} className={lv.btn}>
              <div className="flex items-center justify-between mb-2">
                <span className={lv.badgeCls}>{lv.badge}</span>
                <span className="text-xl">{lv.dot}</span>
              </div>
              <h3 className={lv.titleCls}>{lv.title}</h3>
              <p className={lv.descCls}>{lv.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <ExcuserCard excuser={excuser} onRefresh={onRefreshExcuse} />

      <div className="flex justify-center mt-6">
        <Link
          to="/quienes-somos"
          className="px-5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-amber-700/60 text-amber-200 text-sm font-bold transition"
        >
          👥 Quiénes Somos
        </Link>
      </div>
    </div>
  );
}
