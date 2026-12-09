import { useCallback, useEffect, useRef, useState } from 'react';
import { playSound } from '../lib/audio';

/* Efecto máquina de escribir para la excusa del alumno */
export function useTypewriter(text) {
  const [shown, setShown] = useState('');
  const [done, setDone] = useState(false);
  const timer = useRef(null);

  const finish = useCallback(() => {
    clearInterval(timer.current);
    setShown(text);
    setDone(true);
  }, [text]);

  useEffect(() => {
    let pos = 0;
    setShown('');
    setDone(false);
    timer.current = setInterval(() => {
      if (pos < text.length) {
        pos++;
        setShown(text.slice(0, pos));
        if ((pos - 1) % 5 === 0) playSound('blip');
      } else {
        clearInterval(timer.current);
        setDone(true);
      }
    }, 16);
    return () => clearInterval(timer.current);
  }, [text]);

  return { shown, done, finish };
}
