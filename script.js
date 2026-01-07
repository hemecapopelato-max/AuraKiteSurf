document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(10, 25, 47, 0.95)';
            nav.style.boxShadow = '0 10px 30px -10px rgba(2, 12, 27, 0.7)';
            nav.style.padding = '15px 50px';
        } else {
            nav.style.background = 'rgba(10, 25, 47, 0.85)';
            nav.style.boxShadow = 'none';
            nav.style.padding = '20px 50px';
        }
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation classes to elements
    const fadeElements = document.querySelectorAll('.feature-card, .pricing-card, section h2, section p');
    fadeElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        // Add staggered delay for cards in the same container
        if(el.classList.contains('feature-card') || el.classList.contains('pricing-card')) {
             el.style.transitionDelay = `${(index % 3) * 100}ms`;
        }
        observer.observe(el);
    });
});
