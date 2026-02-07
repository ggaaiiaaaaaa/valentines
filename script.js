// ===== VALENTINE'S DAY INTERACTIVE WEBSITE =====

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initCustomCursor();
    initParticles();
    initHeroSparkles();
    initSmoothScroll();
    initTimelineAnimations();
    initTimelineModals();
    initGalleryFlip();
    initTypingAnimation();
    initChoiceButtons();
    initValentineButtons();
    initMusicToggle();
    initScrollAnimations();
    initReasonCards();
    initBucketList();
    initMeaningCards();
});

// ===== CUSTOM CURSOR =====
function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    if (!cursor) return;

    // Only on desktop
    if (window.innerWidth <= 768) {
        cursor.style.display = 'none';
        return;
    }

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .timeline-card, .polaroid');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
}

// ===== FLOATING PARTICLES =====
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const emojis = ['💜', '💕', '✨', '💫', '🦋', '💗'];
    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
        createParticle(container, emojis);
    }

    // Continuously create new particles
    setInterval(() => {
        if (container.children.length < particleCount) {
            createParticle(container, emojis);
        }
    }, 2000);
}

function createParticle(container, emojis) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (10 + Math.random() * 10) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    particle.style.fontSize = (0.8 + Math.random() * 0.8) + 'rem';
    container.appendChild(particle);

    // Remove particle after animation
    particle.addEventListener('animationend', () => {
        particle.remove();
    });
}

// ===== HERO SPARKLES =====
function initHeroSparkles() {
    const container = document.getElementById('heroSparkles');
    if (!container) return;

    const sparkles = ['✨', '💫', '⭐'];

    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('span');
        sparkle.className = 'sparkle';
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        sparkle.style.animationDuration = (2 + Math.random() * 2) + 's';
        container.appendChild(sparkle);
    }
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    const startButton = document.getElementById('startStory');
    if (!startButton) return;

    startButton.addEventListener('click', () => {
        const timeline = document.getElementById('timeline');
        if (timeline) {
            timeline.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// ===== TIMELINE ANIMATIONS =====
function initTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });

    timelineItems.forEach(item => observer.observe(item));
}

