// ==================================
// NELA - Enhanced Interactions
// ==================================

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ==================================
// Skip Link (CSS-driven)
// ==================================
const skipLink = document.createElement('a');
skipLink.href = '#main-content';
skipLink.textContent = 'Skip to main content';
skipLink.className = 'skip-link';
document.body.insertBefore(skipLink, document.body.firstChild);

// ==================================
// Scroll Progress Bar
// ==================================
const scrollProgress = document.getElementById('scrollProgress');
if (scrollProgress) {
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = `${progress}%`;
        scrollProgress.setAttribute('aria-valuenow', Math.round(progress));
    }, { passive: true });
}

// ==================================
// Navigation
// ==================================
const nav = document.getElementById('mainNav');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

window.addEventListener('scroll', () => {
    if (nav) {
        if (window.pageYOffset > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }
}, { passive: true });

function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('active');
    document.body.classList.remove('menu-open');
    navToggle.setAttribute('aria-expanded', 'false');
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
}

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        const isExpanded = navMenu.classList.contains('active');
        if (isExpanded) {
            closeMenu();
        } else {
            navMenu.classList.add('active');
            document.body.classList.add('menu-open');
            navToggle.setAttribute('aria-expanded', 'true');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'translateY(8px) rotate(45deg)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
        }
    });

    // Close menu with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu();
            navToggle.focus();
        }
    });

    // Close menu when clicking nav links
    document.querySelectorAll('.nav-link, .btn-donate').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (nav && !nav.contains(e.target) && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// ==================================
// Image Loading — smooth fade-in
// ==================================
document.querySelectorAll('img').forEach(img => {
    if (img.complete && img.naturalWidth > 0) {
        img.classList.add('loaded');
    } else {
        img.addEventListener('load', () => img.classList.add('loaded'));
        img.addEventListener('error', () => img.classList.add('loaded'));
    }
});

// ==================================
// Hero Particle Canvas
// ==================================
function initHeroParticles() {
    const canvas = document.getElementById('heroParticles');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particles = Array.from({ length: 24 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 11 + 5,
        speedX: (Math.random() - 0.5) * 0.32,
        speedY: (Math.random() - 0.5) * 0.32,
        opacity: Math.random() * 0.22 + 0.06,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.007,
        phase: Math.random() * Math.PI * 2,
    }));

    function drawSickleCell(x, y, r, rot, alpha) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#e63946';
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        // Outer arc of crescent
        ctx.arc(0, 0, r, 0.25, Math.PI * 1.75);
        // Inner arc (reverse) to close the sickle shape
        ctx.arc(-r * 0.1, r * 0.2, r * 0.72, Math.PI * 1.6, Math.PI * 0.4, true);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
    }

    let animFrameId;

    function animate(t) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            const pulse = 1 + Math.sin(t * 0.0007 + p.phase) * 0.1;
            p.x += p.speedX;
            p.y += p.speedY;
            p.rotation += p.rotSpeed;

            // Wrap at boundaries
            if (p.x < -30) p.x = canvas.width + 30;
            if (p.x > canvas.width + 30) p.x = -30;
            if (p.y < -30) p.y = canvas.height + 30;
            if (p.y > canvas.height + 30) p.y = -30;

            drawSickleCell(p.x, p.y, p.size * pulse, p.rotation, p.opacity);
        });

        animFrameId = requestAnimationFrame(animate);
    }

    animFrameId = requestAnimationFrame(animate);
}

initHeroParticles();

