import { useAtomValue, useSetAtom } from 'jotai';
import { useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';

import { Button } from '@/components/Button';

import { changeModeAtom, modeAtom, startAtom } from '../atoms';
import { TelegramShareButton } from './TelegramShareButton';

export function ResultActions() {
  const t = useTranslations('hsl');
  const mode = useAtomValue(modeAtom);
  const start = useSetAtom(startAtom);
  const changeMode = useSetAtom(changeModeAtom);
  const ref = useRef<HTMLDivElement>(null);

  // After a run, Enter plays again.
  useEffect(() => {
    ref.current?.querySelector('button')?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      className="grid grid-cols-2 gap-4 transition-opacity duration-200 ease-out motion-reduce:transition-none tablet:flex tablet:h-[7.2rem] tablet:items-center tablet:gap-5.5 starting:opacity-0"
      ref={ref}
    >
      <Button
        className="col-span-2 h-18 ring-4 ring-accent-0/30 focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-accent-0 tablet:ms-1.5 tablet:h-20 tablet:flex-1"
        type="button"
        onClick={() => start(mode)}
      >
        {t('playAgain')}
      </Button>
      <Button
        className="h-18 px-0 tablet:h-20 tablet:px-9"
        type="button"
        variant="outline"
        onClick={changeMode}
      >
        {t('changeMode')}
      </Button>
      <TelegramShareButton className="h-18 px-0 tablet:h-20 tablet:px-9" />
    </div>
  );
}
