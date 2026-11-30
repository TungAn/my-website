// Theme switching
function initializeTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    const storedTheme = localStorage.getItem('theme');
    
    // Set initial theme based on stored preference or system preference
    if (storedTheme) {
        document.documentElement.setAttribute('data-theme', storedTheme);
    } else if (prefersDark.matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    }
    
    // Listen for system theme changes
    prefersDark.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        }
    });
    
    // Handle manual theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
}

// Initialize theme immediately
initializeTheme();

// Project data
const projects = [
    {
        year: '2025–26',
        logo: {
            dark: 'assets/glints-logo.svg?v=3',
            light: 'assets/glints-logo-light.svg?v=4'
        },
        title: 'Glints Shortlist Quota',
        description: 'Employers reposted jobs to get more shortlists. One monthly quota per company, with prices at the limit, almost doubled the share who bought.',
        readTime: '10 min read',
        link: 'glints-shortlist-quota',
        expandable: true
    },
    {
        year: '2025–26',
        logo: {
            dark: 'assets/glints-logo.svg?v=3',
            light: 'assets/glints-logo-light.svg?v=4'
        },
        title: 'Glints Employer Workspace',
        description: 'Screening one candidate took five screens. Connecting evaluation around the table brought it into one, now built and through internal testing.',
        readTime: '8 min read',
        link: 'glints-employer-workspace',
        expandable: true
    },
    {
        year: '2022–23',
        logo: {
            dark: 'assets/glints-logo.svg?v=3',
            light: 'assets/glints-logo-light.svg?v=4'
        },
        title: 'Glints Chat to Apply',
        description: 'Candidates dropped off at the resume step. Starting with a chat instead got their applications processed faster.',
        readTime: '8 min read',
        link: 'glints-case-study',
        expandable: true
    },
    {
        year: '2018',
        logo: {
            dark: 'assets/laz-logo.svg',
            light: 'assets/laz-logo-light.svg'
        },
        title: 'Lazada Payment Revamp',
        description: 'We started with the market that had the most payment methods, then scaled to six. Wallet adoption rose 17% and cash-on-delivery fell 14%.',
        readTime: '10 min read',
        link: 'lazada-case-study',
        expandable: true
    }
];

// Populate projects
function populateProjects() {
    const projectGrid = document.querySelector('.project-grid');
    if (!projectGrid) return; // Exit if element doesn't exist
    
    projects.forEach(project => {
        const projectElement = document.createElement('div');
        projectElement.className = 'company project';
        
        const projectLink = document.createElement('a');
        projectLink.href = project.link || '#';
        projectLink.className = 'project-link';
        
        let headerHTML = '';
        if (project.year && project.logo) {
            headerHTML = `
                <div class="project-header">
                    <span class="year">${project.year}</span>
                    <div class="logo-container">
                        <img class="logo-dark" src="${project.logo.dark}" alt="${project.title} Logo">
                        <img class="logo-light" src="${project.logo.light}" alt="${project.title} Logo Light">
                    </div>
                </div>`;
        }
        
        projectLink.innerHTML = `
            ${headerHTML}
            <div class="project-details">
                <h3>${project.title}</h3>
                ${project.subtitle ? `<p>${project.subtitle}</p>` : ''}
                ${project.description ? `<p class="description">${project.description}</p>` : ''}
                <div class="project-footer">
                    ${project.readTime ? `<span class="read-time">${project.readTime}</span>` : ''}
                    ${project.expandable ? '<span class="expand">Read case study →</span>' : ''}
                </div>
            </div>
        `;
        
        projectElement.appendChild(projectLink);
        projectGrid.appendChild(projectElement);
    });
}

