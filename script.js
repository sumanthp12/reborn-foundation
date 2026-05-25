document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('open');
        });
    }

    // --- Navbar Scroll Effect ---
    const navBox = document.querySelector('.nav-box');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            navBox.style.background = "rgba(255, 255, 255, 0.95)";
            navBox.style.boxShadow = "0 15px 30px rgba(0,0,0,0.1)";
        } else {
            navBox.style.background = "rgba(255, 255, 255, 0.8)";
            navBox.style.boxShadow = "0 10px 40px -10px rgba(0,0,0,0.05)";
        }
    });

    // --- Active Link ---
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        if(link.getAttribute('href') === currentPath) link.classList.add('active');
    });

    // --- Scroll Animations (IntersectionObserver) ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));
});

// --- Video Slider Logic ---
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    function showSlide(index) {
        // Handle wrap-around
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
            // Pause video if playing when sliding away
            const video = slide.querySelector('video');
            if(video) video.pause();
        });
        
        // Reset dots
        dots.forEach(dot => dot.classList.remove('active'));

        // Show active slide
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    if(nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
        prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));

        // Optional: Click on dots
        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                showSlide(index);
            });
        });
    }