// ===== TIMELINE MODALS =====
function initTimelineModals() {
    const modal = document.getElementById('timelineModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalText = document.getElementById('modalText');
    const modalClose = modal?.querySelector('.modal-close');
    const modalOverlay = modal?.querySelector('.modal-overlay');

    const modalContent = {
        1: {
            title: 'When It All Began',
            text: 'I remember those days that I was so nervous I could barely think straight. I dont know if thats already the right for confessing my feelings to you hehehe. But the moment I saw you, all my worries melted away. We talked and I gave you my gift since it was your debut that night and confessed my feelings for you.  That night, I knew I had found someone truly special.'
        },
        2:{
            title: 'First Chat',
            text: 'I remember that our first chat, when it was after your debut celebration. I didn\'t know that those simple chats after your debut will turn into forever. From that moment, something felt different, special, like the universe was telling me you were someone important.'
        }, 
        3: {
            title: 'The Moment I Knew',
            text: 'There was this moment when I looked at you and everything just clicked. My heart whispered that you were the one. We shared our dreams, our fears, our hopes for the future. That\'s when I knew - this is it, this is love, this is forever.'
        },
        4: {
            title: 'Still Falling For You',
            text: 'Every morning I wake up grateful that you\'re in my life. You\'ve made me a better person. Your kindness, your smile, your way of making everything brighter - I fall more in love with you each day. And I\'ll keep falling forever.'
        }
    };

    if (!modal) return;

    document.querySelectorAll('.timeline-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.dataset.modal;
            const content = modalContent[id];
            if (content) {
                modalTitle.textContent = content.title;
                modalText.textContent = content.text;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose?.addEventListener('click', closeModal);
    modalOverlay?.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// ===== GALLERY MODAL WITH CAROUSEL =====
function initGalleryFlip() {
    const polaroids = document.querySelectorAll('.polaroid');
    const modal = document.getElementById('memoryModal');
    const carouselImages = document.getElementById('carouselImages');
    const carouselDots = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const modalCaption = document.getElementById('memoryModalCaption');
    const modalMessage = document.getElementById('memoryModalMessage');
    const modalClose = document.getElementById('memoryModalClose');
    const modalOverlay = document.querySelector('.memory-modal-overlay');

    if (!modal) return;

    let currentIndex = 0;
    let images = [];

    // Update carousel position
    function updateCarousel() {
        if (carouselImages) {
            carouselImages.style.transform = `translateX(-${currentIndex * 100}%)`;
        }
        // Update dots
        document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    // Navigate to specific slide
    function goToSlide(index) {
        currentIndex = Math.max(0, Math.min(index, images.length - 1));
        updateCarousel();
    }

    // Previous slide
    function prevSlide() {
        currentIndex = currentIndex > 0 ? currentIndex - 1 : images.length - 1;
        updateCarousel();
    }

    // Next slide
    function nextSlide() {
        currentIndex = currentIndex < images.length - 1 ? currentIndex + 1 : 0;
        updateCarousel();
    }

    // Open modal with images
    polaroids.forEach(polaroid => {
        polaroid.addEventListener('click', () => {
            // Get data from polaroid
            const polaroidImage = polaroid.querySelector('.polaroid-image');
            const caption = polaroid.querySelector('.polaroid-caption');
            const message = polaroid.dataset.message;
            const dataImages = polaroid.dataset.images;

            // Clear previous images
            carouselImages.innerHTML = '';
            carouselDots.innerHTML = '';
            images = [];
            currentIndex = 0;

            // Get images - either from data-images attribute or from style
            if (dataImages) {
                // Multiple images from data-images attribute
                images = dataImages.split(',').map(img => img.trim());
            } else if (polaroidImage) {
                // Single image from background style
                const style = polaroidImage.getAttribute('style');
                const urlMatch = style ? style.match(/url\(['"]?([^'")\s]+)['"]?\)/) : null;
                if (urlMatch && urlMatch[1]) {
                    images = [urlMatch[1]];
                }
            }

            // Create image elements
            if (images.length > 0) {
                images.forEach((src, i) => {
                    const img = document.createElement('img');
                    img.src = src;
                    img.alt = `Memory ${i + 1}`;
                    carouselImages.appendChild(img);

                    // Create dot
                    const dot = document.createElement('div');
                    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
                    dot.addEventListener('click', () => goToSlide(i));
                    carouselDots.appendChild(dot);
                });
            }

            // Show/hide arrows based on number of images
            if (images.length <= 1) {
                prevBtn?.classList.add('hidden');
                nextBtn?.classList.add('hidden');
                carouselDots.style.display = 'none';
            } else {
                prevBtn?.classList.remove('hidden');
                nextBtn?.classList.remove('hidden');
                carouselDots.style.display = 'flex';
            }

            // Set caption and message
            if (caption) {
                modalCaption.textContent = caption.textContent;
            }
            if (message) {
                modalMessage.textContent = message;
            }

            // Reset carousel position
            updateCarousel();

            // Open modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Reinitialize Lucide icons
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });
    });

    // Navigation event listeners
    prevBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        prevSlide();
    });

    nextBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        nextSlide();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;

        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });

    // Close modal function
    function closeMemoryModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose?.addEventListener('click', closeMemoryModal);
    modalOverlay?.addEventListener('click', closeMemoryModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeMemoryModal();
        }
    });
}

// ===== TYPING ANIMATION =====
function initTypingAnimation() {
    const typingText = document.getElementById('typingText');
    const nextButton = document.getElementById('nextMessage');
    const dots = document.querySelectorAll('.dot');

    if (!typingText || !nextButton) return;

    const messages = [
        "From the moment I met you, I knew you were special. 💜",
        "You make every day brighter just by being you. Your smile is my favorite thing in the world.",
        "With you, I've found my best friend, my confidant, and my forever love.",
        "Thank you for being you. I love you more than words could ever express. 💕"
    ];

    let currentIndex = 0;
    let isTyping = false;

    function typeMessage(message) {
        typingText.textContent = '';
        isTyping = true;
        let i = 0;

        function type() {
            if (i < message.length) {
                typingText.textContent += message.charAt(i);
                i++;
                setTimeout(type, 40);
            } else {
                isTyping = false;
            }
        }

        type();
    }

    function updateDots() {
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function showMessage(index) {
        currentIndex = index;
        updateDots();
        typeMessage(messages[index]);
    }

    // Initial message
    showMessage(0);

    // Next button
    nextButton.addEventListener('click', () => {
        if (isTyping) return;
        currentIndex = (currentIndex + 1) % messages.length;
        showMessage(currentIndex);
    });

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            if (isTyping || index === currentIndex) return;
            showMessage(index);
        });
    });
}

