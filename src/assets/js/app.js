'use strict';

const initBGParallax = () => {
    const transparentSections = document.querySelectorAll(
        'section.bg-transparent',
    );

    const bgItems = document.querySelectorAll('.js-parallax-bg .bg-item');

    if (transparentSections.length === 0 || bgItems.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '250px 0px 250px 0px',
        threshold: 0.1,
    };

    const bgObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const index = Array.from(transparentSections).indexOf(
                    entry.target,
                );

                const bgIndex = index % bgItems.length;

                if (bgItems[bgIndex]) {
                    bgItems.forEach((bg) => bg.classList.remove('is-observe'));
                    bgItems[bgIndex].classList.add('is-observe');
                }
            }
        });
    }, observerOptions);

    transparentSections.forEach((section) => {
        bgObserver.observe(section);
    });
};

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
    if (!header || header.dataset.headerInited) return;

    header.dataset.headerInited = 'true';

    let lastScroll = 0;
    const scrollWay = 300;
    let ticking = false;

    const updateHeader = () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            header.classList.add('is-mutate');
        } else {
            header.classList.remove('is-mutate');
        }

        if (currentScroll > scrollWay && currentScroll > lastScroll) {
            header.classList.add('is-transform');
        } else {
            header.classList.remove('is-transform');
        }

        lastScroll = currentScroll;
        ticking = false;
    };

    const handleScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    updateHeader();
};

const initAsideMenu = () => {
    const asideMenu = document.querySelector('.js-aside-menu');
    if (!asideMenu) return;

    const asideWrapper = asideMenu.querySelector('.js-aside-wrapper');
    if (!asideWrapper) return;

    const openTrigger = document.querySelector('.js-menu-open');
    const closeTriggers = document.querySelectorAll('.js-menu-close');

    if (!openTrigger || !closeTriggers.length) return;

    openTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        document.body.classList.add('is-locked');
        asideMenu.classList.add('is-open');
    });

    closeTriggers.forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            document.body.classList.remove('is-locked');
            asideMenu.classList.remove('is-open');
        });
    });

    document.addEventListener('click', (e) => {
        if (!asideWrapper.contains(e.target)) {
            document.body.classList.remove('is-locked');
            asideMenu.classList.remove('is-open');
        }
    });
};

const initForms = () => {
    const forms = document.querySelectorAll('form');
    if (!forms.length) return;

    forms.forEach((form) => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            form.reset();
        });
    });
};

const initGiftForm = () => {
    const giftFlow = document.querySelector('.js-gift-form');
    if (!giftFlow) return;

    const giftSubmit = giftFlow.querySelector('.js-gift-submit');
    const giftOptions = giftFlow.querySelectorAll('input[type="checkbox"]');

    giftOptions.forEach((option) => {
        option.addEventListener('change', () => {
            const hasChecked = [...giftOptions].some((item) => item.checked);

            giftSubmit.classList.toggle('js-gift-trigger', hasChecked);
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
            spaceBetween: 12,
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
            breakpoints: {
                768: { spaceBetween: 18 },
            },
        });
    });
};