// Add scroll functionality for experience section
document.addEventListener('DOMContentLoaded', function() {
    const scrollLeft = document.querySelector('#experience .scroll-left');
    const scrollRight = document.querySelector('#experience .scroll-right');
    const companyGrid = document.querySelector('#experience .company-grid');
    
    if (scrollLeft && scrollRight && companyGrid) {
        const scrollAmount = window.innerWidth >= 768 ? 432 : window.innerWidth * 0.85;
        
        // Initially hide left arrow and show right arrow if there's scrollable content
        scrollLeft.style.display = 'none';
        scrollRight.style.display = companyGrid.scrollWidth > companyGrid.clientWidth ? 'flex' : 'none';
        
        const updateArrowVisibility = () => {
            // Show/hide left arrow based on scroll position
            scrollLeft.style.display = companyGrid.scrollLeft > 0 ? 'flex' : 'none';
            
            // Show/hide right arrow based on remaining scroll
            const maxScroll = companyGrid.scrollWidth - companyGrid.clientWidth;
            const isAtEnd = Math.ceil(companyGrid.scrollLeft) >= maxScroll;
            scrollRight.style.display = isAtEnd ? 'none' : 'flex';
        };

        const addBounceEffect = (element) => {
            element.classList.add('bounce');
            element.addEventListener('animationend', () => {
                element.classList.remove('bounce');
            }, { once: true });
        };
        
        scrollLeft.addEventListener('click', () => {
            addBounceEffect(scrollLeft);
            companyGrid.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });
        
        scrollRight.addEventListener('click', () => {
            addBounceEffect(scrollRight);
            companyGrid.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Update arrow visibility on scroll
        companyGrid.addEventListener('scroll', updateArrowVisibility);
        
        // Update arrow visibility on window resize
        window.addEventListener('resize', () => {
            updateArrowVisibility();
        });
    }

    // Smooth scroll for navigation with URL hash update
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                // Update URL hash without jumping
                window.history.pushState(null, '', targetId);
                
                // Smooth scroll to target
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Handle initial hash in URL
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
    
    // Rest of your DOMContentLoaded code...
    const sections = document.querySelectorAll('section, footer');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
});

// Initialize all result numbers to - on page load
function initializeResultNumbers() {
    const resultItems = document.querySelectorAll('.result-item h3');
    resultItems.forEach(item => {
        const originalText = item.textContent;
        item.dataset.originalText = originalText;
        
        if (originalText.includes('SGD')) {
            item.textContent = '- SGD';
        } else if (originalText.includes('K+')) {
            item.textContent = '-K+';
        } else if (originalText.includes('M+')) {
            item.textContent = '-M+';
        } else if (originalText.includes('%')) {
            item.textContent = '-%';
        } else {
            item.textContent = '-';
        }
    });
}

// Counting animation for result metrics
function animateValue(element, start, end, duration) {
    const range = end - start;
    const startTime = performance.now();
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuad = progress * (2 - progress);
        
        let currentValue = start + (range * easeOutQuad);
        const originalText = element.dataset.originalText;
        
        // Handle percentage and currency formats
        if (originalText.includes('%')) {
            element.textContent = Math.floor(currentValue) + '%';
        } else if (originalText.includes('SGD')) {
            element.textContent = Math.floor(currentValue).toLocaleString() + '+ SGD';
        } else if (originalText.includes('K+')) {
            element.textContent = Math.floor(currentValue) + 'K+';
        } else if (originalText.includes('M+')) {
            element.textContent = Math.floor(currentValue) + 'M+';
        } else {
            element.textContent = Math.floor(currentValue);
        }
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

// Set up Intersection Observer for results section
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
};

const resultsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const resultItems = entry.target.querySelectorAll('.result-item h3');
            resultItems.forEach(item => {
                if (!item.dataset.animated) {
                    let finalValue;
                    const originalText = item.dataset.originalText;
                    
                    if (originalText.includes('SGD')) {
                        finalValue = 2500;
                    } else if (originalText.includes('K+')) {
                        finalValue = 100;
                    } else if (originalText.includes('M+')) {
                        if (originalText.includes('230M+')) {
                            finalValue = 230;
                        } else {
                            finalValue = 60;
                        }
                    } else if (originalText.includes('%')) {
                        finalValue = parseInt(originalText.replace(/[^\d]/g, ''));
                    } else {
                        finalValue = parseInt(originalText.replace(/[^\d]/g, ''));
                    }
                    
                    item.dataset.animated = true;
                    animateValue(item, 0, finalValue, 2000);
                }
            });
            resultsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Initialize everything on page load
document.addEventListener('DOMContentLoaded', () => {
    populateProjects();
    initializeResultNumbers();
    
    const resultsGrid = document.querySelector('.results-grid');
    if (resultsGrid) {
        resultsObserver.observe(resultsGrid);
    }
}); 
// Previous Experience timeline: the active dot follows the scroll position
function initExperienceTimeline() {
    const timeline = document.querySelector('#experience .timeline');
    if (!timeline) return;
    const items = Array.from(timeline.querySelectorAll('li'));
    if (!items.length) return;
    let ticking = false;

    const update = () => {
        ticking = false;
        const line = window.innerHeight * 0.55;
        let active = 0;
        items.forEach((item, i) => {
            if (item.getBoundingClientRect().top <= line) active = i;
        });
        items.forEach((item, i) => {
            item.classList.toggle('is-active', i === active);
            item.classList.toggle('is-past', i < active);
        });
        const dot = items[active].getBoundingClientRect();
        const top = timeline.getBoundingClientRect().top;
        timeline.style.setProperty('--tl-progress', Math.max(0, dot.top - top + 11) + 'px');
    };

    const onScroll = () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
}

document.addEventListener('DOMContentLoaded', initExperienceTimeline);

// Soft page glow that follows the pointer, a glow on the card under it, and tilt on Selected Work cards
function initCardGlow() {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    // Attach to <html>: body has a transform, which would pin a fixed element to the body instead of the window
    document.documentElement.appendChild(glow);

    let x = innerWidth / 2, y = innerHeight / 3, gx = x, gy = y, running = false;
    const step = () => {
        gx += (x - gx) * 0.15;
        gy += (y - gy) * 0.15;
        glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
        if (Math.abs(x - gx) > 0.5 || Math.abs(y - gy) > 0.5) requestAnimationFrame(step);
        else running = false;
    };

    document.addEventListener('pointermove', (e) => {
        x = e.clientX;
        y = e.clientY;
        glow.classList.add('is-on');
        if (!running) { running = true; requestAnimationFrame(step); }
    });
    document.documentElement.addEventListener('pointerleave', () => glow.classList.remove('is-on'));

    const selector = 'header, .project-link, .current-role .company-details li, .insight-card, .key-points, .quote, .result-item, .case-study-image, .barrier, .option, .matrix, .hero-chat, .how-flow li, .model, .hero-move, .decision, .sitemap, .qstack, .ws-fig';
    let active = null;

    const reset = (card) => {
        card.classList.remove('is-glowing', 'is-tilting');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
    };

    document.addEventListener('pointermove', (e) => {
        const card = e.target instanceof Element ? e.target.closest(selector) : null;
        if (active && active !== card) { reset(active); active = null; }
        if (!card) return;
        if (!card.querySelector(':scope > .card-glow')) {
            const layer = document.createElement('span');
            layer.className = 'card-glow';
            layer.setAttribute('aria-hidden', 'true');
            card.prepend(layer);
        }
        active = card;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
        card.classList.add('is-glowing');
        // Only Selected Work cards tilt; text cards just glow
        if (card.classList.contains('project-link')) {
            const max = 2.5;
            card.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
            card.style.setProperty('--rx', `${((0.5 - py) * 2 * max).toFixed(2)}deg`);
            card.classList.add('is-tilting');
        }
    });

    document.addEventListener('pointerleave', () => { if (active) { reset(active); active = null; } });
}

document.addEventListener('DOMContentLoaded', initCardGlow);

// Header hides after a short scroll down and slides back when scrolling up or near the top
function initHeaderAutoHide() {
    const header = document.querySelector('header');
    if (!header) return;

    const TOP_ZONE = 80;     // always show within this distance of the top
    const HIDE_AFTER = 240;  // scroll this far down in one go before hiding
    const SHOW_AFTER = 8;    // a small scroll up brings it back
    let lastY = window.scrollY;
    let anchorY = lastY;     // where the current scroll direction started
    let goingDown = true;
    let ticking = false;
    // On reload the browser jumps back to the old scroll position. That jump is not
    // the visitor scrolling, so ignore scroll until the page has settled.
    let ready = false;
    const settle = () => setTimeout(() => {
        lastY = anchorY = window.scrollY;
        ready = true;
    }, 400);
    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle, { once: true });

    const update = () => {
        ticking = false;
        const y = window.scrollY;
        if (!ready) {
            lastY = anchorY = y;
            header.classList.remove('is-hidden');
            return;
        }
        const down = y > lastY;
        if (y !== lastY && down !== goingDown) {
            goingDown = down;
            anchorY = lastY;
        }
        lastY = y;

        if (y <= TOP_ZONE) {
            header.classList.remove('is-hidden');
        } else if (goingDown && y - anchorY > HIDE_AFTER) {
            header.classList.add('is-hidden');
        } else if (!goingDown && anchorY - y > SHOW_AFTER) {
            header.classList.remove('is-hidden');
        }
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', initHeaderAutoHide);


// Case study figures (matrix, chart, timeline): animate once when they scroll into view
(function () {
    var els = document.querySelectorAll('.matrix, .chart, .timeline, .qstack');
    if (!els.length) return;
    document.querySelectorAll('.timeline').forEach(function (el) { el.classList.add('tl-anim'); });
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in-view'); }); return; }
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
        });
    }, { threshold: 0.3 });
    els.forEach(function (el) { io.observe(el); });
})();

