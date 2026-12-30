import { defineConfig } from 'astro/config';
import { site } from './src/data/site.ts';

export default defineConfig({
  site: site.domain || undefined, // Set in src/data/site.ts
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
