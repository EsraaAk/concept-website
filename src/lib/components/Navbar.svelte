<script>
	import { WHATSAPP_URL } from '$lib/data/site.js';
	import { t } from '$lib/i18n/index.js';
	import { lang } from '$lib/stores/lang.svelte.js';

	let mobileOpen = $state(false);
	let scrolled = $state(false);
	let activeSection = $state('anasayfa');

	const links = [
		{ href: '#anasayfa', id: 'anasayfa', key: 'home' },
		{ href: '#hakkimizda', id: 'hakkimizda', key: 'about' },
		{ href: '#egitmenler', id: 'egitmenler', key: 'instructors' },
		{ href: '#dersler', id: 'dersler', key: 'classes' },
		{ href: '#program', id: 'program', key: 'schedule' },
		{ href: '#fiyatlar', id: 'fiyatlar', key: 'pricing' },
		{ href: '#sss', id: 'sss', key: 'faq' },
		{ href: '#iletisim', id: 'iletisim', key: 'contact' }
	];

	function handleScroll() {
		scrolled = window.scrollY > 20;
	}

	function closeMobile() {
		mobileOpen = false;
	}

	// IntersectionObserver for active section tracking
	$effect(() => {
		if (typeof window === 'undefined') return;

		const ids = links.map((l) => l.id);
		const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeSection = entry.target.id;
					}
				}
			},
			{ rootMargin: '-20% 0px -75% 0px', threshold: 0 }
		);

		for (const section of sections) {
			if (section) observer.observe(section);
		}

		return () => observer.disconnect();
	});
</script>

<svelte:window onscroll={handleScroll} />

<nav
	class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 {scrolled
		? 'bg-white/95 backdrop-blur-md shadow-sm'
		: 'bg-white/70 backdrop-blur-sm'}"
	aria-label="Ana navigasyon"
>
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex h-16 items-center justify-between">
			<a href="#anasayfa" class="flex items-center gap-2.5">
				<span class="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blush-400 to-blush-500 text-sm font-bold text-white shadow-sm" style="font-family: 'Playfair Display', serif;">A</span>
				<span class="flex flex-col leading-none">
					<span class="text-[1.1rem] font-semibold text-blush-700" style="font-family: 'Playfair Display', serif;">Aybike</span>
					<span class="mt-0.5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-gray-400">Pilates Studio</span>
				</span>
			</a>

			<div class="hidden items-center gap-0.5 xl:flex">
				{#each links as link}
					<a
						href={link.href}
						class="nav-link-anim rounded-lg px-3 py-2 text-sm font-medium transition-colors
							{activeSection === link.id
								? 'active text-blush-700'
								: 'text-gray-600 hover:text-blush-700'}"
					>
						{t(`nav.${link.key}`)}
					</a>
				{/each}
				<!-- Language toggle -->
				<div class="ml-2 flex items-center rounded-full border border-gray-200 p-0.5">
					<button
						type="button"
						class="lang-toggle rounded-full px-2.5 py-1 text-xs font-semibold transition-colors {lang.current === 'tr' ? 'lang-toggle-active bg-blush-500 text-white' : 'text-gray-500 hover:text-gray-700'}"
						onclick={() => { lang.current = 'tr'; }}
						aria-label="Switch to Turkish"
					>TR</button>
					<button
						type="button"
						class="lang-toggle rounded-full px-2.5 py-1 text-xs font-semibold transition-colors {lang.current === 'en' ? 'lang-toggle-active bg-blush-500 text-white' : 'text-gray-500 hover:text-gray-700'}"
						onclick={() => { lang.current = 'en'; }}
						aria-label="Switch to English"
					>EN</button>
				</div>
				<a
					href={WHATSAPP_URL}
					target="_blank"
					rel="noopener noreferrer"
					class="btn-press ml-3 inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-600 hover:shadow-md"
				>
					<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
					{t('nav.whatsapp')}
				</a>
			</div>

			<button
				type="button"
				class="btn-press inline-flex items-center justify-center rounded-lg p-2 text-gray-600 transition-colors hover:bg-blush-50 hover:text-blush-700 xl:hidden"
				onclick={() => (mobileOpen = !mobileOpen)}
				aria-expanded={mobileOpen}
				aria-controls="mobile-menu"
				aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
			>
				{#if mobileOpen}
					<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
				{:else}
					<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile menu with slide animation -->
	{#if mobileOpen}
		<div
			id="mobile-menu"
			class="border-t border-blush-100 bg-white xl:hidden"
			style="animation: slideDown 0.25s ease-out"
		>
			<div class="space-y-1 px-4 pb-4 pt-2">
				{#each links as link}
					<a
						href={link.href}
						onclick={closeMobile}
						class="block rounded-lg px-3 py-2.5 text-base font-medium transition-colors
							{activeSection === link.id
								? 'bg-blush-50 text-blush-700'
								: 'text-gray-600 hover:bg-blush-50 hover:text-blush-700'}"
					>
						{t(`nav.${link.key}`)}
					</a>
				{/each}
				<!-- Mobile language toggle -->
				<div class="flex items-center justify-center py-2">
					<div class="flex items-center rounded-full border border-gray-200 p-0.5">
						<button
							type="button"
							class="lang-toggle rounded-full px-2.5 py-1 text-xs font-semibold transition-colors {lang.current === 'tr' ? 'lang-toggle-active bg-blush-500 text-white' : 'text-gray-500 hover:text-gray-700'}"
							onclick={() => { lang.current = 'tr'; closeMobile(); }}
							aria-label="Switch to Turkish"
						>TR</button>
						<button
							type="button"
							class="lang-toggle rounded-full px-2.5 py-1 text-xs font-semibold transition-colors {lang.current === 'en' ? 'lang-toggle-active bg-blush-500 text-white' : 'text-gray-500 hover:text-gray-700'}"
							onclick={() => { lang.current = 'en'; closeMobile(); }}
							aria-label="Switch to English"
						>EN</button>
					</div>
				</div>
				<a
					href={WHATSAPP_URL}
					target="_blank"
					rel="noopener noreferrer"
					class="btn-press mt-2 flex items-center justify-center gap-2 rounded-full bg-green-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
				>
					<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
					{t('nav.whatsapp')}
				</a>
			</div>
		</div>
	{/if}
</nav>

<style>
	@keyframes slideDown {
		from { opacity: 0; transform: translateY(-8px); }
		to { opacity: 1; transform: translateY(0); }
	}
</style>
