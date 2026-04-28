/**
 * LiveTubeX front-end behaviours.
 *
 *  - Sticky navbar: switches to opaque when page scrolls.
 *  - Mobile menu: open/close on hamburger.
 *  - Hero slider: auto-advance background slides.
 *  - Animated counters: count to target when in view.
 *  - Scroll-fade reveal: opacity/translate on scroll.
 *  - Gallery filter: pure JS filter buttons.
 */
(function () {
	'use strict';

	const ready = (fn) => {
		if (document.readyState !== 'loading') fn();
		else document.addEventListener('DOMContentLoaded', fn);
	};

	ready(function () {
		// ───────── Sticky navbar
		const header = document.querySelector('.site-header');
		if (header) {
			const forceLight = document.body.classList.contains('has-transparent-header') ? false : true;
			const update = () => {
				if (forceLight || window.scrollY > 60) header.classList.add('is-scrolled');
				else header.classList.remove('is-scrolled');
			};
			update();
			window.addEventListener('scroll', update, { passive: true });
		}

		// ───────── Mobile menu
		const toggle = document.querySelector('.nav-toggle');
		if (toggle) {
			toggle.addEventListener('click', () => {
				document.body.classList.toggle('is-mobile-open');
			});
			document.querySelectorAll('.mobile-panel a').forEach((a) => {
				a.addEventListener('click', () => document.body.classList.remove('is-mobile-open'));
			});
		}

		// ───────── Hero slider
		const hero = document.querySelector('[data-hero-slider]');
		if (hero) {
			const slides = hero.querySelectorAll('.hero-slide');
			const dots = hero.querySelectorAll('.hero-dots button');
			const counter = hero.querySelector('[data-counter]');
			let current = 0;
			let timer = null;
			const total = slides.length;
			const padded = (n) => String(n + 1).padStart(2, '0');

			function go(i) {
				slides.forEach((s, idx) => s.classList.toggle('is-active', idx === i));
				dots.forEach((d, idx) => d.classList.toggle('is-active', idx === i));
				if (counter) counter.textContent = padded(i) + ' / ' + padded(total - 1);
				current = i;
			}
			function next() { go((current + 1) % total); }
			function start() { stop(); timer = setInterval(next, 6000); }
			function stop() { if (timer) { clearInterval(timer); timer = null; } }

			dots.forEach((d, idx) => d.addEventListener('click', () => { go(idx); start(); }));
			go(0);
			start();
		}

		// ───────── Animated counters
		const counters = document.querySelectorAll('[data-counter-target]');
		if (counters.length && 'IntersectionObserver' in window) {
			const counterObs = new IntersectionObserver((entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					const el = entry.target;
					const target = parseInt(el.getAttribute('data-counter-target'), 10) || 0;
					const suffix = el.getAttribute('data-counter-suffix') || '';
					const duration = 1800;
					const start = performance.now();
					const ease = (t) => 1 - Math.pow(1 - t, 4);
					function step(now) {
						const t = Math.min(1, (now - start) / duration);
						el.textContent = Math.round(ease(t) * target) + suffix;
						if (t < 1) requestAnimationFrame(step);
					}
					requestAnimationFrame(step);
					counterObs.unobserve(el);
				});
			}, { rootMargin: '-50px' });
			counters.forEach((c) => counterObs.observe(c));
		}

		// ───────── Fade-up on scroll
		const fades = document.querySelectorAll('.fade-up-on-scroll');
		if (fades.length && 'IntersectionObserver' in window) {
			const fadeObs = new IntersectionObserver((entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						fadeObs.unobserve(entry.target);
					}
				});
			}, { rootMargin: '-60px' });
			fades.forEach((f) => fadeObs.observe(f));
		}

		// ───────── Gallery filter (sub-page)
		const filterRoot = document.querySelector('[data-gallery-filter]');
		if (filterRoot) {
			const buttons = filterRoot.querySelectorAll('[data-filter]');
			const grid = document.querySelector('[data-gallery-grid]');
			if (grid) {
				const tiles = grid.querySelectorAll('[data-cat]');
				buttons.forEach((b) => {
					b.addEventListener('click', () => {
						buttons.forEach((x) => x.classList.remove('is-active'));
						b.classList.add('is-active');
						const f = b.getAttribute('data-filter');
						tiles.forEach((tile) => {
							const cat = tile.getAttribute('data-cat');
							const show = f === 'all' || cat === f;
							tile.style.display = show ? '' : 'none';
						});
					});
				});
			}
		}
	});
})();
