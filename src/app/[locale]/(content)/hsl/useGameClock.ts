import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect } from 'react';

import {
  finishAtom,
  isClockRunningAtom,
  pauseClockAtom,
  phaseAtom,
  resumeClockAtom,
  tickAtom,
} from './atoms';

const TICK_MS = 100;
const REVEAL_MS = 700;

export const useGameClock = () => {
  const phase = useAtomValue(phaseAtom);
  const isRunning = useAtomValue(isClockRunningAtom);
  const tick = useSetAtom(tickAtom);
  const pause = useSetAtom(pauseClockAtom);
  const resume = useSetAtom(resumeClockAtom);
  const finish = useSetAtom(finishAtom);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(tick, TICK_MS);
    const handleVisibilityChange = () => (document.hidden ? pause() : resume());
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isRunning, pause, resume, tick]);

  useEffect(() => {
    if (phase !== 'reveal') return;
    const timeout = setTimeout(finish, REVEAL_MS);
    return () => clearTimeout(timeout);
  }, [finish, phase]);
};
