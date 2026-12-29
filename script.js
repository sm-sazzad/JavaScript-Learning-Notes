const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const mainHeader = document.querySelector('.main-header');

// ===================================================
// 1. THEME TOGGLE (Premium Switch — Light / Dark Mode)
// ===================================================
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(targetTheme);
        localStorage.setItem('theme', targetTheme);
    });
}

function applyTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    if (!themeToggleBtn) return;

    const isDark = theme === 'dark';
    themeToggleBtn.setAttribute('aria-checked', String(isDark));
    themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

// Keep CSS --header-height synced with actual sticky header height
function syncHeaderHeight() {
    if (!mainHeader) return;
    const height = Math.ceil(mainHeader.getBoundingClientRect().height);
    htmlElement.style.setProperty('--header-height', `${height}px`);
}
syncHeaderHeight();
window.addEventListener('resize', syncHeaderHeight);

// ===================================================
// 2. AUTO SYNTAX HIGHLIGHTING (Zero-dependency, Offline-safe)
// ===================================================
const JS_KEYWORDS = new Set([
    'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
    'default', 'delete', 'do', 'else', 'export', 'extends', 'false', 'finally',
    'for', 'from', 'function', 'if', 'import', 'in', 'instanceof', 'let', 'new',
    'null', 'of', 'return', 'static', 'super', 'switch', 'this', 'throw', 'true',
    'try', 'typeof', 'undefined', 'var', 'void', 'while', 'yield', 'Infinity', 'NaN'
]);

const JS_BUILTINS = new Set([
    'console', 'document', 'window', 'Math', 'Object', 'Array', 'String',
    'Number', 'Boolean', 'JSON', 'Promise', 'Error', 'Date', 'Map', 'Set',
    'localStorage', 'sessionStorage', 'setTimeout', 'setInterval',
    'clearTimeout', 'clearInterval', 'fetch', 'structuredClone', 'parseInt',
    'parseFloat', 'isNaN'
]);

function escapeHtml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function highlightJS(code) {
    // Ordered regex matches comments, strings/template literals, numbers, identifiers
    const tokenRegex = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\[\s\S]|[^\\`])*`|"(?:\\[\s\S]|[^\\"\n])*"|'(?:\\[\s\S]|[^\\'\n])*'|\b(?:0x[\da-fA-F]+|\d+(?:\.\d+)?n?)\b|\b[A-Za-z_$][\w$]*\b)/g;

    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
        const token = match[0];
        const idx = match.index;

        // Append plain code text between tokens
        result += escapeHtml(code.slice(lastIndex, idx));

        if (token.startsWith('//') || token.startsWith('/*')) {
            result += `<span class="cmt">${escapeHtml(token)}</span>`;
        } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
            result += `<span class="str">${escapeHtml(token)}</span>`;
        } else if (/^\d/.test(token)) {
            result += `<span class="num">${escapeHtml(token)}</span>`;
        } else if (JS_KEYWORDS.has(token)) {
            result += `<span class="kw">${escapeHtml(token)}</span>`;
        } else if (JS_BUILTINS.has(token)) {
            result += `<span class="obj">${escapeHtml(token)}</span>`;
        } else {
            // Look ahead for '(' to highlight function names
            const nextChar = code.slice(idx + token.length).match(/^\s*\(/);
            if (nextChar) {
                result += `<span class="func">${escapeHtml(token)}</span>`;
            } else {
                result += escapeHtml(token);
            }
        }

        lastIndex = tokenRegex.lastIndex;
    }

    result += escapeHtml(code.slice(lastIndex));
    return result;
}

