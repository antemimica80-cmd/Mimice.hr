// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { remarkProvjeriti } from './src/lib/remark-provjeriti.mjs';
import remarkSavjet from './src/lib/remark-savjet.mjs';

/**
 * PROVJERITI oznake ({{PROVJERITI: ...}}) vidljive su u razvoju (npm run dev),
 * a u produkcijskom buildu (npm run build) se uklanjaju.
 * Prisilno uključivanje u buildu: SHOW_PROVJERITI=1 npm run build
 */
const isBuild = process.argv.includes('build');
const showProvjeriti = process.env.SHOW_PROVJERITI === '1' || !isBuild;

export default defineConfig({
  site: 'https://mimice.hr',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [mdx()],
  markdown: {
    remarkPlugins: [[remarkProvjeriti, { show: showProvjeriti }], remarkSavjet],
  },
  vite: {
    define: {
      'import.meta.env.SHOW_PROVJERITI': JSON.stringify(showProvjeriti),
    },
  },
});