// ==================================
// GSAP Animations (gated by reduced-motion)
// ==================================
if (!prefersReducedMotion) {

    // --- Hero entrance ---
    if (document.querySelector('.hero-content')) {
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTl
            .to('.hero-content', { opacity: 1, duration: 0.5 })
            .from('.hero-title', { y: 55, opacity: 0, duration: 1.1, ease: 'power4.out' }, '-=0.25')
            .from('.hero-tagline', { y: 30, opacity: 0, duration: 0.9 }, '-=0.65')
            .from('.hero-buttons', { y: 20, opacity: 0, duration: 0.8 }, '-=0.45');
    }

    // --- Hero parallax with scrub ---
    if (document.querySelector('.hero-image')) {
        gsap.set('.hero-image', { scale: 1.1 });
        gsap.fromTo('.hero-image',
            { yPercent: -8 },
            {
                yPercent: 12,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1,
                }
            }
        );
    }

    // --- Vision section with blur reveal ---
    if (document.querySelector('.vision-section')) {
        const visionTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.vision-section',
                start: 'top 72%',
                toggleActions: 'play none none reverse',
            }
        });
        visionTl
            .from('.vision-title', { y: 40, opacity: 0, duration: 0.85, ease: 'power3.out' })
            .from('.vision-text', { y: 25, opacity: 0, filter: 'blur(10px)', duration: 1.1, ease: 'power3.out' }, '-=0.5');
    }

    // --- Stats counter ---
    document.querySelectorAll('.stat-number').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const counter = { val: 0 };

        gsap.to(counter, {
            val: target,
            duration: 2.2,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
            onUpdate() {
                el.textContent = Math.round(counter.val).toLocaleString() + suffix;
            },
            onComplete() {
                el.textContent = target.toLocaleString() + suffix;
            }
        });
    });

    // --- Section headers stagger ---
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header.children, {
            y: 40, opacity: 0, duration: 0.85, stagger: 0.15, ease: 'power3.out',
            scrollTrigger: {
                trigger: header,
                start: window.innerWidth < 768 ? 'top 90%' : 'top 80%',
            }
        });
    });

    // --- Mission content slide-in ---
    if (document.querySelector('.mission-content')) {
        const isMobile = window.innerWidth < 768;
        gsap.from('.mission-text', {
            x: isMobile ? -30 : -60, opacity: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: '.mission-content', start: isMobile ? 'top 85%' : 'top 75%' }
        });
        gsap.from('.mission-image', {
            x: isMobile ? 30 : 60, opacity: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: '.mission-content', start: isMobile ? 'top 85%' : 'top 75%' }
        });
    }

    // --- Program cards cascade ---
    gsap.utils.toArray('.program-card').forEach((card, i) => {
        gsap.from(card, {
            y: 65, opacity: 0, duration: 0.85, delay: i * 0.18, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 87%' }
        });
    });

    // --- Parishes staggered reveal ---
    if (document.querySelector('.parishes-section')) {
        gsap.from('.parishes-title', {
            y: 40, opacity: 0, duration: 0.85, ease: 'power3.out',
            scrollTrigger: { trigger: '.parishes-section', start: 'top 80%' }
        });
        gsap.from('.parish', {
            y: 20, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out',
            scrollTrigger: { trigger: '.parishes-list', start: 'top 85%' }
        });
    }

    // --- Banquet section ---
    if (document.querySelector('.banquet-content')) {
        gsap.from('.banquet-image', {
            x: -65, opacity: 0, duration: 1.1, ease: 'power3.out',
            scrollTrigger: { trigger: '.banquet-content', start: 'top 75%' }
        });
        gsap.from('.banquet-info > *', {
            x: 65, opacity: 0, duration: 0.85, stagger: 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: '.banquet-content', start: 'top 75%' }
        });
    }

    // --- Sponsors ---
    if (document.querySelector('.sponsors-section')) {
        gsap.from(['.sponsors-title', '.sponsors-subtitle'], {
            y: 40, opacity: 0, duration: 0.85, stagger: 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: '.sponsors-section', start: 'top 80%' }
        });
        gsap.utils.toArray('.sponsor-tier').forEach((tier, i) => {
            gsap.from(tier, {
                y: 55, opacity: 0, duration: 0.85, delay: i * 0.12, ease: 'power3.out',
                scrollTrigger: { trigger: '.sponsor-tiers', start: 'top 80%' }
            });
        });
    }

    // --- Newsletter ---
    if (document.querySelector('.newsletter-section')) {
        gsap.from('.newsletter-content', {
            x: -50, opacity: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: '.newsletter-section', start: 'top 78%' }
        });
        gsap.from('.newsletter-form-wrapper', {
            x: 50, opacity: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: '.newsletter-section', start: 'top 78%' }
        });
    }

} else {
    // Instant reveals for reduced-motion users
    document.querySelectorAll('.hero-content').forEach(el => (el.style.opacity = '1'));
    document.querySelectorAll('.stat-number').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        el.textContent = target.toLocaleString() + suffix;
    });
}