function highlightHTML(code) {
    // Highlight HTML comments, tags (name + attributes + values), keeping text nodes clean
    const htmlTokenRegex = /(<!--[\s\S]*?-->|<\/?[a-zA-Z][\w-]*(?:\s+[\w:-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>)/g;
    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = htmlTokenRegex.exec(code)) !== null) {
        const token = match[0];
        result += escapeHtml(code.slice(lastIndex, match.index));

        if (token.startsWith('<!--')) {
            result += `<span class="cmt">${escapeHtml(token)}</span>`;
        } else {
            const tagMatch = token.match(/^(<\/?)([a-zA-Z][\w-]*)([\s\S]*?)(\/?>)$/);
            if (!tagMatch) {
                result += escapeHtml(token);
            } else {
                const [, open, tagName, attrs, close] = tagMatch;
                const coloredAttrs = attrs.replace(
                    /(\s+)([\w:-]+)(?:(\s*=\s*)("[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g,
                    (_, space, name, eq, val) => {
                        if (val !== undefined) {
                            return `${space}<span class="obj">${escapeHtml(name)}</span>${escapeHtml(eq)}<span class="str">${escapeHtml(val)}</span>`;
                        }
                        return `${space}<span class="obj">${escapeHtml(name)}</span>`;
                    }
                );
                result += `${escapeHtml(open)}<span class="kw">${escapeHtml(tagName)}</span>${coloredAttrs}${escapeHtml(close)}`;
            }
        }
        lastIndex = htmlTokenRegex.lastIndex;
    }

    result += escapeHtml(code.slice(lastIndex));
    return result;
}

function initSyntaxHighlighting() {
    const codeBlocks = document.querySelectorAll('pre code');
    codeBlocks.forEach((codeEl) => {
        const raw = codeEl.textContent;
        if (codeEl.classList.contains('language-html')) {
            codeEl.innerHTML = highlightHTML(raw);
        } else {
            codeEl.innerHTML = highlightJS(raw);
        }
    });
}

// ===================================================
// 3. COPY CODE BUTTON (Pinned inside .code-wrapper)
// ===================================================
function initCopyButtons() {
    const codeBlocks = document.querySelectorAll('.code-block');
    codeBlocks.forEach((block) => {
        const codeEl = block.querySelector('code');
        if (!codeEl || block.parentElement.classList.contains('code-wrapper')) return;

        const wrapper = document.createElement('div');
        wrapper.className = 'code-wrapper';
        block.parentNode.insertBefore(wrapper, block);
        wrapper.appendChild(block);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'copy-btn';
        btn.textContent = 'Copy';
        btn.setAttribute('aria-label', 'Copy code to clipboard');

        let resetTimer;
        btn.addEventListener('click', async () => {
            const text = codeEl.textContent.trimEnd();
            const ok = await copyText(text);
            if (!ok) return;

            btn.textContent = 'Copied! ✓';
            btn.classList.add('copied');
            btn.setAttribute('aria-label', 'Code copied');
            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
                btn.textContent = 'Copy';
                btn.classList.remove('copied');
                btn.setAttribute('aria-label', 'Copy code to clipboard');
            }, 1800);
        });

        wrapper.appendChild(btn);
    });
}

async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
            // Fall through to legacy fallback for local file:// contexts
        }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let success = false;
    try {
        success = document.execCommand('copy');
    } catch {
        success = false;
    }
    document.body.removeChild(ta);
    return success;
}

// ===================================================
// 4. EXPAND / COLLAPSE ALL ACCORDION TOOLBARS
// ===================================================
function initAccordionToolbars() {
    const containers = document.querySelectorAll('.accordion-container, .main-accordion-body');
    containers.forEach((container) => {
        const items = Array.from(container.children).filter((el) => el.matches('details.accordion-item'));
        if (items.length < 2) return;

        const toolbar = document.createElement('div');
        toolbar.className = 'accordion-toolbar';

        const expandBtn = document.createElement('button');
        expandBtn.type = 'button';
        expandBtn.className = 'toolbar-btn';
        expandBtn.textContent = 'Expand All';
        expandBtn.addEventListener('click', () => {
            items.forEach((item) => {
                if (!item.classList.contains('is-filtered-out')) {
                    item.open = true;
                }
            });
        });

        const collapseBtn = document.createElement('button');
        collapseBtn.type = 'button';
        collapseBtn.className = 'toolbar-btn';
        collapseBtn.textContent = 'Collapse All';
        collapseBtn.addEventListener('click', () => {
            items.forEach((item) => {
                if (!item.classList.contains('is-filtered-out')) {
                    item.open = false;
                }
            });
        });

        toolbar.append(expandBtn, collapseBtn);
        container.prepend(toolbar);
    });
}

