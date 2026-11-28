import { describe, expect, it } from 'vitest';
import { APP_IDS } from '#lib/data/app-ids.ts';
import { GET } from './+server';

const SITE = 'https://acerola.app';

const bodyAt = async (path: string) => {
	const event = { url: new URL(`${SITE}${path}`) } as unknown as Parameters<typeof GET>[0];
	const response = await GET(event);
	return { type: response.headers.get('Content-Type'), body: await response.text() };
};

const locs = (body: string) => [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

describe('GET /sitemap.xml', () => {
	it('is a plain urlset with every page in every locale', async () => {
		const { type, body } = await bodyAt('/sitemap.xml');
		const pages = ['', ...APP_IDS.map((app) => `${app}/`)];

		expect(type).toBe('application/xml; charset=utf-8');
		expect(body).toContain('<urlset');
		expect(body).not.toContain('<sitemapindex');
		expect(locs(body)).toEqual([
			...pages.map((page) => `${SITE}/pt-br/${page}`),
			...pages.map((page) => `${SITE}/en/${page}`)
		]);
	});

	it('dates every page', async () => {
		const { body } = await bodyAt('/sitemap.xml');

		expect(body.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g)).toHaveLength(
			(APP_IDS.length + 1) * 2
		);
	});

	it('lists the home and every app under the locale prefix', async () => {
		const { body } = await bodyAt('/en/sitemap.xml');

		expect(locs(body)).toEqual([`${SITE}/en/`, ...APP_IDS.map((app) => `${SITE}/en/${app}/`)]);
	});

	it('links every page to both locales and to the path with no prefix', async () => {
		const { body } = await bodyAt('/pt-br/sitemap.xml');

		expect(body).toContain(`hreflang="en" href="${SITE}/en/reader/"`);
		expect(body).toContain(`hreflang="pt-br" href="${SITE}/pt-br/reader/"`);
		expect(body).toContain(`hreflang="x-default" href="${SITE}/reader/"`);
	});
});
