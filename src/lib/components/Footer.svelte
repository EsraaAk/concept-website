<script>
	import { WHATSAPP_URL, PHONE_DISPLAY, EMAIL, INSTAGRAM, ADDRESS } from '$lib/data/site.js';
	import { t } from '$lib/i18n/index.js';

	const quickLinks = $derived([
		{ href: '#anasayfa', label: t('nav.home') },
		{ href: '#hakkimizda', label: t('nav.about') },
		{ href: '#egitmenler', label: t('nav.instructors') },
		{ href: '#dersler', label: t('nav.classes') },
		{ href: '#program', label: t('nav.schedule') },
		{ href: '#fiyatlar', label: t('nav.pricing') },
		{ href: '#sss', label: t('nav.faq') },
		{ href: '#iletisim', label: t('nav.contact') }
	]);

	let showPrivacy = $state(false);
	let showKvkk = $state(false);
</script>

<svelte:window onkeydown={(e) => { if (e.key === 'Escape') { showPrivacy = false; showKvkk = false; } }} />

<footer class="bg-gray-900 text-gray-300">
	<div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
		<div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
			<div class="sm:col-span-2 lg:col-span-1">
				<p class="text-white">
					<span class="text-xl font-semibold" style="font-family: 'Playfair Display', serif;">Aybike</span>
					<span class="ml-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-gray-400">Pilates Studio</span>
				</p>
				<p class="mt-3 text-sm leading-relaxed text-gray-400">
					{t('footer.desc')}
				</p>
			</div>

			<div>
				<h4 class="text-sm font-semibold uppercase tracking-wider text-white">{t('footer.quickLinks')}</h4>
				<ul class="mt-4 space-y-2">
					{#each quickLinks as link}
						<li><a href={link.href} class="text-sm text-gray-400 transition-colors hover:text-blush-300">{link.label}</a></li>
					{/each}
				</ul>
			</div>

			<div>
				<h4 class="text-sm font-semibold uppercase tracking-wider text-white">{t('footer.contactTitle')}</h4>
				<ul class="mt-4 space-y-2 text-sm text-gray-400">
					<li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-green-400">WhatsApp: {PHONE_DISPLAY}</a></li>
					<li>{t('contact.email')}: {EMAIL}</li>
					<li>Instagram: {INSTAGRAM}</li>
					<li>{ADDRESS}</li>
				</ul>
			</div>

			<div>
				<h4 class="text-sm font-semibold uppercase tracking-wider text-white">{t('footer.legal')}</h4>
				<ul class="mt-4 space-y-2 text-sm">
					<li><button type="button" onclick={() => (showPrivacy = true)} class="text-gray-400 transition-colors hover:text-blush-300">{t('footer.privacy')}</button></li>
					<li><button type="button" onclick={() => (showKvkk = true)} class="text-gray-400 transition-colors hover:text-blush-300">{t('footer.kvkk')}</button></li>
				</ul>
			</div>
		</div>

		<div class="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
			<p>&copy; {new Date().getFullYear()} Aybike Pilates Studio. {t('footer.rights')}</p>
		</div>
	</div>
</footer>

{#if showPrivacy}
	<!-- svelte-ignore a11y_interactive_supports_focus -->
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div class="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={t('footer.privacyTitle')} onclick={() => (showPrivacy = false)} onkeydown={(e) => { if (e.key === 'Escape') showPrivacy = false; }}>
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div class="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8" onclick={(e) => e.stopPropagation()} role="document">
			<div class="flex items-center justify-between">
				<h3 class="text-lg font-semibold text-gray-900">{t('footer.privacyTitle')}</h3>
				<button type="button" onclick={() => (showPrivacy = false)} class="rounded-lg p-1 text-gray-400 hover:text-gray-600" aria-label={t('footer.close')}>
					<svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"/></svg>
				</button>
			</div>
			<div class="mt-4 text-sm leading-relaxed text-gray-600">
				<p>{t('footer.privacyText1')}</p>
				<p class="mt-3">{t('footer.privacyText2')}</p>
				<p class="mt-3 text-xs text-gray-400">{t('footer.placeholder')}</p>
			</div>
		</div>
	</div>
{/if}

{#if showKvkk}
	<!-- svelte-ignore a11y_interactive_supports_focus -->
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div class="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={t('footer.kvkkTitle')} onclick={() => (showKvkk = false)} onkeydown={(e) => { if (e.key === 'Escape') showKvkk = false; }}>
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div class="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8" onclick={(e) => e.stopPropagation()} role="document">
			<div class="flex items-center justify-between">
				<h3 class="text-lg font-semibold text-gray-900">{t('footer.kvkkTitle')}</h3>
				<button type="button" onclick={() => (showKvkk = false)} class="rounded-lg p-1 text-gray-400 hover:text-gray-600" aria-label={t('footer.close')}>
					<svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"/></svg>
				</button>
			</div>
			<div class="mt-4 text-sm leading-relaxed text-gray-600">
				<p>{t('footer.kvkkText1')}</p>
				<p class="mt-3">{t('footer.kvkkText2')}</p>
				<p class="mt-3 text-xs text-gray-400">{t('footer.placeholder')}</p>
			</div>
		</div>
	</div>
{/if}
