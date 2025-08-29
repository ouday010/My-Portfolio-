document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', function() {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    });

    // Sticky Header
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        header.classList.toggle('sticky', window.scrollY > 0);
    });

    // Typed.js for Home section
    new Typed('.typing', {
        strings: ['Data Analyst', 'Web Developer', 'AI Enthusiast'],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    // Typed.js for About section
    new Typed('.typing-2', {
        strings: ['Data Analyst & Web Developer'],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });
});