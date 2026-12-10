// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The feed and link previews need full addresses, so this must be the address people share.
	site: 'https://sujithbandaru.com',
	// Astro downloads these at build time and serves them from this site, so visitors
	// never contact Google and there is no font package to keep updated.
	fonts: [
		{
			name: 'Unbounded',
			cssVariable: '--font-unbounded',
			provider: fontProviders.google(),
			// One weight only; --weight-title in src/styles/tokens.css uses it.
			weights: [600],
		},
		{
			name: 'Karla',
			cssVariable: '--font-karla',
			provider: fontProviders.google(),
			weights: [400, 500, 700],
		},
	],
});
