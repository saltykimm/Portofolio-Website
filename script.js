const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    const syncAria = () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    };
    syncAria();

    themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
        syncAria();
    });
}

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

const filterButtons = document.querySelectorAll('.filter-btn');
const projectRows = document.querySelectorAll('.project-row');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((btn) => btn.classList.remove('is-active'));
        button.classList.add('is-active');

        const selected = button.dataset.filter;
        projectRows.forEach((row) => {
            const match = selected === 'all' || row.dataset.category === selected;
            row.classList.toggle('is-hidden', !match);
        });
    });
});

const copyEmailBtn = document.getElementById('copyEmailBtn');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        const email = copyEmailBtn.dataset.copy;
        try {
            await navigator.clipboard.writeText(email);
            copyEmailBtn.textContent = 'Copied';
            showToast('Email copied to clipboard');
            setTimeout(() => {
                copyEmailBtn.textContent = 'Copy';
            }, 1800);
        } catch {
            showToast(email);
        }
    });
}

const backToTop = document.getElementById('backToTop');
if (backToTop) {
    let isShown = false;
    window.addEventListener(
        'scroll',
        () => {
            const shouldShow = window.scrollY > 260;
            if (shouldShow !== isShown) {
                isShown = shouldShow;
                backToTop.classList.toggle('is-visible', isShown);
            }
        },
        { passive: true }
    );
}

const yearEl = document.getElementById('currentYear');
if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
}
