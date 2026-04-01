<script>
	import { scrollReveal } from '$lib/actions/scrollReveal.js';
	import { t } from '$lib/i18n/index.js';

	let imgError = $state(false);

	const highlights = $derived([
		{ icon: 'users', label: t('about.h1Label'), desc: t('about.h1Desc') },
		{ icon: 'shield', label: t('about.h2Label'), desc: t('about.h2Desc') },
		{ icon: 'heart', label: t('about.h3Label'), desc: t('about.h3Desc') },
		{ icon: 'star', label: t('about.h4Label'), desc: t('about.h4Desc') }
	]);
</script>

<section id="hakkimizda" class="relative overflow-hidden bg-gradient-to-b from-white via-blush-50/15 to-white py-20 sm:py-28">
	<div class="pointer-events-none absolute top-1/4 -right-32 h-64 w-64 rounded-full bg-blush-100/20 blur-3xl"></div>

	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16" use:scrollReveal>
			<!-- Photo -->
			<div class="relative">
				<div class="overflow-hidden rounded-3xl shadow-xl">
					{#if !imgError}
						<img
							src="/images/stock/studio.jpg"
							alt="Aybike Pilates Studio iç mekan"
							class="aspect-[4/3] w-full object-cover"
							loading="lazy"
							onerror={() => (imgError = true)}
						/>
					{:else}
						<div class="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-blush-50 to-lilac-50">
							<span class="text-sm text-gray-400">Stüdyo fotoğrafı</span>
						</div>
					{/if}
				</div>
				<!-- Floating badge -->
				<div class="absolute -bottom-4 -right-4 rounded-2xl border border-blush-100 bg-white p-4 shadow-lg sm:-bottom-6 sm:-right-6">
					<p class="text-2xl font-bold text-blush-600">{t('about.expBadge')}</p>
					<p class="text-xs font-medium text-gray-500">{t('about.expLabel')}</p>
				</div>
			</div>

			<!-- Text content -->
			<div class="relative">
				<!-- Decorative dot -->
				<svg class="pointer-events-none absolute -top-3 -left-2 h-3 w-3 text-blush-300/50" viewBox="0 0 12 12" fill="currentColor"><circle cx="6" cy="6" r="6"/></svg>
				<p class="mb-2 text-sm font-semibold uppercase tracking-wider text-blush-500">{t('about.label')}</p>
				<h2 class="text-3xl font-bold text-gray-900 sm:text-4xl">{t('about.title')}</h2>

				<p class="mt-6 leading-relaxed text-gray-600">
					{t('about.p1')}
				</p>
				<p class="mt-4 leading-relaxed text-gray-600">
					{t('about.p2')}
				</p>

				<div class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
					{#each highlights as h}
						<div class="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
							<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blush-50 text-blush-500">
								{#if h.icon === 'users'}
									<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
								{:else if h.icon === 'shield'}
									<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
								{:else if h.icon === 'heart'}
									<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
								{:else}
									<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
								{/if}
							</div>
							<div>
								<p class="text-sm font-semibold text-gray-900">{h.label}</p>
								<p class="mt-0.5 text-xs text-gray-500">{h.desc}</p>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
