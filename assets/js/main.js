/**
 * Max Timepieces - Main Interactive Theme Script
 * Version 2.0.0 - Unified Header/Search/Collections/CRO
 */

document.addEventListener('DOMContentLoaded', function () {

    // 1. Mobile Menu Drawer
    const mobileMenuBtn        = document.querySelector('[data-mobile-menu-trigger]');
    const mobileDrawer         = document.querySelector('[data-mobile-drawer]');
    const mobileDrawerClose    = document.querySelector('[data-mobile-drawer-close]');
    const mobileDrawerBackdrop = document.querySelector('[data-mobile-drawer-backdrop]');

    function openMobileMenu() {
        if (mobileDrawer) mobileDrawer.classList.add('is-open');
        if (mobileDrawerBackdrop) mobileDrawerBackdrop.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
    function closeMobileMenu() {
        if (mobileDrawer) mobileDrawer.classList.remove('is-open');
        if (mobileDrawerBackdrop) mobileDrawerBackdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
    if (mobileDrawerClose) mobileDrawerClose.addEventListener('click', closeMobileMenu);
    if (mobileDrawerBackdrop) mobileDrawerBackdrop.addEventListener('click', closeMobileMenu);

    // 2. Collections 4-Column Mega Menu (Desktop)
    const collectionsContainer = document.querySelector('[data-collections-container]');
    const collectionsTrigger   = document.querySelector('[data-collections-trigger]');
    const collectionsDropdown  = document.querySelector('[data-collections-dropdown]');

    if (collectionsTrigger && collectionsDropdown) {
        let hideTimeout = null;

        function showMegaMenu() {
            if (hideTimeout) clearTimeout(hideTimeout);
            collectionsDropdown.classList.remove('hidden');
            const chevron = collectionsTrigger.querySelector('svg');
            if (chevron) chevron.style.transform = 'rotate(180deg)';
        }
        function hideMegaMenu() {
            hideTimeout = setTimeout(() => {
                collectionsDropdown.classList.add('hidden');
                const chevron = collectionsTrigger.querySelector('svg');
                if (chevron) chevron.style.transform = '';
            }, 180);
        }

        collectionsTrigger.addEventListener('click', e => {
            e.stopPropagation();
            collectionsDropdown.classList.contains('hidden') ? showMegaMenu() : hideMegaMenu();
        });

        if (collectionsContainer) {
            collectionsContainer.addEventListener('mouseenter', showMegaMenu);
            collectionsContainer.addEventListener('mouseleave', hideMegaMenu);
        }
        collectionsDropdown.addEventListener('mouseenter', showMegaMenu);
        collectionsDropdown.addEventListener('mouseleave', hideMegaMenu);

        document.addEventListener('click', e => {
            if (!collectionsDropdown.contains(e.target) && !collectionsTrigger.contains(e.target)) {
                collectionsDropdown.classList.add('hidden');
                const chevron = collectionsTrigger.querySelector('svg');
                if (chevron) chevron.style.transform = '';
            }
        });
    }

    // 3. Full-Screen Live Multi-Category Search + /search/?q=... Page Engine
    const searchTriggers = document.querySelectorAll('[data-search-trigger]');
    const searchModal    = document.querySelector('[data-search-modal]');
    const searchClose    = document.querySelector('[data-search-close]');
    const searchInput    = document.querySelector('[data-search-input]');

    const emptyState     = document.querySelector('[data-search-empty-state]');
    const noResultsState = document.querySelector('[data-search-no-results]');
    const colSection     = document.querySelector('[data-search-collections-section]');
    const colGrid        = document.querySelector('[data-search-collections-grid]');
    const prodSection    = document.querySelector('[data-search-products-section]');
    const prodGrid       = document.querySelector('[data-search-products-grid]');
    const prodCount      = document.querySelector('[data-search-products-count]');
    const refineLink     = document.querySelector('[data-search-refine-link]');
    const moreText       = document.querySelector('[data-search-more-text]');
    const postsSection   = document.querySelector('[data-search-posts-section]');
    const postsGrid      = document.querySelector('[data-search-posts-grid]');

    const placeholderImg = '/assets/images/placeholder.webp';

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // Exact active post-consolidation counts with clean local unwatermarked WebP thumbnails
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
        return fetch('/assets/data/search_index.json')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    cachedProducts = data;
                } else if (data && typeof data === 'object') {
                    cachedProducts = Object.values(data);
                } else {
                    cachedProducts = [];
                }
                return cachedProducts;
            })
            .catch(() => {
                cachedProducts = [];
                return cachedProducts;
            });
    }

    function computeMatches(products, query) {
        const q = String(query || '').toLowerCase().trim();
        const tokens = q.split(/\s+/).filter(Boolean);
        if (!tokens.length) {
            return { collections: [], products: [], posts: [], total_count: 0 };
        }

        const matchedCols = brandCollections.filter(c => {
            const target = (c.name + ' ' + c.slug).toLowerCase();
            return tokens.some(token => target.includes(token));
        });

        const allMatched = [];
        for (let i = 0; i < products.length; i++) {
            const p = products[i];
            const target = ((p.name || '') + ' ' + (p.brand || '') + ' ' + (p.slug || '')).toLowerCase();
            if (tokens.every(token => target.includes(token))) {
                allMatched.push({
                    title: p.name,
                    brand: p.brand || 'ROLEX',
                    slug:  p.slug,
                    price: p.price || '$900',
                    image: (p.images && p.images[0]) ? p.images[0] : placeholderImg,
                    url:   '/products/' + p.slug + '/'
                });
            }
        }

        const matchedPosts = staticGuides.filter(g => {
            return tokens.some(token => g.title.toLowerCase().includes(token));
        });

        return {
            collections: matchedCols,
            products:    allMatched,
            posts:       matchedPosts,
            total_count: allMatched.length
        };
    }

    function openSearch() {
        if (!searchModal) return;
        searchModal.classList.remove('hidden');
        searchModal.classList.add('is-open');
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
        document.body.style.overflow = '';
    }

    function resetSearchUI() {
        if (emptyState) emptyState.classList.remove('hidden');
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
        const products    = data.products || [];
        const posts       = data.posts || [];
        const totalCount  = data.total_count || products.length;

        if (collections.length === 0 && products.length === 0 && posts.length === 0) {
            if (emptyState) emptyState.classList.add('hidden');
            if (colSection) colSection.classList.add('hidden');
            if (prodSection) prodSection.classList.add('hidden');
            if (postsSection) postsSection.classList.add('hidden');
            if (noResultsState) {
                noResultsState.innerHTML = '<p class="text-base text-[#14181A] font-semibold mb-2">No direct model matches found.</p><p class="text-xs text-[#525250]">Try checking spelling or search by brand name like "Rolex", "Patek", or "Submariner".</p>';
                noResultsState.classList.remove('hidden');
            }
            return;
        }

        if (emptyState) emptyState.classList.add('hidden');
        if (noResultsState) noResultsState.classList.add('hidden');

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

            const moreCount = Math.max(0, totalCount - 8);
            if (refineLink && moreText) {
                refineLink.href = '/search/?q=' + encodeURIComponent(query);
                moreText.textContent = moreCount > 0 ? `+${moreCount} more - view all results` : 'View all matching results';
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

    document.addEventListener('click', function (e) {
        const quickBtn = e.target.closest('[data-search-quick]');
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
            }, 180);
        });
        searchInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const q = this.value.trim();
                if (q.length >= 2) {
                    window.location.href = '/search/?q=' + encodeURIComponent(q);
                }
            }
        });
    }

    // 4. Dedicated /search/?q=... Results Page Renderer
    (function initDedicatedSearchPage() {
        if (!window.location.pathname.startsWith('/search')) return;
        const pageForm = document.querySelector('form[action*="/search"], main ~ form, section form input[name="q"]')?.closest('form');
        const pageInput = document.querySelector('section input[name="q"], input[name="q"]');
        const mainContainer = document.querySelector('main .container-site') || document.querySelector('main');
        if (!mainContainer) return;

        function executePageSearch(rawQuery) {
            const q = String(rawQuery || '').trim();
            if (pageInput && pageInput.value !== q) pageInput.value = q;
            if (!q) return;

            mainContainer.innerHTML = '<div class="py-12 text-center font-sans text-sm text-[#525250]">Searching catalog for "' + escapeHtml(q) + '"...</div>';
            getSearchProducts().then(products => {
                const res = computeMatches(products, q);
                const total = res.total_count;
                if (total === 0 && res.collections.length === 0 && res.posts.length === 0) {
                    mainContainer.innerHTML = `
                        <div class="text-center py-20 bg-white border border-[#E4DFD1] p-10 max-w-xl mx-auto shadow-sm">
                            <h1 class="font-display text-3xl font-bold text-[#14181A] mb-3">No matches for "${escapeHtml(q)}"</h1>
                            <p class="font-sans text-sm text-[#525250] mb-6">Try searching by brand (Rolex, Omega, Cartier, Patek) or reference number (126610LN, 116500LN, 15500).</p>
                            <div class="flex flex-wrap justify-center gap-3">
                                <a href="/collections/" class="inline-flex items-center px-6 py-3 min-h-[44px] bg-[#0F5132] text-white font-sans text-xs font-bold uppercase tracking-widest">Browse Collections</a>
                                <a href="https://wa.me/15716614938?text=${encodeURIComponent('Hi Max Timepieces [SEARCH], can you source ' + q + '?')}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-6 py-3 min-h-[44px] border border-[#7C5B16] text-[#7C5B16] font-sans text-xs font-bold uppercase tracking-widest">Ask Concierge to Source</a>
                            </div>
                        </div>`;
                    return;
                }

                let html = `
                    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#E4DFD1]">
                        <div>
                            <p class="font-sans text-[11px] font-bold tracking-[0.2em] text-[#7C5B16] uppercase mb-1">Catalog Search</p>
                            <h1 class="font-display text-3xl sm:text-4xl font-bold text-[#14181A]">Results for "${escapeHtml(q)}"</h1>
                        </div>
                        <p class="font-sans text-sm font-semibold text-[#525250]">${total} timepiece${total === 1 ? '' : 's'} found</p>
                    </div>`;

                if (res.collections.length > 0) {
                    html += `<div class="mb-10"><h2 class="font-sans text-xs font-bold tracking-[0.18em] text-[#525250] uppercase mb-4">Matching Collections</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">` +
                        res.collections.map(c => `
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

                if (res.products.length > 0) {
                    const shown = res.products.slice(0, 60);
                    html += `<div class="mb-10"><h2 class="font-sans text-xs font-bold tracking-[0.18em] text-[#525250] uppercase mb-4">Timepieces (${total})</h2><div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">` +
                        shown.map(p => `
                            <a href="${escapeHtml(p.url)}" class="group bg-white border border-[#E4DFD1] hover:border-[#0F5132] block transition-all">
                                <div class="aspect-square overflow-hidden bg-[#FBF9F3]">
                                    <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" width="400" height="400" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onerror="this.src='${placeholderImg}'">
                                </div>
                                <div class="p-3 sm:p-4">
                                    <p class="font-sans text-[10px] font-bold text-[#525250] uppercase tracking-wider mb-1">${escapeHtml(p.brand)}</p>
                                    <p class="font-display text-sm font-bold text-[#14181A] group-hover:text-[#0F5132] line-clamp-2 mb-2 min-h-[36px]">${escapeHtml(p.title)}</p>
                                    <p class="font-sans text-xs font-bold text-[#7C5B16]">${escapeHtml(p.price)}</p>
                                </div>
                            </a>`).join('') + `</div></div>`;
                }

                if (res.posts.length > 0) {
                    html += `<div><h2 class="font-sans text-xs font-bold tracking-[0.18em] text-[#525250] uppercase mb-4">Related Guides</h2><div class="grid grid-cols-1 md:grid-cols-2 gap-4">` +
                        res.posts.map(g => `
                            <a href="${escapeHtml(g.url)}" class="bg-white border border-[#E4DFD1] hover:border-[#0F5132] p-4 flex items-center justify-between gap-4 transition-colors">
                                <div>
                                    <p class="font-sans text-sm font-bold text-[#14181A]">${escapeHtml(g.title)}</p>
                                    <p class="font-sans text-xs text-[#525250] mt-1">${escapeHtml(g.date)}</p>
                                </div>
                                <span class="text-[#525250] font-bold">&rarr;</span>
                            </a>`).join('') + `</div></div>`;
                }

                mainContainer.innerHTML = html;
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
        const btn    = item.querySelector('[data-faq-question]');
        const answer = item.querySelector('[data-faq-answer]');
        const icon   = item.querySelector('[data-faq-icon]');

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
    const filterTabs  = document.querySelectorAll('[data-filter-tab]');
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
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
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
