import { getRandom, randomInt, range } from '@fullstacksjs/toolbox';

import { BASE_COLOR, BOARD_SIZES, MAX_SATURATION, ODD_STEP } from './constants';

interface Color {
  hue: number;
  saturation: number;
  lightness: number;
}

type Channel = keyof Color;

export interface Board {
  tiles: string[];
  oddIndex: number;
}

const toCss = ({ hue, saturation, lightness }: Color) =>
  `hsl(${hue} ${saturation}% ${lightness}%)`;

const getStep = (channel: Channel, hue: number, progress: number) => {
  const { first, last } = ODD_STEP[channel];
  const step = first + (last - first) * progress;

  // Green looks the same across a wide band of hues, so it needs larger steps.
  const isGreen = hue > 80 && hue < 165;
  return Math.round(channel === 'hue' && isGreen ? step * 1.6 : step);
};

const getOddColor = (base: Color, progress: number): Color => {
  const channel = getRandom<Channel>(['hue', 'saturation', 'lightness']);
  const step = getStep(channel, base.hue, progress);
  const isTooVivid =
    channel === 'saturation' && base.saturation + step > MAX_SATURATION;
  const sign = isTooVivid ? -1 : getRandom([-1, 1]);
  const value = base[channel] + sign * step;

  return {
    ...base,
    [channel]: channel === 'hue' ? (value + 360) % 360 : value,
  };
};

export const createBoards = (count: number): Board[] => {
  let hue = randomInt(0, 359);

  return range(count).map((index) => {
    const { HUE_SHIFT, SATURATION, LIGHTNESS } = BASE_COLOR;
    hue = (hue + randomInt(HUE_SHIFT.min, HUE_SHIFT.max)) % 360;

    const base: Color = {
      hue,
      saturation: randomInt(SATURATION.min, SATURATION.max),
      lightness: randomInt(LIGHTNESS.min, LIGHTNESS.max),
    };
    const odd = getOddColor(base, index / (count - 1));

    const sizeIndex = Math.floor((index / count) * BOARD_SIZES.length);
    const size = BOARD_SIZES[sizeIndex] ?? BOARD_SIZES[0];
    const oddIndex = randomInt(0, size - 1);

    return {
      oddIndex,
      tiles: range(size).map((i) => toCss(i === oddIndex ? odd : base)),
    };
  });
};
