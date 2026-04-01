// Main JavaScript for VibeCoder Portfolio

// Initialize particles
function initParticles() {
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: "#06b6d4" },
            shape: { type: "circle" },
            opacity: {
                value: 0.3,
                random: true,
                anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false }
            },
            size: {
                value: 3,
                random: true,
                anim: { enable: true, speed: 2, size_min: 0.1, sync: false }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#8b5cf6",
                opacity: 0.2,
                width: 1
            },
            move: {
                enable: true,
                speed: 1,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: { enable: false, rotateX: 600, rotateY: 1200 }
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "grab" },
                onclick: { enable: true, mode: "push" },
                resize: true
            },
            modes: {
                grab: { distance: 140, line_linked: { opacity: 1 } },
                push: { particles_nb: 4 }
            }
        },
        retina_detect: true
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Typing Animation
    const typingText = document.getElementById('typing-text');
    const cursor = document.querySelector('.cursor');
    const phrases = ['AI Vibe Coder', 'Portfolio Creator', 'Prompt Engineer'];
    let currentPhrase = 0;
    let currentLetter = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    let pauseTime = 2000;

    function type() {
        const currentText = phrases[currentPhrase].substring(0, currentLetter);
        typingText.textContent = currentText;

        if (!isDeleting && currentLetter < phrases[currentPhrase].length) {
            // Typing
            currentLetter++;
            setTimeout(type, typingSpeed);
        } else if (isDeleting && currentLetter > 0) {
            // Deleting
            currentLetter--;
            setTimeout(type, typingSpeed / 2);
        } else if (!isDeleting && currentLetter === phrases[currentPhrase].length) {
            // Pause at end of word
            isDeleting = true;
            setTimeout(type, pauseTime);
        } else if (isDeleting && currentLetter === 0) {
            // Move to next phrase
            isDeleting = false;
            currentPhrase = (currentPhrase + 1) % phrases.length;
            setTimeout(type, 500);
        }
    }

    // Start typing animation
    type();

    // Initialize particles
    initParticles();

    // Mobile Menu Toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileThemeToggle = document.getElementById('mobile-theme-toggle');

    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('active');
    });

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');

    // Check for saved theme preference or use OS preference
    const savedTheme = localStorage.getItem('theme') ||
                       (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    function toggleTheme() {
        document.body.classList.toggle('light-theme');

        if (document.body.classList.contains('light-theme')) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'dark');
        }
    }

    themeToggle.addEventListener('click', toggleTheme);
    mobileThemeToggle.addEventListener('click', toggleTheme);

    // Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    const submitButton = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Show loading state
        const originalButtonText = submitButton.textContent;
        submitButton.innerHTML = 'Sending...';
        submitButton.disabled = true;

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Show success message
            const successEvent = new CustomEvent('show-toast', {
                detail: {
                    message: 'Message sent successfully! I\'ll get back to you soon.',
                    type: 'success'
                }
            });
            document.dispatchEvent(successEvent);

            // Reset form
            contactForm.reset();
        } catch (error) {
            // Show error message
            const errorEvent = new CustomEvent('show-toast', {
                detail: {
                    message: 'Failed to send message. Please try again later.',
                    type: 'error'
                }
            });
            document.dispatchEvent(errorEvent);
        } finally {
            // Reset button state
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
        }
    });

    // Toast notification system
    document.addEventListener('show-toast', function(e) {
        const toast = document.createElement('div');
        toast.className = `fixed top-6 right-6 px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 ${
            e.detail.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        }`;

        toast.textContent = e.detail.message;
        document.body.appendChild(toast);

        // Animate in
        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
        }, 10);

        // Remove after delay
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    });

    // Project Modals
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            // In a real implementation, this would open a modal with project details
            const title = this.querySelector('h3').textContent;
            const event = new CustomEvent('show-toast', {
                detail: {
                    message: `Opening details for: ${title}`,
                    type: 'info'
                }
            });
            document.dispatchEvent(event);
        });
    });

    // Testimonial Carousel
    let currentTestimonial = 0;
    const testimonials = document.querySelectorAll('.testimonial-slide');
    const prevButton = document.querySelector('.testimonial-prev');
    const nextButton = document.querySelector('.testimonial-next');

    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.style.display = i === index ? 'block' : 'none';
        });

        // Update indicator buttons
        document.querySelectorAll('.testimonial-prev, .testimonial-next').forEach(btn => {
            btn.classList.remove('bg-cyan-400');
            btn.classList.add('bg-gray-600');
        });

        if (index === 0) {
            prevButton.classList.add('bg-cyan-400');
        } else {
            nextButton.classList.add('bg-cyan-400');
        }
    }

    prevButton.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentTestimonial);
    });

    nextButton.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    });

    // Initialize carousel
    showTestimonial(currentTestimonial);

    // Mobile menu functionality for blog page
    const mobileMenuButtonBlog = document.getElementById('mobile-menu-button');
    const mobileMenuBlog = document.getElementById('mobile-menu');

    if (mobileMenuButtonBlog) {
        mobileMenuButtonBlog.addEventListener('click', function() {
            mobileMenuBlog.classList.toggle('hidden');
            mobileMenuBlog.classList.toggle('active');
        });
    }

    // Theme toggle for blog page
    const themeToggleBlog = document.getElementById('theme-toggle');
    const themeIconBlog = themeToggleBlog ? themeToggleBlog.querySelector('i') : null;
    const mobileThemeToggleBlog = document.getElementById('mobile-theme-toggle');

    if (themeToggleBlog && themeIconBlog) {
        themeToggleBlog.addEventListener('click', toggleTheme);
    }

    if (mobileThemeToggleBlog) {
        mobileThemeToggleBlog.addEventListener('click', toggleTheme);
    }

    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero section animation
    gsap.from('nav', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('#home h1', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: 'power3.out'
    });

    gsap.from('#home a', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 1,
        ease: 'power3.out'
    });

    // Projects section animation
    gsap.utils.toArray('.project-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 100,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });

    // Skills section animation
    gsap.utils.toArray('.skill-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            scale: 0,
            opacity: 0,
            duration: 0.5,
            delay: index * 0.1,
            ease: 'back.out(1.7)'
        });
    });

    // Contact form animation
    gsap.from('#contact-form', {
        scrollTrigger: {
            trigger: '#contact-form',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Close mobile menu if open
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('active');
                }

                // Scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Add light theme styles dynamically
const lightThemeStyles = `
    .light-theme {
        background: #f1f5f9;
        color: #1e293b;
    }

    .light-theme nav {
        background: rgba(241, 245, 249, 0.8) !important;
    }

    .light-theme .glass {
        background: rgba(255, 255, 255, 0.7) !important;
    }

    .light-theme input,
    .light-theme textarea {
        background: rgba(255, 255, 255, 0.7) !important;
        color: #1e293b !important;
    }

    .light-theme input:focus,
    .light-theme textarea:focus {
        border-color: #06b6d4 !important;
    }

    .light-theme .text-gray-300 {
        color: #475569 !important;
    }

    .light-theme .bg-gray-800 {
        background-color: #e2e8f0 !important;
    }

    .light-theme .bg-gray-900 {
        background-color: #f1f5f9 !important;
    }

    .light-theme .border-gray-700 {
        border-color: #cbd5e1 !important;
    }
`;

// Add the light theme styles to the document
const styleElement = document.createElement('style');
styleElement.textContent = lightThemeStyles;
document.head.appendChild(styleElement);