// ==================================
// Page Transitions
// ==================================
if (!prefersReducedMotion) {
    document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        // Only fire for same-origin page links, not anchors, tel, mailto, external
        if (
            href &&
            !href.startsWith('#') &&
            !href.startsWith('http') &&
            !href.startsWith('tel:') &&
            !href.startsWith('mailto:') &&
            !href.startsWith('javascript:') &&
            !link.hasAttribute('target')
        ) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.body.classList.add('page-exit');
                const dest = href;
                setTimeout(() => {
                    window.location.href = dest;
                }, 200);
            });
        }
    });
}

// ==================================
// Smooth Scroll for hash links
// ==================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') { e.preventDefault(); return; }
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 100;
            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            if (navMenu && navMenu.classList.contains('active')) closeMenu();
        }
    });
});

// ==================================
// Form Handling
// ==================================
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const button = form.querySelector('button[type="submit"]');
        if (!button) return;
        const originalText = button.textContent;
        button.textContent = 'Thank You!';
        button.style.background = '#10b981';
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            form.reset();
        }, 3000);
    });
});

// Donate amount button toggle
document.querySelectorAll('.donate-amount-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.donate-amount-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const input = document.getElementById('donate-amount');
        if (input) input.value = btn.dataset.amount;
    });
});

// ==================================
// Lazy Loading Images (data-src pattern)
// ==================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    }, { rootMargin: '100px' });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ==================================
// Accordion Logic with full ARIA support
// ==================================
document.querySelectorAll('.accordion-header').forEach((header, index) => {
    const item = header.parentElement;
    const content = item.querySelector('.accordion-content');

    const btnId = `accordion-btn-${index}`;
    const contentId = `accordion-content-${index}`;

    header.id = btnId;
    header.setAttribute('aria-expanded', 'false');
    header.setAttribute('aria-controls', contentId);

    if (content) {
        content.id = contentId;
        content.setAttribute('role', 'region');
        content.setAttribute('aria-labelledby', btnId);
    }

    header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        const container = item.closest('.accordion-container');

        // Close all siblings
        if (container) {
            container.querySelectorAll('.accordion-item').forEach(other => {
                other.classList.remove('active');
                const otherHeader = other.querySelector('.accordion-header');
                if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
            });
        }

        if (!isActive) {
            item.classList.add('active');
            header.setAttribute('aria-expanded', 'true');
        }
    });

    // Allow Space/Enter when header is focused (button is natively handled, but be explicit)
    header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            header.click();
        }
    });
});

// ==================================
// Live region for page load announcement
// ==================================
window.addEventListener('load', () => {
    const announceEl = document.createElement('div');
    announceEl.setAttribute('role', 'status');
    announceEl.setAttribute('aria-live', 'polite');
    announceEl.className = 'sr-only';
    announceEl.textContent = 'Page content loaded';
    document.body.appendChild(announceEl);
    setTimeout(() => announceEl.parentNode && announceEl.parentNode.removeChild(announceEl), 1000);
});

// ==================================
// Performance Monitoring
// ==================================
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const [navEntry] = performance.getEntriesByType('navigation');
            if (navEntry) {
                console.log(`Page loaded in ${Math.round(navEntry.duration)}ms`);
            }
        }, 0);
    });
}

// ==================================
// Console Art
// ==================================
console.log('%c NELA ', 'background: #c41e3a; color: white; font-size: 20px; font-weight: bold; padding: 10px 20px;');
console.log('%c Making a Difference Today ', 'font-size: 14px; color: #0f172a; font-style: italic;');
