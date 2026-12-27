document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    if (hamburger && navLinks) {
        const closeMenu = () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.classList.remove('menu-open');
        };

        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active', isOpen);
            document.body.classList.toggle('menu-open', isOpen);
        });

        // Close mobile menu when a link is clicked
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    closeMenu();
                }
            });
        });

        // Close mobile menu if resized to desktop
        window.addEventListener('resize', () => {
            if (window.innerWidth > 860 && navLinks.classList.contains('active')) {
                closeMenu();
            }
        });

        // Close mobile menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                closeMenu();
            }
        });
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Typewriter Effect
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        const phrases = [
            'Smart Software.',
            'AI Solutions.',
            'Cloud Systems.'
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingDelay = 100;

        function type() {
            // Current phrase
            const currentPhrase = phrases[phraseIndex];

            // Update text
            if (isDeleting) {
                typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typingDelay = 50; // Faster deleting
            } else {
                typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typingDelay = 100; // Normal typing
            }

            // Logic for complete word
            if (!isDeleting && charIndex === currentPhrase.length) {
                // Pause at end
                typingDelay = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                // Move to next phrase
                phraseIndex = (phraseIndex + 1) % phrases.length;
                // Pause before typing next
                typingDelay = 500;
            }

            setTimeout(type, typingDelay);
        }

        // Start typing effect after initial delay
        setTimeout(type, 1000);
    }

    // Scroll Reveal Animation with Intersection Observer
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-bottom');

    const revealOptions = {
        threshold: 0.05, // Low threshold so tall sections still reveal on small screens
        rootMargin: "0px 0px -30px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function (
        entries,
        observer
    ) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // Contact Form Submission (Formspree)
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('contact-submit-btn');

    if (contactForm && formStatus && submitBtn) {
        const defaultBtnHTML = submitBtn.innerHTML;

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (window.location.protocol === 'file:') {
                formStatus.textContent = 'Please run the site via Live Server (http://) or your deployed URL to send emails.';
                formStatus.className = 'form-status error';
                return;
            }

            const payload = new FormData(contactForm);
            ['name', 'email', 'phone', 'message'].forEach(field => {
                payload.set(field, (payload.get(field) || '').toString().trim());
            });
            payload.set('_subject', `Portfolio Query from ${payload.get('name') || 'Visitor'}`);

            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            formStatus.textContent = '';
            formStatus.className = 'form-status';

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000);

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json'
                    },
                    body: payload,
                    signal: controller.signal
                });

                const result = await response.json().catch(() => null);
                if (!response.ok) {
                    const serviceError = result && (
                        result.error ||
                        (Array.isArray(result.errors) && result.errors.map(error => error.message).join(' '))
                    );
                    throw new Error(serviceError || 'Failed to send message. Please try again.');
                }
                formStatus.textContent = 'Message sent! Thanks for reaching out I will get back to you soon.';
                formStatus.classList.add('success');
                contactForm.reset();
            } catch (err) {
                formStatus.textContent = err.name === 'AbortError'
                    ? 'The request timed out. Please try again.'
                    : err.message || 'Unable to send your message. Please try again.';
                formStatus.className = 'form-status error';
            } finally {
                clearTimeout(timeoutId);
                submitBtn.disabled = false;
                submitBtn.innerHTML = defaultBtnHTML;
            }
        });
    }

    // tsParticles Configuration
    if (typeof tsParticles !== 'undefined') tsParticles.load("tsparticles", {
        preset: "links",
        background: {
            color: {
                value: "transparent",
            },
        },
        fpsLimit: 60,
        interactivity: {
            events: {
                onClick: {
                    enable: true,
                    mode: "push",
                },
                onHover: {
                    enable: true,
                    mode: "repulse",
                },
                resize: true,
            },
            modes: {
                push: {
                    quantity: 4,
                },
                repulse: {
                    distance: 100,
                    duration: 0.4,
                },
            },
        },
        particles: {
            color: {
                value: "#ffffff",
            },
            links: {
                color: "#ffffff",
                distance: 150,
                enable: true,
                opacity: 0.22,
                width: 1,
            },
            collisions: {
                enable: false,
            },
            move: {
                direction: "none",
                enable: true,
                outModes: {
                    default: "bounce",
                },
                random: true,
                speed: 0.85,
                straight: false,
            },
            number: {
                density: {
                    enable: true,
                    area: 900,
                },
                value: 46,
            },
            opacity: {
                value: 0.55,
            },
            shape: {
                type: "circle",
            },
            size: {
                value: { min: 1, max: 2.2 },
            },
        },
        detectRetina: true,
    });
});
