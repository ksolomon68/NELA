// ==================================
// NELA - Enhanced Interactions
// ==================================

// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// ==================================
// Navigation
// ==================================

const nav = document.getElementById('mainNav');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

// Handle scroll behavior
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add/remove scrolled class
    if (currentScroll > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Mobile menu toggle
if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isExpanded = navMenu.classList.contains('active');
        navToggle.setAttribute('aria-expanded', isExpanded);

        // Toggle body scroll
        if (isExpanded) {
            document.body.classList.add('menu-open');
        } else {
            document.body.classList.remove('menu-open');
        }

        // Animate hamburger
        const spans = navToggle.querySelectorAll('span');
        if (isExpanded) {
            spans[0].style.transform = 'translateY(8px) rotate(45deg)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking links
    const navLinks = document.querySelectorAll('.nav-link, .btn-donate');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
            navToggle.setAttribute('aria-expanded', 'false');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
            navToggle.setAttribute('aria-expanded', 'false');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// ==================================
// Hero Animations
// ==================================

if (document.querySelector('.hero-content')) {
    const heroTimeline = gsap.timeline({
        defaults: { ease: 'power3.out' }
    });

    heroTimeline
        .to('.hero-content', {
            opacity: 1,
            duration: 0.6
        })
        .from('.hero-title', {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power4.out'
        }, '-=0.3')
        .from('.hero-tagline', {
            y: 30,
            opacity: 0,
            duration: 0.8
        }, '-=0.6')
        .from('.hero-buttons', {
            y: 20,
            opacity: 0,
            duration: 0.8
        }, '-=0.4');
}

// ==================================
// Parallax Effect
// ==================================

if (document.querySelector('.hero-image')) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image');

        if (heroImage && scrolled < window.innerHeight) {
            heroImage.style.transform = `translateY(${scrolled * 0.5}px) scale(1.1)`;
        }
    });
}

// ==================================
// Scroll Triggered Animations
// ==================================

// Vision Section
if (document.querySelector('.vision-section')) {
    gsap.from('.vision-title', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.vision-section',
            start: 'top 80%'
        }
    });

    gsap.from('.vision-text', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.vision-text',
            start: 'top 85%'
        }
    });
}

// Section Headers
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: header,
            start: window.innerWidth < 768 ? 'top 90%' : 'top 80%'
        }
    });
});

// Mission Content
if (document.querySelector('.mission-content')) {
    const isMobile = window.innerWidth < 768;

    gsap.from('.mission-text', {
        x: isMobile ? -30 : -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.mission-content',
            start: isMobile ? 'top 85%' : 'top 75%'
        }
    });

    gsap.from('.mission-image', {
        x: isMobile ? 30 : 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.mission-content',
            start: isMobile ? 'top 85%' : 'top 75%'
        }
    });
}

// Program Cards
gsap.utils.toArray('.program-card').forEach((card, index) => {
    gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: card,
            start: 'top 85%'
        }
    });
});

// Parishes Section
if (document.querySelector('.parishes-section')) {
    gsap.from('.parishes-title', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.parishes-section',
            start: 'top 80%'
        }
    });

    gsap.from('.parishes-list > *', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.parishes-list',
            start: 'top 85%'
        }
    });
}

// Banquet Section
if (document.querySelector('.banquet-content')) {
    gsap.from('.banquet-image', {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.banquet-content',
            start: 'top 75%'
        }
    });

    gsap.from('.banquet-info > *', {
        x: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.banquet-content',
            start: 'top 75%'
        }
    });
}

// Sponsor Tiers
if (document.querySelector('.sponsors-section')) {
    gsap.from('.sponsors-title', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.sponsors-section',
            start: 'top 80%'
        }
    });

    gsap.from('.sponsors-subtitle', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.sponsors-section',
            start: 'top 80%'
        }
    });

    gsap.utils.toArray('.sponsor-tier').forEach((tier, index) => {
        gsap.from(tier, {
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.sponsor-tiers',
                start: 'top 80%'
            }
        });
    });
}

// Newsletter Section
if (document.querySelector('.newsletter-section')) {
    gsap.from('.newsletter-content', {
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.newsletter-section',
            start: 'top 75%'
        }
    });

    gsap.from('.newsletter-form-wrapper', {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.newsletter-section',
            start: 'top 75%'
        }
    });
}

// ==================================
// Form Handling
// ==================================

const forms = document.querySelectorAll('form');

forms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const button = form.querySelector('button[type="submit"]');
        const originalText = button.textContent;

        // Show success
        button.textContent = 'Thank You!';
        button.style.background = '#10b981';

        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            form.reset();
        }, 3000);
    });
});

// ==================================
// Smooth Scroll
// ==================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        if (href === '#') {
            e.preventDefault();
            return;
        }

        const target = document.querySelector(href);

        if (target) {
            e.preventDefault();

            const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 100;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// ==================================
// Lazy Loading Images
// ==================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    img.classList.add('loaded');
                }
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================================
// Accessibility Enhancements
// ==================================

// Skip to main content
const skipLink = document.createElement('a');
skipLink.href = '#main-content';
skipLink.textContent = 'Skip to main content';
skipLink.className = 'sr-only';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 10px;
    background: var(--color-primary);
    color: white;
    padding: 10px 20px;
    text-decoration: none;
    z-index: 10000;
    border-radius: 4px;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '10px';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});

document.body.insertBefore(skipLink, document.body.firstChild);

// Announce page changes
const announcePageLoad = () => {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = 'Page content loaded';
    document.body.appendChild(announcement);

    setTimeout(() => {
        if (announcement.parentNode) {
            document.body.removeChild(announcement);
        }
    }, 1000);
};

window.addEventListener('load', announcePageLoad);

// ==================================
// Performance Monitoring
// ==================================

if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.timing;
            const loadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page loaded in ${loadTime}ms`);
        }, 0);
    });
}

// ==================================
// Console Art
// ==================================

console.log('%c NELA ', 'background: #c41e3a; color: white; font-size: 20px; font-weight: bold; padding: 10px 20px;');
console.log('%c Making a Difference Today ', 'font-size: 14px; color: #0f172a; font-style: italic;');
console.log('%c 🩸 Northeast Louisiana Sickle Cell Anemia Foundation ', 'font-size: 12px; color: #475569;');

// ==================================
// Accordion Logic
// ==================================
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');

        // Close other items in the same container
        const container = item.closest('.accordion-container');
        if (container) {
            container.querySelectorAll('.accordion-item').forEach(otherItem => {
                otherItem.classList.remove('active');
            });
        }

        if (!isActive) {
            item.classList.add('active');
        }
    });
});
