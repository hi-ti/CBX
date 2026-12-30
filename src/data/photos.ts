// Product photos are matched by file name: src/assets/products/<slug>-1.jpg, <slug>-2.jpg and so on.
import type { Product } from './products';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/products/*.{jpg,jpeg,png,webp}', { eager: true });
export const photosOf = (p: Product) =>
  Object.entries(files)
    .filter(([path]) => path.split('/').pop()!.replace(/-\d+\.\w+$/, '') === p.slug)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, m]) => m.default);
