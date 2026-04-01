<script>
	import { EMAIL, ADDRESS, serviceOptions } from '$lib/data/site.js';
	import { scrollReveal } from '$lib/actions/scrollReveal.js';
	import { t } from '$lib/i18n/index.js';

	let name = $state('');
	let contact = $state('');
	let service = $state('');
	let message = $state('');
	let submitted = $state(false);

	function handleSubmit() {
		const subject = encodeURIComponent(`${service || 'Pilates'} — ${name}`);
		const body = encodeURIComponent(
			`${name}\n${contact}\n${service || 'Pilates'}${message ? `\n\n${message}` : ''}`
		);
		window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, '_blank');
		submitted = true;
		setTimeout(() => {
			name = '';
			contact = '';
			service = '';
			message = '';
			submitted = false;
		}, 3000);
	}
</script>

<section id="iletisim" class="relative overflow-hidden bg-gradient-to-b from-white via-blush-50/20 to-white py-20 sm:py-28">
	<!-- Ambient blobs -->
	<div class="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-blush-100/20 blur-3xl"></div>
	<div class="pointer-events-none absolute -right-20 bottom-1/4 h-56 w-56 rounded-full bg-lilac-100/20 blur-3xl"></div>

	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="text-center" use:scrollReveal>
			<p class="text-sm font-semibold uppercase tracking-wider text-blush-500">{t('contact.label')}</p>
			<h2 class="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">{t('contact.title')}</h2>
			<p class="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
				{t('contact.subtitle')}
			</p>
		</div>

		<div class="mt-14 grid items-center gap-12 lg:grid-cols-2">

			<!-- ── Contact Info (left column) ── -->
			<div class="flex flex-col items-center text-center lg:items-start lg:text-left" use:scrollReveal>

				<!-- Decorative pilates ring -->
				<div class="float-gentle mb-8 text-blush-200">
					<svg viewBox="0 0 100 100" class="h-20 w-20" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
						<circle cx="50" cy="50" r="46" stroke-width="1.5"/>
						<circle cx="50" cy="50" r="34" stroke-width="1" opacity="0.7"/>
						<circle cx="50" cy="50" r="22" stroke-width="0.75" opacity="0.4"/>
						<circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.35"/>
					</svg>
				</div>

				<!-- Contact details -->
				<div class="w-full max-w-xs space-y-0">
					<!-- Email row -->
					<div class="flex items-center gap-4 border-b border-blush-100 pb-5">
						<div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blush-50 text-blush-400">
							<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
						</div>
						<div class="text-left">
							<p class="text-[0.65rem] font-semibold uppercase tracking-widest text-blush-400">{t('contact.email')}</p>
							<a href="mailto:{EMAIL}" class="text-sm text-gray-800 transition-colors hover:text-blush-600">{EMAIL}</a>
						</div>
					</div>

					<!-- Location row -->
					<div class="flex items-center gap-4 pt-5">
						<div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-400">
							<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
						</div>
						<div class="text-left">
							<p class="text-[0.65rem] font-semibold uppercase tracking-widest text-sky-400">{t('contact.address')}</p>
							<p class="text-sm text-gray-800">{ADDRESS}</p>
						</div>
					</div>
				</div>

				<!-- Subtle quote -->
				<p class="shimmer-soft mt-10 max-w-[260px] text-[0.8rem] italic leading-relaxed text-gray-400">
					"Pilates is complete coordination of body, mind and spirit."
				</p>
			</div>

			<!-- ── Contact Form (right column) ── -->
			<div class="rounded-2xl border border-blush-100 bg-white p-6 shadow-sm sm:p-8" use:scrollReveal>
				<h3 class="text-lg font-semibold text-gray-900">{t('contact.formTitle')}</h3>
				<p class="mt-1 text-sm text-gray-500">{t('contact.formSubtitle')}</p>

				{#if submitted}
					<div class="mt-6 rounded-xl bg-blush-50 p-6 text-center">
						<svg class="mx-auto h-10 w-10 text-blush-400" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd"/></svg>
						<p class="mt-2 font-medium text-blush-800">{t('contact.success')}</p>
					</div>
				{:else}
					<form onsubmit={(e) => { e.preventDefault(); handleSubmit(); }} class="mt-6 space-y-5">
						<div>
							<label for="name" class="block text-sm font-medium text-gray-700">{t('contact.nameLabel')} <span class="text-blush-500">{t('contact.required')}</span></label>
							<input id="name" type="text" required bind:value={name} class="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors focus:border-blush-400 focus:ring-2 focus:ring-blush-200 focus:outline-none" placeholder={t('contact.namePlaceholder')} />
						</div>
						<div>
							<label for="contact" class="block text-sm font-medium text-gray-700">{t('contact.contactLabel')} <span class="text-blush-500">{t('contact.required')}</span></label>
							<input id="contact" type="email" required bind:value={contact} class="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors focus:border-blush-400 focus:ring-2 focus:ring-blush-200 focus:outline-none" placeholder={t('contact.contactPlaceholder')} />
						</div>
						<div>
							<label for="service" class="block text-sm font-medium text-gray-700">{t('contact.serviceLabel')}</label>
							<select id="service" bind:value={service} class="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-blush-400 focus:ring-2 focus:ring-blush-200 focus:outline-none">
								<option value="">{t('contact.servicePlaceholder')}</option>
								{#each serviceOptions as opt}
									<option value={opt}>{opt}</option>
								{/each}
							</select>
						</div>
						<div>
							<label for="message" class="block text-sm font-medium text-gray-700">{t('contact.messageLabel')}</label>
							<textarea id="message" rows="3" bind:value={message} class="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors focus:border-blush-400 focus:ring-2 focus:ring-blush-200 focus:outline-none" placeholder={t('contact.messagePlaceholder')}></textarea>
						</div>
						<button type="submit" class="flex w-full items-center justify-center gap-2 rounded-full bg-blush-500 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-blush-600 hover:shadow-md">
							<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
							{t('contact.submit')}
						</button>
					</form>
				{/if}

				<p class="mt-4 text-center text-xs text-gray-400">{t('contact.demo')}</p>
			</div>
		</div>
	</div>
</section>