// Case studies: sticky table of contents (desktop), built from each section's h2
(function () {
    var main = document.querySelector('main.case-study');
    if (!main) return;
    var heads = Array.prototype.slice.call(main.querySelectorAll('.case-study-section > h2'));
    if (heads.length < 3) return;

    var used = {};
    heads.forEach(function (h) {
        if (!h.id) {
            var base = h.textContent.toLowerCase().replace(/&/g, 'and').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
            var id = base, n = 2;
            while (used[id] || document.getElementById(id)) { id = base + '-' + n++; }
            h.id = id;
        }
        used[h.id] = true;
    });

    var nav = document.createElement('nav');
    nav.className = 'cs-toc';
    nav.setAttribute('aria-label', 'In this article');
    var inner = document.createElement('div');
    inner.className = 'cs-toc-inner';
    var title = document.createElement('p');
    title.className = 'cs-toc-title';
    title.textContent = 'In this article';
    var list = document.createElement('ol');
    var links = heads.map(function (h) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.getAttribute('data-toc') || h.textContent.trim();
        a.addEventListener('click', function (e) {
            e.preventDefault();
            var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            h.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
            if (history.replaceState) history.replaceState(null, '', '#' + h.id);
        });
        li.appendChild(a);
        list.appendChild(li);
        return a;
    });
    inner.appendChild(title);
    inner.appendChild(list);
    nav.appendChild(inner);
    // the rail starts at the first section, so the list appears once the hero is passed
    var first = heads[0].closest('.case-study-section');
    main.insertBefore(nav, first);

    var end = main.querySelector('.case-study-nav');
    var ticking = false;
    function update() {
        ticking = false;
        var line = window.innerHeight * 0.35;
        var active = -1;
        heads.forEach(function (h, i) { if (h.getBoundingClientRect().top <= line) active = i; });
        links.forEach(function (a, i) {
            var on = i === active;
            a.classList.toggle('is-active', on);
            if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
        // fade out once the article ends, so it doesn't sit beside the next-project links
        var listBottom = inner.getBoundingClientRect().bottom;
        nav.classList.toggle('is-done', !!end && end.getBoundingClientRect().top < listBottom + 24);
    }
    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
})();

// ===== Analytics: engagement events for GA4 (no-op when the Google tag isn't on the page) =====
(function () {
    function track(name, params) {
        if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
    }
    var path = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
    var isCaseStudy = !!document.querySelector('main.case-study');
    var project = isCaseStudy ? path.replace(/^\//, '') : null;
    var started = Date.now();

    // Clicks: case study cards, next/back links, contact, header nav, contents
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a');
        if (!a) return;
        var href = a.getAttribute('href') || '';
        if (a.closest('.project-grid')) {
            var title = a.querySelector('h3');
            track('case_study_open', { project: href.replace(/\.html$/, '').replace(/^\//, ''), project_title: title ? title.textContent.trim() : '', from: 'home' });
        } else if (a.closest('.case-study-nav')) {
            var label = (a.querySelector('.nav-title') || a).textContent.trim();
            var dest = href.replace(/\.html$/, '').replace(/^\//, '');
            if (dest.indexOf('#') === 0 || dest === '' || dest.indexOf('#projects') > -1) track('case_study_back', { project: project });
            else track('case_study_open', { project: dest, project_title: label, from: project || path });
        } else if (href.indexOf('mailto:') === 0) {
            track('contact_click', { method: 'email', page: path });
        } else if (/linkedin\.com/i.test(href)) {
            track('contact_click', { method: 'linkedin', page: path });
        } else if (a.closest('.cs-toc')) {
            track('toc_click', { project: project, section: a.textContent.trim() });
        } else if (a.closest('header nav')) {
            track('nav_click', { label: a.textContent.trim(), page: path });
        }
    }, true);

    // Theme toggle
    var toggle = document.getElementById('theme-toggle');
    if (toggle) toggle.addEventListener('click', function () {
        setTimeout(function () { track('theme_toggle', { theme: document.documentElement.getAttribute('data-theme') || 'dark', page: path }); }, 0);
    });

    if (!isCaseStudy) return;

    // Reading depth: 25 / 50 / 75 / 100% of the article
    var main = document.querySelector('main.case-study');
    var marks = [25, 50, 75, 100], sent = {};
    function depth() {
        var r = main.getBoundingClientRect();
        var seen = (window.innerHeight - r.top) / r.height * 100;
        marks.forEach(function (m) {
            if (!sent[m] && seen >= m) { sent[m] = true; track('case_study_progress', { project: project, percent: m }); }
        });
    }
    var tick = false;
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; depth(); }); } }, { passive: true });
    depth();

    // Sections read: each h2 once, when it reaches the upper half of the screen
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                io.unobserve(en.target);
                track('section_view', { project: project, section: en.target.textContent.trim() });
            });
        }, { rootMargin: '0px 0px -50% 0px' });
        document.querySelectorAll('.case-study-section > h2').forEach(function (h) { io.observe(h); });

        // Finished: the end-of-article navigation comes into view
        var end = document.querySelector('.case-study-nav');
        if (end) {
            var eo = new IntersectionObserver(function (entries) {
                if (!entries[0].isIntersecting) return;
                eo.disconnect();
                track('case_study_complete', { project: project, seconds: Math.round((Date.now() - started) / 1000) });
            });
            eo.observe(end);
        }
    }
})();

