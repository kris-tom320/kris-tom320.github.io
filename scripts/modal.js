/* ============================================
   Detail (FLIP) — open a tile into full-screen
   Reads tileDetails from window.AuroraI18n
   ============================================ */

(function () {
    'use strict';

    const detail = document.getElementById('detail');
    const cloneEl = document.getElementById('detailClone');
    const contentEl = document.getElementById('detailContent');
    const closeBtn = document.getElementById('detailClose');
    if (!detail || !cloneEl || !contentEl || !closeBtn) return;

    let currentId = null;
    let sourceTile = null;
    let lastFocused = null;
    let isAnimating = false;

    function getLang() {
        if (window.AuroraI18n && typeof window.AuroraI18n.getCurrentLang === 'function') {
            return window.AuroraI18n.getCurrentLang();
        }
        return document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
    }

    function getDetailData(lang, id) {
        const root = window.AuroraI18n && window.AuroraI18n.tileDetails;
        if (!root || !root[lang] || !root[lang][id]) return null;
        return root[lang][id];
    }

    function getDict(lang) {
        return (window.AuroraI18n && window.AuroraI18n.translations[lang]) || {};
    }

    function findTile(id) {
        return document.querySelector('[data-tile-id="' + id + '"]');
    }

    function el(tag, cls, text) {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text != null) node.textContent = text;
        return node;
    }

    function buildContent(data, dict) {
        const inner = el('div', 'detail-inner');

        if (data.eyebrow) inner.appendChild(el('p', 'detail-eyebrow', data.eyebrow));
        if (data.title) inner.appendChild(el('h2', 'detail-title', data.title));
        if (data.subtitle) inner.appendChild(el('p', 'detail-desc', data.subtitle));

        if (data.tags && data.tags.length) {
            const tags = el('div', 'detail-tags');
            data.tags.forEach(t => {
                const span = el('span', 'detail-tag', t);
                tags.appendChild(span);
            });
            inner.appendChild(tags);
        }

        if (data.metrics && data.metrics.length) {
            const sec = el('div', 'detail-section');
            sec.appendChild(el('p', 'detail-section-label', dict['detail.metrics'] || 'Key Numbers'));
            const grid = el('div', 'detail-metrics');
            data.metrics.forEach(m => {
                const card = el('div', 'detail-metric');
                card.appendChild(el('div', 'detail-metric-value', m.value));
                card.appendChild(el('div', 'detail-metric-label', m.label));
                grid.appendChild(card);
            });
            sec.appendChild(grid);
            inner.appendChild(sec);
        }

        if (data.bullets && data.bullets.length) {
            const sec = el('div', 'detail-section');
            sec.appendChild(el('p', 'detail-section-label', dict['detail.highlights'] || 'Highlights'));
            const ul = el('ul', 'detail-list');
            data.bullets.forEach(b => {
                const li = document.createElement('li');
                if (b && typeof b === 'object' && b.title) {
                    const strong = el('strong', null, b.title + ' ');
                    li.appendChild(strong);
                    li.appendChild(document.createTextNode(b.text || ''));
                } else {
                    li.textContent = b;
                }
                ul.appendChild(li);
            });
            sec.appendChild(ul);
            inner.appendChild(sec);
        }

        if (data.ctas && data.ctas.length) {
            const row = el('div', 'detail-cta-row');
            data.ctas.forEach((c, i) => {
                const a = document.createElement('a');
                a.href = c.href || '#';
                a.className = 'detail-cta' + (i > 0 ? ' detail-cta-ghost' : '');
                a.textContent = c.label;
                row.appendChild(a);
            });
            inner.appendChild(row);
        }

        return inner;
    }

    function render(id) {
        const lang = getLang();
        const data = getDetailData(lang, id);
        const dict = getDict(lang);
        if (!data) return;
        contentEl.innerHTML = '';
        contentEl.appendChild(buildContent(data, dict));
    }

    function setCloneStyle(rect, opts) {
        opts = opts || {};
        cloneEl.style.top = rect.top + 'px';
        cloneEl.style.left = rect.left + 'px';
        cloneEl.style.width = rect.width + 'px';
        cloneEl.style.height = rect.height + 'px';
        if (opts.borderRadius != null) {
            cloneEl.style.borderRadius = opts.borderRadius;
        }
    }

    function getTileBgComputed(tile) {
        const bg = tile.querySelector('.tile-bg');
        if (!bg) return '';
        const cs = window.getComputedStyle(bg);
        return cs.backgroundImage || cs.background || '';
    }

    function paintClone(tile) {
        cloneEl.innerHTML = '';
        const bgLayer = document.createElement('div');
        bgLayer.className = 'detail-clone-bg';
        bgLayer.style.background = getTileBgComputed(tile);
        const tint = document.createElement('div');
        tint.className = 'detail-clone-tint';
        cloneEl.appendChild(bgLayer);
        cloneEl.appendChild(tint);
    }

    function open(id) {
        if (isAnimating) return;
        const tile = findTile(id);
        if (!tile) return;

        currentId = id;
        sourceTile = tile;
        lastFocused = document.activeElement;
        isAnimating = true;

        const rect = tile.getBoundingClientRect();
        paintClone(tile);
        setCloneStyle(rect, { borderRadius: getComputedStyle(tile).borderRadius });

        detail.classList.add('opening');
        detail.setAttribute('aria-hidden', 'false');
        document.body.classList.add('detail-open');
        tile.classList.add('is-source');

        // Force reflow before transitioning to target
        cloneEl.offsetHeight;

        requestAnimationFrame(() => {
            cloneEl.style.top = '0px';
            cloneEl.style.left = '0px';
            cloneEl.style.width = '100vw';
            cloneEl.style.height = '100vh';
            cloneEl.style.borderRadius = '0px';
        });

        const onEnd = (e) => {
            if (e.target !== cloneEl || (e.propertyName !== 'width' && e.propertyName !== 'height')) return;
            cloneEl.removeEventListener('transitionend', onEnd);
            detail.classList.remove('opening');
            detail.classList.add('open');
            render(id);
            isAnimating = false;
            requestAnimationFrame(() => closeBtn.focus());
        };
        cloneEl.addEventListener('transitionend', onEnd);
    }

    function close() {
        if (isAnimating || !currentId) return;
        const tile = sourceTile || findTile(currentId);
        if (!tile) return;

        isAnimating = true;
        detail.classList.remove('open');
        detail.classList.add('closing');

        // Wait for content fade-out before shrinking
        setTimeout(() => {
            const rect = tile.getBoundingClientRect();
            cloneEl.style.top = rect.top + 'px';
            cloneEl.style.left = rect.left + 'px';
            cloneEl.style.width = rect.width + 'px';
            cloneEl.style.height = rect.height + 'px';
            cloneEl.style.borderRadius = getComputedStyle(tile).borderRadius;
        }, 60);

        const onEnd = (e) => {
            if (e.target !== cloneEl || (e.propertyName !== 'width' && e.propertyName !== 'height')) return;
            cloneEl.removeEventListener('transitionend', onEnd);
            detail.classList.remove('closing');
            detail.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('detail-open');
            tile.classList.remove('is-source');
            cloneEl.innerHTML = '';
            cloneEl.removeAttribute('style');
            contentEl.innerHTML = '';
            isAnimating = false;
            currentId = null;
            sourceTile = null;
            if (lastFocused && typeof lastFocused.focus === 'function') {
                lastFocused.focus();
            }
        };
        cloneEl.addEventListener('transitionend', onEnd);
    }

    // Tile click triggers
    document.querySelectorAll('[data-tile-id]').forEach(tile => {
        tile.addEventListener('click', () => open(tile.dataset.tileId));
    });

    // Nav anchor triggers
    document.querySelectorAll('[data-tile-trigger]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            open(link.dataset.tileTrigger);
        });
    });

    // Close paths
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && (detail.classList.contains('open') || detail.classList.contains('opening'))) {
            close();
        }
    });

    // Re-render on language change while open
    window.addEventListener('langchange', () => {
        if (currentId && detail.classList.contains('open')) render(currentId);
    });

    // Recompute on viewport resize while expanding (rare, but safe)
    window.addEventListener('resize', () => {
        if (detail.classList.contains('open')) {
            cloneEl.style.width = '100vw';
            cloneEl.style.height = '100vh';
        }
    });

})();
