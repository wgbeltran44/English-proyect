// script.js - Interactive features for History of Computers Website

// Smooth scrolling for anchor links and scroll indicator
document.addEventListener('DOMContentLoaded', function() {
    // Back to top button logic
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Optional: scroll down arrow from hero section
    const scrollArrow = document.querySelector('.scroll-down');
    if (scrollArrow) {
        scrollArrow.addEventListener('click', function() {
            const firstStage = document.getElementById('stage1');
            if (firstStage) {
                firstStage.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Add lazy loading for images (performance enhancement)
    const images = document.querySelectorAll('.media-container img');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('src');
                    if (src) {
                        img.src = src;
                    }
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        images.forEach(img => imageObserver.observe(img));
    }
    
    // Simple animation for cards on scroll (reveal effect)
    const cards = document.querySelectorAll('.milestone-card');
    const revealOnScroll = () => {
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (cardTop < windowHeight - 100) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            } else {
                // initial hidden style only if not already visible
                if (!card.style.opacity || card.style.opacity === '') {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                }
            }
        });
    };
    
    // Set initial state
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // trigger on load
    
    // Optional: Add year tooltips or console info
    console.log('History of Computers website | Group Crea J | Interactive timeline ready');
    
    // Add a dynamic year update on future milestone for fun (showing 2026)
    const futureCard = document.querySelector('.milestone-card.future');
    if (futureCard) {
        const yearSpan = futureCard.querySelector('.year-badge');
        if (yearSpan && yearSpan.innerText.includes('2026')) {
            // keep as is, but ensure it's visible: already present
        }
    }
    
    // For any external video loading we can display fallback message 
    const iframes = document.querySelectorAll('iframe');
    iframes.forEach(iframe => {
        iframe.setAttribute('loading', 'lazy');
        iframe.setAttribute('title', 'Historical computer video');
    });
    
    // Smooth stage navigation (extra feature: automatic hash navigation)
    if (window.location.hash) {
        const targetElement = document.querySelector(window.location.hash);
        if (targetElement) {
            setTimeout(() => {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }, 200);
        }
    }
});