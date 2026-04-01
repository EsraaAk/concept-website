<script>
	import { faqs as faqsTR } from '$lib/data/site.js';
	import { scrollReveal } from '$lib/actions/scrollReveal.js';
	import { t, tFaqs } from '$lib/i18n/index.js';

	const faqs = $derived(tFaqs(faqsTR));

	let openIndex = $state(-1);

	/** @param {number} index */
	function toggle(index) {
		openIndex = openIndex === index ? -1 : index;
	}
</script>

<section id="sss" class="relative overflow-hidden bg-gradient-to-b from-white via-lilac-50/20 to-white py-20 sm:py-28">
	<div class="pointer-events-none absolute top-1/4 -left-24 h-56 w-56 rounded-full bg-lilac-100/30 blur-3xl"></div>

	<div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
		<div class="relative text-center" use:scrollReveal>
			<!-- Decorative heart -->
			<svg class="pointer-events-none absolute -top-3 left-1/4 h-4 w-4 rotate-12 text-lilac-300/45 sm:left-1/3" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
			<p class="text-sm font-semibold uppercase tracking-wider text-lilac-600">{t('faq.label')}</p>
			<h2 class="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">{t('faq.title')}</h2>
			<p class="mx-auto mt-4 max-w-xl text-gray-600">
				{t('faq.subtitle')}
			</p>
		</div>

		<div class="mt-14 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white shadow-sm">
			{#each faqs as faq, i}
				<div>
					<button
						type="button"
						class="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-gray-50"
						onclick={() => toggle(i)}
						aria-expanded={openIndex === i}
						aria-controls="faq-answer-{i}"
					>
						<span class="text-base font-medium {openIndex === i ? 'text-blush-700' : 'text-gray-900'}">
							{faq.q}
						</span>
						<svg
							class="h-5 w-5 shrink-0 transition-transform duration-200 {openIndex === i ? 'rotate-180 text-blush-500' : 'text-gray-400'}"
							viewBox="0 0 20 20"
							fill="currentColor"
						>
							<path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/>
						</svg>
					</button>
					{#if openIndex === i}
						<div id="faq-answer-{i}" role="region" class="px-6 pb-5">
							<p class="leading-relaxed text-gray-600">{faq.a}</p>
						</div>
					{/if}
				</div>
			{/each}
		</div>

		<!-- Disclaimer -->
		<div class="mt-8 rounded-xl border border-lilac-200 bg-lilac-50 px-6 py-4 text-center">
			<p class="text-sm leading-relaxed text-gray-600">
				{t('faq.disclaimer1')}
				<span class="font-semibold text-gray-700">{t('faq.disclaimerBold')}</span>
				{t('faq.disclaimer2')}
			</p>
		</div>
	</div>
</section>
