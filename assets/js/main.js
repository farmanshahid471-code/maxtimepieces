/**
 * Max Timepieces - Main Interactive Theme Script
 * Version 2.2.0 - Bulletproof Mobile Accordion Dropdown (dynamic header offset),
 * Desktop 4-Col Mega Menu, Normalized Alias Watch Search, and Full Load-More + Paginated /search/?q=...
 */

document.addEventListener('DOMContentLoaded', function () {
    const ASSET_V = '20261224v3';
    const headerEl = document.querySelector('header');
    const fabEl = document.getElementById('whatsapp-fab-container');

    function setFabHidden(hidden) {
        if (!fabEl) return;
        if (hidden) {
            fabEl.style.setProperty('display', 'none', 'important');
        } else {
            fabEl.style.removeProperty('display');
            if (!fabEl.classList.contains('hidden')) {
                fabEl.style.setProperty('display', 'flex', 'important');
            }
        }
    }

    // 1. Mobile Full-Width Dropdown Menu + Collapsible Collections Accordion
    function getMobileEls() {
        return {
            btn: document.querySelector('[data-mobile-menu-trigger]'),
            iconOpen: document.querySelector('[data-mobile-icon-open]'),
            iconClose: document.querySelector('[data-mobile-icon-close]'),
            drawer: document.querySelector('[data-mobile-drawer]'),
            backdrop: document.querySelector('[data-mobile-drawer-backdrop]'),
            colToggle: document.querySelector('[data-mobile-collections-toggle]'),
            colPanel: document.querySelector('[data-mobile-collections-panel]'),
            colChevron: document.querySelector('[data-mobile-collections-chevron]'),
        };
    }

    function isMobileMenuOpen() {
        const { drawer } = getMobileEls();
        return !!(drawer && !drawer.classList.contains('hidden') && drawer.classList.contains('is-open'));
    }

    function positionMobileDrawer(drawer) {
        if (!drawer) return;
        const hRect = headerEl ? headerEl.getBoundingClientRect() : null;
        const topPx = hRect && hRect.bottom > 40 ? Math.round(hRect.bottom) : 96;
        drawer.style.top = topPx + 'px';
        drawer.style.maxHeight = 'calc(100dvh - ' + topPx + 'px)';
    }

    function openMobileMenu() {
        closeSearch();
        const { btn, iconOpen, iconClose, drawer, backdrop } = getMobileEls();
        if (drawer) {
            positionMobileDrawer(drawer);
            drawer.classList.remove('hidden');
            drawer.classList.add('is-open');
            drawer.style.display = 'block';
        }
        if (backdrop) {
            backdrop.classList.remove('hidden');
            backdrop.style.display = 'block';
        }
        if (iconOpen) iconOpen.classList.add('hidden');
        if (iconClose) iconClose.classList.remove('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('overlay-open');
        setFabHidden(true);
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        const { btn, iconOpen, iconClose, drawer, backdrop } = getMobileEls();
        if (drawer) {
            drawer.classList.remove('is-open');
            drawer.classList.add('hidden');
            drawer.style.display = '';
        }
        if (backdrop) {
            backdrop.classList.add('hidden');
            backdrop.style.display = '';
        }
        if (iconOpen) iconOpen.classList.remove('hidden');
        if (iconClose) iconClose.classList.add('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('overlay-open');
        setFabHidden(false);
        document.body.style.overflow = '';
    }

    // Delegated click handlers so 3-line menu & accordion work on every viewport and scroll position
    document.addEventListener('click', function (e) {
        const target = e.target;
        if (!target || !target.closest) return;

        const menuBtn = target.closest('[data-mobile-menu-trigger]');
        if (menuBtn) {
            e.preventDefault();
            e.stopPropagation();
            if (isMobileMenuOpen()) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
            return;
        }

        if (target.closest('[data-mobile-drawer-backdrop]') || target.closest('[data-mobile-drawer-close]')) {
            e.preventDefault();
            closeMobileMenu();
            return;
        }

        const colToggle = target.closest('[data-mobile-collections-toggle]');
        if (colToggle) {
            e.preventDefault();
            const { colPanel, colChevron } = getMobileEls();
            if (colPanel) {
                const expanded = colToggle.getAttribute('aria-expanded') === 'true';
                colToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
                colPanel.classList.toggle('hidden', expanded);
                if (colChevron) {
                    colChevron.style.transform = expanded ? '' : 'rotate(180deg)';
                }
            }
            return;
        }

        // Close mobile drawer when user taps a navigation link inside it
        if (target.closest('[data-mobile-drawer] a')) {
            closeMobileMenu();
        }
    });

    window.addEventListener('resize', function () {
        const { drawer } = getMobileEls();
        if (isMobileMenuOpen()) {
            if (window.innerWidth >= 1024) {
                closeMobileMenu();
            } else {
                positionMobileDrawer(drawer);
            }
        }
    });

    // 2. Collections 4-Column Mega Menu (Desktop)
    const collectionsContainer = document.querySelector('[data-collections-container]');
    const collectionsTrigger = document.querySelector('[data-collections-trigger]');
    const collectionsDropdown = document.querySelector('[data-collections-dropdown]');

    if (collectionsTrigger && collectionsDropdown) {
        let hideTimeout = null;
        let lastHoverOpenAt = 0;

        function showMegaMenu(fromHover) {
            if (hideTimeout) clearTimeout(hideTimeout);
            const wasHidden = collectionsDropdown.classList.contains('hidden');
            collectionsDropdown.classList.remove('hidden');
            collectionsTrigger.setAttribute('aria-expanded', 'true');
            const chevron = collectionsTrigger.querySelector('svg');
            if (chevron) chevron.style.transform = 'rotate(180deg)';
            if (fromHover && wasHidden) lastHoverOpenAt = Date.now();
        }
        function hideMegaMenu() {
            hideTimeout = setTimeout(() => {
                collectionsDropdown.classList.add('hidden');
                collectionsTrigger.setAttribute('aria-expanded', 'false');
                const chevron = collectionsTrigger.querySelector('svg');
                if (chevron) chevron.style.transform = '';
            }, 180);
        }

        collectionsTrigger.addEventListener('click', e => {
            e.stopPropagation();
            if (collectionsDropdown.classList.contains('hidden')) {
                showMegaMenu(false);
            } else if (Date.now() - lastHoverOpenAt > 350) {
                hideMegaMenu();
            }
        });

        if (collectionsContainer) {
            collectionsContainer.addEventListener('mouseenter', () => showMegaMenu(true));
            collectionsContainer.addEventListener('mouseleave', hideMegaMenu);
        }
        collectionsDropdown.addEventListener('mouseenter', () => showMegaMenu(false));
        collectionsDropdown.addEventListener('mouseleave', hideMegaMenu);

        document.addEventListener('click', e => {
            if (!collectionsDropdown.contains(e.target) && !collectionsTrigger.contains(e.target)) {
                collectionsDropdown.classList.add('hidden');
                collectionsTrigger.setAttribute('aria-expanded', 'false');
                const chevron = collectionsTrigger.querySelector('svg');
                if (chevron) chevron.style.transform = '';
            }
        });
    }

    // 3. Full-Screen Live Multi-Category Search + Universal /search/?q=... Engine
    const searchTriggers = document.querySelectorAll('[data-search-trigger]');
    const searchModal = document.querySelector('[data-search-modal]');
    const searchForm = document.querySelector('[data-search-form]');
    const searchClose = document.querySelector('[data-search-close]');
    const searchInput = document.querySelector('[data-search-input]');

    const emptyState = document.querySelector('[data-search-empty-state]');
    const noResultsState = document.querySelector('[data-search-no-results]');
    const viewAllWrap = document.querySelector('[data-search-view-all-wrap]');
    const viewAllBtn = document.querySelector('[data-search-view-all-btn]');
    const colSection = document.querySelector('[data-search-collections-section]');
    const colGrid = document.querySelector('[data-search-collections-grid]');
    const prodSection = document.querySelector('[data-search-products-section]');
    const prodGrid = document.querySelector('[data-search-products-grid]');
    const prodCount = document.querySelector('[data-search-products-count]');
    const refineLink = document.querySelector('[data-search-refine-link]');
    const moreText = document.querySelector('[data-search-more-text]');
    const postsSection = document.querySelector('[data-search-posts-section]');
    const postsGrid = document.querySelector('[data-search-posts-grid]');

    const placeholderImg = '/assets/images/placeholder.webp';

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function parsePriceNum(priceStr) {
        const n = parseInt(String(priceStr || '').replace(/[^\d]/g, ''), 10);
        return Number.isFinite(n) ? n : 900;
    }

    function normalizeText(str) {
        return String(str || '')
            .toLowerCase()
            .replace(/[\u2010-\u2015\-_\/]+/g, ' ')
            .replace(/[^a-z0-9\s]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function compactText(str) {
        return normalizeText(str).replace(/\s+/g, '');
    }

    const QUERY_ALIASES = {
        ap: 'audemars piguet',
        rm: 'richard mille',
        vc: 'vacheron constantin',
        jlc: 'jaeger lecoultre',
        pp: 'patek philippe',
        dj: 'datejust',
        dd: 'day date',
        sub: 'submariner',
        op: 'oyster perpetual',
        daydate: 'day date',
        skydweller: 'sky dweller',
        seadweller: 'sea dweller',
        yachtmaster: 'yacht master',
        gmtmaster: 'gmt master',
        royaloak: 'royal oak',
        blackbay: 'black bay',
        datejusts: 'datejust',
        submariners: 'submariner',
        daytonas: 'daytona',
        nautiluses: 'nautilus',
    };

    function expandQueryTokens(rawQuery) {
        const norm = normalizeText(rawQuery);
        if (!norm) return [];
        const rawTokens = norm.split(' ').filter(Boolean);
        const expanded = [];
        for (let i = 0; i < rawTokens.length; i++) {
            const tok = rawTokens[i];
            if (QUERY_ALIASES[tok]) {
                expanded.push(...QUERY_ALIASES[tok].split(' '));
            } else {
                expanded.push(tok);
            }
        }
        return Array.from(new Set(expanded));
    }

    function tokenMatchesTarget(token, normTarget, compactTarget, wordSet) {
        if (!token) return true;
        if (token.length <= 2 && /^[a-z]+$/.test(token)) {
            return wordSet.has(token);
        }
        if (normTarget.includes(token)) return true;
        if (token.length >= 4 && compactTarget.includes(token)) return true;
        return false;
    }

    const brandCollections = [
        { name: 'Rolex', slug: 'rolex', count: '519 models', image: '/assets/images/watch-rolex-submariner-super-clone.webp' },
        { name: 'Audemars Piguet', slug: 'audemars-piguet', count: '161 models', image: '/assets/images/watch-ap-royal-oak-super-clone.webp' },
        { name: 'Patek Philippe', slug: 'patek-philippe', count: '141 models', image: '/assets/images/watch-patek-philippe-nautilus-super-clone.webp' },
        { name: 'Cartier', slug: 'cartier', count: '135 models', image: '/assets/images/cartier-santos.webp' },
        { name: 'Hublot', slug: 'hublot', count: '122 models', image: '/assets/images/hublot.webp' },
        { name: 'Richard Mille', slug: 'richard-mille', count: '115 models', image: '/assets/images/watch-richard-mille-rm11-super-clone.webp' },
        { name: 'Omega', slug: 'omega', count: '104 models', image: '/assets/images/watch-omega-seamaster-super-clone.webp' },
        { name: 'Panerai', slug: 'panerai', count: '45 models', image: '/assets/images/watch-panerai-luminor-super-clone.webp' },
        { name: 'Vacheron Constantin', slug: 'vacheron-constantin', count: '35 models', image: '/assets/images/watch-patek-philippe-nautilus-super-clone.webp' },
        { name: 'Tudor', slug: 'tudor', count: '34 models', image: '/assets/images/watch-rolex-submariner-super-clone.webp' },
        { name: 'IWC', slug: 'iwc', count: '32 models', image: '/assets/images/watch-rolex-daytona-super-clone.webp' },
        { name: 'Jaeger-LeCoultre', slug: 'jaeger-lecoultre', count: '29 models', image: '/assets/images/watch-patek-philippe-nautilus-super-clone.webp' },
        { name: 'Franck Muller', slug: 'franck-muller', count: '20 models', image: '/assets/images/watch-richard-mille-rm11-super-clone.webp' },
        { name: 'Breitling', slug: 'breitling', count: '17 models', image: '/assets/images/watch-rolex-daytona-super-clone.webp' },
        { name: 'Breguet', slug: 'breguet', count: '6 models', image: '/assets/images/watch-patek-philippe-nautilus-super-clone.webp' },
        { name: 'Chopard', slug: 'chopard', count: '6 models', image: '/assets/images/watch-patek-philippe-nautilus-super-clone.webp' },
        { name: 'Roger Dubuis', slug: 'roger-dubuis', count: '6 models', image: '/assets/images/watch-richard-mille-rm11-super-clone.webp' },
        { name: 'Bvlgari', slug: 'bvlgari', count: '5 models', image: '/assets/images/watch-ap-royal-oak-super-clone.webp' },
        { name: 'Watch Boxes', slug: 'boxes', count: '11 models', image: '/assets/images/rolex-904l-oystersteel.webp' }
    ];

    const staticGuides = [
        { title: 'Watch Case Size & Lug-to-Lug Fit Guide: 36mm vs 40mm vs 41mm', date: 'December 2026', url: '/blog/watch-case-size-lug-to-lug-fit-guide/' },
        { title: '904L Oystersteel vs 316L Steel & Sapphire AR Coating Explained', date: 'December 2026', url: '/blog/904l-oystersteel-vs-316l-steel-sapphire-ar-coating/' },
        { title: 'Pre-Shipment Timegrapher QC Checklist: Amplitude & Rate Guide', date: 'December 2026', url: '/blog/timegrapher-qc-checklist-amplitude-beat-error-rate/' },
        { title: 'Best Super Clone Watch Websites USA 2026: Where to Buy', date: 'November 2026', url: '/blog/best-super-clone-watch-websites-usa-2026/' },
        { title: 'Best Site to Buy Super Clone Rolex USA: Complete Buyer Guide (2026)', date: 'November 2026', url: '/blog/best-site-to-buy-super-clone-rolex-2026/' },
        { title: '10 Things to Know Before Buying a Richard Mille Super Clone USA (2026)', date: 'November 2026', url: '/blog/best-richard-mille-super-clone-sites-usa-2026/' },
        { title: 'Cartier Santos Super Clone: Complete Buyer Guide (2026)', date: 'November 2026', url: '/blog/cartier-santos-super-clone-guide-2026/' },
        { title: 'Tudor Black Bay Super Clone: Complete Buyer Guide (2026)', date: 'November 2026', url: '/blog/tudor-black-bay-super-clone-guide-2026/' },
        { title: 'IWC Portugieser & Pilot Watch Super Clone: Buyer Guide (2026)', date: 'November 2026', url: '/blog/iwc-portugieser-pilot-super-clone-guide-2026/' },
        { title: 'Breitling Navitimer Super Clone: Complete Buyer Guide (2026)', date: 'November 2026', url: '/blog/breitling-navitimer-super-clone-guide-2026/' },
        { title: 'Rolex Sea-Dweller Super Clone: Deepsea vs Standard Guide (2026)', date: 'November 2026', url: '/blog/rolex-sea-dweller-super-clone-guide-2026/' },
        { title: 'Audemars Piguet Royal Oak Offshore Super Clone: Buyer Guide (2026)', date: 'November 2026', url: '/blog/ap-royal-oak-offshore-super-clone-guide-2026/' },
        { title: 'Vacheron Constantin Overseas Super Clone: Buyer Guide (2026)', date: 'November 2026', url: '/blog/vacheron-constantin-overseas-super-clone-guide-2026/' },
        { title: 'Jaeger-LeCoultre Reverso Super Clone: Complete Guide (2026)', date: 'November 2026', url: '/blog/jaeger-lecoultre-reverso-super-clone-guide-2026/' },
        { title: 'Super Clone Watch Grades Explained: Rep 1:1 vs VSF vs ARF (2026)', date: 'November 2026', url: '/blog/super-clone-watch-grades-explained-2026/' }
    ];

    let cachedProducts = null;
    let searchDebounceTimer = null;

    function getSearchProducts() {
        if (cachedProducts && cachedProducts.length > 0) return Promise.resolve(cachedProducts);
        return fetch('/assets/data/search_index.json?v=' + ASSET_V)
            .then(res => res.json())
            .then(data => {
                const rawList = Array.isArray(data) ? data : (data && typeof data === 'object' ? Object.values(data) : []);
                cachedProducts = rawList.map((p, i) => {
                    const normName = normalizeText(p.name || '');
                    const normAll = normalizeText((p.name || '') + ' ' + (p.brand || '') + ' ' + (p.slug || ''));
                    const compAll = normAll.replace(/\s+/g, '');
                    return {
                        idx: i,
                        title: p.name || '',
                        brand: p.brand || 'ROLEX',
                        slug: p.slug || '',
                        price: p.price || '$900',
                        priceNum: parsePriceNum(p.price),
                        image: (p.images && p.images[0]) ? p.images[0] : placeholderImg,
                        url: '/products/' + (p.slug || '') + '/',
                        _normName: normName,
                        _normAll: normAll,
                        _compAll: compAll,
                        _words: new Set(normAll.split(' ').filter(Boolean)),
                    };
                });
                return cachedProducts;
            })
            .catch(() => {
                cachedProducts = [];
                return cachedProducts;
            });
    }

    function computeMatches(products, query) {
        const normQ = normalizeText(query);
        const compQ = normQ.replace(/\s+/g, '');
        const tokens = expandQueryTokens(query);
        if (!tokens.length) {
            return { collections: [], products: [], posts: [], total_count: 0 };
        }

        const matchedCols = brandCollections.filter(c => {
            const normTarget = normalizeText(c.name + ' ' + c.slug);
            const compTarget = normTarget.replace(/\s+/g, '');
            const wordSet = new Set(normTarget.split(' ').filter(Boolean));
            return tokens.some(token => tokenMatchesTarget(token, normTarget, compTarget, wordSet));
        });

        const scored = [];
        for (let i = 0; i < products.length; i++) {
            const p = products[i];
            const allTokensMatch = tokens.every(tok => tokenMatchesTarget(tok, p._normAll, p._compAll, p._words));
            const compactMatch = compQ.length >= 4 && p._compAll.includes(compQ);
            if (allTokensMatch || compactMatch) {
                let score = 0;
                if (p._normName.includes(normQ) || (compQ.length >= 4 && p._normName.replace(/\s+/g, '').includes(compQ))) {
                    score += 100;
                }
                if (tokens.every(tok => tokenMatchesTarget(tok, p._normName, p._normName.replace(/\s+/g, ''), p._words))) {
                    score += 50;
                }
                scored.push({ prod: p, score });
            }
        }

        scored.sort((a, b) => (b.score - a.score) || (a.prod.idx - b.prod.idx));
        const allMatched = scored.map(item => item.prod);

        const matchedPosts = staticGuides.filter(g => {
            const normTitle = normalizeText(g.title);
            const compTitle = normTitle.replace(/\s+/g, '');
            const wordSet = new Set(normTitle.split(' ').filter(Boolean));
            return tokens.some(token => tokenMatchesTarget(token, normTitle, compTitle, wordSet));
        });

        return {
            collections: matchedCols,
            products: allMatched,
            posts: matchedPosts,
            total_count: allMatched.length
        };
    }

    function openSearch() {
        closeMobileMenu();
        if (!searchModal) return;
        searchModal.classList.remove('hidden');
        searchModal.classList.add('is-open');
        searchModal.style.display = 'block';
        document.body.classList.add('overlay-open');
        setFabHidden(true);
        document.body.style.overflow = 'hidden';
        if (searchInput) {
            setTimeout(() => searchInput.focus(), 80);
            if (searchInput.value.trim().length >= 2) {
                runLiveSearch(searchInput.value.trim());
            } else {
                resetSearchUI();
            }
        }
    }

    function closeSearch() {
        if (!searchModal) return;
        searchModal.classList.remove('is-open');
        searchModal.classList.add('hidden');
        searchModal.style.display = '';
        document.body.classList.remove('overlay-open');
        setFabHidden(false);
        document.body.style.overflow = '';
    }

    function resetSearchUI() {
        if (emptyState) emptyState.classList.remove('hidden');
        if (viewAllWrap) viewAllWrap.classList.add('hidden');
        if (noResultsState) {
            noResultsState.classList.add('hidden');
            noResultsState.innerHTML = '';
        }
        if (colSection) colSection.classList.add('hidden');
        if (prodSection) prodSection.classList.add('hidden');
        if (postsSection) postsSection.classList.add('hidden');
        if (colGrid) colGrid.innerHTML = '';
        if (prodGrid) prodGrid.innerHTML = '';
        if (postsGrid) postsGrid.innerHTML = '';
    }

    function renderSearchResults(data, query) {
        const collections = data.collections || [];
        const products = data.products || [];
        const posts = data.posts || [];
        const totalCount = data.total_count || products.length;
        const fullSearchUrl = '/search/?q=' + encodeURIComponent(query);

        if (collections.length === 0 && products.length === 0 && posts.length === 0) {
            if (emptyState) emptyState.classList.add('hidden');
            if (viewAllWrap) viewAllWrap.classList.add('hidden');
            if (colSection) colSection.classList.add('hidden');
            if (prodSection) prodSection.classList.add('hidden');
            if (postsSection) postsSection.classList.add('hidden');
            if (noResultsState) {
                noResultsState.innerHTML = '<p class="text-base text-[#14181A] font-semibold mb-2">No direct model matches found for "' + escapeHtml(query) + '".</p><p class="text-xs text-[#525250] mb-4">Try searching by model like "Datejust", "Submariner", "Day-Date", or "Nautilus".</p><a href="' + fullSearchUrl + '" class="inline-flex items-center px-5 py-2.5 bg-[#0F5132] text-white font-sans text-xs font-bold uppercase tracking-wider rounded">Open Search Page &rarr;</a>';
                noResultsState.classList.remove('hidden');
            }
            return;
        }

        if (emptyState) emptyState.classList.add('hidden');
        if (noResultsState) noResultsState.classList.add('hidden');

        if (viewAllWrap && viewAllBtn) {
            viewAllBtn.href = fullSearchUrl;
            viewAllBtn.textContent = totalCount > 0
                ? `See all ${totalCount} results for "${query}" →`
                : `See all results for "${query}" →`;
            viewAllWrap.classList.remove('hidden');
        }

        if (collections.length > 0 && colSection && colGrid) {
            colGrid.innerHTML = collections.map(col => `
                <a href="${escapeHtml(col.url || '/collections/' + col.slug + '/')}" class="group border border-[#E4DFD1] hover:border-[#7C5B16] bg-white p-3 flex items-center justify-between gap-4 transition-colors">
                    <div class="flex items-center gap-3 min-w-0">
                        <img src="${escapeHtml(col.image || placeholderImg)}" alt="${escapeHtml(col.name)}" width="48" height="48" class="w-12 h-12 object-contain bg-[#FBF9F3] border border-[#E4DFD1] p-1 flex-shrink-0" onerror="this.src='${placeholderImg}'">
                        <div class="min-w-0">
                            <p class="font-sans text-sm font-bold text-[#14181A] group-hover:text-[#7C5B16] transition-colors truncate">${escapeHtml(col.name)}</p>
                            <p class="font-sans text-xs text-[#525250] mt-0.5">${escapeHtml(col.count || '')}</p>
                        </div>
                    </div>
                    <span class="text-[#525250] group-hover:text-[#7C5B16] text-sm pr-1 transition-colors flex-shrink-0">&rarr;</span>
                </a>
            `).join('');
            colSection.classList.remove('hidden');
        } else if (colSection) {
            colSection.classList.add('hidden');
        }

        if (products.length > 0 && prodSection && prodGrid) {
            if (prodCount) prodCount.textContent = 'PRODUCTS (' + totalCount + ')';
            const displayProducts = products.slice(0, 8);
            prodGrid.innerHTML = displayProducts.map(p => `
                <a href="${escapeHtml(p.url || '/products/' + p.slug + '/')}" class="group border border-[#E4DFD1] hover:border-[#7C5B16] bg-white p-3 flex items-center justify-between gap-3 transition-colors">
                    <div class="flex items-center gap-3.5 min-w-0 flex-1">
                        <img src="${escapeHtml(p.image || placeholderImg)}" alt="${escapeHtml(p.title || p.name)}" width="56" height="56" class="w-14 h-14 object-cover bg-zinc-900 border border-[#E4DFD1] flex-shrink-0" onerror="this.src='${placeholderImg}'">
                        <div class="min-w-0 flex-1">
                            <p class="font-sans text-[10px] font-bold text-[#525250] uppercase tracking-wider">${escapeHtml(p.brand || 'ROLEX')}</p>
                            <p class="font-sans text-xs font-semibold text-[#14181A] group-hover:text-[#7C5B16] truncate transition-colors">${escapeHtml(p.title || p.name)}</p>
                            <p class="font-sans text-xs font-bold text-[#7C5B16] mt-0.5">${escapeHtml(p.price || '$900')}</p>
                        </div>
                    </div>
                    <span class="text-[#525250] group-hover:text-[#7C5B16] text-sm pr-2 flex-shrink-0 transition-colors">&rarr;</span>
                </a>
            `).join('');

            if (refineLink && moreText) {
                refineLink.href = fullSearchUrl;
                moreText.textContent = `See all ${totalCount} results for "${query}" →`;
            }
            prodSection.classList.remove('hidden');
        } else if (prodSection) {
            prodSection.classList.add('hidden');
        }

        if (posts.length > 0 && postsSection && postsGrid) {
            postsGrid.innerHTML = posts.map(post => `
                <a href="${escapeHtml(post.url)}" class="group border border-[#E4DFD1] hover:border-[#7C5B16] bg-white p-3.5 flex items-center justify-between gap-4 transition-colors">
                    <div class="min-w-0">
                        <p class="font-sans text-xs font-semibold text-[#14181A] group-hover:text-[#7C5B16] line-clamp-2 transition-colors">${escapeHtml(post.title)}</p>
                        <p class="font-sans text-[11px] text-[#525250] mt-1">${escapeHtml(post.date)}</p>
                    </div>
                    <span class="text-[#525250] group-hover:text-[#7C5B16] text-sm pr-2 flex-shrink-0 transition-colors">&rarr;</span>
                </a>
            `).join('');
            postsSection.classList.remove('hidden');
        } else if (postsSection) {
            postsSection.classList.add('hidden');
        }
    }

    function runLiveSearch(query) {
        if (!query || query.length < 2) {
            resetSearchUI();
            return;
        }
        getSearchProducts().then(products => {
            renderSearchResults(computeMatches(products, query), query);
        });
    }

    searchTriggers.forEach(btn => btn.addEventListener('click', openSearch));
    if (searchClose) searchClose.addEventListener('click', closeSearch);
    if (searchModal) {
        searchModal.addEventListener('click', e => {
            if (e.target === searchModal || !e.target.closest('[data-search-inner]')) {
                closeSearch();
            }
        });
    }

    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const q = searchInput.value.trim();
            if (q.length >= 1) {
                window.location.href = '/search/?q=' + encodeURIComponent(q);
            }
        });
    }

    document.addEventListener('click', function (e) {
        const quickBtn = e.target.closest ? e.target.closest('[data-search-quick]') : null;
        if (quickBtn && searchInput) {
            e.preventDefault();
            const val = quickBtn.getAttribute('data-search-quick');
            searchInput.value = val;
            runLiveSearch(val);
        }
    });

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const query = this.value.trim();
            if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
            if (query.length < 2) {
                resetSearchUI();
                return;
            }
            searchDebounceTimer = setTimeout(() => {
                runLiveSearch(query);
            }, 150);
        });
    }

    // 4. Dedicated /search/?q=... Full Sortable, Load-More & Paginated Results Page Renderer
    (function initDedicatedSearchPage() {
        if (!window.location.pathname.startsWith('/search')) return;
        const pageForm = document.querySelector('section form');
        const pageInput = pageForm ? pageForm.querySelector('input[name="q"]') : document.querySelector('input[name="q"]');
        const mainContainer = document.querySelector('main .container-site') || document.querySelector('main');
        if (!mainContainer) return;

        const pageSize = 24;
        let activeQuery = '';
        let activeRes = null;
        let currentSort = 'default';
        let currentPage = 1;
        let visibleCountOnPage = pageSize; // Supports Load More + Show All seamlessly

        function getSortedProducts(list) {
            const arr = list.slice();
            if (currentSort === 'price-asc') arr.sort((a, b) => a.priceNum - b.priceNum);
            else if (currentSort === 'price-desc') arr.sort((a, b) => b.priceNum - a.priceNum);
            else if (currentSort === 'name-asc') arr.sort((a, b) => a.title.localeCompare(b.title));
            return arr;
        }

        function renderCardHtml(p) {
            return `
                <a href="${escapeHtml(p.url)}" class="group bg-white border border-[#E4DFD1] hover:border-[#0F5132] block transition-all">
                    <div class="aspect-square overflow-hidden relative bg-[#EDE8DA]">
                        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" width="400" height="400" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onerror="this.src='${placeholderImg}'">
                        <div class="absolute top-2.5 left-2.5"><span class="bg-gold text-white font-sans text-[9px] font-bold tracking-widest uppercase px-2 py-1">QC Ready</span></div>
                    </div>
                    <div class="p-3 sm:p-4">
                        <p class="font-sans text-[10px] font-bold text-[#525250] uppercase tracking-wider mb-1">${escapeHtml(p.brand)}</p>
                        <p class="font-display text-[13px] sm:text-[15px] font-bold text-[#14181A] group-hover:text-[#0F5132] line-clamp-2 mb-2 min-h-[36px] leading-snug">${escapeHtml(p.title)}</p>
                        <div class="flex items-center justify-between">
                            <span class="font-sans text-xs sm:text-[13px] font-bold text-[#7C5B16]">${escapeHtml(p.price)}</span>
                            <span class="text-[#525250] group-hover:text-[#0F5132] text-xs font-bold">&rarr;</span>
                        </div>
                    </div>
                </a>`;
        }

        function renderSearchPageView() {
            if (!activeRes) return;
            const q = activeQuery;
            const sortedProds = getSortedProducts(activeRes.products);
            const total = sortedProds.length;
            const totalPages = Math.max(1, Math.ceil(total / pageSize));
            if (currentPage > totalPages) currentPage = totalPages;

            const start = (currentPage - 1) * pageSize;
            const end = Math.min(total, start + visibleCountOnPage);
            const slice = sortedProds.slice(start, end);
            const remaining = Math.max(0, total - end);

            if (total === 0 && activeRes.collections.length === 0 && activeRes.posts.length === 0) {
                mainContainer.innerHTML = `
                    <div class="text-center py-20 bg-white border border-[#E4DFD1] p-8 sm:p-10 max-w-xl mx-auto shadow-sm">
                        <h1 class="font-display text-3xl font-bold text-[#14181A] mb-3">No matches for "${escapeHtml(q)}"</h1>
                        <p class="font-sans text-sm text-[#525250] mb-6">Try searching by model (Datejust, Submariner, Day-Date, Daytona, Nautilus) or reference number (126610LN, 116500LN, 15500).</p>
                        <div class="flex flex-wrap justify-center gap-3">
                            <a href="/collections/" class="inline-flex items-center px-6 py-3 min-h-[44px] bg-[#0F5132] text-white font-sans text-xs font-bold uppercase tracking-widest">Browse Collections</a>
                            <a href="https://wa.me/15716614938?text=${encodeURIComponent('Hi Max Timepieces [SEARCH], can you source ' + q + '?')}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-6 py-3 min-h-[44px] border border-[#7C5B16] text-[#7C5B16] font-sans text-xs font-bold uppercase tracking-widest">Ask Concierge to Source</a>
                        </div>
                    </div>`;
                return;
            }

            let html = `
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-[#E4DFD1]">
                    <div>
                        <p class="font-sans text-[11px] font-bold tracking-[0.2em] text-[#7C5B16] uppercase mb-1">Catalog Search</p>
                        <h1 class="font-display text-3xl sm:text-4xl font-bold text-[#14181A]">Results for "${escapeHtml(q)}"</h1>
                        <p class="font-sans text-xs text-[#525250] mt-1">${total > 0 ? `Showing ${start + 1}-${end} of ${total} timepieces` : 'Matching collections and guides'}</p>
                    </div>
                    ${total > 1 ? `
                    <div class="flex items-center gap-2">
                        <label for="search-sort-select" class="font-sans text-[11px] font-bold text-[#525250] uppercase tracking-wider">Sort</label>
                        <select id="search-sort-select" class="bg-white border border-[#D6D6D4] font-sans text-xs font-semibold text-[#14181A] px-3 py-2 min-h-[40px] cursor-pointer">
                            <option value="default" ${currentSort === 'default' ? 'selected' : ''}>Best Match</option>
                            <option value="price-asc" ${currentSort === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
                            <option value="price-desc" ${currentSort === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
                            <option value="name-asc" ${currentSort === 'name-asc' ? 'selected' : ''}>Name: A-Z</option>
                        </select>
                    </div>` : ''}
                </div>`;

            if (slice.length > 0) {
                html += `<div class="mb-10"><div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">` +
                    slice.map(renderCardHtml).join('') + `</div>`;

                if (total > pageSize) {
                    html += `<div class="mt-8 pt-6 border-t border-[#E4DFD1] flex flex-col items-center gap-4">`;
                    html += `<p class="font-sans text-xs font-semibold text-[#525250]">Showing ${start + 1}-${end} of ${total} matching watches</p>`;

                    if (remaining > 0) {
                        const nextBatch = Math.min(pageSize, remaining);
                        html += `<div class="flex flex-wrap items-center justify-center gap-3 w-full max-w-lg">`;
                        html += `<button type="button" data-search-load-more class="flex-1 min-w-[200px] min-h-[48px] px-6 py-3 bg-[#0F5132] hover:bg-[#0A3D24] text-white font-sans text-xs font-bold uppercase tracking-[0.14em] rounded-lg cursor-pointer border-0 transition-colors">Load More (+${nextBatch} · ${remaining} left)</button>`;
                        if (total <= 300) {
                            html += `<button type="button" data-search-show-all class="min-h-[48px] px-5 py-3 bg-white border border-[#0F0E0C] text-[#0F0E0C] hover:bg-[#0F0E0C] hover:text-white font-sans text-xs font-bold uppercase tracking-[0.12em] rounded-lg cursor-pointer transition-colors">Show All ${total}</button>`;
                        }
                        html += `</div>`;
                    }

                    if (totalPages > 1) {
                        let pageBtns = '';
                        for (let p = 1; p <= totalPages; p++) {
                            if (totalPages > 7 && p > 2 && p < totalPages - 1 && Math.abs(p - currentPage) > 1) {
                                if (p === 3 || p === totalPages - 2) pageBtns += '<span class="px-1 text-xs text-[#525250]">...</span>';
                                continue;
                            }
                            const cls = p === currentPage
                                ? 'search-page-btn min-w-[38px] h-10 border bg-[#0F0E0C] text-white border-[#0F0E0C] font-sans text-xs font-bold cursor-pointer'
                                : 'search-page-btn min-w-[38px] h-10 border border-[#D6D6D4] bg-white text-[#14181A] hover:border-[#0F5132] font-sans text-xs font-bold cursor-pointer';
                            pageBtns += `<button type="button" data-search-page="${p}" class="${cls}">${p}</button>`;
                        }
                        html += `
                            <div class="flex flex-wrap items-center justify-center gap-2">
                                <button type="button" data-search-page="${Math.max(1, currentPage - 1)}" ${currentPage === 1 ? 'disabled' : ''} class="px-4 h-10 border border-[#D6D6D4] bg-white text-[#14181A] font-sans text-xs font-bold uppercase tracking-wider disabled:opacity-40 cursor-pointer">&larr; Prev</button>
                                ${pageBtns}
                                <button type="button" data-search-page="${Math.min(totalPages, currentPage + 1)}" ${currentPage === totalPages ? 'disabled' : ''} class="px-4 h-10 border border-[#D6D6D4] bg-white text-[#14181A] font-sans text-xs font-bold uppercase tracking-wider disabled:opacity-40 cursor-pointer">Next &rarr;</button>
                            </div>`;
                    }
                    html += `</div>`;
                }
                html += `</div>`;
            }

            if (activeRes.collections.length > 0) {
                html += `<div class="mb-10"><h2 class="font-sans text-xs font-bold tracking-[0.18em] text-[#525250] uppercase mb-4">Matching Collections</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">` +
                    activeRes.collections.map(c => `
                        <a href="/collections/${escapeHtml(c.slug)}/" class="group bg-white border border-[#E4DFD1] hover:border-[#0F5132] p-4 flex items-center justify-between gap-4 transition-colors">
                            <div class="flex items-center gap-3 min-w-0">
                                <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.name)}" width="56" height="56" class="w-14 h-14 object-contain bg-[#FBF9F3] border border-[#E4DFD1] p-1 flex-shrink-0">
                                <div class="min-w-0">
                                    <p class="font-display text-lg font-bold text-[#14181A] group-hover:text-[#0F5132] truncate">${escapeHtml(c.name)}</p>
                                    <p class="font-sans text-xs text-[#525250]">${escapeHtml(c.count)}</p>
                                </div>
                            </div>
                            <span class="text-[#525250] group-hover:text-[#0F5132] font-bold">&rarr;</span>
                        </a>`).join('') + `</div></div>`;
            }

            if (activeRes.posts.length > 0) {
                html += `<div><h2 class="font-sans text-xs font-bold tracking-[0.18em] text-[#525250] uppercase mb-4">Related Guides</h2><div class="grid grid-cols-1 md:grid-cols-2 gap-4">` +
                    activeRes.posts.map(g => `
                        <a href="${escapeHtml(g.url)}" class="bg-white border border-[#E4DFD1] hover:border-[#0F5132] p-4 flex items-center justify-between gap-4 transition-colors">
                            <div>
                                <p class="font-sans text-sm font-bold text-[#14181A]">${escapeHtml(g.title)}</p>
                                <p class="font-sans text-xs text-[#525250] mt-1">${escapeHtml(g.date)}</p>
                            </div>
                            <span class="text-[#525250] font-bold">&rarr;</span>
                        </a>`).join('') + `</div></div>`;
            }

            mainContainer.innerHTML = html;

            const sortEl = document.getElementById('search-sort-select');
            if (sortEl) {
                sortEl.addEventListener('change', () => {
                    currentSort = sortEl.value;
                    currentPage = 1;
                    visibleCountOnPage = pageSize;
                    renderSearchPageView();
                });
            }
            const loadMoreBtn = mainContainer.querySelector('[data-search-load-more]');
            if (loadMoreBtn) {
                loadMoreBtn.addEventListener('click', () => {
                    visibleCountOnPage += pageSize;
                    renderSearchPageView();
                });
            }
            const showAllBtn = mainContainer.querySelector('[data-search-show-all]');
            if (showAllBtn) {
                showAllBtn.addEventListener('click', () => {
                    currentPage = 1;
                    visibleCountOnPage = total;
                    renderSearchPageView();
                });
            }
            mainContainer.querySelectorAll('[data-search-page]').forEach(btn => {
                btn.addEventListener('click', () => {
                    if (btn.disabled) return;
                    currentPage = parseInt(btn.getAttribute('data-search-page'), 10) || 1;
                    visibleCountOnPage = pageSize;
                    renderSearchPageView();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            });
        }

        function executePageSearch(rawQuery) {
            const q = String(rawQuery || '').trim();
            activeQuery = q;
            currentPage = 1;
            visibleCountOnPage = pageSize;
            if (pageInput && pageInput.value !== q) pageInput.value = q;
            if (!q) return;
            document.title = `Search: ${q} | Max Timepieces`;

            mainContainer.innerHTML = '<div class="py-12 text-center font-sans text-sm text-[#525250]">Searching catalog for "' + escapeHtml(q) + '"...</div>';
            getSearchProducts().then(products => {
                activeRes = computeMatches(products, q);
                renderSearchPageView();
            });
        }

        if (pageForm) {
            pageForm.addEventListener('submit', function (e) {
                e.preventDefault();
                const val = pageInput ? pageInput.value.trim() : '';
                if (!val) return;
                const nextUrl = '/search/?q=' + encodeURIComponent(val);
                window.history.replaceState({}, '', nextUrl);
                executePageSearch(val);
            });
        }

        const params = new URLSearchParams(window.location.search);
        const initialQ = params.get('q') || params.get('s') || '';
        const initialPage = parseInt(params.get('page') || '1', 10);
        if (initialPage > 1) currentPage = initialPage;
        if (initialQ) {
            executePageSearch(initialQ);
        }
    })();

    // Escape key closes open menus and search modal
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeMobileMenu();
            closeSearch();
            if (collectionsDropdown) collectionsDropdown.classList.add('hidden');
        }
    });

    // 5. FAQ Accordion
    const faqItems = document.querySelectorAll('[data-faq-item]');
    faqItems.forEach(item => {
        const btn = item.querySelector('[data-faq-question]');
        const answer = item.querySelector('[data-faq-answer]');
        const icon = item.querySelector('[data-faq-icon]');

        if (btn && answer) {
            btn.addEventListener('click', () => {
                const isOpen = answer.classList.contains('is-open');
                faqItems.forEach(other => {
                    const a = other.querySelector('[data-faq-answer]');
                    const ic = other.querySelector('[data-faq-icon]');
                    if (a) a.classList.remove('is-open');
                    if (ic) ic.style.transform = '';
                });
                if (!isOpen) {
                    answer.classList.add('is-open');
                    if (icon) icon.style.transform = 'rotate(180deg)';
                }
            });
        }
    });

    // 6. Product Image Hover Zoom
    const mainImgContainer = document.querySelector('.cursor-crosshair');
    const mainImg = document.getElementById('main-product-image');
    if (mainImgContainer && mainImg) {
        mainImg.style.transition = 'transform 0.1s ease';
        mainImgContainer.addEventListener('mousemove', e => {
            const rect = mainImgContainer.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            mainImg.style.transformOrigin = `${x}% ${y}%`;
            mainImg.style.transform = 'scale(1.4)';
        });
        mainImgContainer.addEventListener('mouseleave', () => {
            mainImg.style.transformOrigin = 'center center';
            mainImg.style.transform = 'scale(1)';
        });
    }

    // 7. Thumbnail Gallery Switcher
    const thumbs = document.querySelectorAll('[data-thumb-img]');
    const mainProductImg = document.getElementById('main-product-image');
    if (thumbs.length && mainProductImg) {
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                mainProductImg.src = thumb.getAttribute('data-thumb-img');
                thumbs.forEach(t => t.classList.remove('ring-2', 'ring-[#7C5B16]'));
                thumb.classList.add('ring-2', 'ring-[#7C5B16]');
            });
        });
    }

    // 8. Scroll reveal observer
    const revealEls = document.querySelectorAll('.reveal-up');
    if (revealEls.length && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(el => obs.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('in-view'));
    }

    // 9. Stagger children reveal
    const staggerWrappers = document.querySelectorAll('.reveal-stagger');
    if (staggerWrappers.length && 'IntersectionObserver' in window) {
        const obs2 = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const children = entry.target.querySelectorAll('.stagger-child');
                    children.forEach((child, i) => {
                        setTimeout(() => child.classList.add('in-view'), i * 90);
                    });
                    obs2.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        staggerWrappers.forEach(el => obs2.observe(el));
    } else {
        document.querySelectorAll('.stagger-child').forEach(el => el.classList.add('in-view'));
    }

    // 10. Custom Watches Filter Tabs
    const filterTabs = document.querySelectorAll('[data-filter-tab]');
    const filterCards = document.querySelectorAll('[data-filter-card]');
    if (filterTabs.length && filterCards.length) {
        filterTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                filterTabs.forEach(t => t.classList.remove('active-tab'));
                tab.classList.add('active-tab');
                const filter = tab.dataset.filterTab;
                filterCards.forEach(card => {
                    const type = card.dataset.filterCard;
                    card.style.display = (filter === 'all' || type === filter) ? '' : 'none';
                });
            });
        });
    }

    // 11. Header scroll behaviour
    if (headerEl) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                headerEl.classList.add('scrolled');
            } else {
                headerEl.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    // 12. WhatsApp & Copy-Inquiry Conversion Tracking (Microsoft Clarity)
    document.addEventListener('click', (e) => {
        const a = e.target && e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
        if (a && typeof window.clarity === 'function') {
            window.clarity('event', 'whatsapp_click');
            window.clarity('set', 'wa_source', window.location.pathname);
        }
        const copyBtn = e.target && e.target.closest ? e.target.closest('[data-copy-inquiry]') : null;
        if (copyBtn) {
            const msg = copyBtn.getAttribute('data-copy-inquiry') || '';
            if (msg && navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(msg).then(() => {
                    const orig = copyBtn.textContent;
                    copyBtn.textContent = 'Copied! Paste in WhatsApp or Email';
                    setTimeout(() => { copyBtn.textContent = orig; }, 2600);
                }).catch(() => {});
            }
            if (typeof window.clarity === 'function') {
                window.clarity('event', 'copy_inquiry_click');
            }
        }
    });
});
