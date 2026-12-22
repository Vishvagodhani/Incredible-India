/**
 * Incredible India — Luxury Editorial Travel Experience
 * Modular vanilla JavaScript (zero framework dependencies).
 */

document.addEventListener('DOMContentLoaded', () => {
    initPageTransitions();
    initNavbar();
    initMobileNav();
    highlightActiveLink();
    initScrollReveals();
    initBackToTop();
    initCustomCursor();

    // Homepage interactive sections
    initHeroCinema();
    initStatCounters();
    initIndiaExplorer();
    initDiscoveryExperience();
    initFeaturedDestinations();
    initStoryRail();
    initQuoteRotator();

    // Gallery, Lightbox, Checklist & Contact
    initGalleryFilters();
    initLightbox();
    initTravelChecklist();
    initContactForm();
});

/* ---------- 1. Smooth Page Transitions ---------- */
function initPageTransitions() {
    let veil = document.querySelector('.page-transition-veil');
    if (!veil) {
        veil = document.createElement('div');
        veil.className = 'page-transition-veil';
        document.body.appendChild(veil);
    }

    // Clear veil when returning via browser Back/Forward cache
    window.addEventListener('pageshow', () => {
        veil.classList.remove('active');
    });

    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href]');
        if (!link) return;
        const href = link.getAttribute('href');
        if (
            !href ||
            href.startsWith('#') ||
            href.startsWith('mailto:') ||
            href.startsWith('tel:') ||
            href.startsWith('http') ||
            link.target === '_blank' ||
            e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
        ) {
            return;
        }

        // Only fade on actual cross-page navigation
        const targetUrl = new URL(link.href, window.location.href);
        if (
            targetUrl.pathname === window.location.pathname &&
            targetUrl.search === window.location.search
        ) {
            return;
        }

        e.preventDefault();
        veil.classList.add('active');
        setTimeout(() => {
            window.location.href = targetUrl.href;
        }, 230);
    });
}

/* ---------- 2. Scroll-Aware Sticky Navbar ---------- */
function initNavbar() {
    const nav = document.querySelector('.site-nav');
    if (!nav) return;

    const updateNav = () => {
        if (window.scrollY > 40) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };

    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
}

/* ---------- 3. Mobile Navigation Drawer ---------- */
function initMobileNav() {
    const toggleBtn = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!toggleBtn || !navLinks) return;

    let backdrop = document.querySelector('.nav-backdrop');
    if (!backdrop) {
        backdrop = document.createElement('div');
        backdrop.className = 'nav-backdrop';
        document.body.appendChild(backdrop);
    }

    const closeMenu = () => {
        navLinks.classList.remove('active');
        backdrop.classList.remove('active');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.innerHTML = '&#9776;';
        document.body.style.overflow = '';
    };

    const openMenu = () => {
        navLinks.classList.add('active');
        backdrop.classList.add('active');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.innerHTML = '&times;';
        document.body.style.overflow = 'hidden';
    };

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navLinks.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    backdrop.addEventListener('click', closeMenu);
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });
}

/* ---------- 4. Active Nav Link Highlighter ---------- */
function highlightActiveLink() {
    const rawPath = window.location.pathname;
    let pageName = rawPath.substring(rawPath.lastIndexOf('/') + 1) || 'index.html';
    const statePages = ['rajasthan.html', 'tamilnadu.html', 'madhyapradesh.html', 'westbengal.html'];

    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href') || '';
        const cleanFile = href.replace(/^\.\//, '').split('#')[0] || 'index.html';
        const isHashOnly = href.startsWith('#') || href.includes('#explorer');

        if (isHashOnly) {
            link.classList.remove('active');
            return;
        }

        if (
            cleanFile === pageName ||
            (statePages.includes(pageName) && cleanFile === 'places.html')
        ) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/* ---------- 5. Scroll-Triggered Reveals ---------- */
function initScrollReveals() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    targets.forEach(el => observer.observe(el));
}

/* ---------- 6. Floating Back-to-Top with SVG Progress Ring ---------- */
function initBackToTop() {
    let btn = document.querySelector('.back-to-top');
    if (!btn) {
        btn = document.createElement('button');
        btn.className = 'back-to-top';
        btn.type = 'button';
        btn.setAttribute('aria-label', 'Back to top');
        btn.innerHTML = `
            <svg class="progress-ring" viewBox="0 0 52 52" aria-hidden="true">
                <circle class="ring-bg" cx="26" cy="26" r="23"></circle>
                <circle class="ring-fg" cx="26" cy="26" r="23"></circle>
            </svg>
            <span class="arrow-glyph" aria-hidden="true">&uarr;</span>
        `;
        document.body.appendChild(btn);
    }

    const ring = btn.querySelector('.ring-fg');
    const circumference = 2 * Math.PI * 23; // ~144.5

    const updateProgress = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
        if (ring) {
            ring.style.strokeDashoffset = (circumference * (1 - ratio)).toFixed(2);
        }
        if (scrollTop > 360) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    };

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
}

