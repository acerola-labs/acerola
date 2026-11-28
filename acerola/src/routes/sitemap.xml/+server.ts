import { APP_IDS } from '#lib/data/app-ids.ts';
import { extractLocaleFromUrl, localizeHref, locales } from '#lib/paraglide/runtime.js';
import type { RequestHandler } from './$types';

/** Every page: the home and one per app. */
const PAGES = ['/', ...APP_IDS.map((app) => `/${app}/`)];

/** The build date: the site is static, so every page changes when it is built. */
const LASTMOD = new Date().toISOString().slice(0, 10);

export const prerender = true;
export const trailingSlash = 'never';

const escape = (value: string) =>
	value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const xml = (body: string) =>
	new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}`, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});

/** One <url> per page and locale, with hreflang to every locale and x-default (no prefix). */
const entry = (path: string, locale: (typeof locales)[number]) => {
	const alternates = [
		...locales.map((l) => [l, `${__SITE_URL__}${localizeHref(path, { locale: l })}`]),
		['x-default', `${__SITE_URL__}${path}`]
	]
		.map(
			([lang, href]) =>
				`\t\t<xhtml:link rel="alternate" hreflang="${lang}" href="${escape(href)}"/>`
		)
		.join('\n');
	const loc = escape(`${__SITE_URL__}${localizeHref(path, { locale })}`);
	return `\t<url>\n\t\t<loc>${loc}</loc>\n\t\t<lastmod>${LASTMOD}</lastmod>\n${alternates}\n\t</url>`;
};

/**
 * Plain urlsets (sitemaps.org 0.9), the format every crawler reads. /sitemap.xml lists every page
 * in every locale; /pt-br/sitemap.xml and /en/sitemap.xml, only their locale. Each page carries
 * hreflang links to its versions and x-default on the path with no prefix (it follows the
 * visitor's acerola-locale cookie).
 */
export const GET: RequestHandler = ({ url }) => {
	const locale = extractLocaleFromUrl(url);
	const urls = (locale ? [locale] : locales)
		.flatMap((l) => PAGES.map((path) => entry(path, l)))
		.join('\n');
	return xml(
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
	);
};
