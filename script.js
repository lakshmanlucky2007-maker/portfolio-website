// Initialize Animations
AOS.init({
    duration: 1000,
    once: false,
    mirror: true
});

// Typing Animation
var typed = new Typed('#typing-text', {
    strings: [
        'Python Applications.', 
        'Interactive AI Bots.', 
        'Creative Web Games.', 
        'Scalable Solutions.'
    ],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true
});

// Smooth Scroll for Nav Links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});