/* ---------- 7. Travel-Inspired Custom Cursor (Desktop Only) ---------- */
function initCustomCursor() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ring = document.createElement('div');
    ring.className = 'travel-cursor';
    ring.setAttribute('aria-hidden', 'true');

    const dot = document.createElement('div');
    dot.className = 'travel-cursor-dot';
    dot.setAttribute('aria-hidden', 'true');

    document.body.appendChild(ring);
    document.body.appendChild(dot);

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let visible = false;

    const animate = () => {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
        requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!visible) {
            ringX = mouseX;
            ringY = mouseY;
            document.body.classList.add('has-custom-cursor');
            visible = true;
        }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        document.body.classList.remove('has-custom-cursor');
        visible = false;
    });

    document.addEventListener('mouseover', (e) => {
        const labelTarget = e.target.closest('[data-cursor]');
        const interactive = e.target.closest('a, button, .map-region, .map-pin, .gallery-item, .home-gallery-tile, .state-gallery-card, .state-detail-img');

        if (labelTarget) {
            ring.textContent = labelTarget.getAttribute('data-cursor');
            ring.classList.add('has-label');
            ring.classList.remove('is-hovering');
        } else if (interactive) {
            ring.textContent = '';
            ring.classList.add('is-hovering');
            ring.classList.remove('has-label');
        } else {
            ring.textContent = '';
            ring.classList.remove('is-hovering', 'has-label');
        }
    });
}

