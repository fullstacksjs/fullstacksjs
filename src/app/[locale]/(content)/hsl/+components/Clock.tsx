import { useAtomValue } from 'jotai';
import { useTranslations } from 'next-intl';

import { cn } from '@/utils/cn';
import { addLeadingZero } from '@/utils/number';

import { RUN_SECONDS } from '../+logic/constants';
import { outcomeAtom, secondsLeftAtom } from '../atoms';

export function Clock() {
  const t = useTranslations('hsl');
  const secondsLeft = useAtomValue(secondsLeftAtom);
  const outcome = useAtomValue(outcomeAtom);

  const seconds = Math.ceil(secondsLeft);

  return (
    <div className="h-[7.2rem]">
      <div
        aria-label={t('secondsLeft', { seconds })}
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
        role="img"
        className={cn(
          'flex h-[3.2rem] items-center gap-5 text-fg-1 tablet:gap-6.5',
          {
            'text-fg-0': secondsLeft <= 10,
            'text-fg-error': outcome === 'wrong' || secondsLeft <= 5,
          },
        )}
      >
        <span className="flex h-[0.8rem] min-w-0 flex-1">
          <span
            className="shrink-0 bg-current transition-[width] duration-100 ease-linear"
            style={{ width: `${(secondsLeft / RUN_SECONDS) * 100}%` }}
          />
          <span className="min-w-0 flex-1 bg-[repeating-linear-gradient(270deg,currentColor_0_2px,transparent_2px_6px)] rtl:bg-[repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_6px)]" />
        </span>
        <span className="min-w-[6.6rem] shrink-0 text-end text-[3.2rem]/none font-semibold tracking-[-0.02em] whitespace-nowrap tabular-nums tablet:min-w-[7.2rem]">
          0:{addLeadingZero(seconds)}
        </span>
      </div>
    </div>
  );
}
