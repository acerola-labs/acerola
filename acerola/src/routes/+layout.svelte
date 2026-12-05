<script lang="ts">
	import './layout.css';
	import AcerolaSplash from '#lib/components/acerola-splash/acerola-splash.svelte';
	import AcerolaTopbar from '#lib/components/acerola-topbar/acerola-topbar.svelte';
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import { deLocalizeHref, getLocale, localizeHref, locales } from '#lib/paraglide/runtime.js';
	import { brandUrl } from '#lib/utils/brand.util.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	/** The same page in every locale, for hreflang; the path with no prefix follows the cookie. */
	const path = $derived(deLocalizeHref(page.url.pathname));

	/** Share image: each app has its own; the rest, the hub's (1200x630, under 300 KB). */
	const APP_ART: Record<string, string> = {
		reader: '/banners/reader/share/1200x630.png',
		sync: '/banners/sync/share/1200x630.png',
		brand: '/banners/brand/share/1200x630.png'
	};
	const shareImage = $derived(
		brandUrl(
			(APP_ART[page.params.app ?? ''] ?? '/banners/hub/share/1200x630.png') as `/${string}`
		)
	);
</script>

<svelte:head>
	<!-- Brand files from the CDN: the fonts, the foreground SVG as favicon and the PNGs for home
	     screens and link previews. -->
	<link rel="stylesheet" href={brandUrl('/css/fonts.css')} />
	<link
		rel="icon"
		href={brandUrl('/logos/acerola/default/svg/foreground.svg')}
		type="image/svg+xml"
	/>
	<link
		rel="apple-touch-icon"
		href={brandUrl('/icons/acerola/default/web/apple-touch-icon.png')}
	/>
	<meta name="description" content={m['site.description']()} />
	<meta property="og:image" content={shareImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content={shareImage} />
	{#each locales as locale (locale)}
		<link
			rel="alternate"
			hreflang={locale}
			href="{__SITE_URL__}{localizeHref(path, { locale })}"
		/>
	{/each}
	<link rel="alternate" hreflang="x-default" href="{__SITE_URL__}{path}" />
	<meta property="og:locale" content={getLocale() === 'en' ? 'en_US' : 'pt_BR'} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Acerola" />
	<meta property="og:title" content={m['site.title']()} />
	<meta property="og:description" content={m['site.description']()} />
</svelte:head>

<!-- Opening of the app: the acerola is drawn in the middle, then the content comes in. -->
<AcerolaSplash ui={{ label: m['splash.label']() }} />

<!-- The error screen stands alone: no topbar or footer, only the error and its actions. -->
{#if !page.error}
	<AcerolaTopbar />
{/if}

<main>{@render children()}</main>

{#if !page.error}
	<footer class="mt-10 bg-mantle">
		<div
			class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:px-6"
		>
			<span class="flex items-center gap-2">
				<img
					src={brandUrl('/logos/acerola/default/svg/foreground.svg')}
					alt=""
					class="size-6"
				/>
				<span class="font-black tracking-tight text-foreground">Acerola</span>
			</span>
			<span>{m['site.footer']()}</span>
		</div>
	</footer>
{/if}
