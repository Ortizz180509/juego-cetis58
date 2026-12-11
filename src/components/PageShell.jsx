import Portrait from './Portrait';
import { TEACHER } from '../data/characters';

/* Marco común de las páginas secundarias (Quiénes Somos y 404) */
export default function PageShell({ title, subtitle, tagline, children }) {
  return (
    <div className="w-full max-w-4xl my-auto bg-stone-900/95 border-2 border-amber-700/70 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-md">
      <div className="flex flex-col sm:flex-row items-center gap-5 border-b border-amber-800/70 pb-6">
        <div className="portrait-slot w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-amber-200 to-amber-500 p-1 shadow-xl shrink-0 overflow-hidden border-2 border-amber-400">
          <Portrait names={TEACHER.photos} svg={TEACHER.svg} />
        </div>
        <div className="text-center sm:text-left">
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-amber-100 tracking-tight">{title}</h1>
          <p className="text-amber-200/90 text-base sm:text-lg mt-1 font-medium">{subtitle}</p>
          {tagline && <p className="text-amber-100/70 text-sm mt-1">{tagline}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}
