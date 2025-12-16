/* ===== HEADER SCROLL ===== */
const header = document.querySelector('.main-header');
window.addEventListener('scroll', () => {
    header.classList.toggle('header-scrolled', window.scrollY > 50);
});

/* ===== MOBILE MENU ===== */
const nav = document.querySelector('.main-nav');
const toggleBtn = document.createElement('button');
toggleBtn.textContent = 'Menu';
toggleBtn.className = 'nav-toggle';
header.appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
    nav.classList.toggle('nav-open');
});

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document
            .querySelector(link.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});

/* ===== DARK MODE ===== */
const themeBtn = document.querySelector('.theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark');
    themeBtn.textContent = '☀️';
}

themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    themeBtn.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* ===== FADE-IN ANIMATIONS ===== */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

document.querySelectorAll('.content-section, .project-card, .skill-group')
    .forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

/* ===== FOOTER YEAR ===== */
document.getElementById('current-year').textContent = new Date().getFullYear();
