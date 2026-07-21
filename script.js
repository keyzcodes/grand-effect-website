/* ==================================================
   GRAND EFFECTS & MULTIMEDIA 360 — MAIN SCRIPT
   Vanilla JavaScript — No frameworks, no dependencies
================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==================================================
       1. AOS (ANIMATE ON SCROLL) INITIALIZATION
       once: false + mirror: true — animates both scrolling
       down (into view) and scrolling back up (reverse)
    ================================================== */
    AOS.init({
        duration: 900,
        easing: 'ease-out-cubic',
        once: false,
        offset: 80,
        mirror: true
    });

    /* ==================================================
       2. LOADING SCREEN — fixed 1.2s, not tied to asset load
    ================================================== */
    const loadingScreen = document.getElementById('loadingScreen');

    setTimeout(() => {
        loadingScreen.classList.add('loaded');
        setTimeout(() => AOS.refresh(), 550);
    }, 1200);

    /* ==================================================
       3. NAVBAR SCROLL EFFECT
    ================================================== */
    const navbar = document.getElementById('navbar');

    const handleNavbarScroll = () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    /* ==================================================
       4. MOBILE MENU TOGGLE
    ================================================== */
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navbarNav = document.getElementById('navbarNav');

    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navbarNav.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navbarNav.classList.remove('active');
        });
    });

    /* ==================================================
       5. SMOOTH SCROLL FOR ANCHOR LINKS
    ================================================== */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;

            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;

            e.preventDefault();

            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });

    /* ==================================================
       6. ACTIVE NAVIGATION ON SCROLL
    ================================================== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-nav]');

    const setActiveNavLink = () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + navbar.offsetHeight + 40;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', setActiveNavLink);
    setActiveNavLink();

    /* ==================================================
       7. COUNTER ANIMATION (ABOUT STATS)
    ================================================== */
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    const animateCounters = () => {
        statNumbers.forEach((counter) => {
            const target = parseInt(counter.getAttribute('data-count'), 10);
            const duration = 2000;
            const startTime = performance.now();

            const updateCounter = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.floor(eased * target);

                counter.textContent = currentValue;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            requestAnimationFrame(updateCounter);
        });
    };

    const aboutStatsSection = document.querySelector('.about-stats');

    if (aboutStatsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                    countersAnimated = true;
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        statsObserver.observe(aboutStatsSection);
    }

    /* ==================================================
       8. PORTFOLIO LIGHTBOX (PURE JAVASCRIPT)
    ================================================== */
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let currentImageIndex = 0;

    const galleryData = Array.from(portfolioItems).map((item) => {
        const img = item.querySelector('img');
        const category = item.querySelector('.portfolio-category')?.textContent || '';
        const title = item.querySelector('.portfolio-title')?.textContent || '';
        return {
            src: img.getAttribute('src'),
            alt: img.getAttribute('alt'),
            caption: `${title} — ${category}`
        };
    });

    const openLightbox = (index) => {
        currentImageIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    const updateLightboxContent = () => {
        const data = galleryData[currentImageIndex];
        lightboxImage.src = data.src;
        lightboxImage.alt = data.alt;
        lightboxCaption.textContent = data.caption;
    };

    const showNextImage = () => {
        currentImageIndex = (currentImageIndex + 1) % galleryData.length;
        updateLightboxContent();
    };

    const showPrevImage = () => {
        currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
        updateLightboxContent();
    };

    portfolioItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNextImage();
        if (e.key === 'ArrowLeft') showPrevImage();
    });

    /* ==================================================
       9. SCROLL TO TOP BUTTON
    ================================================== */
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    const toggleScrollTopBtn = () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', toggleScrollTopBtn);

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ==================================================
       10. BUTTON RIPPLE EFFECT
    ================================================== */
    document.querySelectorAll('.btn').forEach((btn) => {
        btn.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const ripple = document.createElement('span');
            const size = Math.max(rect.width, rect.height);

            ripple.classList.add('ripple');
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 650);
        });
    });

    /* ==================================================
       11. CONTACT FORM SUBMISSION (FRONT-END ONLY)
    ================================================== */
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.form-submit');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Message Sent';
            submitBtn.style.pointerEvents = 'none';

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.pointerEvents = 'auto';
                contactForm.reset();
            }, 2500);
        });
    }

    /* ==================================================
       12. FOOTER CURRENT YEAR
    ================================================== */
    const currentYearEl = document.getElementById('currentYear');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }

});