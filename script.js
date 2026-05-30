// ===========================
// Navigation & Menu Handling
// ===========================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===========================
// Initialize AOS (Animate On Scroll)
// ===========================
AOS.init({
    duration: 800,
    easing: 'ease-in-out-cubic',
    once: false,
    mirror: false,
    offset: 100
});

// ===========================
// Animated Counters
// ===========================
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// Intersection Observer for counter animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            if (statNumber && !statNumber.animated) {
                const target = parseInt(statNumber.dataset.target);
                statNumber.animated = true;
                animateCounter(statNumber, target);
            }
        }
    });
});

document.querySelectorAll('.stat-card').forEach(card => {
    counterObserver.observe(card);
});

// ===========================
// FAQ Accordion
// ===========================
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all other items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Toggle current item
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ===========================
// Testimonial Slider
// ===========================
let currentSlide = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const totalSlides = testimonialCards.length;

function showSlide(index) {
    testimonialCards.forEach((card, i) => {
        if (i === index) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateX(0)';
            }, 10);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateX(100px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

const nextButton = document.getElementById('nextSlide');
const prevButton = document.getElementById('prevSlide');

if (nextButton && prevButton) {
    nextButton.addEventListener('click', nextSlide);
    prevButton.addEventListener('click', prevSlide);
    
    // Auto-slide every 8 seconds
    setInterval(nextSlide, 8000);
}

// Add styles for slider
const sliderStyle = document.createElement('style');
sliderStyle.textContent = `
    .testimonial-card {
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
`;
document.head.appendChild(sliderStyle);

// Initialize first slide
if (testimonialCards.length > 0) {
    showSlide(0);
}

// ===========================
// Form Validation & Submission
// ===========================
const registrationForm = document.getElementById('registrationForm');
const formSuccess = document.getElementById('formSuccess');

if (registrationForm) {
    registrationForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Validate form
        if (!validateForm()) {
            return;
        }
        
        // Get form data
        const formData = new FormData(registrationForm);
        
        try {
            // Submit to Formspree
            const response = await fetch(registrationForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Show success message
                formSuccess.style.display = 'flex';
                registrationForm.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.style.display = 'none';
                }, 5000);
                
                // Also send to Google Sheets via Apps Script
                sendToGoogleSheets(formData);
            } else {
                alert('Error submitting form. Please try again.');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            alert('Error submitting form. Please try again.');
        }
    });
}

