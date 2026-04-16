(function() {
    'use strict';

    // ===== Language System =====
    var currentLang = localStorage.getItem('pmc-lang') || 'en';
    var html = document.documentElement;

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('pmc-lang', lang);

        html.setAttribute('lang', lang);
        html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

        document.querySelectorAll('[data-en][data-ar]').forEach(function(el) {
            var text = el.getAttribute('data-' + lang);
            if (text) {
                if (el.querySelector('svg')) {
                    for (var i = 0; i < el.childNodes.length; i++) {
                        if (el.childNodes[i].nodeType === 3 && el.childNodes[i].textContent.trim()) {
                            el.childNodes[i].textContent = text + ' ';
                            break;
                        }
                    }
                } else {
                    el.textContent = text;
                }
            }
        });

        document.querySelectorAll('[data-placeholder-en][data-placeholder-ar]').forEach(function(el) {
            el.placeholder = el.getAttribute('data-placeholder-' + lang);
        });

        document.querySelectorAll('select option[data-en][data-ar]').forEach(function(opt) {
            opt.textContent = opt.getAttribute('data-' + lang);
        });

        document.title = lang === 'ar'
            ? 'مركز بيشاور الطبي | رعاية صحية موثوقة في عجمان'
            : 'Peshawar Medical Center | Trusted Healthcare in Ajman, UAE';
    }

    setLanguage(currentLang);

    var langToggle = document.getElementById('lang-toggle');
    var langToggleMobile = document.getElementById('lang-toggle-mobile');

    function toggleLang() {
        setLanguage(currentLang === 'en' ? 'ar' : 'en');
    }

    if (langToggle) langToggle.addEventListener('click', toggleLang);
    if (langToggleMobile) langToggleMobile.addEventListener('click', toggleLang);

    // ===== Header Scroll — Floating Island =====
    var header = document.getElementById('site-header');
    var isScrolled = false;
    var ticking = false;

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                var y = window.scrollY;
                if (!isScrolled && y > 60) {
                    isScrolled = true;
                    header.classList.add('scrolled');
                } else if (isScrolled && y < 5) {
                    isScrolled = false;
                    header.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ===== Hamburger Toggle =====
    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('mobile-menu');

    function closeMenu() {
        menu.classList.remove('open');
        toggle.classList.remove('active');
        header.classList.remove('menu-open');
        document.body.style.overflow = '';
    }

    if (toggle && menu) {
        toggle.addEventListener('click', function() {
            if (menu.classList.contains('open')) {
                closeMenu();
            } else {
                menu.classList.add('open');
                toggle.classList.add('active');
                header.classList.add('menu-open');
                document.body.style.overflow = 'hidden';
            }
        });

        menu.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', closeMenu);
        });

        menu.addEventListener('click', function(e) {
            if (e.target === menu) closeMenu();
        });

        window.addEventListener('resize', function() {
            if (menu.classList.contains('open')) closeMenu();
        });
    }

    // ===== Scroll Reveal Animation =====
    var grids = {
        '.services-grid': '.service-card',
        '.doctors-grid': '.doctor-card'
    };

    Object.keys(grids).forEach(function(gridSel) {
        var grid = document.querySelector(gridSel);
        if (grid) {
            grid.querySelectorAll(grids[gridSel]).forEach(function(child, i) {
                child.classList.add('reveal', 'reveal-delay-' + (i + 1));
            });
        }
    });

    document.querySelectorAll('.section-header, .about-feature, .contact-info, .contact-form-wrap, .cta-content').forEach(function(el) {
        el.classList.add('reveal');
    });

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.reveal').forEach(function(el) {
            observer.observe(el);
        });
    } else {
        document.querySelectorAll('.reveal').forEach(function(el) {
            el.classList.add('visible');
        });
    }

    // ===== Reviews Marquee: Duplicate for seamless loop =====
    var reviewsTrack = document.getElementById('reviews-track');
    if (reviewsTrack) {
        var cards = reviewsTrack.innerHTML;
        reviewsTrack.innerHTML = cards + cards;
    }

    // ===== Active Nav Link =====
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-link');

    if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
        var navObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var id = entry.target.id;
                    navLinks.forEach(function(link) {
                        link.classList.toggle('nav-link--active', link.getAttribute('href') === '#' + id);
                    });
                }
            });
        }, { threshold: 0.15, rootMargin: '-80px 0px -50% 0px' });

        sections.forEach(function(section) {
            navObserver.observe(section);
        });
    }

    // ===== Service Card Click → Scroll to booking form =====
    var serviceSelect = document.getElementById('service');
    document.querySelectorAll('.service-card[data-service-value]').forEach(function(card) {
        card.addEventListener('click', function() {
            var value = card.getAttribute('data-service-value');
            if (serviceSelect) {
                serviceSelect.value = value;
            }
            var contactSection = document.getElementById('contact');
            if (contactSection) {
                var offset = header.offsetHeight + 20;
                var top = contactSection.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
                if (serviceSelect) {
                    serviceSelect.style.borderColor = 'var(--green)';
                    serviceSelect.style.boxShadow = '0 0 0 3px rgba(46,158,90,0.15)';
                    setTimeout(function() {
                        serviceSelect.style.borderColor = '';
                        serviceSelect.style.boxShadow = '';
                    }, 2000);
                }
            }
        });
    });

    // ===== Form Submit → WhatsApp =====
    var form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            var nameVal = document.getElementById('name').value || '';
            var phone = document.getElementById('phone').value || '';
            var serviceEl = document.getElementById('service');
            var serviceText = serviceEl.options[serviceEl.selectedIndex].text || '';
            var message = document.getElementById('message').value || '';

            var msg = 'Hello, I would like to book an appointment at Peshawar Medical Center.';
            if (nameVal) msg += '\n\nName: ' + nameVal;
            if (phone) msg += '\nPhone: ' + phone;
            if (serviceText && serviceEl.value) msg += '\nService: ' + serviceText;
            if (message) msg += '\nMessage: ' + message;

            window.open('https://wa.me/971561883912?text=' + encodeURIComponent(msg), '_blank');
        });
    }

    // ===== Smooth Scroll =====
    document.querySelectorAll('a[href^="#"]').forEach(function(link) {
        link.addEventListener('click', function(e) {
            var href = link.getAttribute('href');
            if (href === '#') return;
            var target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                var offset = header.offsetHeight + 20;
                var top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

})();
