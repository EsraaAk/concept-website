<script>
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
					href="#iletisim"
					class="btn-press ml-3 inline-flex items-center gap-2 rounded-full bg-blush-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blush-600 hover:shadow-md"
				>
					{t('nav.contact')}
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
					href="#iletisim"
					onclick={closeMobile}
					class="btn-press mt-2 flex items-center justify-center gap-2 rounded-full bg-blush-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
				>
					{t('nav.contact')}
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
