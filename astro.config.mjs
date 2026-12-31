// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Served by GitHub Pages as a project site of the PrijsVink organization,
	// under the main site's custom domain: https://www.prijsvink.xyz/blog/
	// (www is the address GitHub Pages serves; prijsvink.xyz redirects to it,
	// so canonical URLs and the sitemap use www).
	site: 'https://www.prijsvink.xyz',
	base: '/blog',
	trailingSlash: 'always',
	// English keeps the plain URLs (/blog/<post>/); the Chinese translations
	// are under /blog/zh-hans/ and /blog/zh-hant/. See src/i18n.ts.
	i18n: {
		locales: ['en', 'zh-hans', 'zh-hant'],
		defaultLocale: 'en',
		routing: { prefixDefaultLocale: false },
	},
	integrations: [
		mdx(),
		sitemap({
			i18n: {
				defaultLocale: 'en',
				locales: { en: 'en', 'zh-hans': 'zh-Hans', 'zh-hant': 'zh-Hant' },
			},
		}),
	],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