// Scroll slideshow: pin the frame and swap screens as the reader scrolls past it
(function () {
    document.querySelectorAll('.scrolly').forEach(function (box) {
        var stage = box.querySelector('.sc-stage');
        var slides = box.querySelectorAll('.sc-slide');
        var steps = box.querySelectorAll('.sc-steps button');
        var cap = box.querySelector('.sc-cap');
        var n = slides.length;
        if (!stage || n < 2) return;
        box.classList.add('is-on');
        var current = -1;
        function stepLen() { return Math.max(window.innerHeight * 0.55, 280); }
        function size() { box.style.height = (stage.offsetHeight + (n - 1) * stepLen()) + 'px'; }
        function stickyTop() { return parseFloat(getComputedStyle(stage).top) || 0; }
        function show(i) {
            if (i === current) return;
            current = i;
            slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
            steps.forEach(function (b, k) { b.classList.toggle('is-active', k === i); b.setAttribute('aria-current', k === i ? 'step' : 'false'); });
            if (cap) cap.innerHTML = slides[i].getAttribute('data-cap') || '';
            moveThumb();
        }
        var list = box.querySelector('.sc-steps');
        var thumb = null;
        if (list) { thumb = document.createElement('li'); thumb.className = 'sc-thumb'; thumb.setAttribute('aria-hidden', 'true'); list.prepend(thumb); }
        function moveThumb() {
            if (!thumb || current < 0) return;
            var b = steps[current];
            thumb.style.width = b.offsetWidth + 'px';
            thumb.style.transform = 'translateX(' + b.parentNode.offsetLeft + 'px)';
        }
        function update() {
            var passed = stickyTop() - box.getBoundingClientRect().top;
            var i = Math.round(Math.min(Math.max(passed / stepLen(), 0), n - 1));
            show(i);
        }
        steps.forEach(function (b, k) {
            b.addEventListener('click', function () {
                var y = box.getBoundingClientRect().top + window.scrollY - stickyTop() + k * stepLen() + 2;
                window.scrollTo({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
            });
        });
        box.querySelectorAll('.sc-slide img, img.sc-slide').forEach(function (im) { im.loading = 'eager'; if (!im.complete) im.addEventListener('load', size); });
        size(); show(0); update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', function () { size(); update(); moveThumb(); });
    });
})();

// Case studies: looping figure animations wait until the figure scrolls into view, then play from the start
(function () {
    var main = document.querySelector('main.case-study');
    if (!main || !('IntersectionObserver' in window)) return;
    // the outermost figure card wins, so a card that lays out its parts with display: contents still has a box to observe
    var ROOTS = ['.hero-move', '.hero-chat', '.decision', '.sitemap', '.ws-fig', '.chart', '.matrix', '.timeline', '.qstack', '.case-study-image', 'figure', '[role="img"]'];
    var roots = new Set();
    main.querySelectorAll('*').forEach(function (el) {
        var name = getComputedStyle(el).animationName;
        if (!name || name === 'none') return;
        for (var i = 0; i < ROOTS.length; i++) {
            var r = el.closest(ROOTS[i]);
            if (r && main.contains(r) && getComputedStyle(r).display !== 'contents') { roots.add(r); return; }
        }
    });
    if (!roots.size) return;
    roots.forEach(function (r) { r.classList.add('anim-wait'); });
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            e.target.classList.remove('anim-wait');
            if (e.target.getAnimations) {
                e.target.getAnimations({ subtree: true }).forEach(function (a) {
                    if (a instanceof CSSAnimation) { try { a.currentTime = 0; } catch (err) {} }
                });
            }
        });
    }, { threshold: 0.35 });
    roots.forEach(function (r) { io.observe(r); });
})();

