import { Link } from 'react-router-dom';
import PageShell from './PageShell';
import { TEAM_DESCRIPTION, TEAM_MEMBERS } from '../data/team';

const CARD = 'bg-black/35 border border-amber-800/60 rounded-xl p-4';

export default function AboutPage() {
  return (
    <PageShell
      title="Profe Cristian Romero"
      subtitle="Revisión de Cuadernillos, Sellos y Detección de Excusas + Nivel Mario en Pantalla Completa"
    >
      <h2 className="font-display text-3xl font-bold text-amber-300 mt-6 mb-4 px-5 py-3 rounded-xl border border-amber-700/60 border-l-4 border-l-amber-400 bg-gradient-to-r from-amber-900/50 to-transparent">
        Quiénes Somos
      </h2>

      <div className="space-y-3">
        <section className={CARD}>
          <h3 className="font-display text-lg font-bold text-amber-100">Nuestro Equipo</h3>
          <p className="text-sm text-stone-200 mt-1">Somos estudiantes del CETis 58.</p>
        </section>

        <section className={CARD}>
          <h3 className="font-display text-lg font-bold text-amber-100">Descripción del Juego</h3>
          <p className="text-sm text-stone-200 mt-1 leading-relaxed">{TEAM_DESCRIPTION}</p>
        </section>

        <section className={CARD}>
          <h3 className="font-display text-lg font-bold text-amber-100">Integrantes del Equipo</h3>
          <ul className="list-disc list-inside text-sm text-stone-200 mt-1 space-y-0.5">
            {TEAM_MEMBERS.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="flex justify-center mt-6">
        <Link
          to="/"
          className="flex flex-col items-center px-8 py-2.5 rounded-xl bg-gradient-to-b from-cyan-700 to-cyan-900 hover:from-cyan-600 hover:to-cyan-800 border-2 border-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.45)] transition"
        >
          <span className="font-display font-bold text-lg text-amber-100">➡️ Volver al Inicio</span>
          <span className="text-[11px] text-cyan-100/90">Regresar al Menú Principal</span>
        </Link>
      </div>
    </PageShell>
  );
}
