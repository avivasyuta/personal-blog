// Posts are in English only, so their cards are the same in both languages
export { default, generateStaticParams } from '../../../(en)/blog/[slug]/opengraph-image';

export const alt = 'Статья в блоге';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