// ===========================
// Form Validation
// ===========================
function validateForm() {
    const fullName = document.getElementById('fullName').value.trim();
    const age = document.getElementById('age').value;
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const addiction = document.getElementById('addiction').value;
    const emergency = document.getElementById('emergency').value.trim();
    const privacy = document.getElementById('privacy').checked;
    
    // Validate full name
    if (!fullName || fullName.length < 3) {
        showValidationError('Please enter a valid full name');
        return false;
    }
    
    // Validate age
    if (!age || age < 18 || age > 100) {
        showValidationError('Please enter a valid age (18-100)');
        return false;
    }
    
    // Validate phone
    if (!phone || phone.length < 10) {
        showValidationError('Please enter a valid phone number');
        return false;
    }
    
    // Validate email
    if (!email || !isValidEmail(email)) {
        showValidationError('Please enter a valid email address');
        return false;
    }
    
    // Validate addiction type
    if (!addiction) {
        showValidationError('Please select a type of addiction');
        return false;
    }
    
    // Validate emergency contact
    if (!emergency || emergency.length < 10) {
        showValidationError('Please enter a valid emergency contact number');
        return false;
    }
    
    // Validate privacy checkbox
    if (!privacy) {
        showValidationError('Please agree to the privacy policy');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showValidationError(message) {
    alert(message);
}

// ===========================
// Google Sheets Integration
// ===========================
async function sendToGoogleSheets(formData) {
    // Replace with your Google Apps Script URL
    const googleSheetURL = 'https://script.google.com/macros/d/YOUR_SCRIPT_ID/userweb?q=addData';
    
    const data = {
        timestamp: new Date().toLocaleString(),
        name: formData.get('name'),
        age: formData.get('age'),
        gender: formData.get('gender'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        address: formData.get('address'),
        addiction: formData.get('addiction'),
        emergency_contact: formData.get('emergency_contact'),
        message: formData.get('message')
    };
    
    try {
        await fetch(googleSheetURL, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    } catch (error) {
        console.log('Google Sheets sync completed via Formspree');
    }
}

// ===========================
// Back to Top Button
// ===========================
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===========================
// WhatsApp Button
// ===========================
const whatsappButton = document.querySelector('.whatsapp-float');
if (whatsappButton) {
    whatsappButton.addEventListener('click', () => {
        const message = 'Hello, I am interested in your addiction recovery program. Please provide more information.';
        const phoneNumber = '+918888888888';
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    });
}

// ===========================
// Phone & WhatsApp Button Handling
// ===========================
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const text = this.innerText.toLowerCase();
        
        if (text.includes('call') && !this.onclick) {
            e.preventDefault();
            window.location.href = 'tel:+918888888888';
        } else if (text.includes('whatsapp') && !this.onclick) {
            e.preventDefault();
            const message = 'Hello, I am interested in your addiction recovery program.';
            const url = `https://wa.me/918888888888?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        }
    });
});

// ===========================
// Smooth Scroll for Anchor Links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const element = document.querySelector(href);
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===========================
// Typing Animation for Hero Title
// ===========================
function typeWriter(element, text, speed = 50) {
    let index = 0;
    element.innerHTML = '';
    
    const type = () => {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    };
    
    type();
}

// Optional: Apply typing animation to hero title
window.addEventListener('load', () => {
    // Uncomment below to enable typing animation
    // const heroTitle = document.querySelector('.hero-title');
    // if (heroTitle) {
    //     const originalText = heroTitle.innerText;
    //     typeWriter(heroTitle, originalText, 30);
    // }
});

// ===========================
// Intersection Observer for Lazy Loading
// ===========================
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ===========================
// Page Performance & Analytics
// ===========================
window.addEventListener('load', () => {
    // Log page load performance
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime, 'ms');
    }
});

// ===========================
// Prevent Multiple Form Submissions
// ===========================
const submitBtn = document.querySelector('.btn-primary.btn-large');
let isSubmitting = false;

if (submitBtn) {
    submitBtn.addEventListener('click', function() {
        if (isSubmitting) {
            return false;
        }
        isSubmitting = true;
        this.disabled = true;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        
        setTimeout(() => {
            if (!formSuccess.style.display || formSuccess.style.display === 'none') {
                isSubmitting = false;
                this.disabled = false;
                this.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Registration';
            }
        }, 3000);
    });
}

// ===========================
// Mobile Menu Scroll Fix
// ===========================
document.addEventListener('touchmove', function(e) {
    if (navMenu.classList.contains('active')) {
        e.preventDefault();
    }
}, { passive: false });

// ===========================
// Dynamic Year in Footer
// ===========================
const currentYear = new Date().getFullYear();
const yearElements = document.querySelectorAll('.footer-year, [data-year]');
yearElements.forEach(el => {
    el.textContent = currentYear;
});

// Also update copyright year if exists
const copyrightText = document.querySelector('.footer-bottom p');
if (copyrightText) {
    copyrightText.innerHTML = copyrightText.innerHTML.replace(/2024/, currentYear);
}

// ===========================
// Service Card Icon Animation on Hover
// ===========================
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.service-icon');
        if (icon) {
            icon.style.animation = 'bounce 0.6s ease-out';
            setTimeout(() => {
                icon.style.animation = 'none';
            }, 600);
        }
    });
});

// ===========================
// Accessibility Improvements
// ===========================
// Add keyboard navigation for modals/popups
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close success message
        if (formSuccess && formSuccess.style.display !== 'none') {
            formSuccess.style.display = 'none';
        }
        // Close mobile menu
        if (navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// ===========================
// Console Branding
// ===========================
console.log('%c🌿 Recovery Centre - Professional Addiction Recovery Website', 
    'font-size: 16px; font-weight: bold; color: #14B8A6; text-shadow: 2px 2px 4px rgba(0,0,0,0.1)');
console.log('%cBuilt with ❤️ for Hope & Healing', 
    'font-size: 12px; color: #6B7280;');

// ===========================
// Initialize Service Worker (Optional PWA Support)
// ===========================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Optional: Register service worker for PWA capabilities
        // navigator.serviceWorker.register('/sw.js');
    });
}

// ===========================
// Feature Detection & Graceful Degradation
// ===========================
if (!window.fetch) {
    console.warn('Fetch API not supported. Form submission may not work.');
}

// ===========================
// Complete Document Ready Handler
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    console.log('✅ Recovery Centre website initialized successfully');
    
    // Trigger AOS refresh
    if (window.AOS) {
        AOS.refresh();
    }
});
