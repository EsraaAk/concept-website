<script>
	import { t } from '$lib/i18n/index.js';

	let imgError = $state(false);
</script>

<section id="anasayfa" class="relative overflow-hidden pt-16">
	<!-- Background image with overlay -->
	<div class="absolute inset-0 -z-10">
		{#if !imgError}
			<img
				src="/images/stock/hero.jpg"
				alt=""
				class="h-full w-full object-cover"
				onerror={() => (imgError = true)}
			/>
		{:else}
			<div class="h-full w-full bg-gradient-to-br from-blush-100 via-lilac-50 to-sky-50"></div>
		{/if}
		<div class="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/40"></div>
	</div>

	<!-- Decorative blobs -->
	<div class="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-blush-200/30 blur-3xl"></div>
	<div class="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-lilac-100/25 blur-3xl"></div>
	<div class="pointer-events-none absolute top-1/3 right-1/4 h-48 w-48 rounded-full bg-lilac-200/20 blur-3xl"></div>

	<div class="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
		<div class="max-w-2xl">
			<!-- Badge -->
			<div class="mb-6 inline-flex items-center gap-2 rounded-full border border-blush-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-blush-700 backdrop-blur-sm">
				<span class="h-2 w-2 rounded-full bg-blush-400"></span>
				{t('hero.badge')}
			</div>

			<h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
				{t('hero.title1')}
				<span class="mt-2 block bg-gradient-to-r from-blush-500 to-lilac-500 bg-clip-text text-transparent">{t('hero.title2')}</span>
			</h1>

			<p class="mt-6 max-w-lg text-lg leading-relaxed text-gray-600 sm:text-xl">
				{t('hero.subtitle')}
			</p>

			<div class="mt-8 flex flex-col gap-4 sm:flex-row">
				<a
					href="#iletisim"
					class="inline-flex items-center justify-center gap-2 rounded-full bg-blush-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-blush-600 hover:shadow-xl"
				>
					<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
					{t('hero.ctaContact')}
				</a>
				<a
					href="#dersler"
					class="inline-flex items-center justify-center rounded-full border-2 border-blush-300 bg-white/80 px-8 py-3.5 text-base font-semibold text-blush-700 backdrop-blur-sm transition-all hover:border-blush-400 hover:bg-blush-50"
				>
					{t('hero.ctaClasses')}
				</a>
			</div>

			<!-- Trust indicators -->
			<div class="mt-12 flex flex-wrap gap-6 text-sm text-gray-500">
				<div class="flex items-center gap-2">
					<svg class="h-5 w-5 text-mint-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd"/></svg>
					{t('hero.trust1')}
				</div>
				<div class="flex items-center gap-2">
					<svg class="h-5 w-5 text-mint-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd"/></svg>
					{t('hero.trust2')}
				</div>
				<div class="flex items-center gap-2">
					<svg class="h-5 w-5 text-mint-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd"/></svg>
					{t('hero.trust3')}
				</div>
			</div>
		</div>
	</div>
</section>
