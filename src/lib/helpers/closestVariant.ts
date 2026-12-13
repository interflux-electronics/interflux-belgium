import type { Image, ImageVariant } from '$lib/types';
import { PUBLIC_CDN_HOST as cdnHost } from '$env/static/public';

export function closestVariant(
  optimalWidth: number,
  ext: 'webp' | 'jpg',
  img: Image
): ImageVariant | undefined {
  // For OpenGraph, consider JPG (max compatibility)
  // For crawlers, consider WEBP (smallest)
  const variationsWithExt = img.variations
    ? img.variations.split(',').filter((x) => x.split('.')[1] === ext)
    : [];

  if (!variationsWithExt.length) return;

  // ['200x200','400x400', ...]
  const sizes: string[] = variationsWithExt.map((x) => x.split('.')[0].replace('@', ''));

  // [400, 200, 0, -200, ...]
  const distances: number[] = sizes.map((size) => {
    const width = Number(size.split('x')[0]);
    return width - optimalWidth;
  });

  // [400, 200, 0]
  const larger: number[] = distances.filter((d) => d >= 0);

  // [-200, ...]
  const smaller: number[] = distances.filter((d) => d < 0);

  // 0
  const closestDistance: number = larger.length ? Math.min(...larger) : Math.max(...smaller);

  // "1200x1200"
  const optimalSize = sizes.find((size) => {
    return Number(size.split('x')[0]) - optimalWidth === closestDistance;
  });

  if (!optimalSize) return;

  const width: string = optimalSize.split('x')[0];
  const height: string = optimalSize.split('x')[1];
  const url: string = `${cdnHost}/${img.path}@${width}x${height}.${ext}`;
  const alt: string = img.alt;

  return { url, width, height, alt };
}
