import { onMount } from 'svelte';
import { THEME_COOKIE, watchCookie, writeCookie } from '#lib/utils/preference.util.ts';

export type Theme = 'dark' | 'light';

/** A single theme for the whole page: the top bar switches it, the color swatches read it. */
let theme = $state<Theme>('dark');
let watching = false;

function apply(next: Theme) {
	theme = next;
	document.documentElement.dataset.theme = next;
}

/**
 * Page theme (dark is the brand default). app.html already applies the shared cookie before the
 * first paint; this switches it, saving the choice for every Acerola site, and follows the cookie
 * live: switched on another tab or Acerola site, this page changes too.
 */
export function useTheme() {
	onMount(() => {
		theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
		if (watching) return;
		watching = true;
		watchCookie(THEME_COOKIE, (value) => apply(value === 'light' ? 'light' : 'dark'));
	});

	function set(next: Theme) {
		apply(next);
		writeCookie(THEME_COOKIE, next);
	}

	return {
		get current() {
			return theme;
		},
		toggle: () => set(theme === 'dark' ? 'light' : 'dark')
	};
}
