// @ts-check
import { defineConfig } from 'astro/config';

import netlify from '@astrojs/netlify';

// https://astro.build/config
export default defineConfig({
  // Edge-function emulation is off: the site has none, and the Netlify dev server
  // crashes with the current Deno ("unexpected argument --allow-scripts").
  adapter: netlify({ devFeatures: { edgeFunctions: false } })
});