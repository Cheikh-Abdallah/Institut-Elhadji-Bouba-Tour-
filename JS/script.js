/* ===================================
   Institut Elhadji Bouba Touré - JavaScript
   Fonctionnalités : Menu burger, Scroll fluide, Animations, 
   Slider, Lightbox, Validation formulaire
   ================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // VARIABLES GLOBALES
    // ===================================
    const header = document.querySelector('header');
    const burgerMenu = document.querySelector('.burger-menu');
    const navMenu = document.querySelector('.nav-menu');
    const backToTopBtn = document.querySelector('.back-to-top');
    let currentTestimonial = 0;
    let testimonialInterval;

    // ===================================
    // MENU BURGER RESPONSIVE
    // ===================================
    function initBurgerMenu() {
        if (burgerMenu && navMenu) {
            burgerMenu.addEventListener('click', function() {
                burgerMenu.classList.toggle('active');
                navMenu.classList.toggle('active');
                document.body.classList.toggle('menu-open');
            });

            // Fermer le menu en cliquant sur un lien
            const navLinks = document.querySelectorAll('.nav-menu a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    burgerMenu.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.classList.remove('menu-open');
                });
            });

            // Fermer le menu en cliquant en dehors
            document.addEventListener('click', function(e) {
                if (!burgerMenu.contains(e.target) && !navMenu.contains(e.target)) {
                    burgerMenu.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
            });
        }
    }

    // ===================================
    // HEADER SCROLL EFFECT
    // ===================================
    function initHeaderScroll() {
        if (header) {
            window.addEventListener('scroll', function() {
                if (window.scrollY > 100) {
                    header.style.background = 'rgba(255, 255, 255, 0.98)';
                    header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
                } else {
                    header.style.background = 'rgba(255, 255, 255, 0.95)';
                    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
                }
            });
        }
    }

    // ===================================
    // SCROLL FLUIDE VERS LES SECTIONS
    // ===================================
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ===================================
    // ANIMATIONS AU SCROLL
    // ===================================
    function initScrollAnimations() {
        const fadeElements = document.querySelectorAll('.fade-in');
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        fadeElements.forEach(element => {
            observer.observe(element);
        });
    }

    // ===================================
    // SLIDER DE TÉMOIGNAGES
    // ===================================
    function initTestimonialsSlider() {
        const testimonials = document.querySelectorAll('.testimonial-item');
        const dots = document.querySelectorAll('.dot');
        
        if (testimonials.length === 0) return;

        function showTestimonial(index) {
            // Masquer tous les témoignages
            testimonials.forEach((testimonial, i) => {
                testimonial.classList.remove('active');
                if (dots[i]) dots[i].classList.remove('active');
            });
            
            // Afficher le témoignage courant
            if (testimonials[index]) {
                testimonials[index].classList.add('active');
                if (dots[index]) dots[index].classList.add('active');
            }
        }

        function nextTestimonial() {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }

        function startSlider() {
            testimonialInterval = setInterval(nextTestimonial, 5000);
        }

        function stopSlider() {
            if (testimonialInterval) {
                clearInterval(testimonialInterval);
            }
        }

        // Initialiser le premier témoignage
        showTestimonial(0);
        
        // Gérer les clics sur les dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                currentTestimonial = index;
                showTestimonial(currentTestimonial);
                stopSlider();
                startSlider();
            });
        });

        // Démarrer le slider automatique
        startSlider();

        // Pause au survol
        const sliderContainer = document.querySelector('.testimonials-slider');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', stopSlider);
            sliderContainer.addEventListener('mouseleave', startSlider);
        }
    }

    // ===================================
    // LIGHTBOX POUR LA GALERIE
    // ===================================
    function initLightbox() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        const lightbox = document.querySelector('.lightbox');
        const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
        const lightboxClose = document.querySelector('.lightbox-close');

        if (!lightbox) {
            // Créer la lightbox si elle n'existe pas
            const lightboxHTML = `
                <div class="lightbox">
                    <span class="lightbox-close">&times;</span>
                    <img src="" alt="">
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', lightboxHTML);
            
            // Réassigner les variables
            const newLightbox = document.querySelector('.lightbox');
            const newLightboxImg = newLightbox.querySelector('img');
            const newLightboxClose = newLightbox.querySelector('.lightbox-close');
            
            initLightboxEvents(galleryItems, newLightbox, newLightboxImg, newLightboxClose);
        } else {
            initLightboxEvents(galleryItems, lightbox, lightboxImg, lightboxClose);
        }
    }

    function initLightboxEvents(galleryItems, lightbox, lightboxImg, lightboxClose) {
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                if (img && lightboxImg && lightbox) {
                    lightboxImg.src = img.src;
                    lightboxImg.alt = img.alt;
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        // Fermer la lightbox
        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        if (lightbox) {
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
        }

        // Fermer avec Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });

        function closeLightbox() {
            if (lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    }

    // ===================================
    // BOUTON RETOUR EN HAUT
    // ===================================
    function initBackToTop() {
        if (backToTopBtn) {
            window.addEventListener('scroll', function() {
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }
            });

            backToTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    // ===================================
    // VALIDATION DU FORMULAIRE DE CONTACT
    // ===================================
    function initFormValidation() {
        const contactForm = document.querySelector('#contact-form');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const formData = new FormData(contactForm);
                const errors = validateForm(formData);
                
                // Effacer les erreurs précédentes
                clearFormErrors();
                
                if (errors.length === 0) {
                    // Formulaire valide
                    submitForm(formData);
                } else {
                    // Afficher les erreurs
                    displayFormErrors(errors);
                }
            });

            // Validation en temps réel
            const inputs = contactForm.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                input.addEventListener('blur', function() {
                    validateField(this);
                });
                
                input.addEventListener('input', function() {
                    const errorElement = this.parentNode.querySelector('.form-error');
                    if (errorElement && errorElement.style.display === 'block') {
                        validateField(this);
                    }
                });
            });
        }
    }

    function validateForm(formData) {
        const errors = [];
        
        // Validation nom
        const nom = formData.get('nom');
        if (!nom || nom.trim().length < 2) {
            errors.push({
                field: 'nom',
                message: 'Le nom doit contenir au moins 2 caractères.'
            });
        }

        // Validation email
        const email = formData.get('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            errors.push({
                field: 'email',
                message: 'Veuillez saisir une adresse email valide.'
            });
        }

        // Validation téléphone (optionnel mais si rempli, doit être valide)
        const telephone = formData.get('telephone');
        if (telephone && telephone.trim() !== '') {
            const phoneRegex = /^(\+221)?[0-9\s\-]{8,15}$/;
            if (!phoneRegex.test(telephone.replace(/\s/g, ''))) {
                errors.push({
                    field: 'telephone',
                    message: 'Veuillez saisir un numéro de téléphone valide.'
                });
            }
        }

        // Validation sujet
        const sujet = formData.get('sujet');
        if (!sujet || sujet === '') {
            errors.push({
                field: 'sujet',
                message: 'Veuillez sélectionner un sujet.'
            });
        }

        // Validation message
        const message = formData.get('message');
        if (!message || message.trim().length < 10) {
            errors.push({
                field: 'message',
                message: 'Le message doit contenir au moins 10 caractères.'
            });
        }

        return errors;
    }

    function validateField(field) {
        const fieldName = field.name;
        const fieldValue = field.value;
        const errorElement = field.parentNode.querySelector('.form-error');
        
        let errorMessage = '';

        switch (fieldName) {
            case 'nom':
                if (!fieldValue || fieldValue.trim().length < 2) {
                    errorMessage = 'Le nom doit contenir au moins 2 caractères.';
                }
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!fieldValue || !emailRegex.test(fieldValue)) {
                    errorMessage = 'Veuillez saisir une adresse email valide.';
                }
                break;
            case 'telephone':
                if (fieldValue && fieldValue.trim() !== '') {
                    const phoneRegex = /^(\+221)?[0-9\s\-]{8,15}$/;
                    if (!phoneRegex.test(fieldValue.replace(/\s/g, ''))) {
                        errorMessage = 'Veuillez saisir un numéro de téléphone valide.';
                    }
                }
                break;
            case 'sujet':
                if (!fieldValue || fieldValue === '') {
                    errorMessage = 'Veuillez sélectionner un sujet.';
                }
                break;
            case 'message':
                if (!fieldValue || fieldValue.trim().length < 10) {
                    errorMessage = 'Le message doit contenir au moins 10 caractères.';
                }
                break;
        }

        if (errorElement) {
            if (errorMessage) {
                errorElement.textContent = errorMessage;
                errorElement.style.display = 'block';
                field.style.borderColor = '#e74c3c';
            } else {
                errorElement.style.display = 'none';
                field.style.borderColor = '#0B614B';
            }
        }
    }

    function clearFormErrors() {
        const errorElements = document.querySelectorAll('.form-error');
        const inputElements = document.querySelectorAll('#contact-form input, #contact-form textarea, #contact-form select');
        
        errorElements.forEach(error => {
            error.style.display = 'none';
        });
        
        inputElements.forEach(input => {
            input.style.borderColor = '#e0e0e0';
        });
    }

    function displayFormErrors(errors) {
        errors.forEach(error => {
            const field = document.querySelector(`[name="${error.field}"]`);
            if (field) {
                const errorElement = field.parentNode.querySelector('.form-error');
                if (errorElement) {
                    errorElement.textContent = error.message;
                    errorElement.style.display = 'block';
                    field.style.borderColor = '#e74c3c';
                }
            }
        });
    }

    function submitForm(formData) {
        const submitBtn = document.querySelector('#contact-form button[type="submit"]');
        const originalText = submitBtn ? submitBtn.textContent : '';
        
        if (submitBtn) {
            submitBtn.textContent = 'Envoi en cours...';
            submitBtn.disabled = true;
        }

        // Simuler l'envoi du formulaire (remplacer par votre logique d'envoi)
        setTimeout(() => {
            showAlert('Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.', 'success');
            
            // Réinitialiser le formulaire
            const form = document.querySelector('#contact-form');
            if (form) {
                form.reset();
            }
            
            if (submitBtn) {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        }, 1500);
    }

    function showAlert(message, type = 'success') {
        // Supprimer les alertes existantes
        const existingAlerts = document.querySelectorAll('.alert');
        existingAlerts.forEach(alert => alert.remove());
        
        const alertHTML = `
            <div class="alert alert-${type}">
                ${message}
            </div>
        `;
        
        const form = document.querySelector('#contact-form');
        if (form) {
            form.insertAdjacentHTML('beforebegin', alertHTML);
            
            // Supprimer l'alerte après 5 secondes
            setTimeout(() => {
                const alert = document.querySelector('.alert');
                if (alert) {
                    alert.remove();
                }
            }, 5000);
        }
    }

    // ===================================
    // NAVIGATION ACTIVE
    // ===================================
    function initActiveNavigation() {
        const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
        const sections = document.querySelectorAll('section[id]');
        
        if (sections.length === 0) return;

        function updateActiveLink() {
            let current = '';
            const scrollPosition = window.scrollY + 200; // Offset pour le header

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', updateActiveLink);
        updateActiveLink(); // Initialiser
    }

    // ===================================
    // PARTICULES HERO
    // ===================================
    function initHeroParticles() {
        const heroSection = document.querySelector('.hero');
        if (!heroSection) return;

        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'hero-particles';
        heroSection.appendChild(particlesContainer);

        // Créer des particules
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Taille aléatoire
            const size = Math.random() * 6 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            // Position aléatoire
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            // Délai d'animation aléatoire
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
            
            particlesContainer.appendChild(particle);
        }
    }

    // ===================================
    // EFFET DE TYPING POUR LE HERO
    // ===================================
    function initTypingEffect() {
        const typingElement = document.querySelector('.typing-text');
        if (!typingElement) return;

        const texts = [
            "Excellence dans l'enseignement coranique",
            "Formation spirituelle et intellectuelle",
            "Un avenir meilleur par l'éducation"
        ];
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeText() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000; // Pause avant de supprimer
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typeSpeed = 500; // Pause avant le prochain texte
            }

            setTimeout(typeText, typeSpeed);
        }

        typeText();
    }

    // ===================================
    // COMPTEURS ANIMÉS
    // ===================================
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const increment = target / 100;
            let current = 0;
            
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                counter.textContent = target;
                                clearInterval(timer);
                            } else {
                                counter.textContent = Math.floor(current);
                            }
                        }, 20);
                        observer.unobserve(counter);
                    }
                });
            });
            
            observer.observe(counter);
        });
    }

    // ===================================
    // GESTION DES BOUTONS WHATSAPP
    // ===================================
    function initWhatsAppButtons() {
        const whatsappButtons = document.querySelectorAll('.whatsapp-btn');
        
        whatsappButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const phone = this.getAttribute('data-phone') || '+221775083969';
                const message = this.getAttribute('data-message') || 'Bonjour, je souhaite obtenir des informations sur l\'Institut Elhadji Bouba Touré.';
                const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
            });
        });
    }

    // ===================================
    // LAZY LOADING DES IMAGES
    // ===================================
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ===================================
    // INITIALISATION GLOBALE
    // ===================================
    function init() {
        console.log('🕌 Institut Elhadji Bouba Touré - Site Web Initialisé');
        
        // Initialiser tous les modules
        initBurgerMenu();
        initHeaderScroll();
        initSmoothScroll();
        initScrollAnimations();
        initTestimonialsSlider();
        initLightbox();
        initBackToTop();
        initFormValidation();
        initActiveNavigation();
        initHeroParticles();
        initTypingEffect();
        initCounters();
        initWhatsAppButtons();
        initLazyLoading();
        
        // Créer le bouton retour en haut s'il n'existe pas
        if (!backToTopBtn) {
            const backToTopHTML = `
                <button class="back-to-top" aria-label="Retour en haut">
                    <i class="fas fa-arrow-up"></i>
                </button>
            `;
            document.body.insertAdjacentHTML('beforeend', backToTopHTML);
            initBackToTop();
        }
    }

    // Démarrer l'initialisation
    init();

    // ===================================
    // GESTION DES ERREURS GLOBALES
    // ===================================
    window.addEventListener('error', function(e) {
        console.error('Erreur JavaScript:', e.error);
    });

    // ===================================
    // PERFORMANCE MONITORING
    // ===================================
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`⚡ Site chargé en ${Math.round(loadTime)}ms`);
    });

    // ===================================
    // ACCESSIBILITÉ
    // ===================================
    
    // Gestion du focus clavier
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });

    // Skip to content
    const skipLink = document.querySelector('.skip-to-content');
    if (skipLink) {
        skipLink.addEventListener('click', function(e) {
            e.preventDefault();
            const mainContent = document.querySelector('main') || document.querySelector('#main-content');
            if (mainContent) {
                mainContent.focus();
                mainContent.scrollIntoView();
            }
        });
    }

});

// ===================================
// FONCTIONS UTILITAIRES GLOBALES
// ===================================

// Fonction pour formater les numéros de téléphone
function formatPhone(phone) {
    return phone.replace(/\D/g, '').replace(/(\d{3})(\d{2})(\d{2})(\d{3})/, '+221 $1 $2 $3 $4');
}

// Fonction pour valider un email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Fonction pour débouncer les événements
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

// Fonction pour throttler les événements
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Fonction pour détecter si on est sur mobile
function isMobile() {
    return window.innerWidth <= 768;
}

// Fonction pour détecter le navigateur
function getBrowser() {
    const userAgent = navigator.userAgent;
    if (userAgent.includes('Chrome')) return 'Chrome';
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('Safari')) return 'Safari';
    if (userAgent.includes('Edge')) return 'Edge';
    return 'Unknown';
}

// Fonction pour copier du texte dans le presse-papiers
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Texte copié dans le presse-papiers');
        });
    } else {
        // Fallback pour les navigateurs plus anciens
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showToast('Texte copié dans le presse-papiers');
    }
}

// Fonction pour afficher des notifications toast
function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    const style = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-green);
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    toast.style.cssText = style;
    document.body.appendChild(toast);
    
    // Animation d'entrée
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Animation de sortie
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, duration);
}

    // ===================================
    // EFFETS PARALLAX HÉROS
    // ===================================
    function initHeroParallax() {
        const hero = document.querySelector('.hero');
        if (!hero || isMobile()) return; // Désactiver sur mobile pour les performances

        const handleScroll = throttle(() => {
            const scrolled = window.pageYOffset;
            const heroHeight = hero.offsetHeight;
            
            if (scrolled <= heroHeight) {
                const speed = scrolled * 0.5;
                hero.style.transform = `translateY(${speed}px)`;
                
                // Effet de fade out progressif
                const opacity = Math.max(0, 1 - (scrolled / heroHeight));
                hero.style.opacity = opacity;
            }
        }, 16);

        window.addEventListener('scroll', handleScroll);
    }

    // ===================================
    // ANIMATION DES ÉLÉMENTS HÉROS
    // ===================================
    function animateHeroElements() {
        const heroContent = document.querySelector('.hero-content');
        if (!heroContent) return;

        // Effet de typing pour le sous-titre
        const typingText = heroContent.querySelector('.typing-text');
        if (typingText) {
            typeWriter(typingText, typingText.textContent, 100);
        }

        // Animation séquentielle des éléments
        const elements = heroContent.querySelectorAll('h1, .subtitle, .cta-buttons');
        elements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                el.style.transition = 'all 0.8s ease';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 300 * (index + 1));
        });
    }

    // ===================================
    // FONCTION TYPEWRITER
    // ===================================
    function typeWriter(element, text, speed = 100) {
        element.textContent = '';
        let i = 0;
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        setTimeout(type, 1000); // Délai avant le début de l'animation
    }

    // ===================================
    // CHANGEMENT DYNAMIQUE D'ARRIÈRE-PLAN
    // ===================================
    function initDynamicHeroBackground() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        // Array d'images de fallback si l'image principale ne se charge pas
        const fallbackImages = [
            'assets/images/hero-bg.jpg',
            'assets/images/islamic-pattern.jpg',
            'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiPjxwYXRoIGQ9Im0wIDBoMTAwdjEwMEgweiIgZmlsbD0iIzBCNjE0QiIvPjxwYXRoIGQ9Im01MCA1MGE0MCA0MCAwIDEgMCAwIDAgNDAgNDAgMCAxIDAgMCAwIiBmaWxsPSIjQzE5QTZCIiBvcGFjaXR5PSIuMiIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNhKSIvPjwvc3ZnPg=='
        ];

        // Vérifier si l'image principale se charge
        const currentBg = window.getComputedStyle(hero).backgroundImage;
        if (currentBg && currentBg !== 'none') {
            const img = new Image();
            const match = currentBg.match(/url\(['"]?([^'"]+)['"]?\)/);
            
            if (match && match[1]) {
                img.onload = () => {
                    hero.classList.add('bg-loaded');
                };
                
                img.onerror = () => {
                    // Si l'image principale échoue, utiliser une image de fallback
                    hero.style.backgroundImage = `linear-gradient(135deg, rgba(11, 97, 75, 0.9), rgba(193, 154, 107, 0.8)), url('${fallbackImages[0]}')`;
                };
                
                img.src = match[1];
            }
        }
    }

    // Initialiser les effets héros
    initHeroParallax();
    animateHeroElements();
    initDynamicHeroBackground();

// Export pour utilisation externe si nécessaire
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatPhone,
        isValidEmail,
        debounce,
        throttle,
        isMobile,
        getBrowser,
        copyToClipboard,
        showToast,
        typeWriter,
        initHeroParallax,
        animateHeroElements
    };
}