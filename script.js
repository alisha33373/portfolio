document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Custom Cursor Logic
       ========================================================================== */
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');
    
    // Only enable custom cursor on non-touch devices
    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
        });

        // Add hover effects on links/buttons
        const interactiveElements = document.querySelectorAll('a, button, .tab-btn, .filter-btn, .project-card, .timeline-content');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '50px';
                cursor.style.height = '50px';
                cursor.style.borderColor = 'var(--secondary-color)';
                cursor.style.backgroundColor = 'rgba(6, 182, 212, 0.05)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '32px';
                cursor.style.height = '32px';
                cursor.style.borderColor = 'var(--primary-color)';
                cursor.style.backgroundColor = 'transparent';
            });
        });
    } else {
        // Hide custom cursor divs on mobile/tablet
        if (cursor) cursor.style.display = 'none';
        if (cursorDot) cursorDot.style.display = 'none';
    }

    /* ==========================================================================
       Theme Toggler (Dark / Light)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const htmlElement = document.documentElement;

    // Check for saved theme preference, default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    /* ==========================================================================
       Mobile Navigation Drawer Menu
       ========================================================================== */
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburgerBtn.addEventListener('click', () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================================================
       Typing Text Animation Effect
       ========================================================================== */
    const typingTextElement = document.getElementById('typingText');
    const words = [
        'MERN Stack Applications', 
        'Custom WordPress Ecosystems', 
        'Seamless API Integrations',
        'Scalable Web Architectures'
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Delete characters
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 50; // Deleting is faster
        } else {
            // Type characters
            typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 100;
        }

        // Word completed typing
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeDelay = 2000; // Pause at full word
        } 
        // Word completed deleting
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length; // Move to next word
            typeDelay = 500; // Pause before typing next word
        }

        setTimeout(typeEffect, typeDelay);
    }

    // Start typing loop
    if (typingTextElement) {
        setTimeout(typeEffect, 1000);
    }

    /* ==========================================================================
       About Section Tabs Layout
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active from all buttons & panes
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Add active state to target components
            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    /* ==========================================================================
       Project Portfolio Grid Filters
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active filter button style
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategories = card.getAttribute('data-category').split(' ');
                
                if (filterValue === 'all' || cardCategories.includes(filterValue)) {
                    card.classList.remove('hidden');
                    // Smooth re-fade in transition animation
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    /* ==========================================================================
       Scroll Reveal & Section Tracking
       ========================================================================== */
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
    const sections = document.querySelectorAll('section');
    const navMenuLinks = document.querySelectorAll('.nav-link');

    // Reveal options
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Keep observing once revealed (or unobserve to trigger once)
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    scrollRevealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Active Section menu links tracking on Scroll
    window.addEventListener('scroll', () => {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Adjust threshold offset for activation
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                currentSection = section.getAttribute('id');
            }
        });

        navMenuLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });

        // Floating Back-to-Top Button Toggle visibility
        const backToTopBtn = document.getElementById('backToTopBtn');
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Back to top click event
    document.getElementById('backToTopBtn').addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       Interactive Form Validation & Mock Submission
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formSubmitBtn = document.getElementById('formSubmitBtn');
    const successAlert = document.getElementById('formSuccessAlert');
    const errorAlert = document.getElementById('formErrorAlert');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Hide existing status alerts
        successAlert.style.display = 'none';
        errorAlert.style.display = 'none';

        // Retrieve field elements
        const nameField = document.getElementById('name');
        const emailField = document.getElementById('email');
        const subjectField = document.getElementById('subject');
        const messageField = document.getElementById('message');

        let isValid = true;

        // Name verification
        if (nameField.value.trim() === '') {
            nameField.closest('.form-group').classList.add('has-error');
            isValid = false;
        } else {
            nameField.closest('.form-group').classList.remove('has-error');
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value.trim())) {
            emailField.closest('.form-group').classList.add('has-error');
            isValid = false;
        } else {
            emailField.closest('.form-group').classList.remove('has-error');
        }

        // Subject check
        if (subjectField.value.trim() === '') {
            subjectField.closest('.form-group').classList.add('has-error');
            isValid = false;
        } else {
            subjectField.closest('.form-group').classList.remove('has-error');
        }

        // Message check
        if (messageField.value.trim() === '') {
            messageField.closest('.form-group').classList.add('has-error');
            isValid = false;
        } else {
            messageField.closest('.form-group').classList.remove('has-error');
        }

        if (isValid) {
            // Set button to loading spinner state
            formSubmitBtn.classList.add('loading');
            
            // Disable fields during mock dispatch
            const inputs = contactForm.querySelectorAll('input, textarea');
            inputs.forEach(el => el.disabled = true);

            // Mock network latency for sending message
            setTimeout(() => {
                // Re-enable fields
                inputs.forEach(el => el.disabled = false);
                formSubmitBtn.classList.remove('loading');

                // Display success prompt & clear form inputs
                successAlert.style.display = 'flex';
                contactForm.reset();
            }, 1800);
        } else {
            // Display error alert banner
            errorAlert.style.display = 'flex';
        }
    });
});
