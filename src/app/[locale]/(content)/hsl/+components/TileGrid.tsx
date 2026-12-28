import { cn } from '@/utils/cn';

export function TileGrid({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      dir="ltr"
      className={cn(
        'grid min-h-[33rem] flex-1 auto-rows-fr grid-cols-3 gap-[0.6rem] tablet:min-h-[28rem] tablet:flex-[0_1_44rem] tablet:gap-[0.8rem]',
        className,
      )}
      {...props}
    />
  );
}
