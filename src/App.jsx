import { useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import FeedbackModal from './components/FeedbackModal';
import BonusCardModal from './components/BonusCardModal';
import MarioBonus from './components/MarioBonus';
import EndScreen from './components/EndScreen';
import ExitModal from './components/ExitModal';
import AboutPage from './components/AboutPage';
import NotFoundPage from './components/NotFoundPage';
import { buildQueue, computeBonusTurns } from './lib/gameLogic';
import { initAudio, playSound, setMuted } from './lib/audio';
import { preloadJosephSprites } from './lib/photos';

const INITIAL = {
  screen: 'start', // 'start' | 'game' | 'end'
  difficulty: 'facil',
  queue: [],
  index: 0,
  turnKey: 0,
  score: 100,
  streak: 0,
  bestStreak: 0,
  correct: 0,
  log: [],
  bonusTurns: new Set(),
};

/* API pública seleccionada de Public APIs (github.com/public-apis/public-apis):
   Excuser · categoría Entertainment · sin autenticación · devuelve [{ id, excuse, category }] */
const EXCUSER_URL = 'https://excuser-three.vercel.app/v1/excuse/college';

const ICON_BASE = 'w-14 h-14 rounded-2xl flex items-center justify-center text-3xl';
const BADGE_BASE = 'text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full';

export default function App() {
  const [game, setGame] = useState(INITIAL);
  const [locked, setLocked] = useState(false);
  const [stamp, setStamp] = useState(null); // 'accept' | 'reject' | null
  const [feedback, setFeedback] = useState(null);
  const [bonusCard, setBonusCard] = useState(false);
  const [marioOn, setMarioOn] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [muted, setMutedState] = useState(false);

  const decisionTimer = useRef(null);
  useEffect(() => () => clearTimeout(decisionTimer.current), []);

  /* ---------- Consumo de la API Excuser ---------- */
  const [excuser, setExcuser] = useState({ status: 'loading', excuse: '', category: '' });

  const fetchExcuse = useCallback(async (signal) => {
    setExcuser((prev) => ({ ...prev, status: 'loading' }));
    try {
      const res = await fetch(EXCUSER_URL, { signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const item = Array.isArray(data) ? data[0] : data;
      if (!item || !item.excuse) throw new Error('Respuesta sin excusa');
      setExcuser({ status: 'ok', excuse: item.excuse, category: item.category || 'college' });
    } catch (err) {
      if (err.name === 'AbortError') return; // el componente se desmontó
      setExcuser({ status: 'error', excuse: '', category: '' });
    }
  }, []);

  // Al abrir la app se pide una excusa; se cancela si el componente se desmonta
  useEffect(() => {
    const controller = new AbortController();
    fetchExcuse(controller.signal);
    return () => controller.abort();
  }, [fetchExcuse]);

  /* ---------- Flujo ---------- */
  const startGame = (difficulty) => {
    initAudio();
    playSound('paper');
    preloadJosephSprites();
    const queue = buildQueue(difficulty);
    setGame({
      ...INITIAL,
      screen: 'game',
      difficulty,
      queue,
      bonusTurns: computeBonusTurns(queue.length),
    });
    setLocked(false);
    setStamp(null);
    setFeedback(null);
  };

  /** Prepara el escritorio para un nuevo alumno (reinicia pestaña, texto y animación). */
  const loadStudent = () => {
    setLocked(false);
    setStamp(null);
    setGame((g) => ({ ...g, turnKey: g.turnKey + 1 }));
  };

  const makeDecision = (believed) => {
    if (locked) return;
    setLocked(true);

    const student = game.queue[game.index];
    const isCorrect = believed === student.truth;

    playSound('stamp');
    setStamp(believed ? 'accept' : 'reject');

    let { score, streak, bestStreak, correct } = game;
    let delta;
    if (isCorrect) {
      correct++;
      streak++;
      if (streak > bestStreak) bestStreak = streak;
      delta = streak >= 3 ? 25 : 15;
      score += delta;
    } else {
      streak = 0;
      delta = -20;
      score = Math.max(0, score + delta);
    }

    setGame((g) => ({
      ...g,
      score,
      streak,
      bestStreak,
      correct,
      log: [...g.log, { name: student.name, truth: student.truth, believed, correct: isCorrect }],
    }));

    const hasMore = game.index + 1 < game.queue.length;
    const triggersBonus = hasMore && game.bonusTurns.has(game.index + 1);

    decisionTimer.current = setTimeout(() => {
      playSound(isCorrect ? 'success' : 'error');
      setFeedback({
        kind: 'student',
        icon: isCorrect ? '🎯' : '😬',
        iconCls: `${ICON_BASE} ${isCorrect ? 'bg-emerald-500/20 border border-emerald-400' : 'bg-rose-500/20 border border-rose-400'}`,
        badge: student.truth ? '✅ EXCUSA VERDADERA' : '🚨 EXCUSA FALSA',
        badgeCls: `${BADGE_BASE} ${student.truth ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`,
        title: isCorrect
          ? believed ? '¡Buen sello, Profe Cristian!' : '¡Mentira detectada!'
          : believed ? '¡Te chamaquearon esta vez!' : '¡Era verdad, Profe!',
        explanation: student.why,
        points: isCorrect ? `+${delta} pts` : `${delta} pts`,
        pointsCls: `font-display text-xl font-bold ${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`,
        nextLabel: !hasMore
          ? 'Ver Resultados Finales 🏆'
          : triggersBonus ? 'Continuar (Nivel Bonus) 🎮' : 'Siguiente Alumno ➔',
      });
    }, 580);
  };

  const nextStudent = () => {
    playSound('paper');
    setFeedback(null);
    const completedTurn = game.index + 1;
    const nextIndex = game.index + 1;

    if (nextIndex >= game.queue.length) {
      setGame((g) => ({ ...g, index: nextIndex, screen: 'end' }));
      return;
    }

    setGame((g) => ({ ...g, index: nextIndex }));
    if (game.bonusTurns.has(completedTurn)) {
      preloadJosephSprites();
      setBonusCard(true);
    } else {
      loadStudent();
    }
  };

  /* ---------- Nivel bonus ---------- */
  const skipBonus = () => {
    playSound('paper');
    setBonusCard(false);
    loadStudent();
  };

  const launchBonus = () => {
    initAudio();
    playSound('jump');
    preloadJosephSprites();
    setBonusCard(false);
    setMarioOn(true);
  };

  /* Termina el nivel: suma puntos, racha y muestra el resumen */
  const handleMarioFinish = ({ reason, collected, lives }) => {
    setMarioOn(false);
    const reachedGoal = reason === 'meta';
    const bonusPoints = collected * 10 + (reachedGoal ? 25 : 0);

    let { streak, bestStreak } = game;
    let streakGain = 0;
    if (reachedGoal || (collected >= 4 && lives === 3)) {
      streakGain = 1;
      streak += streakGain;
      if (streak > bestStreak) bestStreak = streak;
    }

    setGame((g) => ({
      ...g,
      score: g.score + bonusPoints,
      streak,
      bestStreak,
      log: [
        ...g.log,
        { name: 'Nivel Mario (Joseph)', truth: true, believed: true, correct: bonusPoints > 0 || streakGain > 0 },
      ],
    }));

    playSound('success');
    setFeedback({
      kind: 'bonus',
      icon: reachedGoal ? '🏁' : '🎮',
      iconCls: `${ICON_BASE} bg-amber-500/20 border border-amber-400`,
      badge: reachedGoal ? '¡LLEGASTE A LA META!' : 'NIVEL BONUS COMPLETADO',
      badgeCls: `${BADGE_BASE} bg-amber-500/20 text-amber-300`,
      title: reachedGoal ? '¡Meta alcanzada en el CETis 58!' : '¡Fin del recorrido!',
      explanation:
        `Recogiste ${collected} sellos` +
        (reachedGoal ? ' y llegaste al escritorio del Profe Cristian (+25 pts extra).' : '.') +
        (streakGain > 0 ? ` ¡Subiste +${streakGain} de racha!` : ''),
      points: `+${bonusPoints} pts`,
      pointsCls: 'font-display text-xl font-bold text-emerald-400',
      nextLabel: 'Siguiente Alumno ➔',
    });
  };

  /* Tras el bonus el índice ya apunta al siguiente alumno: solo hay que mostrarlo. */
  const continueAfterBonus = () => {
    playSound('paper');
    setFeedback(null);
    loadStudent();
  };

  /* ---------- Salir / reiniciar ---------- */
  const returnToMenu = () => {
    clearTimeout(decisionTimer.current);
    setConfirmExit(false);
    setMarioOn(false);
    setBonusCard(false);
    setFeedback(null);
    setStamp(null);
    setLocked(false);
    setGame(INITIAL);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
  };

  /* ---------- Render ---------- */
  const student = game.queue[game.index];

  const home = (
    <>
      {game.screen === 'start' && <StartScreen onStart={startGame} excuser={excuser} onRefreshExcuse={() => fetchExcuse()} />}

      {game.screen === 'game' && student && (
        <GameScreen
          difficulty={game.difficulty}
          student={student}
          turnKey={game.turnKey}
          index={game.index}
          total={game.queue.length}
          score={game.score}
          streak={game.streak}
          locked={locked}
          stamp={stamp}
          muted={muted}
          onToggleMute={toggleMute}
          onExit={() => setConfirmExit(true)}
          onDecision={makeDecision}
        />
      )}

      {game.screen === 'end' && (
        <EndScreen
          score={game.score}
          correct={game.correct}
          total={game.queue.length}
          bestStreak={game.bestStreak}
          log={game.log}
          onRepeat={() => startGame(game.difficulty)}
          onMenu={returnToMenu}
        />
      )}

      {feedback && (
        <FeedbackModal data={feedback} onNext={feedback.kind === 'bonus' ? continueAfterBonus : nextStudent} />
      )}
      {bonusCard && <BonusCardModal onSkip={skipBonus} onPlay={launchBonus} />}
      {marioOn && <MarioBonus onFinish={handleMarioFinish} />}
      {confirmExit && <ExitModal onCancel={() => setConfirmExit(false)} onConfirm={returnToMenu} />}
    </>
  );

  return (
    <Routes>
      <Route path="/" element={home} />
      <Route path="/quienes-somos" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
