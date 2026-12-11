import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PageShell from './PageShell';
import illustration from '../assets/404-ilustracion.png';

export default function NotFoundPage() {
  const { pathname } = useLocation();
  const [showReport, setShowReport] = useState(false);
  const [copied, setCopied] = useState(false);

  const report = `Error 404 - Juego CETis 58\nRuta solicitada: ${pathname}\nFecha: ${new Date().toLocaleString('es-MX')}`;

  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Fondo de cuadrícula propio de esta página */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(180,83,9,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(180,83,9,.35) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <PageShell
        title="ERROR 404 - Página No Encontrada"
        subtitle="Revisión de Cuadernillos, Sellos y Detección de Excusas"
        tagline="¡Ups! Parece que esta página se dio a la fuga."
      >
        <div className="flex flex-col items-center text-center mt-6">
          <img
            src={illustration}
            alt="404: el profe busca la página con una lupa"
            className="w-full max-w-md select-none"
            style={{
              WebkitMaskImage: 'radial-gradient(ellipse at center, #000 62%, transparent 100%)',
              maskImage: 'radial-gradient(ellipse at center, #000 62%, transparent 100%)',
            }}
          />

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-amber-300 mt-4 leading-tight">
            ¡ERROR 404!<br />PÁGINA NO ENCONTRADA
          </h2>
          <p className="text-sm text-stone-300 mt-3">
            El aula que buscas no existe o el alumno olvidó su cuaderno.
          </p>
          <p className="text-xs text-stone-500 mt-1 font-typewriter">Ruta: {pathname}</p>

          <div className="flex flex-wrap items-stretch justify-center gap-4 mt-6">
            <Link
              to="/"
              className="flex flex-col items-center px-6 py-2.5 rounded-xl bg-amber-900/30 border-2 border-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.4)] hover:bg-amber-800/40 transition"
            >
              <span className="font-display font-bold text-amber-200">↩️ Volver al Inicio ]</span>
              <span className="text-[11px] text-amber-100/70">Regresar al Menú Principal</span>
            </Link>

            <button
              onClick={() => setShowReport((v) => !v)}
              aria-expanded={showReport}
              className="flex flex-col items-center px-6 py-2.5 rounded-xl bg-rose-950/40 border-2 border-rose-600 hover:bg-rose-900/40 transition cursor-pointer"
            >
              <span className="font-display font-bold text-rose-400">[ Reportar Error ]</span>
              <span className="text-[11px] text-rose-200/70">Revisar Bitácora</span>
            </button>
          </div>

          {showReport && (
            <div className="mt-4 w-full max-w-md text-left bg-black/50 border border-rose-800/70 rounded-xl p-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-300">Bitácora del error</span>
              <pre className="text-xs text-stone-200 font-typewriter whitespace-pre-wrap mt-2">{report}</pre>
              <button
                onClick={copyReport}
                className="mt-3 px-4 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                {copied ? '✔ Copiado' : '📋 Copiar reporte'}
              </button>
            </div>
          )}
        </div>
      </PageShell>
    </>
  );
}
