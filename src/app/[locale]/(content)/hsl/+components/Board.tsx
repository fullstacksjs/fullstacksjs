import { useAtomValue, useSetAtom } from 'jotai';
import { useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';

import Check from '@/components/Icons/Check.svg';
import Cross from '@/components/Icons/Cross.svg';
import { cn } from '@/utils/cn';

import {
  currentBoardAtom,
  outcomeAtom,
  phaseAtom,
  pickTileAtom,
  wrongIndexAtom,
} from '../atoms';
import { TileGrid } from './TileGrid';

const markClassName =
  'flex size-[4.4rem] items-center justify-center rounded-full bg-bg-0';

function moveFocus(event: React.KeyboardEvent<HTMLDivElement>) {
  const tiles = [...event.currentTarget.querySelectorAll('button')];
  const columns = tiles.filter(
    (tile) => tile.offsetTop === tiles[0]?.offsetTop,
  ).length;
  const steps: Record<string, number> = {
    ArrowLeft: -1,
    ArrowRight: 1,
    ArrowUp: -columns,
    ArrowDown: columns,
  };

  const step = steps[event.key];
  if (!step) return;

  event.preventDefault();
  const current = tiles.findIndex((tile) => tile === event.target);
  tiles[current + step]?.focus();
}

export function Board() {
  const t = useTranslations('hsl');
  const board = useAtomValue(currentBoardAtom);
  const phase = useAtomValue(phaseAtom);
  const outcome = useAtomValue(outcomeAtom);
  const wrongIndex = useAtomValue(wrongIndexAtom);
  const pickTile = useSetAtom(pickTileAtom);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase !== 'playing') return;
    ref.current?.querySelector('button')?.focus({ preventScroll: true });
  }, [phase]);

  if (!board) return null;

  const isLost = outcome === 'wrong' || outcome === 'timeout';

  return (
    <TileGrid
      aria-label={t('tiles')}
      ref={ref}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
      role="group"
      className={cn({
        'grid-cols-1 tablet:grid-cols-3': board.tiles.length === 3,
      })}
      onKeyDown={moveFocus}
    >
      {board.tiles.map((color, index) => {
        const isWrong = index === wrongIndex;
        const isAnswer = isLost && index === board.oddIndex;
        const number = index + 1;

        return (
          <button
            aria-label={t(isWrong ? 'missedTile' : 'tile', { number })}
            // oxlint-disable-next-line react/no-array-index-key
            key={index}
            style={{ backgroundColor: color }}
            type="button"
            className={cn(
              'flex min-w-0 cursor-pointer items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-0',
              {
                'ring-3 ring-fg-0 ring-offset-2 ring-offset-bg-0': isAnswer,
              },
            )}
            onClick={() => pickTile(index)}
          >
            {isWrong && (
              <span className={cn(markClassName, 'text-fg-error')}>
                <Cross aria-hidden="true" className="size-[1.8rem]" />
              </span>
            )}
            {isAnswer && (
              <span className={markClassName}>
                <Check
                  aria-hidden="true"
                  className="size-[2.4rem]"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </span>
            )}
          </button>
        );
      })}
    </TileGrid>
  );
}
