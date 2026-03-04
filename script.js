document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLeft = document.querySelector('.nav-links.left');
    const navRight = document.querySelector('.nav-links.right');
    const menuIcon = menuBtn.querySelector('i');

    menuBtn.addEventListener('click', () => {
        // Toggle the 'active' class on both halves of the menu
        navLeft.classList.toggle('active');
        navRight.classList.toggle('active');

        // Change icon from hamburger to 'X'
        if (navLeft.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    const allLinks = document.querySelectorAll('.nav-links a');
    allLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLeft.classList.remove('active');
            navRight.classList.remove('active');
            menuIcon.className = 'fas fa-bars';
        });
    });

    // Keeping your cool 3D tilt effect!
    const title = document.querySelector('.hero-title');
    document.addEventListener('mousemove', (e) => {
        let x = (window.innerWidth / 2 - e.pageX) / 50;
        let y = (window.innerHeight / 2 - e.pageY) / 50;
        title.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    });
});

// Add this to your existing script.js
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Target the about section for animation
const aboutSection = document.querySelector('.about-container');
aboutSection.style.opacity = "0";
aboutSection.style.transform = "translateY(50px)";
aboutSection.style.transition = "all 0.8s ease-out";

observer.observe(aboutSection);

// Add this to your existing script.js
const cards = document.querySelectorAll('.portfolio-card');

cards.forEach(card => {
    const inner = card.querySelector('.card-inner');
    
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within the element
        const y = e.clientY - rect.top;  // y position within the element
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10; 
        const rotateY = (centerX - x) / 10;
        
        inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        inner.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
    });
});
// Add to your script.js
const priceCards = document.querySelectorAll('.price-card');

const priceObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add a slight delay for each card for a "staggered" 3D look
            setTimeout(() => {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }, index * 200);
        }
    });
}, { threshold: 0.1 });

priceCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "all 0.6s ease-out";
    priceObserver.observe(card);
});
// Add to your existing script.js
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Accounting for fixed header
                behavior: 'smooth'
            });
        }
    });
});