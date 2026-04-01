<script>
	import { WHATSAPP_URL } from '$lib/data/site.js';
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
					href={WHATSAPP_URL}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-green-600 hover:shadow-xl"
				>
					<svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
					{t('hero.ctaWhatsApp')}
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