// ===================================================
// 5. STICKY TABLE OF CONTENTS & SCROLL SPY
// ===================================================
const tocSidebar = document.getElementById('toc-sidebar');
const tocNav = document.getElementById('toc-nav');
const tocToggleBtn = document.getElementById('toc-toggle');
const tocCloseBtn = document.getElementById('toc-close');
const tocBackdrop = document.getElementById('toc-backdrop');

function openTocDrawer() {
    if (!tocSidebar || !tocBackdrop) return;
    tocSidebar.classList.add('open');
    tocBackdrop.hidden = false;
    if (tocToggleBtn) tocToggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
}

function closeTocDrawer() {
    if (!tocSidebar || !tocBackdrop) return;
    tocSidebar.classList.remove('open');
    tocBackdrop.hidden = true;
    if (tocToggleBtn) tocToggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

function initTableOfContents() {
    if (!tocNav) return;

    const categoryHeadings = Array.from(document.querySelectorAll('main .category-title'));
    const tocTargets = [];
    const linkById = new Map();

    // Assign IDs to categories and build top-level links + sub-links for topics & ES6 groups
    categoryHeadings.forEach((heading, idx) => {
        if (!heading.id) {
            heading.id = `category-${idx + 1}`;
        }
        const label = heading.textContent.replace(/\s+/g, ' ').trim();
        const link = document.createElement('a');
        link.href = `#${heading.id}`;
        link.className = 'toc-link';
        link.textContent = label;
        link.addEventListener('click', () => {
            if (window.innerWidth <= 1024) closeTocDrawer();
        });
        tocNav.appendChild(link);
        tocTargets.push(heading);
        linkById.set(heading.id, link);

        // Collect topic cards and any sibling practice accordions following this heading until next category
        const subItems = [];
        const parentSection = heading.closest('section.daily-entry');
        if (parentSection) {
            let secCursor = parentSection.nextElementSibling;
            while (secCursor && secCursor.matches('section.daily-entry') && !secCursor.querySelector('.category-title')) {
                const mainAcc = secCursor.querySelector('.main-problem-accordion');
                if (mainAcc) {
                    if (!mainAcc.id) {
                        mainAcc.id = `practice-group-${idx + 1}-${subItems.length + 1}`;
                    }
                    const summaryTitle = mainAcc.querySelector('.main-accordion-header span');
                    if (summaryTitle) {
                        subItems.push({
                            id: mainAcc.id,
                            text: summaryTitle.textContent.trim(),
                            openTarget: mainAcc
                        });
                    }
                }
                secCursor = secCursor.nextElementSibling;
            }
        } else {
            let cursor = heading.nextElementSibling;
            while (cursor && !cursor.classList.contains('category-title')) {
                if (cursor.matches('article.topic-section')) {
                    const subHeading = cursor.querySelector('h2');
                    if (subHeading) {
                        if (!cursor.id) {
                            cursor.id = `topic-${idx + 1}-${subItems.length + 1}`;
                        }
                        subItems.push({ id: cursor.id, text: subHeading.textContent.trim() });
                    }
                } else if (cursor.matches('section.daily-entry')) {
                    if (cursor.querySelector('.category-title')) break;
                    const mainAcc = cursor.querySelector('.main-problem-accordion');
                    if (mainAcc) {
                        if (!mainAcc.id) {
                            mainAcc.id = `practice-group-${idx + 1}-${subItems.length + 1}`;
                        }
                        const summaryTitle = mainAcc.querySelector('.main-accordion-header span');
                        if (summaryTitle) {
                            subItems.push({
                                id: mainAcc.id,
                                text: summaryTitle.textContent.trim(),
                                openTarget: mainAcc
                            });
                        }
                    }
                }
                cursor = cursor.nextElementSibling;
            }
        }

        if (subItems.length > 0) {
            const subList = document.createElement('div');
            subList.className = 'toc-sublist';
            subItems.forEach((item) => {
                const subLink = document.createElement('a');
                subLink.href = `#${item.id}`;
                subLink.className = 'toc-sublink';
                subLink.textContent = item.text;
                subLink.addEventListener('click', () => {
                    if (item.openTarget) item.openTarget.open = true;
                    if (window.innerWidth <= 1024) closeTocDrawer();
                });
                subList.appendChild(subLink);
            });
            tocNav.appendChild(subList);
        }
    });

    // Scroll spy: highlight the last visible category heading at or above the header line
    function setActiveLink(id) {
        linkById.forEach((el, key) => {
            el.classList.toggle('active', key === id);
        });
    }

    function updateActiveTocOnScroll() {
        if (tocTargets.length === 0) return;
        const headerOffset = (parseInt(getComputedStyle(htmlElement).getPropertyValue('--header-height'), 10) || 96) + 36;
        let currentId = tocTargets[0].id;

        for (let i = 0; i < tocTargets.length; i++) {
            const target = tocTargets[i];
            if (target.classList.contains('is-filtered-out')) continue;
            if (target.getBoundingClientRect().top <= headerOffset) {
                currentId = target.id;
            } else {
                break;
            }
        }
        setActiveLink(currentId);
    }

    if (tocTargets.length > 0) {
        let ticking = false;
        const onScrollSpy = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                updateActiveTocOnScroll();
                ticking = false;
            });
        };
        window.addEventListener('scroll', onScrollSpy, { passive: true });
        window.addEventListener('resize', onScrollSpy);
        updateActiveTocOnScroll();
    }

    if (tocToggleBtn) {
        tocToggleBtn.addEventListener('click', () => {
            if (tocSidebar && tocSidebar.classList.contains('open')) {
                closeTocDrawer();
            } else {
                openTocDrawer();
            }
        });
    }
    if (tocCloseBtn) tocCloseBtn.addEventListener('click', closeTocDrawer);
    if (tocBackdrop) tocBackdrop.addEventListener('click', closeTocDrawer);
}