/* ---------- 8. Cinematic Hero Slideshow & Rotating Emotions ---------- */
function initHeroCinema() {
    const hero = document.querySelector('.hero-cinema');
    const data = window.INDIA_DATA?.heroSlides;
    if (!hero || !data?.length) return;

    const slidesContainer = hero.querySelector('.hero-slides');
    const dotsContainer = hero.querySelector('.hero-slide-dots');
    const locEl = hero.querySelector('[data-hero-location]');
    const stateEl = hero.querySelector('[data-hero-state]');
    const coordsEl = hero.querySelector('[data-hero-coords]');
    const noteEl = hero.querySelector('[data-hero-note]');
    const linkEl = hero.querySelector('[data-hero-link]');
    const emotionEl = hero.querySelector('.hero-emotion-word');

    let current = 0;
    let timer = null;

    // Render slides
    slidesContainer.innerHTML = data.map((s, i) => `
        <div class="hero-slide${i === 0 ? ' active' : ''}">
            <img src="${s.image}" alt="${s.location}, ${s.state}" ${i === 0 ? 'loading="eager"' : 'loading="lazy"'}>
        </div>
    `).join('');

    // Render dots
    dotsContainer.innerHTML = data.map((s, i) => `
        <button type="button" class="hero-dot${i === 0 ? ' active' : ''}" aria-label="Show ${s.location}" data-slide="${i}"></button>
    `).join('');

    const slideEls = slidesContainer.querySelectorAll('.hero-slide');
    const dotEls = dotsContainer.querySelectorAll('.hero-dot');

    const showSlide = (idx) => {
        current = (idx + data.length) % data.length;
        const s = data[current];

        slideEls.forEach((el, i) => el.classList.toggle('active', i === current));
        dotEls.forEach((el, i) => el.classList.toggle('active', i === current));

        if (locEl) locEl.textContent = s.location;
        if (stateEl) stateEl.textContent = s.state;
        if (coordsEl) coordsEl.textContent = s.coords;
        if (noteEl) noteEl.textContent = s.note;
        if (linkEl) {
            linkEl.setAttribute('href', s.target);
            linkEl.dataset.stateKey = s.stateKey || '';
        }
    };

    const startAuto = () => {
        clearInterval(timer);
        timer = setInterval(() => showSlide(current + 1), 6500);
    };

    dotEls.forEach(dot => {
        dot.addEventListener('click', () => {
            showSlide(Number(dot.dataset.slide));
            startAuto();
        });
    });

    if (linkEl) {
        linkEl.addEventListener('click', () => {
            const key = linkEl.dataset.stateKey;
            if (linkEl.getAttribute('href') === '#explorer' && key && typeof window.selectIndiaState === 'function') {
                window.selectIndiaState(key);
            }
        });
    }

    showSlide(0);
    startAuto();

    // Rotating emotion words
    if (emotionEl) {
        const words = ['Timeless Wonder', 'Living Heritage', 'Sacred Serenity', 'Vibrant Colour', 'Unforgettable Soul'];
        let w = 0;
        setInterval(() => {
            emotionEl.classList.add('switching');
            setTimeout(() => {
                w = (w + 1) % words.length;
                emotionEl.textContent = words[w];
                emotionEl.classList.remove('switching');
            }, 350);
        }, 3200);
    }
}

/* ---------- 9. Animated Travel Statistics ---------- */
function initStatCounters() {
    const statEls = document.querySelectorAll('[data-count-to]');
    if (!statEls.length) return;

    const animateCounter = (el) => {
        const target = parseFloat(el.dataset.countTo);
        const suffix = el.dataset.suffix || '';
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const duration = 1400;
        const start = performance.now();

        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = target * eased;
            el.textContent = (decimals ? value.toFixed(decimals) : Math.round(value).toString()) + suffix;
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = (decimals ? target.toFixed(decimals) : target.toString()) + suffix;
            }
        };
        requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
        statEls.forEach(animateCounter);
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.35 });

    statEls.forEach(el => observer.observe(el));
}