// Hero counters: a chip with data-count-from ticks down to 0 in step with its CSS loop (first 14% of each cycle)
(function () {
    var nums = document.querySelectorAll('[data-count-from]');
    if (!nums.length || !document.getAnimations) return;
    var END = 0.14;
    function tick() {
        nums.forEach(function (t) {
            var g = t.parentNode, from = +t.getAttribute('data-count-from');
            var a = g.getAnimations().filter(function (x) { return x.animationName === 'hmFull'; })[0];
            if (!a) return;
            var dur = a.effect.getTiming().duration, p = ((a.currentTime || 0) % dur) / dur;
            var v = p < END ? Math.ceil(from * (1 - p / END)) : (p > 0.9 ? from : 0);
            if (t.textContent !== String(v)) t.textContent = v;
        });
        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
})();


/* Final flows: coded walk-throughs that play step by step, with a pointer doing the clicks */
(function () {
    var flows = document.querySelectorAll('[data-flow]');
    if (!flows.length && !document.querySelector('[data-ft]')) return;
    var P = {
        chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke-width="2.6"/>',
        x: '<path d="M6 6l12 12M18 6L6 18"/>',
        dots: '<circle cx="12" cy="5" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.7" fill="currentColor" stroke="none"/>',
        search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
        filter: '<path d="M4 5h16l-6 7.5V19l-4-2v-4.5z"/>',
        sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
        quest: '<rect x="4" y="4" width="16" height="13" rx="1.5"/><path d="M9.5 20l2.5-3 2.5 3"/><path d="M10 9a2 2 0 1 1 2.6 1.9c-.4.2-.6.5-.6 1v.4M12 14.3h.01"/>',
        info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8h.01"/>',
        unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.8"/>',
        sort: '<path d="M8 4v16M8 4L4.5 7.5M8 4l3.5 3.5M16 20V4M16 20l-3.5-3.5M16 20l3.5-3.5"/>',
        caret: '<path d="M7 10l5 5 5-5z" fill="currentColor" stroke="none"/>',
        'chev-d': '<path d="M6 9l6 6 6-6"/>',
        'chev-r': '<path d="M9 6l6 6-6 6"/>',
        'chev-l': '<path d="M15 6l-6 6 6 6"/>',
        dbl: '<path d="M12 6l-6 6 6 6M19 6l-6 6 6 6"/>',
        globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
        wa: '<circle cx="12" cy="12" r="10" fill="#25d366" stroke="none"/><path d="M8.7 7.4c.3-.4.8-.4 1 0l.9 2c.1.3 0 .6-.2.8l-.6.6c.5 1.2 1.6 2.3 2.9 2.9l.6-.6c.2-.2.5-.3.8-.2l2 .9c.4.2.4.7 0 1-.7.8-1.7 1.2-2.7.9-2.4-.8-4.4-2.8-5.2-5.2-.3-1 .1-2 .5-3.1z" fill="#fff" stroke="none"/>',
        doc: '<rect x="5" y="3" width="13" height="18" rx="2" fill="#1a6fe0" stroke="none"/><path d="M8.5 8h6M8.5 11.5h6M8.5 15h3.5" stroke="#fff"/><circle cx="17.5" cy="17.5" r="3" fill="#fff" stroke="none"/><circle cx="17.5" cy="17.5" r="1.8" fill="#1a6fe0" stroke="none"/>',
        file: '<path d="M6 3h8.5L19 7.5V21H6z"/><path d="M14 3v5h5M9 12h7M9 15.5h7M9 19h4"/>',
        bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z" fill="currentColor"/>',
        export: '<path d="M6 3h8l4 4v14H6z"/><path d="M12 9.5v7M9 13.5l3 3 3-3"/>',
        check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
        spark: '<path d="M10 3l1.6 4.9L16.5 9.5l-4.9 1.6L10 16l-1.6-4.9L3.5 9.5l4.9-1.6z"/><path d="M18 13l.8 2.2 2.2.8-2.2.8L18 19l-.8-2.2-2.2-.8 2.2-.8z"/>',
        spark2: '<path d="M10 2l2 6.2 6.2 2-6.2 2L10 18.4l-2-6.2-6.2-2 6.2-2z"/><path d="M18.5 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>',
        bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        collapse: '<path d="M4 6h12M4 12h9M4 18h12M20 9l-3 3 3 3"/>',
        brief: '<rect x="3.5" y="7" width="17" height="12" rx="1.5"/><path d="M9 7V5h6v2M3.5 12h17"/>',
        card: '<rect x="4" y="3" width="16" height="18" rx="2" fill="currentColor" stroke="none"/><circle cx="12" cy="10" r="3" fill="#fff" stroke="none"/><path d="M7 17.5c1-2.3 3-3.3 5-3.3s4 1 5 3.3" stroke="#fff"/>',
        bars: '<path d="M4 20v-8M9.5 20V5M15 20v-6M20.5 20V9"/>',
        star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
        shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" fill="currentColor" stroke="none"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="#fff" stroke-width="2"/>',
        person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
        pin: '<path d="M12 21s-6.5-6.1-6.5-11A6.5 6.5 0 0 1 18.5 10c0 4.9-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
        eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
        mail: '<rect x="3" y="5" width="18" height="14" rx="1.5" fill="#1a6fe0" stroke="none"/><path d="M4.5 7.5l7.5 5.5 7.5-5.5" stroke="#fff"/>',
        copy: '<rect x="8" y="8" width="11" height="12" rx="1.5"/><path d="M5 16V5.5A1.5 1.5 0 0 1 6.5 4H16"/>',
        ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
        quote: '<rect x="3.5" y="4.5" width="17" height="13" rx="1.5"/><path d="M9 21l3-3.5M9.5 9v3M13 9v3"/>',
        clip: '<path d="M8 12.5l5.5-5.5a3 3 0 0 1 4.3 4.3l-7 7a5 5 0 0 1-7-7L10 5"/>',
        talk: '<path d="M3.5 4.5h12v8h-6l-3.5 3v-3H3.5z"/><path d="M15.5 9h5v8H18v2.5L15 17h-4.5v-1.5"/>',
        back: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
        share: '<circle cx="17.5" cy="5.5" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="M8.7 10.8l6.6-4M8.7 13.2l6.6 4"/>',
        bookmark: '<path d="M7 3.5h10v17l-5-4-5 4z"/>',
        building: '<path d="M3.5 20.5h17M6 20.5V5h8v15.5M14 9h4v11.5M9 8.5h2M9 12h2M9 15.5h2"/>',
        clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
        cal: '<rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>',
        phone: '<path d="M6.5 3.5l3 .5 1.3 3.7-2 1.5a11 11 0 0 0 6 6l1.5-2 3.7 1.3.5 3a2 2 0 0 1-2 2C10.3 19.5 4.5 13.7 4.5 5.5a2 2 0 0 1 2-2z"/>',
        xcircle: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
        idcard: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.4 1.7-2 3-2s2.4.6 3 2M14 10h4M14 13.5h4"/>',
        pdf: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v4h5"/><path d="M9 17c2-1 4-4 3.5-6.5-.3-1.3-1.5-.8-1.2.6.4 2 2.5 4.5 4.7 4.9 1.2.2 1.4-1 .2-1.2-2.2-.4-5.4 1-7.2 2.2z" stroke-width="1.2"/>',
        gift: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18v3H3zM12 9v11M12 9c-1-3-4.5-3.5-4.5-1.5S10 9 12 9c1-3 4.5-3.5 4.5-1.5S14 9 12 9z"/>',
        disc: '<circle cx="12" cy="12" r="10" fill="#ff7a1a"/><path d="M9 15l6-6" stroke="#fff" stroke-width="1.8"/><circle cx="9.3" cy="9.3" r="1.2" fill="#fff"/><circle cx="14.7" cy="14.7" r="1.2" fill="#fff"/>',
        wifi: '<path d="M12 20L1.5 8.5a15 15 0 0 1 21 0z"/>',
        signal: '<path d="M21 3v18H3z"/>',
        batt: '<rect x="8" y="3" width="8" height="18" rx="1"/>',
        tri: '<path d="M16 5v14L5 12z"/>',
        ring: '<circle cx="12" cy="12" r="7"/>',
        sq: '<rect x="6" y="6" width="12" height="12" rx="1"/>',
        expand: '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>',
        edit: '<path d="M5 4h9l4 4v12H5z"/><path d="M9 16l1-3 6-6 2 2-6 6z"/>',
        vcard: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
        coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.4 0-2.5.8-2.5 1.9 0 2.6 5.2 1.4 5.2 4.1 0 1.1-1.1 2-2.6 2-1.2 0-2.2-.5-2.7-1.3M12 6.5V8M12 16v1.5"/>',
        send: '<path d="M4 12l16-8-6 16-2.6-6.4z"/><path d="M11.4 13.6L20 4"/>',
        lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'
    };
    var ARROW = '<svg class="cur-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2.5v16.4l3.9-3.8 2.6 6.2 2.7-1.2-2.6-6h5.5z" fill="#000" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>' +
        '<svg class="cur-hand" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.6 2.6c-.9 0-1.6.7-1.6 1.6v8.3l-1.2-1.3c-.7-.7-1.8-.7-2.5 0-.6.6-.6 1.5-.1 2.2l3.7 5.2c1 1.4 2.7 2.3 4.4 2.3h3c2.7 0 4.8-2.1 4.8-4.8v-5c0-.9-.7-1.6-1.6-1.6-.4 0-.8.2-1.1.4v-.2c0-.9-.7-1.6-1.6-1.6-.5 0-.9.2-1.2.5-.2-.7-.9-1.2-1.6-1.2-.3 0-.6.1-.8.2V4.2c0-.9-.7-1.6-1.6-1.6z" fill="#fff" stroke="#000" stroke-width="1.1" stroke-linejoin="round"/><path d="M12.8 10.4v4.2M15.6 11v3.6M18.3 12.2v2.4" stroke="#000" stroke-width="1.1" stroke-linecap="round"/></svg>';
    var ICON_PLAY = '<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>';
    var ICON_PAUSE = '<svg viewBox="0 0 16 16"><rect x="3.5" y="2.5" width="3" height="11" rx="1"/><rect x="9.5" y="2.5" width="3" height="11" rx="1"/></svg>';
    var ICON_AGAIN = '<svg viewBox="0 0 16 16"><path d="M8 2.5a5.5 5.5 0 1 1-5.2 3.7l1.6.6A3.8 3.8 0 1 0 8 4.2V6L4.8 3.4 8 .8z"/></svg>';
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var small = window.matchMedia('(max-width: 767px)');

    flows.forEach(function (box) {
        var stage = box.querySelector('.fx-stage');
        var cv = box.querySelector('.fx-canvas');
        var chips = [].slice.call(box.querySelectorAll('.fx-steps button'));
        var cap = box.querySelector('.proto-cap');
        var play = box.querySelector('.fx-play');
        var W = cv.offsetWidth, H = cv.offsetHeight;
        var n = -1, playing = false, wasPlaying = false, started = false, timers = [];

        cv.querySelectorAll('i[data-i]').forEach(function (el) {
            el.outerHTML = '<svg class="' + el.className + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[el.dataset.i] || '') + '</svg>';
        });
        var cur = document.createElement('span');
        cur.className = 'fx-cursor';
        cur.innerHTML = ARROW;
        cv.appendChild(cur);
        var vals = [].slice.call(cv.querySelectorAll('[data-vals]'));
        var txts = [].slice.call(cv.querySelectorAll('[data-txt]'));

        function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
        function clear() { timers.forEach(clearTimeout); timers = []; }
        function pick(list, i) { var a = list.split('|'); return a[Math.min(i, a.length - 1)]; }
        function focus(i) {
            var f = chips[i].dataset.focus;
            return f ? f.split(';').map(function (s) { return s.split(',').map(Number); }) : [];
        }
        function camera(f) {
            var sw = stage.clientWidth, sh = stage.clientHeight, k = sw / W, x = 0, y = 0;
            if (small.matches && f) {
                k = sw / f[2];
                x = Math.max(0, Math.min(f[0], W - f[2]));
                y = Math.max(0, Math.min(f[1], H - sh / k));
            }
            cv.style.transform = 'scale(' + k + ') translate(' + (-x) + 'px,' + (-y) + 'px)';
        }
        function where(el) {
            var r = el.getBoundingClientRect(), c = cv.getBoundingClientRect(), k = c.width / W;
            return [(r.left + r.width / 2 - c.left) / k, (r.top + r.height / 2 - c.top) / k];
        }
        // A step can ask for more than one tap, e.g. data-go=".close|.next": the pointer does them in order
        var sub = 0;
        function gos(i) { var s = chips[i] && chips[i].dataset.go; return s ? s.split('|') : []; }
        function target(i) { var g = gos(i)[i === n ? sub : 0]; return g ? cv.querySelector(g) : null; }
        function setSub(k) {
            sub = k; cv.dataset.sub = k;
            cv.querySelectorAll('.is-target').forEach(function (el) { el.classList.remove('is-target'); });
            var tg = target(n);
            if (tg) tg.classList.add('is-target');
            var f = focus(n);
            if (gos(n).length > 1 && f[k]) camera(f[k]);
        }
        function point(t) {
            var p = where(t);
            cur.classList.remove('is-hand');
            cur.style.left = p[0] + 'px'; cur.style.top = p[1] + 'px';
            cur.classList.add('is-on');
            later(function () { cur.classList.add('is-hand'); }, 720);
        }
        function press(t) {
            cur.classList.remove('is-click'); void cur.offsetWidth; cur.classList.add('is-click');
            t.classList.remove('is-press'); void t.offsetWidth; t.classList.add('is-press');
            setTimeout(function () { t.classList.remove('is-press'); }, 450);
        }
        function tween(el, from, to, delay) {
            setTimeout(function () {
                var t0 = performance.now(), d = Math.min(1200, 350 + Math.abs(to - from) * 4), mine = n;
                (function f(t) {
                    if (n !== mine) return;
                    var p = Math.min(1, (t - t0) / d);
                    el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
                    if (p < 1) requestAnimationFrame(f);
                })(t0);
            }, delay);
        }
        function sync(prev) {
            var fwd = prev >= 0 && n === prev + 1 && !reduce;
            vals.forEach(function (el) {
                var to = +pick(el.dataset.vals, n), from = +el.textContent;
                if (!fwd || from === to) el.textContent = to;
                else tween(el, from, to, +pick(el.dataset.delay || '0', n));
            });
            txts.forEach(function (el) {
                var t = pick(el.dataset.txt, n);
                if (el.textContent === t) return;
                var swap = function () {
                    el.textContent = t;
                    if (fwd) { el.classList.remove('fx-swap'); void el.offsetWidth; el.classList.add('fx-swap'); }
                };
                var d = +pick(el.dataset.delay || '0', n);
                if (fwd && d) later(swap, d); else swap();
            });
        }
        function setPlay() {
            var end = n === chips.length - 1 && !playing;
            play.innerHTML = end ? ICON_AGAIN : playing ? ICON_PAUSE : ICON_PLAY;
            play.setAttribute('aria-label', end ? 'Play again' : playing ? 'Pause' : 'Play');
            box.classList.toggle('is-paused', !playing);
        }
        function go(i) {
            clear();
            var prev = n;
            n = i;
            cv.dataset.s = i;
            for (var k = 0; k < chips.length; k++) cv.classList.toggle('at-' + k, k <= i);
            chips.forEach(function (b, k) {
                b.classList.toggle('is-on', k === i);
                b.classList.toggle('is-done', k < i);
                b.classList.remove('is-run');
                if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
            });
            if (cap) cap.textContent = chips[i].dataset.cap || '';
            var f = focus(i);
            camera(f[0]);
            if (f[1]) later(function () { camera(f[1]); }, +chips[i].dataset.pan || 1500);
            sync(prev);
            sub = 0; cv.dataset.sub = 0;
            cur.classList.remove('is-hand');
            cv.querySelectorAll('.is-target').forEach(function (el) { el.classList.remove('is-target'); });
            var tg = target(i);
            if (tg) tg.classList.add('is-target'); else cur.classList.remove('is-on');
            if (playing) run();
            setPlay();
        }
        function run() {
            var i = n, b = chips[i], hold = +b.dataset.hold || 3200;
            b.style.setProperty('--hold', hold + 'ms');
            void b.offsetWidth; b.classList.add('is-run');
            if (i === chips.length - 1) {
                later(function () { playing = false; setPlay(); }, hold);
                return;
            }
            var list = gos(i);
            if (!list.length) { later(function () { go(i + 1); }, hold); return; }
            tapFrom(sub, Math.max(0, hold - 1100 - (list.length - 1 - sub) * 1500));
        }
        function tapFrom(k, at) {
            var i = n, last = gos(i).length - 1;
            later(function () { var t = target(i); if (t) point(t); }, at);
            later(function () { var t = target(i); if (t) press(t); }, at + 950);
            if (k < last) {
                later(function () { setSub(k + 1); }, at + 1150);
                tapFrom(k + 1, at + 1500);
            } else {
                later(function () { go(i + 1); }, at + 1230);
            }
        }
        function start() { playing = true; run(); setPlay(); }
        function stop() { playing = false; clear(); chips[n].classList.remove('is-run'); setPlay(); }

        play.addEventListener('click', function () {
            if (playing) { stop(); return; }
            if (n === chips.length - 1) { go(0); }
            start();
        });
        chips.forEach(function (b, k) { b.addEventListener('click', function () { go(k); }); });
        cv.addEventListener('click', function (e) {
            var t = target(n);
            if (!t) return;
            if (t.contains(e.target)) {
                clear(); point(t); press(t);
                var i = n;
                if (sub < gos(i).length - 1) {
                    later(function () { setSub(sub + 1); if (playing) tapFrom(sub, 500); }, 250);
                } else {
                    later(function () { go(i + 1); }, 300);
                }
            } else {
                point(t);
            }
        });
        // Reserve the height of the longest caption, so the card's bottom space stays the same on every step
        function fitCap() {
            if (!cap) return;
            var probe = cap.cloneNode(false);
            probe.removeAttribute('aria-live');
            probe.setAttribute('aria-hidden', 'true');
            probe.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;min-height:0;width:' + cap.clientWidth + 'px';
            cap.parentNode.appendChild(probe);
            var h = 0;
            chips.forEach(function (c) { probe.textContent = c.dataset.cap || ''; h = Math.max(h, probe.offsetHeight); });
            probe.remove();
            cap.style.minHeight = h + 'px';
        }
        new ResizeObserver(function () { if (n >= 0) camera(focus(n)[0]); fitCap(); }).observe(stage);
        if (small.addEventListener) small.addEventListener('change', function () { camera(focus(n)[0]); });
        new IntersectionObserver(function (es) {
            es.forEach(function (e) {
                if (e.isIntersecting) {
                    if (!started) { started = true; if (!reduce) start(); }
                    else if (wasPlaying) { wasPlaying = false; start(); }
                } else if (playing) { wasPlaying = true; stop(); }
            });
        }, { threshold: 0.5 }).observe(stage);
        go(0);
    });

    // Paywall touchpoints: independent tabs, each a short loop where the pointer hits the trigger and the paywall
    // appears; a plan switch shows the free or VIP version. Nothing advances on its own.
    document.querySelectorAll('[data-ft]').forEach(function (box) {
        var stage = box.querySelector('.fx-stage');
        var cv = box.querySelector('.fx-canvas');
        var tabs = [].slice.call(box.querySelectorAll('.ft-tabs [data-go]'));
        var plans = [].slice.call(box.querySelectorAll('.ft-plan [data-plan]'));
        var cap = box.querySelector('.proto-cap');
        var W = 1200, H = 686, scene = 0, plan = 'free', timers = [], started = false;
        var PLAN_CAP = { free: ' Free employers see VIP first, then a subscription.', vip: ' VIP employers see a subscription first, then an add-on.' };

        cv.querySelectorAll('i[data-i]').forEach(function (el) {
            el.outerHTML = '<svg class="' + el.className + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[el.dataset.i] || '') + '</svg>';
        });
        var cur = document.createElement('span');
        cur.className = 'fx-cursor';
        cur.innerHTML = ARROW;
        cv.appendChild(cur);

        function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
        function camera() {
            var f = (tabs[scene].dataset.focus || '').split(',').map(Number);
            var sw = stage.clientWidth, sh = stage.clientHeight, k = sw / W, x = 0, y = 0;
            if (small.matches && f.length === 3) {
                k = sw / f[2];
                x = Math.max(0, Math.min(f[0], W - f[2]));
                y = Math.max(0, Math.min(f[1], H - sh / k));
            }
            cv.style.transform = 'scale(' + k + ') translate(' + (-x) + 'px,' + (-y) + 'px)';
        }
        function where(el) {
            var r = el.getBoundingClientRect(), c = cv.getBoundingClientRect(), k = c.width / W;
            return [(r.left + r.width / 2 - c.left) / k, (r.top + r.height / 2 - c.top) / k];
        }
        function setUI() {
            var tab = tabs[scene], noplan = tab.hasAttribute('data-noplan');
            cv.dataset.scene = scene;
            cv.dataset.plan = plan;
            box.classList.toggle('is-noplan', noplan);
            tabs.forEach(function (b, i) { b.classList.toggle('is-on', i === scene); b.setAttribute('aria-selected', i === scene ? 'true' : 'false'); });
            plans.forEach(function (b) { var on = b.dataset.plan === plan; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
            if (cap) cap.textContent = tab.dataset.cap + (noplan ? '' : PLAN_CAP[plan]);
            camera();
        }
        function play() {
            timers.forEach(clearTimeout); timers = [];
            cv.classList.remove('is-open');
            setUI();
            var t = cv.querySelector(tabs[scene].dataset.go);
            if (reduce || !t) { cv.classList.add('is-open'); cur.classList.remove('is-on'); return; }
            cur.classList.remove('is-on', 'is-hand', 'is-click');
            cur.style.transition = 'none'; cur.style.left = '70%'; cur.style.top = '105%';
            void cur.offsetWidth; cur.style.transition = '';
            later(function () { var p = where(t); cur.style.left = p[0] + 'px'; cur.style.top = p[1] + 'px'; cur.classList.add('is-on'); }, 250);
            later(function () { cur.classList.add('is-hand'); }, 950);
            later(function () {
                cur.classList.remove('is-click'); void cur.offsetWidth; cur.classList.add('is-click');
                t.classList.remove('is-press'); void t.offsetWidth; t.classList.add('is-press');
            }, 1250);
            later(function () { cv.classList.add('is-open'); }, 1450);
            later(function () { cur.classList.remove('is-on'); }, 2800);
        }
        tabs.forEach(function (b, i) { b.addEventListener('click', function () { scene = i; play(); }); });
        plans.forEach(function (b) { b.addEventListener('click', function () { plan = b.dataset.plan; play(); }); });
        new ResizeObserver(camera).observe(stage);
        if (small.addEventListener) small.addEventListener('change', camera);
        setUI();
        new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting && !started) { started = true; play(); } });
        }, { threshold: 0.5 }).observe(stage);
    });
})();