// ===== CHOICE BUTTONS =====
function initChoiceButtons() {
    const section = document.getElementById('choice');
    const buttons = document.querySelectorAll('.choice-btn');
    const messageEl = document.getElementById('choiceMessage');
    const confettiContainer = document.getElementById('confetti');

    if (!section || !messageEl) return;

    const choices = {
        movie: "Let's cuddle up, grab some popcorn, and watch our favorite movie together. I'll hold you close all night. 🎬",
        talk: "Let's stay up all night talking about everything and nothing. Your voice is my favorite melody. 🌙",
        forever: "I choose you today, tomorrow, and every day after. You are my forever, my always, my everything. 💜"
    };

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const choice = btn.dataset.choice;

            // Update button states
            buttons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');

            // Update section class for background change
            section.className = 'choice-section ' + choice;

            // Show message
            messageEl.textContent = choices[choice];
            messageEl.classList.add('visible');

            // Create confetti for "forever" choice
            if (choice === 'forever' && confettiContainer) {
                createConfetti(confettiContainer);
            }
        });
    });
}

function createConfetti(container) {
    const emojis = ['💜', '💕', '✨', '💫', '🦋', '💗', '💜'];

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('span');
            confetti.className = 'confetti';
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
            container.appendChild(confetti);

            confetti.addEventListener('animationend', () => confetti.remove());
        }, i * 50);
    }
}

// ===== VALENTINE LETTER CARD =====
function initValentineButtons() {
    const envelopeTrigger = document.getElementById('envelopeTrigger');
    const letterOverlay = document.getElementById('letterOverlay');
    const letterCard = letterOverlay?.querySelector('.letter-card');
    const cardCover = document.getElementById('cardCover');
    const cardClose = document.getElementById('cardClose');
    const buttons = document.querySelectorAll('.btn-valentine');
    const celebration = document.getElementById('celebration');
    const celebrationHearts = document.getElementById('celebrationHearts');

    // Open letter overlay when envelope is clicked
    if (envelopeTrigger && letterOverlay) {
        envelopeTrigger.addEventListener('click', () => {
            letterOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Open the card (flip cover) when clicked
    if (cardCover && letterCard) {
        cardCover.addEventListener('click', () => {
            letterCard.classList.add('opened');
        });
    }

    // Close button functionality
    if (cardClose && letterOverlay && letterCard) {
        cardClose.addEventListener('click', () => {
            letterOverlay.classList.remove('active');
            letterCard.classList.remove('opened');
            document.body.style.overflow = '';
        });
    }

    // Close on overlay click (outside the card)
    if (letterOverlay && letterCard) {
        letterOverlay.addEventListener('click', (e) => {
            if (e.target === letterOverlay) {
                letterOverlay.classList.remove('active');
                letterCard.classList.remove('opened');
                document.body.style.overflow = '';
            }
        });
    }

    if (!celebration) return;

    // Celebration close button
    const celebrationClose = document.getElementById('celebrationClose');
    const confettiContainer = document.getElementById('celebrationConfetti');

    if (celebrationClose) {
        celebrationClose.addEventListener('click', () => {
            celebration.classList.remove('active');
            document.body.style.overflow = '';

            // Clear hearts and confetti after transition
            setTimeout(() => {
                if (celebrationHearts) celebrationHearts.innerHTML = '';
                if (confettiContainer) confettiContainer.innerHTML = '';
            }, 500);
        });
    }

    // Valentine button clicks trigger celebration
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();

            // Close letter overlay
            if (letterOverlay) {
                letterOverlay.classList.remove('active');
            }

            // Show celebration overlay
            celebration.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Create floating hearts
            if (celebrationHearts) {
                createCelebrationHearts(celebrationHearts);
            }

            // Create confetti
            if (confettiContainer) {
                createConfettiCelebration(confettiContainer);
            }

            // Send email notification
            sendValentineNotification();
        });
    });
}

