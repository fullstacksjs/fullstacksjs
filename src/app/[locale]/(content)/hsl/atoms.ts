import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

import { audios } from '@/components/Audio';

import { createBoards, type Board } from './+logic/boards';
import { BOARD_COUNTS, RUN_SECONDS, type Mode } from './+logic/constants';

/** `reveal` is the short beat between losing a run and its result. */
type Phase = 'playing' | 'result' | 'reveal' | 'start';
type Outcome = 'cleared' | 'timeout' | 'wrong';

/** A double tap can land on the next board, so early wrong taps are ignored. */
const DOUBLE_TAP_MS = 250;

export const phaseAtom = atom<Phase>('start');
export const outcomeAtom = atom<Outcome | undefined>(undefined);
export const secondsLeftAtom = atom(RUN_SECONDS);
export const elapsedAtom = atom((get) =>
  (RUN_SECONDS - get(secondsLeftAtom)).toFixed(1),
);
export const clearedAtom = atom(0);
export const wrongIndexAtom = atom<number | undefined>(undefined);
export const isRecordAtom = atom(false);
export const bestScoresAtom = atomWithStorage<Partial<Record<Mode, number>>>(
  'oddShadeBestScores',
  {},
);

export const modeAtom = atom<Mode>('professional');
const boardsAtom = atom<Board[]>([]);
const boardShownAtAtom = atom(0);
const lastTickAtom = atom<number | undefined>(undefined);

export const boardCountAtom = atom((get) => get(boardsAtom).length);
export const currentBoardAtom = atom((get) => {
  const boards = get(boardsAtom);
  // The last board stays on screen after it is cleared.
  return boards[Math.min(get(clearedAtom), boards.length - 1)];
});

export const isClockRunningAtom = atom(
  (get) => get(phaseAtom) === 'playing' && get(clearedAtom) > 0,
);

export const finishAtom = atom(null, (get, set) => {
  const mode = get(modeAtom);
  const cleared = get(clearedAtom);
  const best = get(bestScoresAtom)[mode];

  set(isRecordAtom, best !== undefined && cleared > best);
  set(bestScoresAtom, (scores) => ({
    ...scores,
    [mode]: Math.max(best ?? 0, cleared),
  }));
  set(phaseAtom, 'result');
});

const loseAtom = atom(null, (_, set, outcome: 'timeout' | 'wrong') => {
  audios.wrong.play();
  set(outcomeAtom, outcome);
  set(phaseAtom, 'reveal');
});

export const resumeClockAtom = atom(null, (_, set) => {
  set(lastTickAtom, Date.now());
});

export const tickAtom = atom(null, (get, set) => {
  const lastTick = get(lastTickAtom);
  if (!get(isClockRunningAtom) || lastTick === undefined) return;

  const now = Date.now();
  const secondsLeft = Math.max(
    0,
    get(secondsLeftAtom) - (now - lastTick) / 1000,
  );
  set(lastTickAtom, now);
  set(secondsLeftAtom, secondsLeft);
  if (secondsLeft === 0) set(loseAtom, 'timeout');
});

export const pauseClockAtom = atom(null, (_, set) => {
  set(tickAtom);
  set(lastTickAtom, undefined);
});

export const startAtom = atom(null, (_, set, mode: Mode) => {
  audios.restart.play();
  set(modeAtom, mode);
  set(boardsAtom, createBoards(BOARD_COUNTS[mode]));
  set(boardShownAtAtom, Date.now());
  set(clearedAtom, 0);
  set(secondsLeftAtom, RUN_SECONDS);
  set(lastTickAtom, undefined);
  set(wrongIndexAtom, undefined);
  set(outcomeAtom, undefined);
  set(isRecordAtom, false);
  set(phaseAtom, 'playing');
});

export const changeModeAtom = atom(null, (_, set) => {
  set(phaseAtom, 'start');
});

export const pickTileAtom = atom(null, (get, set, index: number) => {
  set(tickAtom);

  const board = get(currentBoardAtom);
  if (get(phaseAtom) !== 'playing' || !board) return;

  if (index !== board.oddIndex) {
    if (Date.now() - get(boardShownAtAtom) < DOUBLE_TAP_MS) return;
    set(wrongIndexAtom, index);
    set(loseAtom, 'wrong');
    return;
  }

  // The clock starts with the first cleared board.
  if (!get(isClockRunningAtom)) set(resumeClockAtom);
  set(clearedAtom, (cleared) => cleared + 1);
  set(boardShownAtAtom, Date.now());

  if (get(clearedAtom) === get(boardCountAtom)) {
    audios.win.play();
    set(outcomeAtom, 'cleared');
    set(finishAtom);
  } else {
    audios.click.play();
  }
});
