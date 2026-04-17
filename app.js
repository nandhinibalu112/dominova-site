/* ============================================================
   app.js — Dominova Precision Light Mode Fix
   ============================================================ */

const navbar      = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scroll-top');

// Scroll handler
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
    
    revealOnScroll();
});

// Scroll to top
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile menu logic
const mobileBtn   = document.getElementById('mobile-menu-btn');
const mobileMenu  = document.getElementById('mobile-menu');
const mobileOverlay = document.getElementById('mobile-overlay');
const mobileClose = document.getElementById('mobile-close-btn');

mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

const closeMenu = () => {
    mobileMenu.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
};

if (mobileClose) {
    mobileClose.addEventListener('click', closeMenu);
}
if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMenu);
}
document.querySelectorAll('.mobile-link').forEach(link => link.addEventListener('click', closeMenu));

// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i data-lucide="sun"></i>';
    lucide.createIcons();
}

themeToggle.addEventListener('click', () => {
    const isDark = body.classList.toggle('dark-mode');
    
    // Save preference
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Swap icons (Moon for Light, Sun for Dark)
    themeToggle.innerHTML = isDark 
        ? '<i data-lucide="sun"></i>' 
        : '<i data-lucide="moon"></i>';
    
    // Re-render Lucide icons
    lucide.createIcons();
});

// Scroll Reveal
const revealEls = document.querySelectorAll('.revealing');
function revealOnScroll() {
    const trigger = window.innerHeight * 0.92;
    revealEls.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < trigger) {
            el.classList.add('active');
        }
    });
}

// Initial reveal
window.addEventListener('load', revealOnScroll);
revealOnScroll();
