
/**
 * @file
 * Global utilities.
 *
 */
(function (Drupal) {

    'use strict';

    Drupal.behaviors.ssHeroSlider = {
        attach: function (context, settings) {
            const slider = context.querySelector('.home-banner-slider');
            if (!slider) return;

            const slides = slider.querySelectorAll('.banner-slide');
            const dotsContainer = slider.querySelector('.slider-dots');
            if (slides.length === 0) return;

            // Initialize first slide
            slides[0].classList.add('active');

            if (slides.length <= 1) return;

            let currentIndex = 0;
            let interval;

            // Create dots
            dotsContainer.innerHTML = '';
            slides.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.classList.add('slider-dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(index));
                dotsContainer.appendChild(dot);
            });

            const dots = dotsContainer.querySelectorAll('.slider-dot');

            function goToSlide(index) {
                if (index === currentIndex) return;

                slides[currentIndex].classList.remove('active');
                dots[currentIndex].classList.remove('active');

                currentIndex = index;

                slides[currentIndex].classList.add('active');
                dots[currentIndex].classList.add('active');

                resetInterval();
            }

            function nextSlide() {
                let next = (currentIndex + 1) % slides.length;
                goToSlide(next);
            }

            function resetInterval() {
                clearInterval(interval);
                interval = setInterval(nextSlide, 3500);
            }

            resetInterval();
        }
    };

    /**
     * Behavior for statistics counter animation.
     */
    Drupal.behaviors.ssStatsCounter = {
        attach: function (context, settings) {
            const stats = context.querySelectorAll('.count');
            if (stats.length === 0) return;

            const observerOptions = {
                threshold: 0.5
            };

            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const target = entry.target;
                        const countTo = parseInt(target.getAttribute('data-target'));
                        let currentCount = 0;
                        const duration = 2000; // 2 seconds
                        const increment = countTo / (duration / 16); // 60fps approx

                        const suffix = target.innerText.replace(/[0-9]/g, ''); // Extract suffix like + or %
                        const updateCount = () => {
                            currentCount += increment;
                            if (currentCount < countTo) {
                                target.innerText = Math.floor(currentCount) + suffix;
                                requestAnimationFrame(updateCount);
                            } else {
                                target.innerText = countTo + suffix;
                            }
                        };

                        updateCount();
                        observer.unobserve(target);
                    }
                });
            }, observerOptions);

            stats.forEach(stat => {
                observer.observe(stat);
            });
        }
    };

    /**
     * Behavior for testimonials slider.
     */
    Drupal.behaviors.ssTestimonialsSlider = {
        attach: function (context, settings) {
            const slider = context.querySelector('.testimonials-slider-wrapper');
            if (!slider) return;

            const track = slider.querySelector('.field__items');
            const items = slider.querySelectorAll('.field__item');
            const dotsContainer = slider.querySelector('.testimonials-dots');
            if (!track || items.length === 0) return;

            let currentIndex = 0;
            let itemsPerView = 4;

            function updateItemsPerView() {
                const width = window.innerWidth;
                if (width >= 1200) itemsPerView = 4;
                else if (width >= 768) itemsPerView = 2;
                else itemsPerView = 1;

                createDots();
                goToSlide(0);
            }

            function createDots() {
                if (!dotsContainer) return;
                dotsContainer.innerHTML = '';
                const pageCount = itemsPerView >= 4 ? 0 : Math.ceil(items.length / itemsPerView);

                if (pageCount <= 1) {
                    dotsContainer.style.display = 'none';
                    return;
                }

                dotsContainer.style.display = 'flex';
                for (let i = 0; i < pageCount; i++) {
                    const dot = document.createElement('div');
                    dot.classList.add('testimonials-dot');
                    if (i === 0) dot.classList.add('active');
                    dot.addEventListener('click', () => goToSlide(i));
                    dotsContainer.appendChild(dot);
                }
            }

            function goToSlide(index) {
                currentIndex = index;
                const gap = 30;
                const itemWidth = items[0].offsetWidth;
                const offset = index * (itemWidth * itemsPerView + gap * itemsPerView);

                track.style.transform = `translateX(-${offset}px)`;

                // Update dots
                const dots = dotsContainer.querySelectorAll('.testimonials-dot');
                dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === index);
                });
            }

            // Initial setup
            window.addEventListener('resize', updateItemsPerView);
            updateItemsPerView();

            // Swipe support basic
            let touchStartX = 0;
            let touchEndX = 0;

            slider.addEventListener('touchstart', e => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            slider.addEventListener('touchend', e => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            }, { passive: true });

            function handleSwipe() {
                const pageCount = Math.ceil(items.length / itemsPerView);
                if (touchEndX < touchStartX - 50) {
                    // Swipe left -> next
                    if (currentIndex < pageCount - 1) goToSlide(currentIndex + 1);
                }
                if (touchEndX > touchStartX + 50) {
                    // Swipe right -> prev
                    if (currentIndex > 0) goToSlide(currentIndex - 1);
                }
            }
        }
    };

})(Drupal);
