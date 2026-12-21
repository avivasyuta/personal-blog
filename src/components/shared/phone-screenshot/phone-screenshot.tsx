import type { CSSProperties } from 'react';
import Image from 'next/image';
import { cn } from '@/src/lib/utils';

type PhoneScreenshotProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  style?: CSSProperties;
};

export function PhoneScreenshot({ src, alt, className, priority, style }: PhoneScreenshotProps) {
  return (
    <div
      className={cn('relative isolate aspect-[1350/2760] drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)]', className)}
      style={style}
    >
      {/* The 1206 × 2622 display starts at (72, 69) in the 1350 × 2760 bezel. */}
      <div className="absolute top-[2.5%] left-[5.333333%] h-[95%] w-[89.333333%] overflow-hidden rounded-[14.68%_/_6.75%]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="320px"
          preload={priority}
        />
      </div>
      <Image
        src="/booply/iphone-bezel.webp"
        alt=""
        fill
        unoptimized
        className="pointer-events-none"
      />
    </div>
  );
}
