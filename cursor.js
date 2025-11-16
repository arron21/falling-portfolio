// Cursor text effect
const cursorText = document.getElementById('cursorText');
const text = 'NOAH MANTEI';
const radius = 60; // Distance from cursor center

// Create individual characters in a circle
for (let i = 0; i < text.length; i++) {
    const span = document.createElement('span');
    span.textContent = text[i];
    cursorText.appendChild(span);
    
    // Calculate angle for each character
    const angle = (360 / text.length) * i;
    
    // Position each character in a circle
    const radian = (angle * Math.PI) / 180;
    const x = Math.cos(radian) * radius;
    const y = Math.sin(radian) * radius;
    
    // Set initial position and rotation
    gsap.set(span, {
        x: x,
        y: y,
        rotation: angle + 90
    });
}

// Track cursor position
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let currentX = mouseX;
let currentY = mouseY;
let targetX = mouseX;
let targetY = mouseY;

// Get all nav links
const navLinks = document.querySelectorAll('.navbar a');

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Check if cursor is near any nav link
    let isNearLink = false;
    let closestLink = null;
    let minDistance = Infinity;
    
    navLinks.forEach(link => {
        const rect = link.getBoundingClientRect();
        const linkCenterX = rect.left + rect.width / 2;
        const linkCenterY = rect.top + rect.height / 2;
        
        // Calculate distance from cursor to link center
        const distance = Math.sqrt(
            Math.pow(mouseX - linkCenterX, 2) + 
            Math.pow(mouseY - linkCenterY, 2)
        );
        
        // If within 100px, consider it "near"
        if (distance < 100 && distance < minDistance) {
            minDistance = distance;
            closestLink = { x: linkCenterX, y: linkCenterY };
            isNearLink = true;
        }
    });
    
    // Set target position (either closest link or mouse position)
    if (isNearLink && closestLink) {
        targetX = closestLink.x;
        targetY = closestLink.y;
    } else {
        targetX = mouseX;
        targetY = mouseY;
    }

    console.log(e.clientY)
});

// Smooth cursor following with GSAP ticker
gsap.ticker.add(() => {
    // Lerp for smooth following (to target position)
    currentX += (targetX - currentX) * 0.15;
    currentY += (targetY - currentY) * 0.15;
    
    gsap.set(cursorText, {
        x: currentX,
        y: currentY
    });
});

// Rotate the text continuously
gsap.to(cursorText, {
    rotation: 360,
    duration: 8,
    repeat: -1,
    ease: 'none'
});