// How I Work: the glass numeral glows on the side nearest the pointer
function initNumberGlow() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('#expertise .expertise-item').forEach((item) => {
        const tile = item.querySelector('.ex-num');
        if (!tile) return;
        item.addEventListener('pointermove', (e) => {
            const r = tile.getBoundingClientRect();
            const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
            const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
            tile.style.setProperty('--mx', `${px * 100}%`);
            tile.style.setProperty('--my', `${py * 100}%`);
        });
    });
}

document.addEventListener('DOMContentLoaded', initNumberGlow);

// Annotated screenshots on desktop: live callouts beside the image.
// Reads the pins (where each note points, in % of the image) and the notes list, puts each note in the
// side column nearest its pin, keeps the number badges in one column next to the image, and draws a
// leader line from each badge to a dot on the element. Phones keep the pins and the list instead.
function initAnnoCallouts() {
    const wraps = [...document.querySelectorAll('.case-study-image .anno-wrap')];
    if (!wraps.length) return;
    const desk = window.matchMedia('(min-width: 768px)');
    const NS = 'http://www.w3.org/2000/svg';

    const layout = (wrap) => {
        wrap.querySelectorAll('.anno-call, .anno-lines').forEach((e) => e.remove());
        if (!desk.matches) return;
        const img = wrap.querySelector('picture img');
        const list = wrap.parentElement.querySelector('ol.anno-m');
        if (!img || !list || !img.complete || !img.naturalWidth) return;
        const notes = [...list.children].map((li) => li.textContent);
        const pins = [...wrap.querySelectorAll('.anno-pin')].map((p) => [parseFloat(p.style.left), parseFloat(p.style.top)]);
        const W = wrap.getBoundingClientRect(), I = img.getBoundingClientRect();
        const cs = getComputedStyle(wrap);
        const gap = parseFloat(cs.columnGap) || 24;
        const pad = parseFloat(cs.paddingLeft) || 16;
        const iL = I.left - W.left, iT = I.top - W.top, iR = iL + I.width;
        const col = { l: [pad, iL - gap], r: [iR + gap, W.width - pad] };

        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', 'anno-lines');
        svg.setAttribute('aria-hidden', 'true');
        wrap.appendChild(svg);

        const items = notes.map((text, i) => {
            const [x, y] = pins[i] || [50, 50];
            return { i, text, side: x < 50 ? 'l' : 'r', px: iL + (I.width * x) / 100, py: iT + (I.height * y) / 100 };
        });
        ['l', 'r'].forEach((side) => {
            // 1. place each note at its pin, pushing down past the one above
            let floor = 6;
            const placed = items.filter((it) => it.side === side).sort((a, b) => a.py - b.py).map((it) => {
                const el = document.createElement('div');
                el.className = 'anno-call ' + side;
                el.setAttribute('aria-hidden', 'true');
                el.innerHTML = `<b>${it.i + 1}</b><span></span>`;
                el.querySelector('span').textContent = it.text;
                el.style.left = col[side][0] + 'px';
                el.style.width = Math.max(col[side][1] - col[side][0], 80) + 'px';
                wrap.appendChild(el);
                const badge = el.querySelector('b').getBoundingClientRect();
                const off = badge.top - el.getBoundingClientRect().top + badge.height / 2;
                const top = Math.max(it.py - off, floor);
                floor = top + el.offsetHeight + 10;
                return { it, el, off, top, h: el.offsetHeight };
            });
            // 2. if the last note runs past the panel, nudge notes up from the bottom
            let ceil = W.height - 6;
            for (let k = placed.length - 1; k >= 0; k--) {
                const p = placed[k];
                if (p.top + p.h > ceil) p.top = Math.max(ceil - p.h, 6);
                ceil = p.top - 10;
            }
            // 3. draw: badge -> just outside the image -> dot on the element
            placed.forEach(({ it, el, off, top }) => {
                el.style.top = top + 'px';
                const by = top + off;
                const bx = side === 'l' ? col.l[1] + 4 : col.r[0] - 4;
                const ex = side === 'l' ? iL - 6 : iR + 6;
                const path = document.createElementNS(NS, 'path');
                path.setAttribute('d', `M${bx},${by} L${ex},${by} L${it.px},${it.py}`);
                svg.appendChild(path);
                const dot = document.createElementNS(NS, 'circle');
                dot.setAttribute('cx', it.px); dot.setAttribute('cy', it.py); dot.setAttribute('r', 4);
                svg.appendChild(dot);
            });
        });
    };

    const all = () => wraps.forEach(layout);
    wraps.forEach((wrap) => {
        const img = wrap.querySelector('picture img');
        if (img && !img.complete) img.addEventListener('load', () => layout(wrap), { once: true });
        if ('ResizeObserver' in window) new ResizeObserver(() => layout(wrap)).observe(wrap);
    });
    desk.addEventListener('change', all);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(all);
    all();
}

document.addEventListener('DOMContentLoaded', initAnnoCallouts);