const initSimpleSliders = ({ root, slideCount, gap, breakpoints = {} }) => {
    if (typeof Swiper === 'undefined') return;

    const sliderBlocks = document.querySelectorAll(root);
    if (!sliderBlocks.length) return;

    sliderBlocks.forEach((sliderBlock) => {
        const shows = sliderBlock.querySelector('.swiper');
        if (!shows) return;

        const pagination = sliderBlock.querySelector('.js-pagination');

        const config = {
            grabCursor: true,
            slidesPerView: slideCount,
            spaceBetween: gap,
            speed: 900,
            breakpoints,
            navigation: {
                prevEl: sliderBlock.querySelector('.js-nav-prev'),
                nextEl: sliderBlock.querySelector('.js-nav-next'),
            },
        };

        if (pagination) {
            config.pagination = {
                el: pagination,
                type: 'custom',
                renderCustom(swiper, current, total) {
                    return `0${current}/0${total}`;
                },
            };
        }

        new Swiper(shows, config);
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
    const windowSize = window.innerWidth > 1024;

    if (windowSize) {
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
    }
};

const initStickyShows = () => {
    const stickyWrappers = document.querySelectorAll('.js-sticky-boxes');
    if (!stickyWrappers.length) return;

    const updateHeight = () => {
        stickyWrappers.forEach((wrapper) => {
            const cards = wrapper.querySelectorAll('.js-sticky-box');

            const totalHeight = [...cards].reduce((sum, card) => {
                return sum + card.offsetHeight;
            }, 0);

            wrapper.style.minHeight = `${totalHeight + 1}px`;
        });
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);

    stickyWrappers.forEach((wrapper) => {
        wrapper.querySelectorAll('.js-sticky-box').forEach((card) => {
            observer.observe(card);
        });
    });

    window.addEventListener('resize', updateHeight);
};

const initLocationTabs = () => {
    const controls = document.querySelector('.js-loc-controls');
    if (!controls) return;

    const controlsNav = [...controls.querySelectorAll('.js-loc-control')];
    const tabsContent = document.querySelectorAll('.js-loc-target');

    if (!controlsNav.length || !tabsContent.length) return;

    const hideState = () => {
        controlsNav.forEach((control) => control.classList.remove('is-active'));
        tabsContent.forEach((tab) => {
            tab.classList.add('tab-hide');
            tab.classList.remove('tab-show', 'tab-fade');
        });
    };

    const visibleState = (i = 0) => {
        controlsNav[i].classList.add('is-active');
        tabsContent[i].classList.remove('tab-hide');
        tabsContent[i].classList.add('tab-show', 'tab-fade');
    };

    hideState();
    visibleState();

    controls.addEventListener('click', (e) => {
        const btn = e.target.closest('.js-loc-control');
        if (!btn) return;

        e.preventDefault();

        const index = controlsNav.indexOf(btn);

        hideState();
        visibleState(index);
    });
};

const initVideoPlayer = () => {
    const videoPlayers = document.querySelectorAll('.js-video-player');
    if (!videoPlayers.length) return;

    videoPlayers.forEach((player) => {
        const videoItem = player.querySelector('video');
        const videoPlay = player.querySelector('.js-video-control');

        if (!videoItem || !videoPlay) return;

        let isLoaded = false;

        const loadVideo = () => {
            const source = videoItem.querySelector('source');
            if (source?.dataset.src) {
                source.src = source.dataset.src;
                videoItem.load();
                isLoaded = true;
            }
        };

        const exitFullscreen = () => {
            const fullscreenDoc =
                document.fullscreenElement ||
                document.webkitFullscreenElement ||
                document.msFullscreenElement;

            if (!fullscreenDoc) return;

            if (document.exitFullscreen) document.exitFullscreen();
            else if (document.webkitExitFullscreen)
                document.webkitExitFullscreen();
            else if (document.msExitFullscreen) document.msExitFullscreen();
        };

        const showPlayButton = () => {
            videoPlay.classList.remove('is-hide');
            videoItem.removeAttribute('controls');
            exitFullscreen();
        };

        const hidePlayButton = () => {
            videoPlay.classList.add('is-hide');
            videoItem.setAttribute('controls', 'controls');
        };

        videoItem.addEventListener('play', hidePlayButton);
        videoItem.addEventListener('pause', showPlayButton);
        videoItem.addEventListener('ended', showPlayButton);

        const togglePlay = async () => {
            if (!isLoaded) loadVideo();

            try {
                videoItem.paused ? await videoItem.play() : videoItem.pause();
            } catch (err) {
                console.error(err);
            }
        };

        player.addEventListener('click', (e) => {
            if (e.target === videoItem) return;
            togglePlay();
        });

        videoPlay.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePlay();
        });
    });
};

