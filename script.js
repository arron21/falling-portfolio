// Configuration
const NUM_IMAGES = 20;
const gallery = document.getElementById('gallery');

// Create and animate images
function createFallingImages() {
    for (let i = 0; i < NUM_IMAGES; i++) {
        const img = document.createElement('img');
        
        // Use placeholder images from picsum.photos
        img.src = `https://picsum.photos/80/80?random=${i}`;
        img.alt = `Falling image ${i + 1}`;
        img.setAttribute('data-falling', 'true');
        
        // Random horizontal position
        const randomX = Math.random() * (window.innerWidth - 80);
        img.style.left = `${randomX}px`;
        
        // Start above the viewport
        img.style.top = `-200px`;
        
        gallery.appendChild(img);
        
        // Animate the falling effect with delay
        animateImage(img, i * 1000);
    }
}

function animateImage(img, initialDelay = 0) {
    // Random duration between 3-8 seconds for varied speeds
    const duration = Math.random() * 5 + 3;
    
    // Random delay for staggered start
    const delay = initialDelay > 0 ? initialDelay / 1000 : Math.random() * 2;
    
    gsap.to(img, {
        y: window.innerHeight + 200,
        duration: duration,
        delay: delay,
        ease: 'none',
        onComplete: () => {
            // Reset position to top with new random X position
            gsap.set(img, {
                y: -(Math.random() * 200 + 300),
                left: `${Math.random() * (window.innerWidth - 80)}px`
            });
            
            // Restart animation for infinite loop
            animateImage(img);
        }
    });
}

// Handle window resize
window.addEventListener('resize', () => {
    const images = document.querySelectorAll('[data-falling="true"]');
    images.forEach(img => {
        const currentLeft = parseFloat(img.style.left);
        if (currentLeft > window.innerWidth - 80) {
            img.style.left = `${window.innerWidth - 80}px`;
        }
    });
});

// Initialize only on desktop (not tablets or phones)
function isDesktop() {

    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    return !hasTouch;
}

if (isDesktop()) {
    createFallingImages();
}
