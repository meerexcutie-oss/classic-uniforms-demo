// ===== Loading Screen =====
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
    }
});

// Hide loading screen after 2 seconds regardless
setTimeout(() => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
    }
}, 2000);

// ===== Navigation =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');

// Toggle mobile menu
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active nav link highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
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

// Sticky navigation styling
window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }
});

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Button scroll functionality
document.querySelectorAll('[data-scroll-to]').forEach(button => {
    button.addEventListener('click', () => {
        const target = button.getAttribute('data-scroll-to');
        const element = document.getElementById(target);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== Scroll Reveal Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `revealUp 0.6s ease-out forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('[data-reveal]').forEach(el => {
    observer.observe(el);
});

// ===== Animated Counters =====
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Start counters when section is visible
const statsSection = document.getElementById('statistics');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                document.querySelectorAll('.stat-number').forEach(counter => {
                    if (counter.textContent === '0') {
                        animateCounter(counter);
                    }
                });
                statsObserver.unobserve(statsSection);
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

// ===== Testimonials Slider =====
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const sliderDots = document.getElementById('sliderDots');
const prevSlide = document.getElementById('prevSlide');
const nextSlide = document.getElementById('nextSlide');

let currentSlide = 0;

// Create dots
testimonialSlides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot';
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    sliderDots.appendChild(dot);
});

function showSlide(n) {
    testimonialSlides.forEach(slide => slide.classList.remove('active'));
    document.querySelectorAll('.slider-dot').forEach(dot => dot.classList.remove('active'));

    testimonialSlides[n].classList.add('active');
    document.querySelectorAll('.slider-dot')[n].classList.add('active');
}

function nextSlideFunc() {
    currentSlide = (currentSlide + 1) % testimonialSlides.length;
    showSlide(currentSlide);
}

function prevSlideFunc() {
    currentSlide = (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
    showSlide(currentSlide);
}

function goToSlide(n) {
    currentSlide = n;
    showSlide(currentSlide);
}

prevSlide.addEventListener('click', prevSlideFunc);
nextSlide.addEventListener('click', nextSlideFunc);

// Auto-slide every 6 seconds
setInterval(nextSlideFunc, 6000);

// Initialize first slide
showSlide(0);

// ===== FAQ Accordion =====
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');

        // Close all others
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });

        // Open this one if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ===== Contact Form Validation =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const business = document.getElementById('business').value.trim();
        const email = document.getElementById('email').value.trim();
        const quantity = document.getElementById('quantity').value.trim();
        const product = document.getElementById('product').value;

        // Basic validation
        if (!name || !phone || !business || !email || !quantity || !product) {
            alert('Please fill in all required fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Phone validation (basic)
        if (phone.length < 10) {
            alert('Please enter a valid phone number');
            return;
        }

        // Quantity validation
        if (parseInt(quantity) < 20) {
            alert('Minimum order quantity is 20 units');
            return;
        }

        // Success message
        alert('Thank you for your inquiry! We will contact you shortly.');
        
        // Here you would typically send the data to a server
        // For now, we'll just reset the form
        contactForm.reset();
    });
}

// File upload preview
const logoInput = document.getElementById('logo');
if (logoInput) {
    logoInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            const fileName = e.target.files[0].name;
            const fileUploadSpan = document.querySelector('.file-upload span');
            fileUploadSpan.textContent = `✓ File selected: ${fileName}`;
            fileUploadSpan.style.color = '#d4af37';
        }
    });

    // Make the file upload area clickable
    document.querySelector('.file-upload').addEventListener('click', () => {
        logoInput.click();
    });

    // Drag and drop
    document.querySelector('.file-upload').addEventListener('dragover', (e) => {
        e.preventDefault();
        document.querySelector('.file-upload').style.background = 'rgba(212, 175, 55, 0.1)';
    });

    document.querySelector('.file-upload').addEventListener('dragleave', () => {
        document.querySelector('.file-upload').style.background = '';
    });

    document.querySelector('.file-upload').addEventListener('drop', (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        logoInput.files = files;
        
        if (files.length > 0) {
            const fileName = files[0].name;
            const fileUploadSpan = document.querySelector('.file-upload span');
            fileUploadSpan.textContent = `✓ File selected: ${fileName}`;
            fileUploadSpan.style.color = '#d4af37';
        }
        
        document.querySelector('.file-upload').style.background = '';
    });
}

// ===== Back to Top Button =====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Lazy Loading Images =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ===== Additional Micro-interactions =====

// Gallery items hover effect (already in CSS, but adding JS for extra enhancement)
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });

    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Service cards ripple effect
document.querySelectorAll('.service-card, .reason-card').forEach(card => {
    card.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        // Remove existing ripple
        const existingRipple = this.querySelector('.ripple');
        if (existingRipple) existingRipple.remove();

        this.appendChild(ripple);
    });
});

// Add ripple CSS
const style = document.createElement('style');
style.textContent = `
    .service-card, .reason-card {
        position: relative;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(212, 175, 55, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Performance: Debounce resize events =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll events
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            ticking = false;
        });
        ticking = true;
    }
});

// ===== Page Visibility: Pause animations when tab is not active =====
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});

// ===== Initialize tooltips and enhancements =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('[v0] Classic Uniforms website loaded successfully');
    
    // Add loading class removal for smooth page display
    document.body.style.opacity = '1';
    
    // Trigger initial animations
    document.querySelectorAll('[data-reveal]').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
            el.style.animation = `revealUp 0.6s ease-out forwards`;
        }
    });
});
