// Page behaviour: offline support, navigation, mobile menu, back to top.

if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .catch(error => console.error('ServiceWorker registration failed:', error));
    });
}

function initMobileMenu() {
    const nav = document.querySelector('.main-nav');
    const toggle = document.querySelector('.menu-toggle');
    const icon = toggle.querySelector('i');

    const setOpen = open => {
        nav.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', open);
        icon.classList.toggle('fa-bars', !open);
        icon.classList.toggle('fa-times', open);
    };

    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('menu-open')));
    document.querySelector('.menu-overlay').addEventListener('click', () => setOpen(false));
    document.querySelector('.nav-links').addEventListener('click', event => {
        if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.classList.contains('menu-open')) {
            setOpen(false);
            toggle.focus();
        }
    });
}

// Highlights the section being read, and shows the back to top button
function initScrollTracking() {
    const sections = [...document.querySelectorAll('.section')];
    const links = document.querySelectorAll('.nav-links a');
    const backToTop = document.querySelector('.back-to-top');

    const update = () => {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        const current = atBottom
            ? sections.at(-1)
            : sections.findLast(section => section.getBoundingClientRect().top <= 120) || sections[0];

        links.forEach(link => {
            link.setAttribute('aria-current', link.hash === `#${current.id}`);
        });
        backToTop.classList.toggle('visible', window.scrollY > 300);
    };

    let scheduled = false;
    window.addEventListener('scroll', () => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            update();
        });
    }, { passive: true });

    // Smooth or instant depending on scroll-behavior in the stylesheet
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0 }));
    update();
}

initMobileMenu();
initScrollTracking();
