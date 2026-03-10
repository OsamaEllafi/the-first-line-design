/**
 * GSAP Animations & ScrollTrigger Setup
 */

document.addEventListener('DOMContentLoaded', () => {
    // Wait for GSAP and ScrollTrigger to be available
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        initThemeShifting();
        initEntranceAnimations();
    } else {
        console.warn('GSAP or ScrollTrigger not loaded.');
        // Fallback: show everything if JS fails to load
        document.querySelectorAll('.js-anim-hidden').forEach(el => {
            el.classList.remove('js-anim-hidden');
        });
    }
});

/**
 * Section Background Color Shifting
 * Changes CSS variables on the :root based on section classes
 */
function initThemeShifting() {
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        // Determine theme class
        let theme = 'theme-dark';
        if (section.classList.contains('theme-light')) theme = 'theme-light';
        if (section.classList.contains('theme-gold')) theme = 'theme-gold';

        ScrollTrigger.create({
            trigger: section,
            start: 'top 50%',
            end: 'bottom 50%',
            onEnter: () => updateTheme(theme),
            onEnterBack: () => updateTheme(theme)
        });
    });
}

function updateTheme(themeClass) {
    const root = document.documentElement;
    // Map classes back to variables
    if (themeClass === 'theme-light') {
        root.style.setProperty('--bg-color', 'var(--color-bg-neutral)');
        root.style.setProperty('--text-color', 'var(--color-text-dark)');
    } else if (themeClass === 'theme-gold') {
        root.style.setProperty('--bg-color', 'var(--color-bg-gold)');
        root.style.setProperty('--text-color', 'var(--color-text-dark)');
    } else {
        // default dark
        root.style.setProperty('--bg-color', 'var(--color-bg-navy)');
        root.style.setProperty('--text-color', 'var(--color-text-light)');
    }
}

/**
 * Entrance Animations using ScrollTrigger
 * Different animations based on data attributes
 */
function initEntranceAnimations() {
    // 1. Hero text reveal (Staggered lines)
    const heroTitles = document.querySelectorAll('.hero-anim');
    if (heroTitles.length) {
        gsap.fromTo(heroTitles,
            { y: 100, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1.2,
                stagger: 0.2,
                ease: "power4.out",
                delay: 0.2
            }
        );
    }

    // 2. Fade In Up items
    const fadeItems = document.querySelectorAll('.anim-fade-up');
    fadeItems.forEach(item => {
        gsap.fromTo(item,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // 3. Staggered grid items (Portfolio / Stats / Blog)
    const staggerContainers = document.querySelectorAll('.anim-stagger-container');
    staggerContainers.forEach(container => {
        const items = container.querySelectorAll('.anim-stagger-item');
        if (!items.length) return;

        gsap.fromTo(items,
            { y: 40, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: container,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // 4. Reveal Images (Scale and fade)
    const imageReveals = document.querySelectorAll('.anim-img-reveal');
    imageReveals.forEach(imgWrap => {
        const img = imgWrap.querySelector('img');
        if(!img) return;

        gsap.fromTo(img,
            { scale: 1.2, opacity: 0 },
            {
                scale: 1,
                opacity: 1,
                duration: 1.5,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: imgWrap,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            }
        );
    });

    // 5. Lines growing horizontally
    const lines = document.querySelectorAll('.anim-line');
    lines.forEach(line => {
        gsap.fromTo(line,
            { scaleX: 0, transformOrigin: 'left center' },
            {
                scaleX: 1,
                duration: 1,
                ease: "power3.inOut",
                scrollTrigger: {
                    trigger: line,
                    start: "top 90%"
                }
            }
        );
    });
}