/* ---------- 10. Interactive India Explorer ---------- */
function initIndiaExplorer() {
    const explorer = document.getElementById('explorer');
    const data = window.INDIA_DATA;
    if (!explorer || !data?.states || !data?.regions) return;

    const panel = explorer.querySelector('.explorer-panel');
    const regionEls = explorer.querySelectorAll('.map-region');
    const pinEls = explorer.querySelectorAll('.map-pin');
    const pillEls = explorer.querySelectorAll('.region-pill');
    const summaryCards = explorer.querySelectorAll('.region-summary-card');
    const searchInput = explorer.querySelector('.explorer-search');
    const clearBtn = explorer.querySelector('.explorer-search-clear');
    const resultsGrid = explorer.querySelector('.explorer-search-results');

    const renderState = (stateKey) => {
        const s = data.states[stateKey];
        if (!s || !panel) return;

        // Sync active highlights
        regionEls.forEach(r => r.classList.toggle('active', r.dataset.region === s.region));
        pillEls.forEach(p => p.classList.toggle('active', p.dataset.region === s.region));
        summaryCards.forEach(c => c.classList.toggle('active', c.dataset.region === s.region));
        pinEls.forEach(pin => pin.classList.toggle('active', pin.dataset.state === stateKey));

        panel.style.opacity = '0.35';
        setTimeout(() => {
            panel.innerHTML = `
                <div class="explorer-panel-media">
                    <img src="${s.image}" alt="${s.name} — ${s.tagline}" loading="lazy">
                    <span class="explorer-panel-badge">${s.regionLabel}</span>
                </div>
                <div class="explorer-panel-body">
                    <h3>${s.name}</h3>
                    <div class="explorer-panel-tagline">${s.tagline}</div>
                    <p>${s.description}</p>
                    <div class="explorer-meta-row">
                        <div><strong>Best Season</strong>${s.bestSeason}</div>
                        <div><strong>Signature</strong>${s.highlight}</div>
                    </div>
                    <div style="font-size:0.68rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--gold-light);font-weight:600;">Famous Destinations</div>
                    <div class="explorer-dest-chips">
                        ${s.destinations.map(d => `<span class="explorer-dest-chip">${d}</span>`).join('')}
                    </div>
                    <a href="${s.pageUrl}" class="btn-luxury">${s.pageLabel} &rarr;</a>
                </div>
            `;
            panel.style.opacity = '1';
        }, 140);
    };

    window.selectIndiaState = renderState;

    const selectRegion = (regionKey) => {
        const reg = data.regions[regionKey];
        if (!reg) return;
        renderState(reg.defaultState);
    };

    regionEls.forEach(el => {
        el.addEventListener('click', () => selectRegion(el.dataset.region));
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectRegion(el.dataset.region);
            }
        });
    });

    pinEls.forEach(pin => {
        pin.addEventListener('click', (e) => {
            e.stopPropagation();
            renderState(pin.dataset.state);
        });
        pin.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                renderState(pin.dataset.state);
            }
        });
    });

    pillEls.forEach(pill => {
        pill.addEventListener('click', () => {
            const reg = pill.dataset.region;
            if (reg === 'all') {
                renderState('rajasthan');
            } else {
                selectRegion(reg);
            }
        });
    });

    summaryCards.forEach(card => {
        card.addEventListener('click', () => {
            selectRegion(card.dataset.region);
            explorer.querySelector('.explorer-layout')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    });

    // Search destinations/states live
    const allStates = Object.values(data.states);
    const renderSearch = (query) => {
        if (!resultsGrid) return;
        const q = query.trim().toLowerCase();
        if (clearBtn) clearBtn.classList.toggle('visible', q.length > 0);

        if (!q) {
            resultsGrid.innerHTML = '';
            return;
        }

        const matches = allStates.filter(s =>
            s.name.toLowerCase().includes(q) ||
            s.regionLabel.toLowerCase().includes(q) ||
            s.tagline.toLowerCase().includes(q) ||
            s.highlight.toLowerCase().includes(q) ||
            s.destinations.some(d => d.toLowerCase().includes(q))
        );

        if (!matches.length) {
            resultsGrid.innerHTML = `<p style="grid-column:1/-1;color:rgba(247,243,236,0.65);text-align:center;">No destinations matched "${query}". Try searching for Rajasthan, Kerala, Taj, Kutch, Hampi, or Meghalaya.</p>`;
            return;
        }

        resultsGrid.innerHTML = matches.map(s => `
            <button type="button" class="explorer-search-card" data-search-state="${s.key}">
                <img src="${s.image}" alt="${s.name}" loading="lazy">
                <div>
                    <strong>${s.name}</strong>
                    <span>${s.regionLabel}</span>
                </div>
            </button>
        `).join('');

        resultsGrid.querySelectorAll('[data-search-state]').forEach(btn => {
            btn.addEventListener('click', () => {
                renderState(btn.dataset.searchState);
                explorer.querySelector('.explorer-layout')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        });
    };

    if (searchInput) {
        searchInput.addEventListener('input', () => renderSearch(searchInput.value));
    }
    if (clearBtn && searchInput) {
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            renderSearch('');
            searchInput.focus();
        });
    }

    // Initial state
    renderState('rajasthan');
}

/* ---------- 11. Find Your Kind of India ---------- */
function initDiscoveryExperience() {
    const section = document.getElementById('discovery');
    const data = window.INDIA_DATA;
    if (!section || !data?.discoveryCategories) return;

    const tabsEl = section.querySelector('.discovery-tabs');
    const taglineEl = section.querySelector('.discovery-tagline');
    const gridEl = section.querySelector('.discovery-grid');
    if (!tabsEl || !gridEl) return;

    tabsEl.innerHTML = data.discoveryCategories.map((c, idx) => `
        <button type="button" class="discovery-tab${idx === 0 ? ' active' : ''}" data-cat="${c.id}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}">
            ${c.label}
        </button>
    `).join('');

    const renderCategory = (catId) => {
        const cat = data.discoveryCategories.find(c => c.id === catId);
        const items = data.discoveryItems.filter(i => i.cat === catId);

        tabsEl.querySelectorAll('.discovery-tab').forEach(btn => {
            const active = btn.dataset.cat === catId;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        gridEl.style.opacity = '0.2';
        setTimeout(() => {
            if (taglineEl && cat) taglineEl.textContent = cat.tagline;
            gridEl.innerHTML = items.map(item => `
                <article class="discovery-card" data-cursor="VIEW">
                    <div class="discovery-card-media">
                        <img src="${item.image}" alt="${item.title}, ${item.state}" loading="lazy">
                    </div>
                    <div class="discovery-card-body">
                        <div class="discovery-card-state">${item.state}</div>
                        <h4>${item.title}</h4>
                        <p>${item.desc}</p>
                        <a href="${item.url}" class="link-editorial">Explore &rarr;</a>
                    </div>
                </article>
            `).join('');
            gridEl.style.opacity = '1';
        }, 160);
    };

    tabsEl.querySelectorAll('.discovery-tab').forEach(btn => {
        btn.addEventListener('click', () => renderCategory(btn.dataset.cat));
    });

    renderCategory(data.discoveryCategories[0].id);
}

/* ---------- 12. Featured Editorial Destination Cards ---------- */
function initFeaturedDestinations() {
    const grid = document.getElementById('featured-destinations-grid');
    const data = window.INDIA_DATA;
    if (!grid || !data?.featuredCards) return;

    grid.innerHTML = data.featuredCards.map((fc, idx) => {
        const s = data.states[fc.key];
        if (!s) return '';
        return `
            <article class="dest-card ${fc.span} reveal reveal-delay-${idx % 3}" data-cursor="EXPLORE">
                <img src="${s.image}" alt="${s.name} — ${s.tagline}" loading="lazy">
                <div class="dest-card-content">
                    <div class="dest-card-meta">
                        <span>${s.regionLabel}</span>
                        <span>&middot;</span>
                        <span>${s.bestSeason}</span>
                    </div>
                    <h3>${s.name}</h3>
                    <p>${s.description}</p>
                    <a href="${s.pageUrl}" class="dest-card-cta">Explore Destination &rarr;</a>
                </div>
            </article>
        `;
    }).join('');

    // Ensure newly injected reveal elements observe properly
    initScrollReveals();
}

/* ---------- 13. Horizontal Storytelling Rail ---------- */
function initStoryRail() {
    const rail = document.querySelector('.story-rail');
    const data = window.INDIA_DATA?.storyChapters;
    if (!rail || !data?.length) return;

    rail.innerHTML = data.map(ch => `
        <article class="story-chapter" data-cursor="DRAG">
            <div class="story-chapter-media">
                <img src="${ch.image}" alt="${ch.title}" loading="lazy">
                <span class="story-num">${ch.num}</span>
            </div>
            <div class="story-chapter-body">
                <div class="story-eyebrow">${ch.eyebrow}</div>
                <h3>${ch.title}</h3>
                <p>${ch.excerpt}</p>
                <a href="${ch.url}" class="link-editorial link-editorial--light">Read Journey &rarr;</a>
            </div>
        </article>
    `).join('');

    const prevBtn = document.querySelector('[data-rail-prev]');
    const nextBtn = document.querySelector('[data-rail-next]');
    if (prevBtn) prevBtn.addEventListener('click', () => rail.scrollBy({ left: -384, behavior: 'smooth' }));
    if (nextBtn) nextBtn.addEventListener('click', () => rail.scrollBy({ left: 384, behavior: 'smooth' }));

    // Drag to scroll
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    rail.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - rail.offsetLeft;
        scrollLeft = rail.scrollLeft;
    });
    rail.addEventListener('mouseleave', () => { isDown = false; });
    rail.addEventListener('mouseup', () => { isDown = false; });
    rail.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - rail.offsetLeft;
        rail.scrollLeft = scrollLeft - (x - startX) * 1.25;
    });
}

