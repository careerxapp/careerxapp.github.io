document.addEventListener('DOMContentLoaded', () => {
	// Mobile Navigation Toggle
	const navToggle = document.getElementById('navToggle');
	const navMenu = document.getElementById('navMenu');

	if (navToggle && navMenu) {
		navToggle.addEventListener('click', () => {
			const isOpen = navMenu.classList.toggle('is-open');
			navToggle.setAttribute('aria-expanded', String(isOpen));
		});

		navMenu.querySelectorAll('a').forEach((link) => {
			link.addEventListener('click', () => {
				navMenu.classList.remove('is-open');
				navToggle.setAttribute('aria-expanded', 'false');
			});
		});
	}

	// Hero Interactive 8-Screen Vertical Switcher
	const heroPreviewImg = document.getElementById('heroPreviewImg');
	const heroScreenFrame = document.getElementById('heroScreenFrame');
	const stageTabs = document.querySelectorAll('.stage-tab');

	if (heroPreviewImg && stageTabs.length > 0) {
		stageTabs.forEach((tab) => {
			tab.addEventListener('click', () => {
				const nextSrc = tab.getAttribute('data-img');
				const nextAlt = tab.getAttribute('data-alt') || 'CareerX App Screen';
				const ratioType = tab.getAttribute('data-ratio') || 'home';
				if (!nextSrc || heroPreviewImg.getAttribute('src') === nextSrc) return;

				stageTabs.forEach((btn) => {
					btn.classList.remove('is-active');
					btn.setAttribute('aria-selected', 'false');
				});
				tab.classList.add('is-active');
				tab.setAttribute('aria-selected', 'true');

				heroPreviewImg.classList.add('is-fading');
				window.setTimeout(() => {
					if (heroScreenFrame) {
						heroScreenFrame.classList.toggle('is-tall', ratioType === 'tall');
					}
					heroPreviewImg.src = nextSrc;
					heroPreviewImg.alt = nextAlt;
					heroPreviewImg.classList.remove('is-fading');
				}, 120);
			});
		});
	}

	// Screenshot Gallery Cards
	const screenCards = Array.from(document.querySelectorAll('.screen-card'));

	// FAQ Accordion
	const faqItems = document.querySelectorAll('.faq-item');
	if (faqItems.length > 0) {
		faqItems.forEach((item) => {
			const btn = item.querySelector('.faq-question');
			if (!btn) return;
			btn.addEventListener('click', () => {
				const wasOpen = item.classList.contains('is-open');
				faqItems.forEach((other) => {
					other.classList.remove('is-open');
					const otherBtn = other.querySelector('.faq-question');
					if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
				});
				if (!wasOpen) {
					item.classList.add('is-open');
					btn.setAttribute('aria-expanded', 'true');
				}
			});
		});
	}

	// Go to Top Button
	const backToTopBtn = document.getElementById('backToTop');
	if (backToTopBtn) {
		const toggleBackToTop = () => {
			backToTopBtn.classList.toggle('is-visible', window.scrollY > 300);
		};
		window.addEventListener('scroll', toggleBackToTop, { passive: true });
		toggleBackToTop();

		backToTopBtn.addEventListener('click', () => {
			window.scrollTo({ top: 0, behavior: 'smooth' });
		});
	}

	// Screenshot Lightbox Modal
	const lightbox = document.getElementById('lightbox');
	const lightboxImg = document.getElementById('lightboxImg');
	const lightboxCaption = document.getElementById('lightboxCaption');
	const lightboxCount = document.getElementById('lightboxCount');
	const lightboxClose = document.getElementById('lightboxClose');
	const lightboxPrev = document.getElementById('lightboxPrev');
	const lightboxNext = document.getElementById('lightboxNext');

	let activeIndex = 0;

	const getVisibleCards = () =>
		screenCards.filter((card) => !card.classList.contains('is-hidden'));

	const showLightboxAt = (index) => {
		const visible = getVisibleCards();
		if (!lightbox || !lightboxImg || !lightboxCaption || visible.length === 0) return;

		activeIndex = (index + visible.length) % visible.length;
		const card = visible[activeIndex];
		const img = card.querySelector('img');
		const title = card.getAttribute('data-title') || (img ? img.alt : 'CareerX');

		if (img) {
			lightboxImg.src = img.getAttribute('src') || '';
			lightboxImg.alt = img.getAttribute('alt') || title;
		}
		lightboxCaption.textContent = title;
		if (lightboxCount) {
			lightboxCount.textContent = `${activeIndex + 1} / ${visible.length}`;
		}
		lightbox.hidden = false;
		document.body.style.overflow = 'hidden';
	};

	const closeLightbox = () => {
		if (!lightbox || lightbox.hidden) return;
		lightbox.hidden = true;
		document.body.style.overflow = '';
	};

	screenCards.forEach((card) => {
		const trigger = card.querySelector('.screen-trigger');
		if (!trigger) return;
		trigger.addEventListener('click', () => {
			const visible = getVisibleCards();
			const idx = visible.indexOf(card);
			showLightboxAt(idx >= 0 ? idx : 0);
		});
	});

	if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
	if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightboxAt(activeIndex - 1));
	if (lightboxNext) lightboxNext.addEventListener('click', () => showLightboxAt(activeIndex + 1));

	if (lightbox) {
		lightbox.addEventListener('click', (event) => {
			const target = event.target;
			if (target instanceof HTMLElement && target.dataset.close === 'true') {
				closeLightbox();
			}
		});
	}

	document.addEventListener('keydown', (event) => {
		if (!lightbox || lightbox.hidden) return;
		if (event.key === 'Escape') closeLightbox();
		if (event.key === 'ArrowLeft') showLightboxAt(activeIndex - 1);
		if (event.key === 'ArrowRight') showLightboxAt(activeIndex + 1);
	});
});