// Create confetti pieces
function createConfettiCelebration(container) {
    container.innerHTML = '';

    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDuration = (3 + Math.random() * 3) + 's';
        confetti.style.animationDelay = Math.random() * 2 + 's';

        // Random sizes
        const size = 5 + Math.random() * 10;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';

        container.appendChild(confetti);
    }
}

function createCelebrationHearts(container) {
    container.innerHTML = '';
    const emojis = ['💜', '💕', '💗', '✨', '💫', '🦋'];

    for (let i = 0; i < 25; i++) {
        const heart = document.createElement('span');
        heart.className = 'celebration-heart';
        heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (1.5 + Math.random() * 1.5) + 'rem';
        heart.style.animationDuration = (3 + Math.random() * 3) + 's';
        heart.style.animationDelay = Math.random() * 3 + 's';
        container.appendChild(heart);
    }
}

// ===== MUSIC TOGGLE =====
function initMusicToggle() {
    const toggleBtn = document.getElementById('musicToggle');
    const audio = document.getElementById('bgMusic');
    const statusText = toggleBtn?.querySelector('.music-status');

    if (!toggleBtn || !audio) return;

    let isPlaying = false;

    toggleBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            toggleBtn.classList.remove('playing');
            if (statusText) statusText.textContent = 'Play Music';
        } else {
            audio.volume = 0.3;
            audio.play().catch(() => {
                console.log('Audio playback requires user interaction');
            });
            toggleBtn.classList.add('playing');
            if (statusText) statusText.textContent = 'Pause';
        }
        isPlaying = !isPlaying;
    });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));
}

// ===== REASON CARDS ANIMATION =====
function initReasonCards() {
    const reasonCards = document.querySelectorAll('.reason-card');

    if (!reasonCards.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
            }
        });
    }, { threshold: 0.1 });

    reasonCards.forEach(card => observer.observe(card));
}

// ===== BUCKET LIST TOGGLE =====
function initBucketList() {
    const bucketItems = document.querySelectorAll('.bucket-item');

    if (!bucketItems.length) return;

    bucketItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('checked');

            // Add a little celebration effect when checked
            if (item.classList.contains('checked')) {
                const checkbox = item.querySelector('.bucket-checkbox');
                if (checkbox) {
                    checkbox.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        checkbox.style.transform = 'scale(1)';
                    }, 200);
                }
            }
        });
    });

    // Add scroll animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 80);
            }
        });
    }, { threshold: 0.1 });

    bucketItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = 'all 0.5s ease ' + (index * 0.05) + 's';
        observer.observe(item);
    });
}

// ===== MEANING CARDS ANIMATION =====
function initMeaningCards() {
    const meaningCards = document.querySelectorAll('.meaning-card');

    if (!meaningCards.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    }, { threshold: 0.1 });

    meaningCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease ' + (index * 0.1) + 's';
        observer.observe(card);
    });
}

// ===== EMAIL NOTIFICATION (EmailJS - works on Netlify!) =====
// 
// SETUP INSTRUCTIONS:
// 1. Go to https://www.emailjs.com and sign up (free)
// 2. Create an Email Service (connect your Gmail)
// 3. Create an Email Template with these variables:
//    - {{to_email}} - your email to receive notification
//    - {{message}} - the notification message
//    - {{timestamp}} - when they clicked yes
// 4. Replace the values below with your EmailJS IDs
//
const EMAILJS_CONFIG = {
    publicKey: 'lKnLTIP9tBZfEai7f',      // EmailJS > Account > API Keys
    serviceId: 'service_a9vy78h',      // EmailJS > Email Services
    templateId: 'template_pgckli9',    // EmailJS > Email Templates
    toEmail: 'rhonjames95@gmail.com'   // Your email to receive notification
};

function sendValentineNotification() {
    // Initialize EmailJS (only once)
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_CONFIG.publicKey);

        // Send email notification
        emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
            to_email: EMAILJS_CONFIG.toEmail,
            message: '💜 She said YES! Your Valentine clicked Yes on your website!',
            timestamp: new Date().toLocaleString(),
            subject: '💜 She said YES! 💜'
        })
            .then(() => {
                console.log('💜 Valentine notification sent successfully!');
            })
            .catch((error) => {
                console.log('EmailJS pending setup - check console for details');
                console.log(error);
            });
    } else {
        console.log('EmailJS not loaded - check your internet connection');
    }
}
