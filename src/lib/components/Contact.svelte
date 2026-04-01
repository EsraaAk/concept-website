<script>
	import { WHATSAPP_NUMBER, WHATSAPP_URL, PHONE_DISPLAY, EMAIL, INSTAGRAM, ADDRESS, serviceOptions } from '$lib/data/site.js';
	import { scrollReveal } from '$lib/actions/scrollReveal.js';
	import { t, td } from '$lib/i18n/index.js';
	import { lang } from '$lib/stores/lang.svelte.js';

	let name = $state('');
	let contact = $state('');
	let service = $state('');
	let message = $state('');
	let submitted = $state(false);

	function handleSubmit() {
		const msgTemplate = t('contact.whatsappMsg');
		const text = msgTemplate
			.replace('{name}', name)
			.replace('{service}', service || 'Pilates')
			.replace('{contact}', contact)
			.replace('{message}', message ? (lang.current === 'tr' ? `Mesaj: ${message}` : `Message: ${message}`) : '');
		const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text.trim())}`;
		window.open(url, '_blank', 'noopener,noreferrer');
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

<section id="iletisim" class="relative overflow-hidden bg-gradient-to-b from-white via-gray-50/40 to-white py-20 sm:py-28">
	<div class="pointer-events-none absolute -right-20 bottom-1/4 h-56 w-56 rounded-full bg-lilac-100/20 blur-3xl"></div>

	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="text-center" use:scrollReveal>
			<p class="text-sm font-semibold uppercase tracking-wider text-blush-500">{t('contact.label')}</p>
			<h2 class="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">{t('contact.title')}</h2>
			<p class="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
				{t('contact.subtitle')}
			</p>
		</div>

		<div class="mt-14 grid gap-12 lg:grid-cols-2">
			<!-- Contact Info -->
			<div class="space-y-5">
				<a
					href={WHATSAPP_URL}
					target="_blank"
					rel="noopener noreferrer"
					class="flex items-center gap-4 rounded-2xl border border-green-200 bg-green-50 p-5 transition-all hover:border-green-300 hover:shadow-sm"
				>
					<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 text-white">
						<svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
					</div>
					<div>
						<p class="text-sm font-semibold text-green-800">{t('contact.whatsapp')}</p>
						<p class="text-green-700">{PHONE_DISPLAY}</p>
					</div>
				</a>

				<div class="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5">
					<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white">
						<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
					</div>
					<div>
						<p class="text-sm font-semibold text-gray-900">{t('contact.instagram')}</p>
						<p class="text-gray-600">{INSTAGRAM}</p>
					</div>
				</div>

				<div class="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5">
					<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-blush-50 text-blush-500">
						<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
					</div>
					<div>
						<p class="text-sm font-semibold text-gray-900">{t('contact.email')}</p>
						<p class="text-gray-600">{EMAIL}</p>
					</div>
				</div>

				<div class="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5">
					<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-500">
						<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
					</div>
					<div>
						<p class="text-sm font-semibold text-gray-900">{t('contact.address')}</p>
						<p class="text-gray-600">{ADDRESS}</p>
					</div>
				</div>

				<!-- Map placeholder -->
				<!--
					Google Maps Embed: Replace the src with your actual embed URL
					<iframe src="https://www.google.com/maps/embed?pb=YOUR_EMBED" width="100%" height="200" style="border:0;border-radius:1rem" allowfullscreen loading="lazy" title="Konum"></iframe>
				-->
				<div class="flex h-40 items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 text-sm text-gray-400">
					{t('contact.map')}
				</div>
			</div>

			<!-- Contact Form -->
			<div class="rounded-2xl border border-blush-100 bg-white p-6 shadow-sm sm:p-8">
				<h3 class="text-lg font-semibold text-gray-900">{t('contact.formTitle')}</h3>
				<p class="mt-1 text-sm text-gray-500">{t('contact.formSubtitle')}</p>

				{#if submitted}
					<div class="mt-6 rounded-xl bg-green-50 p-6 text-center">
						<svg class="mx-auto h-10 w-10 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd"/></svg>
						<p class="mt-2 font-medium text-green-800">{t('contact.success')}</p>
					</div>
				{:else}
					<form onsubmit={(e) => { e.preventDefault(); handleSubmit(); }} class="mt-6 space-y-5">
						<div>
							<label for="name" class="block text-sm font-medium text-gray-700">{t('contact.nameLabel')} <span class="text-blush-500">{t('contact.required')}</span></label>
							<input id="name" type="text" required bind:value={name} class="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors focus:border-blush-400 focus:ring-2 focus:ring-blush-200 focus:outline-none" placeholder={t('contact.namePlaceholder')} />
						</div>
						<div>
							<label for="contact" class="block text-sm font-medium text-gray-700">{t('contact.contactLabel')} <span class="text-blush-500">{t('contact.required')}</span></label>
							<input id="contact" type="text" required bind:value={contact} class="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors focus:border-blush-400 focus:ring-2 focus:ring-blush-200 focus:outline-none" placeholder={t('contact.contactPlaceholder')} />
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
						<button type="submit" class="flex w-full items-center justify-center gap-2 rounded-full bg-green-500 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-green-600 hover:shadow-md">
							<svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
							{t('contact.submit')}
						</button>
					</form>
				{/if}

				<p class="mt-4 text-center text-xs text-gray-400">{t('contact.demo')}</p>
			</div>
		</div>
	</div>
</section>
