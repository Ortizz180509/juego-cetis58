/* Lógica pura del juego (sin React ni DOM) */
import { DB } from '../data/db';

export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickRandomVariant(student) {
  const pool = student.variants && student.variants.length > 0 ? student.variants : [student];
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  return {
    name: student.name,
    group: student.group,
    photos: student.photos,
    spritePalette: student.spritePalette || { skin: '#d6a17c', hair: '#181818', shirt: '#2563eb', pants: '#1e293b' },
    svg: student.svg,
    stamps: chosen.stamps,
    visual: chosen.visual,
    excuse: chosen.excuse,
    notebook: chosen.notebook,
    prefecture: chosen.prefecture,
    history: chosen.history,
    truth: chosen.truth,
    why: chosen.why,
  };
}

export function buildQueue(mode) {
  return shuffleArray(DB[mode].map(pickRandomVariant));
}

/** Turnos (1-based) después de los cuales aparece el nivel bonus: cada 3 o 4 alumnos. */
export function computeBonusTurns(totalStudents) {
  const triggers = new Set();
  let step = Math.random() < 0.5 ? 3 : 4;
  while (step < totalStudents) {
    triggers.add(step);
    step += Math.random() < 0.5 ? 3 : 4;
  }
  return triggers;
}

export function getRank(correctCount, total) {
  if (correctCount === total) {
    return {
      title: '🏆 Leyenda del CETis 58',
      desc: `¡Criterio impecable, Profe Cristian Romero! Acertaste los ${total} casos sin dejarte engañar.`,
    };
  }
  if (correctCount >= 6) {
    return {
      title: '🎖️ Maestro de Colmillo Afilado',
      desc: 'Excelente revisión en semana de calificaciones. Muy pocas excusas lograron pasarte.',
    };
  }
  if (correctCount >= 4) {
    return {
      title: '📋 Buen Ojo Docente',
      desc: 'Acertaste la mayoría de los turnos; con un poco más de atención a las fechas sumarás más.',
    };
  }
  return {
    title: '📘 Docente en Práctica',
    desc: 'Buen intento revisando cuadernillos. Revisa más a detalle la bitácora y el historial.',
  };
}

export const DIFFICULTY_BADGES = {
  facil: {
    label: 'Modo Fácil',
    className: 'px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40',
  },
  normal: {
    label: 'Modo Normal',
    className: 'px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40',
  },
  dificil: {
    label: 'Modo Difícil',
    className: 'px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/40',
  },
};
