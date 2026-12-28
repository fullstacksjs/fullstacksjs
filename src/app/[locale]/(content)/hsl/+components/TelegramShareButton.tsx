import { useAtomValue } from 'jotai';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/Button';
import Telegram from '@/components/Icons/Telegram.svg';
import { cn } from '@/utils/cn';

import {
  boardCountAtom,
  clearedAtom,
  elapsedAtom,
  outcomeAtom,
} from '../atoms';

const GAME_URL = 'https://fullstacksjs.com/en/hsl';

export function TelegramShareButton({ className }: { className?: string }) {
  const t = useTranslations('hsl');
  const outcome = useAtomValue(outcomeAtom);
  const cleared = useAtomValue(clearedAtom);
  const count = useAtomValue(boardCountAtom);
  const elapsed = useAtomValue(elapsedAtom);

  const result =
    outcome === 'cleared'
      ? `all ${count} boards in ${elapsed}s`
      : `${cleared} of ${count} boards`;
  const text = `I cleared ${result} in Odd Shade. Can you beat that?`;

  return (
    <Button asChild className={cn('gap-2', className)} variant="outline">
      <a
        href={`https://t.me/share/url?url=${encodeURIComponent(GAME_URL)}&text=${encodeURIComponent(text)}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        <Telegram aria-hidden="true" className="size-[2.4rem]" />
        {t('share')}
      </a>
    </Button>
  );
}
