import { useAtomValue } from 'jotai';
import { useTranslations } from 'next-intl';

import { phaseAtom } from '../atoms';
import { Board } from './Board';
import { Clock } from './Clock';
import { ResultActions } from './ResultActions';
import { RunStatus } from './RunStatus';

export function PlayScreen() {
  const t = useTranslations('hsl');
  const phase = useAtomValue(phaseAtom);

  return (
    <>
      <h1 className="sr-only">{t('title')}</h1>
      <RunStatus />
      <Board />
      <div className="mt-5.5 shrink-0 tablet:mt-0">
        {phase === 'result' ? <ResultActions /> : <Clock />}
      </div>
    </>
  );
}
