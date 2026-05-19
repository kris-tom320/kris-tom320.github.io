/* ============================================
   Aurora — light interactions
   nav hide / hero fade-up / cursor dot
   ============================================ */

(function () {
    'use strict';

    // ---- Nav: smart hide on scroll-down (still works on mobile when page becomes scrollable) ----
    const nav = document.getElementById('nav');
    let lastY = 0;
    let ticking = false;

    function onScroll() {
        const y = window.scrollY;
        if (y > 80 && y > lastY) nav.classList.add('nav-hidden');
        else nav.classList.remove('nav-hidden');
        lastY = y;
        ticking = false;
    }
    if (nav) {
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(onScroll);
                ticking = true;
            }
        }, { passive: true });
    }

    // ---- Hero + tiles fade-up entrance ----
    function playIntro() {
        document.querySelectorAll('.fade-up').forEach(el => {
            const delay = parseInt(el.dataset.delay || '0', 10);
            setTimeout(() => el.classList.add('in'), delay);
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', playIntro);
    } else {
        playIntro();
    }

    // ---- Mobile menu toggle ----
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
    }

    // ---- Cursor dot ----
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const dot = document.createElement('div');
        dot.className = 'cursor-dot';
        document.body.appendChild(dot);

        let dx = 0, dy = 0, tx = 0, ty = 0;
        document.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
        function step() {
            dx += (tx - dx) * 0.18;
            dy += (ty - dy) * 0.18;
            dot.style.transform = 'translate(' + dx + 'px, ' + dy + 'px) translate(-50%, -50%)';
            requestAnimationFrame(step);
        }
        step();

        document.querySelectorAll('a, button, .tile').forEach(el => {
            el.addEventListener('mouseenter', () => dot.classList.add('expand'));
            el.addEventListener('mouseleave', () => dot.classList.remove('expand'));
        });
    }
})();
