document.addEventListener("DOMContentLoaded", () => {
    // 1. Reveal del hero al cargar
    const lineInners = document.querySelectorAll('.hero-title .line-inner');
    const fadeIns = document.querySelectorAll('.fade-in');
    const heroImage = document.querySelector('.fade-in-image');

    // Reveal text lines with stagger
    lineInners.forEach((line, index) => {
        line.style.transition = `transform 600ms cubic-bezier(0.22, 1, 0.36, 1) ${index * 100 + 300}ms`;
        // trigger reflow
        void line.offsetWidth;
        line.style.transform = 'translateY(0)';
    });

    // Fade in elements
    fadeIns.forEach((el, index) => {
        el.style.transition = `opacity 600ms ease, transform 600ms ease`;
        el.style.transitionDelay = `${index * 150 + 200}ms`;
        void el.offsetWidth;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
    
    // Fade in image
    if(heroImage) {
        heroImage.style.transition = `opacity 800ms ease-out, transform 800ms ease-out`;
        heroImage.style.transitionDelay = `400ms`;
        void heroImage.offsetWidth;
        heroImage.style.opacity = '1';
        heroImage.style.transform = 'scale(1)';
    }

    // 2. Cifras del bloque banda (Counters)
    const counters = document.querySelectorAll('.counter');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const runCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const duration = 1500; // 1.5s
        const start = performance.now();
        
        // easeOutQuart
        const easeOutQuart = (t) => 1 - (--t) * t * t * t;

        const update = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            const currentVal = Math.floor(easeOutQuart(progress) * target);
            el.innerText = currentVal;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.innerText = target;
            }
        };

        requestAnimationFrame(update);
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counterElement = entry.target;
                runCounter(counterElement);
                observer.unobserve(counterElement); // Only animate once
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        statsObserver.observe(counter);
    });

    // 3. Header Shadow on scroll
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});
