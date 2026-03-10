/**
 * Core JS Logic
 * Navigation, Filtering, Count Up
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initPortfolioFiltering();
    initCountUp();
});

/**
 * Shared Navigation Component
 * Injects a standard nav bar and handles scroll/mobile states
 */
function initNavigation() {
    const navHTML = `
        <nav class="site-nav" id="siteNav">
            <div class="container nav-container">
                <a href="./index.html" class="nav-logo">FirstLine.</a>
                <button class="mobile-menu-btn" aria-label="Toggle Menu">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>
                <ul class="nav-links">
                    <li><a href="./index.html">Home</a></li>
                    <li><a href="./portfolio.html">Portfolio</a></li>
                    <li><a href="./about.html">About</a></li>
                    <li><a href="./blog.html">Blog</a></li>
                    <li><a href="./case-studies.html">Case Studies</a></li>
                    <li><a href="./contact.html">Contact</a></li>
                </ul>
            </div>
        </nav>
    `;

    // Inject immediately after body opens
    document.body.insertAdjacentHTML('afterbegin', navHTML);

    // Active Link Highlighting
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinksList = document.querySelectorAll('.nav-links a');
    navLinksList.forEach(link => {
        const href = link.getAttribute('href').replace('./', '');
        if (currentPath === href || (currentPath === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Scroll effect
    const nav = document.getElementById('siteNav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

/**
 * Portfolio Filtering Logic
 */
function initPortfolioFiltering() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (!filterBtns.length || !portfolioItems.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                // Use CSS classes to show/hide to allow for potential CSS transitions
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    // Trigger reflow to restart animation if needed
                    void item.offsetWidth;
                    item.style.opacity = '1';
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => {
                        if (item.style.opacity === '0') {
                            item.style.display = 'none';
                        }
                    }, 300); // match a transition if added later
                }
            });
        });
    });
}

/**
 * Count Up Animation for Statistics
 */
function initCountUp() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const countUpObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endVal = parseInt(target.getAttribute('data-target'), 10);
                const suffix = target.getAttribute('data-suffix') || '';
                animateValue(target, 0, endVal, 2000, suffix);
                observer.unobserve(target); // Only animate once
            }
        });
    }, observerOptions);

    statNumbers.forEach(num => {
        // Store target value in attribute
        num.setAttribute('data-target', parseInt(num.innerText.replace(/\\D/g, ''), 10));

        // Extract suffix (like +, K, M)
        const text = num.innerText;
        const match = text.match(/[^\\d]+$/);
        if(match) {
            num.setAttribute('data-suffix', match[0]);
        }

        num.innerText = '0' + (num.getAttribute('data-suffix') || '');
        countUpObserver.observe(num);
    });
}

function animateValue(obj, start, end, duration, suffix) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);

        // Easing function: easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);

        const currentVal = Math.floor(easeProgress * (end - start) + start);
        obj.innerHTML = currentVal + suffix;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}
