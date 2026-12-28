import { range } from '@fullstacksjs/toolbox';
import { useAtomValue } from 'jotai';
import { useTranslations } from 'next-intl';

import { cn } from '@/utils/cn';

import {
  bestScoresAtom,
  boardCountAtom,
  clearedAtom,
  elapsedAtom,
  isRecordAtom,
  modeAtom,
  outcomeAtom,
} from '../atoms';

export function RunStatus() {
  const t = useTranslations('hsl');
  const outcome = useAtomValue(outcomeAtom);
  const elapsed = useAtomValue(elapsedAtom);
  const cleared = useAtomValue(clearedAtom);
  const count = useAtomValue(boardCountAtom);
  const isRecord = useAtomValue(isRecordAtom);
  const best = useAtomValue(bestScoresAtom)[useAtomValue(modeAtom)];

  const progress = t('progress', { cleared, count });

  return (
    <div className="relative mb-5.5 flex shrink-0 flex-col justify-end tablet:mb-0 tablet:h-[9.6rem]">
      <output
        className={cn(
          'absolute start-0 bottom-0 text-[2.8rem]/none font-semibold whitespace-nowrap tablet:text-3xl/none tablet:tracking-[-0.02em]',
          { 'text-fg-error': outcome && outcome !== 'cleared' },
        )}
      >
        {outcome &&
          t(`outcome.${outcome}`, {
            seconds: elapsed,
          })}
      </output>
      <div className="flex h-[2.8rem] items-center gap-5 tablet:gap-6.5">
        <div
          aria-label={
            best ? `${progress}, ${t('yourBest', { best })}` : progress
          }
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
          role="img"
          className={cn(
            'flex min-w-0 flex-1 gap-[0.3rem] tablet:gap-[0.4rem]',
            {
              invisible: outcome,
            },
          )}
        >
          {range(count).map((index) => (
            <div
              key={index}
              className={cn('h-4 min-w-0 flex-1 rounded-[0.25rem] bg-bg-1', {
                'bg-fg-0': index < cleared,
                'border-2 border-fg-1 bg-transparent': index === cleared,
              })}
            />
          ))}
        </div>
        {isRecord && (
          <span className="whitespace-nowrap text-accent-0">
            {t('newBest')}
          </span>
        )}
        {outcome !== 'cleared' && (
          <span
            aria-hidden={!outcome}
            className="min-w-[6.6rem] text-end text-lg/none font-semibold whitespace-nowrap tablet:min-w-[7.2rem] tablet:text-xl/none"
          >
            <bdi dir="ltr">
              {cleared}
              <span className="font-normal text-fg-1"> / {count}</span>
            </bdi>
          </span>
        )}
      </div>
    </div>
  );
}