/* ---------- 14. Travel Inspiration Quote Rotator ---------- */
function initQuoteRotator() {
    const quotes = window.INDIA_DATA?.inspirationQuotes;
    const textEl = document.querySelector('.inspiration-quote');
    const authorEl = document.querySelector('.inspiration-author');
    const roleEl = document.querySelector('.inspiration-role');
    const dotsEl = document.querySelector('.quote-dots');
    if (!quotes?.length || !textEl || !dotsEl) return;

    let idx = 0;
    dotsEl.innerHTML = quotes.map((_, i) => `
        <button type="button" class="quote-dot${i === 0 ? ' active' : ''}" aria-label="Show quote ${i + 1}" data-q="${i}"></button>
    `).join('');

    const dots = dotsEl.querySelectorAll('.quote-dot');
    const show = (n) => {
        idx = (n + quotes.length) % quotes.length;
        textEl.style.opacity = '0';
        setTimeout(() => {
            textEl.textContent = quotes[idx].text;
            if (authorEl) authorEl.textContent = quotes[idx].author;
            if (roleEl) roleEl.textContent = quotes[idx].role;
            dots.forEach((d, i) => d.classList.toggle('active', i === idx));
            textEl.style.opacity = '1';
        }, 250);
    };

    dots.forEach(d => d.addEventListener('click', () => show(Number(d.dataset.q))));
    setInterval(() => show(idx + 1), 7500);
}

