document.addEventListener('DOMContentLoaded', () => {
    
    /* --- Mobile Navigation Toggle --- */
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('navLinks');

    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        
        // Animated Hamburger
        const bars = document.querySelectorAll('.bar');
        bars[0].classList.toggle('rotate-top');
        bars[1].classList.toggle('hide-bar');
        bars[2].classList.toggle('rotate-bottom');
    });

    /* --- Close menu when clicking outside --- */
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            navLinks.classList.remove('active');
        }
    });

    /* --- Sticky Navbar Effect --- */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 2px 15px rgba(0,0,0,0.1)";
            navbar.style.padding = "10