/* ============================================
   VIDEO EDITOR PORTFOLIO - INTERACTIVE SCRIPT
   ============================================ */

// ============================================
// PARTICLE BACKGROUND ANIMATION
// ============================================

/**
 * Creates and animates particles for the background
 * Generates floating particles with random positions and animations
 */
function initParticles() {
    const particleContainer = document.getElementById('particle-container');
    const particleCount = window.innerWidth > 768 ? 50 : 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random positioning
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 3 + 5;
        const delay = Math.random() * 2;
        const opacity = Math.random() * 0.5 + 0.3;
        const size = Math.random() * 2 + 1;
        
        particle.style.left = x + '%';
        particle.style.top = y + '%';
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.opacity = opacity;
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';
        
        particleContainer.appendChild(particle);
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

/**
 * Detects elements with [data-aos] attribute when they enter the viewport
 * Adds 'visible' class to trigger fade-in animations
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve after animation to save performance
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with data-aos attribute
    const elementsToObserve = document.querySelectorAll('[data-aos]');
    elementsToObserve.forEach(el => observer.observe(el));
}

// ============================================
// SMOOTH SCROLL & NAVBAR EFFECTS
// ============================================

/**
 * Adds visual effects to navbar when scrolling
 */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 14, 39, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 255, 136, 0.1)';
        } else {
            navbar.style.background = 'rgba(10, 14, 39, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// ============================================
// TOOLS BUTTON
// ============================================

/**
 * Handles the 'Tools I Use' button click
 * Scrolls smoothly to the Tools section
 */
function initToolsButton() {
    const toolsBtn = document.getElementById('toolsBtn');
    if (!toolsBtn) {
        return;
    }

    toolsBtn.addEventListener('click', () => {
        const targetElement = document.getElementById('tools');
        if (targetElement) {
            const navHeight = document.querySelector('.navbar').clientHeight;
            const targetPosition = targetElement.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        } else {
            window.location.href = 'tools.html';
        }
    });
}

// ============================================
// TOOL CARDS MODAL
// ============================================

function initToolCards() {
    const toolCards = document.querySelectorAll('.tool-card');
    const modal = document.getElementById('videoModal');
    const modalTitle = document.getElementById('modalTitle');
    const videoPlayer = document.getElementById('videoPlayer');
    const videoSource = document.getElementById('videoSource');
    const closeBtn = document.querySelector('.close');

    if (!modal || !modalTitle || !videoPlayer || !videoSource || !closeBtn || toolCards.length === 0) {
        return;
    }

    const videoUrls = {
        'After Effects': 'GCP FILM GROUP-4.mp4',
        'Premiere Pro': 'Group-6 Gender Inequality.mov',
        'CapCut': 'Volley.com.mov'
    };

    toolCards.forEach(card => {
        card.addEventListener('click', () => {
            const toolName = card.querySelector('h3').textContent;
            const videoUrl = videoUrls[toolName];
            if (videoUrl) {
                modalTitle.textContent = `${toolName} - Video Sample`;
                videoSource.src = videoUrl;
                videoPlayer.load();
                modal.classList.add('show');
            }
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
        videoPlayer.pause();
        videoSource.src = '';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            videoPlayer.pause();
            videoSource.src = '';
        }
    });

    // Prevent right-click download on video
    videoPlayer.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
}

// ============================================
// CONTACT FORM HANDLING
// ============================================

/**
 * Handles contact form submission
 * Includes basic validation and user feedback
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) {
        return;
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            message: document.getElementById('message').value.trim()
        };

        // Basic validation
        if (!formData.name || !formData.email || !formData.message) {
            showFormMessage('Please fill in all fields.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Opening Gmail...';

        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=templejohnnard@gmail.com&su=${encodeURIComponent('New message from website')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;

        window.open(gmailUrl, '_blank');

        showFormMessage('✅ Gmail compose opened with your message ready to send.', 'success');
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    });
}

/**
 * Display form submission message
 */
function showFormMessage(message, type) {
    // Remove existing message if any
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message form-message-${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        padding: 1rem;
        margin-bottom: 1rem;
        border-radius: 5px;
        text-align: center;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;

    if (type === 'success') {
        messageDiv.style.background = 'rgba(0, 255, 136, 0.2)';
        messageDiv.style.color = '#00ff88';
        messageDiv.style.border = '1px solid rgba(0, 255, 136, 0.5)';
    } else {
        messageDiv.style.background = 'rgba(255, 0, 85, 0.2)';
        messageDiv.style.color = '#ff0055';
        messageDiv.style.border = '1px solid rgba(255, 0, 85, 0.5)';
    }

    document.getElementById('contactForm').insertBefore(messageDiv, document.getElementById('contactForm').firstChild);

    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

// ============================================
// PARALLAX MOUSE EFFECT
// ============================================

/**
 * Creates a subtle parallax effect on mouse movement
 * Affects the hero overlay
 */
function initParallaxEffect() {
    const heroOverlay = document.querySelector('.hero-overlay');
    if (!heroOverlay) {
        return;
    }

    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        heroOverlay.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
    });
}

// ============================================
// ACTIVE NAV LINK UPDATE
// ============================================

/**
 * Updates the active nav link based on scroll position
 */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}


// ============================================
// SMOOTH SCROLL BEHAVIOR FOR LINKS
// ============================================

/**
 * Enhances smooth scrolling for internal links
 * Accounts for fixed navbar height
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                e.preventDefault();
                const navHeight = document.querySelector('.navbar').clientHeight;
                const targetPosition = targetElement.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// RESPONSIVE PARTICLE COUNT
// ============================================

/**
 * Adjust particle count on window resize
 */
function handleResize() {
    window.addEventListener('resize', () => {
        // Could implement particle adjustment here if needed
        // For now, particles are initialized once
    });
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Main initialization function
 * Runs all setup functions when DOM is loaded
 */
function init() {
    // Initialize all features
    initParticles();
    initScrollAnimations();
    initNavbarScroll();
    initToolsButton();
    initToolCards();
    initContactForm();
    initParallaxEffect();
    initActiveNavLink();
    initSmoothScroll();
    handleResize();

    // Log initialization complete
    console.log('✨ VideoStudio Portfolio initialized successfully!');
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============================================
// UTILITY ANIMATIONS (CSS for these is in style.css)
// ============================================

// Add CSS animations dynamically if needed
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-10px);
        }
    }

    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);