/* ---------- 15. Gallery Category Filters + Search ---------- */
function initGalleryFilters() {
    const filterTabs = document.querySelector('.filter-tabs');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
    if (!filterTabs || !galleryItems.length) return;

    const filterButtons = filterTabs.querySelectorAll('.filter-tab-btn');
    const searchInput = document.getElementById('gallery-search');
    const countEl = document.getElementById('gallery-count');
    let activeFilter = 'all';

    // Support URL ?filter=<category>
    const urlParams = new URLSearchParams(window.location.search);
    const paramFilter = urlParams.get('filter');
    if (paramFilter && Array.from(filterButtons).some(b => b.dataset.filter === paramFilter)) {
        activeFilter = paramFilter;
        filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === activeFilter));
    }

    const applyFilters = () => {
        const q = (searchInput?.value || '').trim().toLowerCase();
        let visibleCount = 0;

        galleryItems.forEach(item => {
            const title = (item.querySelector('h5')?.textContent || '').toLowerCase();
            const alt = (item.querySelector('img')?.alt || '').toLowerCase();
            const matchesCat = activeFilter === 'all' || item.classList.contains(activeFilter);
            const matchesQuery = !q || title.includes(q) || alt.includes(q);
            const show = matchesCat && matchesQuery;

            item.classList.toggle('hidden', !show);
            if (show) visibleCount++;
        });

        if (countEl) {
            countEl.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'photograph' : 'photographs'}`;
        }
    };

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            activeFilter = btn.dataset.filter;
            filterButtons.forEach(b => b.classList.toggle('active', b === btn));
            applyFilters();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }

    applyFilters();
}

/* ---------- 16. Upgraded Lightbox Modal ---------- */
function initLightbox() {
    const selectors = '.gallery-item img, .home-gallery-tile img, .state-gallery-card img, .state-detail-img img';
    const allImages = Array.from(document.querySelectorAll(selectors));
    if (!allImages.length) return;

    let lightbox = document.getElementById('lightbox-modal');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'lightbox-modal';
        lightbox.className = 'lightbox-modal';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Image viewer');
        lightbox.innerHTML = `
            <button type="button" class="lightbox-close" aria-label="Close gallery viewer">&times;</button>
            <button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous image">&lsaquo;</button>
            <div class="lightbox-content">
                <img class="lightbox-img" src="" alt="">
                <div class="lightbox-caption-bar">
                    <div class="lightbox-caption"></div>
                    <div class="lightbox-counter"></div>
                </div>
            </div>
            <button type="button" class="lightbox-nav lightbox-next" aria-label="Next image">&rsaquo;</button>
        `;
        document.body.appendChild(lightbox);
    }

    const imgEl = lightbox.querySelector('.lightbox-img');
    const captionEl = lightbox.querySelector('.lightbox-caption');
    const counterEl = lightbox.querySelector('.lightbox-counter');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');

    let visibleSet = allImages;
    let activeIdx = 0;

    const getVisibleImages = () => allImages.filter(img => {
        const item = img.closest('.gallery-item');
        return !item || !item.classList.contains('hidden');
    });

    const getCaption = (img) => {
        const card = img.closest('.gallery-item, .home-gallery-tile');
        if (card) {
            const h5 = card.querySelector('h5');
            if (h5) return h5.textContent.trim();
            const strong = card.querySelector('strong');
            if (strong) return strong.textContent.trim();
        }
        return img.getAttribute('alt') || '';
    };

    const showAt = (index) => {
        if (!visibleSet.length) return;
        activeIdx = (index + visibleSet.length) % visibleSet.length;
        const target = visibleSet[activeIdx];
        imgEl.src = target.getAttribute('src');
        imgEl.alt = getCaption(target);
        captionEl.textContent = getCaption(target);
        counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(visibleSet.length).padStart(2, '0')}`;
    };

    const openLightbox = (img) => {
        visibleSet = getVisibleImages();
        const foundIdx = visibleSet.indexOf(img);
        showAt(foundIdx >= 0 ? foundIdx : 0);
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    allImages.forEach(img => {
        const clickable = img.closest('.gallery-item, .home-gallery-tile, .state-gallery-card, .state-detail-img') || img;
        clickable.setAttribute('data-cursor', 'VIEW');
        clickable.addEventListener('click', () => openLightbox(img));
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => showAt(activeIdx - 1));
    nextBtn.addEventListener('click', () => showAt(activeIdx + 1));

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showAt(activeIdx - 1);
        if (e.key === 'ArrowRight') showAt(activeIdx + 1);
    });
}

