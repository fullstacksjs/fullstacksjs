import { useSetAtom } from 'jotai';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/Button';
import Play from '@/components/Icons/Play.svg';

import { BOARD_COUNTS, modes } from '../+logic/constants';
import { startAtom } from '../atoms';
import { TileGrid } from './TileGrid';

const LETTERS = [...'ODDSHADE'];

export function StartScreen() {
  const t = useTranslations('hsl');
  const start = useSetAtom(startAtom);

  return (
    <>
      <div className="mb-7 flex shrink-0 items-end tablet:mb-0 tablet:h-[9.6rem]">
        <h1 className="text-[4.6rem]/none font-bold tracking-tight tablet:text-5xl/none">
          {t('title')}
        </h1>
      </div>
      <TileGrid aria-hidden="true">
        {LETTERS.map((letter, index) => (
          <div
            className="flex items-center justify-center rounded-lg bg-[hsl(262_56%_66%)] font-rajdhani text-[10.4rem]/none font-bold text-bg-0 tablet:text-[8.8rem]/none"
            // oxlint-disable-next-line react/no-array-index-key
            key={`${letter}-${index}`}
          >
            {letter}
          </div>
        ))}
        <div className="rounded-lg bg-[hsl(262_56%_79%)]" />
      </TileGrid>
      <div
        aria-label={t('startRun')}
        className="mt-7 grid shrink-0 grid-cols-2 gap-4 tablet:mt-0"
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
        role="group"
      >
        {modes.map((mode) => (
          <Button
            className="grid h-auto grid-cols-[auto_1fr] justify-start gap-x-2.5 p-5 text-start text-sm/snug font-normal tablet:h-[7.2rem] tablet:content-center tablet:gap-x-5.5 tablet:px-6.5 tablet:py-0"
            key={mode}
            type="button"
            onClick={() => start(mode)}
          >
            <Play
              aria-hidden="true"
              className="size-[1.8rem] tablet:row-span-2 tablet:size-[2.8rem]"
            />
            <span className="text-base/snug font-semibold tablet:text-[2.2rem]/tight">
              {t(`modes.${mode}`)}
            </span>
            <span className="col-span-2 tablet:col-span-1">
              {t('boards', { count: BOARD_COUNTS[mode] })}
            </span>
          </Button>
        ))}
      </div>
    </>
  );
}
