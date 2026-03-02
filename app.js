/* ============================================
   WebPro Design - Interactive Features
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
    // --- Header scroll effect ---
    const header = document.getElementById('header');
    const backToTop = document.getElementById('backToTop');

    function handleScroll() {
        const scrollY = window.scrollY;

        // Header shadow on scroll
        if (scrollY > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }

        // Back to top button visibility
        if (scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        // Active nav link based on scroll position
        updateActiveNav();
    }

    window.addEventListener('scroll', handleScroll);

    // --- Back to top ---
    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Mobile navigation toggle ---
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', function () {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav__link').forEach(function (link) {
        link.addEventListener('click', function () {
            navMenu.classList.remove('active');
            navToggle.querySelector('i').className = 'fas fa-bars';
        });
    });

    // --- Active navigation link on scroll ---
    function updateActiveNav() {
        var sections = document.querySelectorAll('section[id]');
        var scrollPos = window.scrollY + 100;

        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');
            var link = document.querySelector('.nav__link[href="#' + id + '"]');

            if (link) {
                if (scrollPos >= top && scrollPos < top + height) {
                    document.querySelectorAll('.nav__link').forEach(function (l) {
                        l.classList.remove('active');
                    });
                    link.classList.add('active');
                }
            }
        });
    }

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                var headerHeight = header.offsetHeight;
                var targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Counter animation ---
    function animateCounters() {
        var counters = document.querySelectorAll('[data-count]');

        counters.forEach(function (counter) {
            if (counter.dataset.animated) return;

            var rect = counter.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                counter.dataset.animated = 'true';
                var target = parseInt(counter.getAttribute('data-count'), 10);
                var current = 0;
                var increment = Math.ceil(target / 60);
                var duration = 1500;
                var stepTime = duration / (target / increment);

                var timer = setInterval(function () {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    counter.textContent = current;
                }, stepTime);
            }
        });
    }

    window.addEventListener('scroll', animateCounters);
    animateCounters(); // Run on load too

    // --- Scroll animations (fade in on scroll) ---
    function initScrollAnimations() {
        var elements = document.querySelectorAll(
            '.service-card, .feature-item, .process__step, .portfolio__item, .pricing-card, .testimonial-card'
        );

        elements.forEach(function (el) {
            el.classList.add('animate-on-scroll');
        });

        function checkAnimations() {
            elements.forEach(function (el) {
                var rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 80) {
                    el.classList.add('animated');
                }
            });
        }

        window.addEventListener('scroll', checkAnimations);
        checkAnimations(); // Run on load
    }

    initScrollAnimations();

    // --- Portfolio filter ---
    var filterBtns = document.querySelectorAll('.portfolio__filter-btn');
    var portfolioItems = document.querySelectorAll('.portfolio__item');

    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            // Update active button
            filterBtns.forEach(function (b) {
                b.classList.remove('active');
            });
            btn.classList.add('active');

            var filter = btn.getAttribute('data-filter');

            portfolioItems.forEach(function (item) {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.classList.remove('hidden');
                    item.style.display = '';
                } else {
                    item.classList.add('hidden');
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- Testimonials Slider ---
    var track = document.querySelector('.testimonials__track');
    var cards = document.querySelectorAll('.testimonial-card');
    var prevBtn = document.getElementById('prevTestimonial');
    var nextBtn = document.getElementById('nextTestimonial');
    var dotsContainer = document.getElementById('testimonialDots');
    var currentSlide = 0;

    function getSlidesPerView() {
        if (window.innerWidth >= 1024) return 3;
        if (window.innerWidth >= 768) return 2;
        return 1;
    }

    function getTotalSlides() {
        return Math.max(1, cards.length - getSlidesPerView() + 1);
    }

    function updateSlider() {
        var slidesPerView = getSlidesPerView();
        var slideWidth = 100 / slidesPerView;
        var offset = currentSlide * slideWidth;
        track.style.transform = 'translateX(-' + offset + '%)';

        // Update dots
        var dots = dotsContainer.querySelectorAll('.testimonials__dot');
        dots.forEach(function (dot, i) {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    function createDots() {
        dotsContainer.innerHTML = '';
        var total = getTotalSlides();
        for (var i = 0; i < total; i++) {
            var dot = document.createElement('span');
            dot.className = 'testimonials__dot' + (i === 0 ? ' active' : '');
            dot.dataset.index = i;
            dot.addEventListener('click', function () {
                currentSlide = parseInt(this.dataset.index, 10);
                updateSlider();
            });
            dotsContainer.appendChild(dot);
        }
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function () {
            currentSlide = Math.max(0, currentSlide - 1);
            updateSlider();
        });

        nextBtn.addEventListener('click', function () {
            currentSlide = Math.min(getTotalSlides() - 1, currentSlide + 1);
            updateSlider();
        });
    }

    createDots();
    updateSlider();

    window.addEventListener('resize', function () {
        currentSlide = 0;
        createDots();
        updateSlider();
    });

    // Auto-slide testimonials
    setInterval(function () {
        if (currentSlide < getTotalSlides() - 1) {
            currentSlide++;
        } else {
            currentSlide = 0;
        }
        updateSlider();
    }, 5000);

    // --- Contact form handling ---
    var contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = document.getElementById('name').value.trim();
            var phone = document.getElementById('phone').value.trim();

            if (!name) {
                showNotification('Vui long nhap ho va ten!', 'error');
                document.getElementById('name').focus();
                return;
            }

            if (!phone) {
                showNotification('Vui long nhap so dien thoai!', 'error');
                document.getElementById('phone').focus();
                return;
            }

            // Phone validation (Vietnamese phone number)
            var phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
            if (!phoneRegex.test(phone.replace(/[\s.-]/g, ''))) {
                showNotification('So dien thoai khong hop le!', 'error');
                document.getElementById('phone').focus();
                return;
            }

            // Simulate form submission
            var submitBtn = contactForm.querySelector('button[type="submit"]');
            var originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Dang gui...';
            submitBtn.disabled = true;

            setTimeout(function () {
                showNotification('Gui yeu cau thanh cong! Chung toi se lien he ban trong 30 phut.', 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // --- Notification system ---
    function showNotification(message, type) {
        // Remove existing notifications
        var existing = document.querySelector('.notification');
        if (existing) existing.remove();

        var notification = document.createElement('div');
        notification.className = 'notification notification--' + type;
        notification.style.cssText =
            'position:fixed;top:90px;right:20px;padding:1rem 1.5rem;border-radius:10px;' +
            'color:#fff;font-size:0.9rem;font-weight:500;z-index:10000;max-width:400px;' +
            'box-shadow:0 10px 25px rgba(0,0,0,0.15);transform:translateX(120%);' +
            'transition:transform 0.4s ease;display:flex;align-items:center;gap:0.5rem;';

        if (type === 'success') {
            notification.style.background = '#10b981';
            notification.innerHTML = '<i class="fas fa-check-circle"></i> ' + message;
        } else {
            notification.style.background = '#ef4444';
            notification.innerHTML = '<i class="fas fa-exclamation-circle"></i> ' + message;
        }

        document.body.appendChild(notification);

        // Animate in
        requestAnimationFrame(function () {
            notification.style.transform = 'translateX(0)';
        });

        // Auto remove
        setTimeout(function () {
            notification.style.transform = 'translateX(120%)';
            setTimeout(function () {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 400);
        }, 4000);
    }

    // --- Typing effect for hero badge (subtle) ---
    var heroTitle = document.querySelector('.hero__title');
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(20px)';
        heroTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

        setTimeout(function () {
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }

    var heroDesc = document.querySelector('.hero__description');
    if (heroDesc) {
        heroDesc.style.opacity = '0';
        heroDesc.style.transform = 'translateY(20px)';
        heroDesc.style.transition = 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s';

        setTimeout(function () {
            heroDesc.style.opacity = '1';
            heroDesc.style.transform = 'translateY(0)';
        }, 300);
    }

    var heroActions = document.querySelector('.hero__actions');
    if (heroActions) {
        heroActions.style.opacity = '0';
        heroActions.style.transform = 'translateY(20px)';
        heroActions.style.transition = 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s';

        setTimeout(function () {
            heroActions.style.opacity = '1';
            heroActions.style.transform = 'translateY(0)';
        }, 300);
    }
});