/* ---------- 17. Travel Info Interactive Checklist ---------- */
function initTravelChecklist() {
    document.querySelectorAll('.tip-checklist li').forEach(item => {
        const cb = item.querySelector('input[type="checkbox"]');
        if (!cb) return;
        const sync = () => item.classList.toggle('checked', cb.checked);
        cb.addEventListener('change', sync);
        item.addEventListener('click', (e) => {
            if (e.target !== cb) {
                cb.checked = !cb.checked;
                sync();
            }
        });
    });
}

/* ---------- 18. Contact Form Validation & Toast ---------- */
function initContactForm() {
    const form = document.querySelector('form[data-contact-form]') || document.querySelector('form');
    if (!form) return;

    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('mo');

        if (nameInput && nameInput.value.trim().length < 2) {
            showToast('Please enter your full name.', 'error');
            nameInput.focus();
            return;
        }

        if (emailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
            showToast('Please enter a valid email address.', 'error');
            emailInput.focus();
            return;
        }

        if (phoneInput && !/^\d{10}$/.test(phoneInput.value.replace(/\D/g, ''))) {
            showToast('Please enter a valid 10-digit mobile number.', 'error');
            phoneInput.focus();
            return;
        }

        showToast('Thank you! Your travel inquiry has been received.', 'success');
        form.reset();
    });
}

function showToast(message, type = 'success') {
    const container = document.querySelector('.toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeftColor = type === 'error' ? '#ef4444' : '#DFBE7A';
    toast.innerHTML = `
        <span style="color:${type === 'error' ? '#ef4444' : '#DFBE7A'};font-weight:700;">${type === 'error' ? '!' : '✓'}</span>
        <span>${message}</span>
    `;
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 320);
    }, 4000);
}
