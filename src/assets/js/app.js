'use strict';

const initVideoAutoplay = () => {
    const lazyVideos = Array.from(document.querySelectorAll('.js-video-bg'));

    if (!lazyVideos.length) return;

    const loadAndPlayVideo = (video) => {
        const sources = video.querySelectorAll('source[data-src]');
        sources.forEach((source) => {
            source.src = source.dataset.src;
        });

        video.load();

        video.play().catch((e) => {
            console.warn('Video autoplay failed:', e);
        });

        video.classList.remove('lazyVideo');
    };

    if ('IntersectionObserver' in window) {
        const lazyVideoObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const video = entry.target;
                        loadAndPlayVideo(video);
                        observer.unobserve(video);
                    }
                });
            },
        );

        lazyVideos.forEach((video) => {
            lazyVideoObserver.observe(video);
        });
    } else {
        lazyVideos.forEach(loadAndPlayVideo);
    }
};

const initHeader = () => {
    const header = document.querySelector('.js-header');
    if (!header) return;

    let lastScroll = 0;
    let scrollWay = 300;

    const handleScroll = () => {
        const currentScroll = window.scrollY;

        currentScroll > 50
            ? header.classList.add('is-mutate')
            : header.classList.remove('is-mutate');

        currentScroll > scrollWay
            ? header.classList.add('is-transform')
            : header.classList.remove('is-transform');

        currentScroll > lastScroll && currentScroll > scrollWay
            ? header.classList.add('is-transform')
            : header.classList.remove('is-transform');

        lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
};

const initForms = () => {
    const forms = document.querySelectorAll('form');
    if (!forms.length) return;

    forms.forEach((form) => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
        });
    });
};

const initGallerySlider = () => {
    if (typeof Swiper === 'undefined') return;

    const sliderRoot = document.querySelectorAll('.js-gallery-slider');
    if (!sliderRoot.length) return;

    sliderRoot.forEach((el) => {
        const slider = el.querySelector('.swiper');
        const title = el.querySelector('.js-space-title');
        const text = el.querySelector('.js-space-text');

        function updateContent(swiper) {
            const slide = swiper.slides[swiper.activeIndex];

            title.textContent = slide.dataset.title;
            text.textContent = slide.dataset.text;
        }

        new Swiper(slider, {
            slidesPerView: 1,
            loop: true,
            speed: 900,
            effect: 'fade',
            navigation: {
                prevEl: el.querySelector('.js-nav-prev'),
                nextEl: el.querySelector('.js-nav-next'),
            },
            pagination: {
                el: el.querySelector('.js-pag'),
                type: 'custom',
                renderCustom(swiper, current, total) {
                    return `${current}\\${total}`;
                },
            },
            on: {
                init() {
                    updateContent(this);
                },
                slideChange() {
                    updateContent(this);
                },
            },
        });
    });
};

const initMarqueesSlider = () => {
    if (typeof Swiper === 'undefined') return;

    const marqueeLines = document.querySelectorAll('.js-marquee-slider');
    if (!marqueeLines.length) return;

    marqueeLines.forEach((line) => {
        const isReverse = line.dataset.direction === 'left-to-right';

        new Swiper(line, {
            slidesPerView: 'auto',
            spaceBetween: 18,
            loop: true,
            speed: 10000,
            allowTouchMove: false,
            observer: true,
            observeParents: true,
            autoplay: {
                delay: 0,
                disableOnInteraction: false,
                reverseDirection: isReverse,
            },
        });
    });
};

const initSimpleSliders = ({ root, slideCount, gap }) => {
    if (typeof Swiper === 'undefined') return;

    const sliderBlock = document.querySelector(root);
    if (!sliderBlock) return;

    const shows = sliderBlock.querySelector('.swiper');
    if (!shows) return;

    new Swiper(shows, {
        grabCursor: 1,
        slidesPerView: slideCount,
        spaceBetween: gap,
        speed: 900,
        navigation: {
            prevEl: sliderBlock.querySelector('.js-nav-prev'),
            nextEl: sliderBlock.querySelector('.js-nav-next'),
        },
    });
};

const initFAQHandler = () => {
    const faqBoxes = document.querySelectorAll('.js-faq-toggle');
    if (!faqBoxes.length) return;

    faqBoxes.forEach((box) => {
        box.addEventListener('click', (e) => {
            e.stopPropagation();

            const isOpen = box.classList.contains('is-open');
            faqBoxes.forEach((el) => el.classList.remove('is-open'));
            if (!isOpen) box.classList.add('is-open');
        });
    });
};

const initBlogWrapper = () => {
    const collect = document.querySelector('.js-blog-content');
    if (!collect) return;

    const blogs = [...collect.querySelectorAll('.blog-box')];

    blogs.forEach((blog, index) => {
        if (index % 3 === 0) {
            const wrapper = document.createElement('div');
            wrapper.className = 'blog-wrapper';

            collect.insertBefore(wrapper, blog);
        }

        const wrappers = collect.querySelectorAll('.blog-wrapper');
        wrappers[wrappers.length - 1].appendChild(blog);
    });
};

document.addEventListener('DOMContentLoaded', () => {
    initVideoAutoplay();
    initHeader();
    initForms();
    initGallerySlider();
    window.addEventListener('load', initMarqueesSlider);
    initSimpleSliders({
        root: '.js-craft-slider',
        slideCount: 3,
        gap: 24,
    });
    initSimpleSliders({
        root: '.js-clients-slider',
        slideCount: 3,
        gap: 0,
    });
    initFAQHandler();
    initBlogWrapper();
});