// ===================================================
// 6. LIVE SEARCH & FILTER
// ===================================================
const searchInput = document.getElementById('search-input');
const searchClearBtn = document.getElementById('search-clear');
const searchStatus = document.getElementById('search-status');
const noResults = document.getElementById('no-results');
const noResultsClearBtn = document.getElementById('no-results-clear');

function initSearch() {
    if (!searchInput) return;

    const topicCards = Array.from(document.querySelectorAll('article.topic-section')).map((el) => ({
        el,
        text: el.textContent.toLowerCase()
    }));

    const accordionItems = Array.from(document.querySelectorAll('details.accordion-item')).map((el) => ({
        el,
        text: el.textContent.toLowerCase()
    }));

    const mainAccordions = Array.from(document.querySelectorAll('details.main-problem-accordion'));
    const dailyEntries = Array.from(document.querySelectorAll('section.daily-entry'));
    const categoryHeadings = Array.from(document.querySelectorAll('main > .category-title'));
    const allDetails = Array.from(document.querySelectorAll('main details'));

    let savedOpenStates = null;

    function runFilter() {
        const query = searchInput.value.trim().toLowerCase();
        const isSearching = query.length > 0;

        if (searchClearBtn) {
            searchClearBtn.hidden = !isSearching;
        }

        if (!isSearching) {
            topicCards.forEach(({ el }) => el.classList.remove('is-filtered-out'));
            accordionItems.forEach(({ el }) => el.classList.remove('is-filtered-out'));
            mainAccordions.forEach((el) => el.classList.remove('is-filtered-out'));
            dailyEntries.forEach((el) => el.classList.remove('is-filtered-out'));
            categoryHeadings.forEach((el) => el.classList.remove('is-filtered-out'));
            document.querySelectorAll('.accordion-toolbar').forEach((el) => el.classList.remove('is-filtered-out'));

            if (savedOpenStates) {
                allDetails.forEach((d) => {
                    if (savedOpenStates.has(d)) d.open = savedOpenStates.get(d);
                });
                savedOpenStates = null;
            }

            if (searchStatus) searchStatus.hidden = true;
            if (noResults) noResults.hidden = true;
            return;
        }

        if (!savedOpenStates) {
            savedOpenStates = new Map();
            allDetails.forEach((d) => savedOpenStates.set(d, d.open));
        }

        let matchCount = 0;

        topicCards.forEach(({ el, text }) => {
            const matched = text.includes(query);
            el.classList.toggle('is-filtered-out', !matched);
            if (matched) matchCount++;
        });

        accordionItems.forEach(({ el, text }) => {
            const matched = text.includes(query);
            el.classList.toggle('is-filtered-out', !matched);
            if (matched) {
                el.open = true;
                matchCount++;
            }
        });

        mainAccordions.forEach((mainDet) => {
            const hasMatch = Boolean(mainDet.querySelector('details.accordion-item:not(.is-filtered-out)'));
            mainDet.classList.toggle('is-filtered-out', !hasMatch);
            if (hasMatch) mainDet.open = true;
        });

        document.querySelectorAll('.accordion-toolbar').forEach((toolbar) => {
            const parent = toolbar.parentElement;
            const visibleItems = parent.querySelectorAll(':scope > details.accordion-item:not(.is-filtered-out)').length;
            toolbar.classList.toggle('is-filtered-out', visibleItems < 2);
        });

        dailyEntries.forEach((sec) => {
            const hasMatch = Boolean(
                sec.querySelector('details.accordion-item:not(.is-filtered-out)') ||
                sec.querySelector('details.main-problem-accordion:not(.is-filtered-out)')
            );
            sec.classList.toggle('is-filtered-out', !hasMatch);
        });

        categoryHeadings.forEach((heading) => {
            let cursor = heading.nextElementSibling;
            let hasVisibleItem = false;
            while (cursor && !cursor.classList.contains('category-title')) {
                if (cursor.matches('article.topic-section:not(.is-filtered-out)')) {
                    hasVisibleItem = true;
                    break;
                }
                if (cursor.matches('section.daily-entry')) {
                    if (cursor.querySelector('.category-title')) break;
                    if (!cursor.classList.contains('is-filtered-out')) {
                        hasVisibleItem = true;
                        break;
                    }
                }
                cursor = cursor.nextElementSibling;
            }
            heading.classList.toggle('is-filtered-out', !hasVisibleItem);
        });

        if (searchStatus) {
            searchStatus.hidden = false;
            searchStatus.textContent = matchCount === 1
                ? `Showing 1 match for "${searchInput.value.trim()}"`
                : `Showing ${matchCount} matches for "${searchInput.value.trim()}"`;
        }
        if (noResults) {
            noResults.hidden = matchCount > 0;
        }
    }

    function clearSearch() {
        searchInput.value = '';
        runFilter();
        searchInput.focus();
    }

    searchInput.addEventListener('input', runFilter);
    if (searchClearBtn) searchClearBtn.addEventListener('click', clearSearch);
    if (noResultsClearBtn) noResultsClearBtn.addEventListener('click', clearSearch);

    document.addEventListener('keydown', (e) => {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || Boolean(document.activeElement && document.activeElement.isContentEditable);

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        } else if (e.key === '/' && !isTyping) {
            e.preventDefault();
            searchInput.focus();
        } else if (e.key === 'Escape') {
            if (tocSidebar && tocSidebar.classList.contains('open')) {
                closeTocDrawer();
            } else if (document.activeElement === searchInput && searchInput.value.length > 0) {
                clearSearch();
            }
        }
    });
}

// ===================================================
// 7. BACK TO TOP BUTTON
// ===================================================
const backToTopBtn = document.getElementById('back-to-top');

function initBackToTop() {
    if (!backToTopBtn) return;

    function updateVisibility() {
        backToTopBtn.hidden = window.scrollY < 400;
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    updateVisibility();
}

// Initialize all enhancements
initSyntaxHighlighting();
initCopyButtons();
initAccordionToolbars();
initTableOfContents();
initSearch();
initBackToTop();
