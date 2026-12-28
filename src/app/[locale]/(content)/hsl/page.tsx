import { Provider } from 'jotai';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { pick } from 'radash';

import { generatePageOG } from '@/components/SEO/meta';
import { getServerFeature } from '@/config/features/getServerFeatures';
import { routing } from '@/i18n/routing';

import { Game } from './+components/Game';

export const metadata = generatePageOG({
  title: 'Odd Shade',
  description:
    'Test your sense of color against the clock. Find the tile with a different hue, saturation or lightness, and clear every board in 30 seconds!',
});

export default async function ColorPage({
  params,
}: SafeLocale<PageProps<'/[locale]/hsl'>>) {
  const hsl = getServerFeature('hsl');
  if (!hsl) return notFound();

  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={pick(messages, ['hsl'])}>
      <Provider>
        <Game />
      </Provider>
    </NextIntlClientProvider>
  );
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
