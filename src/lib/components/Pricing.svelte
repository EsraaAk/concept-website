<script>
	import { pricingPlans } from '$lib/data/site.js';
	import { t, tPlan } from '$lib/i18n/index.js';
	import { scrollReveal } from '$lib/actions/scrollReveal.js';
</script>

<section id="fiyatlar" class="relative overflow-hidden bg-gradient-to-b from-white via-blush-50/30 to-white py-20 sm:py-28">
	<div class="pointer-events-none absolute -left-24 bottom-1/4 h-64 w-64 rounded-full bg-blush-100/30 blur-3xl"></div>

	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="relative text-center" use:scrollReveal>
			<!-- Decorative dots -->
			<svg class="pointer-events-none absolute -top-2 left-1/3 h-3 w-3 text-lilac-300/40" viewBox="0 0 12 12" fill="currentColor"><circle cx="6" cy="6" r="6"/></svg>
			<svg class="pointer-events-none absolute -top-4 left-[36%] h-2 w-2 text-blush-300/35" viewBox="0 0 12 12" fill="currentColor"><circle cx="6" cy="6" r="6"/></svg>
			<p class="text-sm font-semibold uppercase tracking-wider text-blush-500">{t('pricing.label')}</p>
			<h2 class="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">{t('pricing.title')}</h2>
			<p class="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
				{t('pricing.subtitle')}
			</p>
		</div>

		<div class="mt-14 grid gap-8 lg:grid-cols-3">
			{#each pricingPlans as plan, index}
				<div class="pricing-card relative flex flex-col rounded-2xl border {plan.highlight ? 'pricing-card-highlight border-blush-300 shadow-lg shadow-blush-100/50' : 'border-gray-200 shadow-sm'} bg-white p-8 transition-shadow hover:shadow-md">
					{#if plan.highlight}
						<div class="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blush-500 to-lilac-500 px-4 py-1 text-xs font-semibold text-white shadow-sm">
							<svg class="h-3.5 w-3.5 -rotate-12" viewBox="0 0 20 20" fill="currentColor"><polygon points="10 2 12.5 7.5 18 8 14 12 15 17.5 10 15 5 17.5 6 12 2 8 7.5 7.5"/></svg>
							{t('pricing.popular')}
						</div>
					{/if}

					<h3 class="text-lg font-semibold text-gray-900">{tPlan(index, 'name') || plan.name}</h3>
					<div class="mt-4 flex items-baseline">
						<span class="text-4xl font-bold text-gray-900">{plan.price}</span>
						<span class="ml-1 text-lg text-gray-500">₺</span>
						<span class="ml-2 text-sm text-gray-500">{tPlan(index, 'period') || plan.period}</span>
					</div>

					<ul class="mt-8 flex-1 space-y-3">
						{#each (tPlan(index, 'features') || plan.features) as feature}
							<li class="flex items-start gap-3">
								<svg class="mt-0.5 h-5 w-5 shrink-0 text-mint-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd"/></svg>
								<span class="text-sm text-gray-600">{feature}</span>
							</li>
						{/each}
					</ul>

					<a
						href="#iletisim"
						class="mt-8 block rounded-full py-3 text-center text-sm font-semibold transition-all {plan.highlight
							? 'bg-gradient-to-r from-blush-500 to-blush-600 text-white shadow-sm hover:shadow-md'
							: 'border-2 border-blush-200 text-blush-700 hover:border-blush-300 hover:bg-blush-50'}"
					>
						{t('pricing.cta')}
					</a>
				</div>
			{/each}
		</div>
	</div>
</section>
