import fs from 'fs';
import Image from 'next/image';
import path from 'path';
import { getImageSize, type ImageSize } from '@/src/lib/image-size';
import { scopeSvgIds } from '@/src/lib/scope-svg-ids';

type MDXImageProps = React.ComponentProps<typeof Image>;

export function MDXImage({ src, alt, ...props }: MDXImageProps) {
  if (typeof src === 'string' && src.endsWith('.svg')) {
    const filePath = path.join(process.cwd(), 'public', src);
    const svgId = path.basename(src, '.svg');

    let svgContent: string | null = null;
    try {
      svgContent = scopeSvgIds(fs.readFileSync(filePath, 'utf-8'), svgId);
    } catch {
      // Fall through to regular img if file can't be read
    }

    if (svgContent !== null) {
      return (
        <span
          role="img"
          aria-label={alt}
          dangerouslySetInnerHTML={{ __html: svgContent }}
        />
      );
    }
  }

  // Markdown images carry no dimensions, but next/image requires them for local files,
  // so read the intrinsic size from the file itself
  if (typeof src === 'string' && src.startsWith('/') && (props.width === undefined || props.height === undefined)) {
    let size: ImageSize | null = null;
    try {
      size = getImageSize(fs.readFileSync(path.join(process.cwd(), 'public', src)));
    } catch {
      // Leave size unknown if the file can't be read
    }

    if (size) {
      return (
        <Image
          src={src}
          alt={alt ?? ''}
          width={size.width}
          height={size.height}
          sizes="(max-width: 768px) 100vw, 768px"
          style={{ maxWidth: '100%', height: 'auto' }}
          {...props}
        />
      );
    }
  }

  return (
    <Image
      src={src}
      alt={alt ?? ''}
      {...props}
    />
  );
}
