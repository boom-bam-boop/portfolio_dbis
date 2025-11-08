// Smooth scroll + fade-in on scroll
document.addEventListener('DOMContentLoaded', () => {
    // ---- Smooth scroll for all internal links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            const headerOffset = document.querySelector('header').offsetHeight;
            const elementPosition = target.getBoundingClientRect().top;
            const offset = elementPosition + window.pageYOffset - headerOffset - 10;

            window.scrollTo({ top: offset, behavior: 'smooth' });
        });
    });

    // ---- Intersection Observer for fade-in ----
    const fadeElems = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    fadeElems.forEach(el => observer.observe(el));
});