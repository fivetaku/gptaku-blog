// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightBlog from 'starlight-blog';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://gptaku-plugins.pages.dev',
	integrations: [
		starlight({
			title: 'GPTaku Plugins',
			defaultLocale: 'ko',
			locales: {
				ko: { label: '한국어' },
				en: { label: 'English' },
			},
			plugins: [starlightBlog()],
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/fivetaku',
				},
			],
			sidebar: [
				{
					label: '플러그인',
					autogenerate: { directory: 'plugins' },
				},
			],
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
