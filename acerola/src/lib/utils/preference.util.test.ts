import { afterEach, describe, expect, it, vi } from 'vitest';
import { cookieDomain, readCookie, watchCookie } from './preference.util.ts';

describe('watchCookie', () => {
	afterEach(() => vi.unstubAllGlobals());

	function stubBrowser(cookie: string) {
		const page = Object.assign(new EventTarget(), { cookie });
		const cookieStore = new EventTarget();
		vi.stubGlobal('document', page);
		vi.stubGlobal('window', new EventTarget());
		vi.stubGlobal('cookieStore', cookieStore);
		return { page, cookieStore };
	}

	it('reports the new value when another site changes the cookie', () => {
		const { page, cookieStore } = stubBrowser('acerola-theme=dark');
		const onChange = vi.fn();
		watchCookie('acerola-theme', onChange);

		page.cookie = 'acerola-theme=light';
		cookieStore.dispatchEvent(new Event('change'));

		expect(onChange).toHaveBeenCalledExactlyOnceWith('light');
	});

	it('reads again when the tab comes back, and stays quiet when nothing changed', () => {
		const { page } = stubBrowser('acerola-theme=dark');
		const onChange = vi.fn();
		watchCookie('acerola-theme', onChange);

		page.dispatchEvent(new Event('visibilitychange'));
		expect(onChange).not.toHaveBeenCalled();

		page.cookie = 'acerola-theme=light';
		page.dispatchEvent(new Event('visibilitychange'));
		expect(onChange).toHaveBeenCalledExactlyOnceWith('light');
	});

	it('stops watching', () => {
		const { page, cookieStore } = stubBrowser('acerola-theme=dark');
		const onChange = vi.fn();
		watchCookie('acerola-theme', onChange)();

		page.cookie = 'acerola-theme=light';
		cookieStore.dispatchEvent(new Event('change'));

		expect(onChange).not.toHaveBeenCalled();
	});
});

describe('readCookie', () => {
	it('finds a cookie among others', () => {
		expect(readCookie('acerola-theme', 'a=1; acerola-theme=light; b=2')).toBe('light');
	});

	it('does not match a cookie whose name only ends the same', () => {
		expect(readCookie('acerola-theme', 'x-acerola-theme=light')).toBeUndefined();
	});
});

describe('cookieDomain', () => {
	it('shares the cookies across acerola.app and its subdomains', () => {
		expect(cookieDomain('acerola.app')).toBe('acerola.app');
		expect(cookieDomain('brand.acerola.app')).toBe('acerola.app');
	});

	it('keeps them on the exact host elsewhere', () => {
		expect(cookieDomain('localhost')).toBeUndefined();
		expect(cookieDomain('notacerola.app')).toBeUndefined();
	});
});
