'use client';

import { useAtomValue } from 'jotai';

import { phaseAtom } from '../atoms';
import { useGameClock } from '../useGameClock';
import { PlayScreen } from './PlayScreen';
import { StartScreen } from './StartScreen';

export function Game() {
  const phase = useAtomValue(phaseAtom);
  useGameClock();

  return (
    // The negative margin cancels the page padding, so a run fits the viewport.
    <main className="mx-auto -mt-44 flex h-[calc(100svh-7.1rem)] min-h-[54rem] w-full max-w-[66rem] flex-col pt-8 pb-10 tablet:min-h-[57rem] tablet:justify-center tablet:gap-7 tablet:pb-18 desktop:h-[calc(100svh-8.7rem)]">
      {phase === 'start' ? <StartScreen /> : <PlayScreen />}
    </main>
  );
}