const initAnchors = () => {
    const parent = document.querySelector('.js-anchor-parent');
    if (!parent) return;

    const childs = parent.querySelectorAll('.js-anchor-child');
    if (!childs.length) return;

    childs.forEach((child) => {
        child.addEventListener('click', () => {
            childs.forEach((child) => child.classList.remove('is-active'));
            child.classList.add('is-active');
            child.scrollIntoView({
                behavior: 'smooth',
                inline: 'start',
                block: 'nearest',
            });
        });
    });
};

const initModals = ({ modal, triggers }) => {
    const modalSelector = document.querySelector(modal);
    if (!modalSelector) return;

    const modalTitle = modalSelector.querySelector('.js-modal-title');
    const modalSubtitle = modalSelector.querySelector('.js-modal-subtitle');
    const form = modalSelector.querySelector('form');
    const modalBox = modalSelector.querySelector('.js-modal-box');
    const modalClose = modalSelector.querySelector('.js-modal-close');

    if (!modalBox || !modalClose) return;

    const openState = () => {
        document.body.style.overflow = 'hidden';
        modalSelector.classList.add('is-show');
    };

    const closeState = () => {
        document.body.style.overflow = '';
        modalSelector.classList.remove('is-show');

        if (form) {
            setTimeout(() => {
                form.reset();
            }, 300);
        }
    };

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest(triggers);

        if (!trigger) return;

        e.preventDefault();

        const { modalTitle: title, modalSubtitle: subtitle } = trigger.dataset;

        if (title && modalTitle) {
            modalTitle.textContent = title;
        }

        if (subtitle && modalSubtitle) {
            modalSubtitle.textContent = subtitle;
        }

        openState();
    });

    modalClose.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        closeState();
    });

    modalSelector.addEventListener('click', (e) => {
        if (e.target === modalSelector) {
            closeState();
        }
    });

    modalBox.addEventListener('click', (e) => {
        e.stopPropagation();
    });
};

document.addEventListener('DOMContentLoaded', () => {
    initAsideMenu();
    initBGParallax();
    initVideoAutoplay();
    initHeader();
    initForms();
    initGallerySlider();
    window.addEventListener('load', initMarqueesSlider);
    initSimpleSliders({
        root: '.js-craft-slider',
        breakpoints: {
            0: {
                slidesPerView: 1,
                spaceBetween: 8,
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 18,
            },
            992: {
                slidesPerView: 3,
                spaceBetween: 24,
            },
        },
    });
    initSimpleSliders({
        root: '.js-clients-slider',
        slideCount: 3,
        gap: 0,
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 3,
                spaceBetween: 0,
            },
        },
    });
    initSimpleSliders({
        root: '.js-process-slider',
        slideCount: 1,
        gap: 0,
    });
    initSimpleSliders({
        root: '.js-portfolio-slider',
        slideCount: 1,
        gap: 0,
    });
    initFAQHandler();
    initBlogWrapper();
    initStickyShows();
    initLocationTabs();
    initGiftForm();
    initVideoPlayer();
    initAnchors();
    initModals({
        modal: '.js-meet-modal',
        triggers: '.js-meet-trigger',
    });
    initModals({
        modal: '.js-loc-modal',
        triggers: '.js-loc-trigger',
    });
    initModals({
        modal: '.js-contact-modal',
        triggers: '.js-contact-trigger',
    });
    initModals({
        modal: '.js-session-modal',
        triggers: '.js-session-trigger',
    });
    initModals({
        modal: '.js-clear-modal',
        triggers: '.js-clear-trigger',
    });
    initModals({
        modal: '.js-repair-modal',
        triggers: '.js-repair-trigger',
    });
    initModals({
        modal: '.js-gift-modal',
        triggers: '.js-gift-trigger',
    });
    initModals({
        modal: '.js-connect-sub-modal',
        triggers: '.js-connect-sub-trigger',
    });
});
