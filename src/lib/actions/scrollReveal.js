/**
 * Svelte action for scroll-triggered reveal animation.
 * Adds .scroll-reveal (hidden) on init, .revealed (visible) when in viewport.
 * Respects prefers-reduced-motion.
 * @param {HTMLElement} node
 */
export function scrollReveal(node) {
	if (typeof window === 'undefined') return {};

	const mm = window.matchMedia('(prefers-reduced-motion: reduce)');
	if (mm.matches) return {};

	node.classList.add('scroll-reveal');

	const observer = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting) {
				node.classList.add('revealed');
				observer.unobserve(node);
			}
		},
		{ threshold: 0.08 }
	);

	observer.observe(node);
	return {
		destroy() {
			observer.disconnect();
		}
	};
}
