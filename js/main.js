document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Menu Toggle
    initMobileNav();

    // 2. Active Page Link Indicator
    highlightActiveLink();

    // 3. Gallery Category Filters (for gallery.html)
    initGalleryFilters();

    // 4. Image Lightbox Viewer (for gallery.html)
    initLightbox();

    // 5. Contact Form Handler (for contact.html)
    initContactForm();
});

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
    const toggleBtn = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (toggleBtn && navLinks) {
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('active');
            
            // Toggle hamburger icon appearance
            if (navLinks.classList.contains('active')) {
                toggleBtn.innerHTML = '✕';
            } else {
                toggleBtn.innerHTML = '☰';
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !toggleBtn.contains(e.target)) {
                navLinks.classList.remove('active');
                toggleBtn.innerHTML = '☰';
            }
        });
    }
}

/**
 * Highlight Active Link in Navbar based on current page URL
 */
function highlightActiveLink() {
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
    const navLinksList = document.querySelectorAll('.nav-links a');

    navLinksList.forEach(link => {
        const linkPath = link.getAttribute('href');
        // Extract the filename from href (e.g. "./home.html" -> "home.html")
        const linkFile = linkPath.replace('./', '');
        
        // Match conditions: if direct filename matches or if pageName is empty (root index) and link is home.html
        if (linkFile === pageName || (pageName === '' && linkFile === 'home.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Interactive Gallery Filter Logic
 */
function initGalleryFilters() {
    const filterTabs = document.querySelector('.filter-tabs');
    if (!filterTabs) return;

    const filterButtons = filterTabs.querySelectorAll('.filter-tab-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and add to clicked
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                // Check if card matches filter or filter is "all"
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.classList.remove('hidden');
                    // Force repaint then fade in
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 300); // Wait for transition duration
                }
            });
        });
    });
}

/**
 * Custom Lightbox Modal logic
 */
function initLightbox() {
    // Create and append Lightbox elements dynamically if not already in markup
    let lightbox = document.getElementById('lightbox-modal');
    
    // Check if gallery container exists, lightbox is only initialized if needed
    const hasGallery = document.querySelector('.gallery-grid') || document.querySelector('.state-gallery-grid');
    if (!hasGallery) return;

    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'lightbox-modal';
        lightbox.className = 'lightbox-modal';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close" aria-label="Close Lightbox">&times;</button>
                <img class="lightbox-img" src="" alt="Lightbox image">
                <div class="lightbox-caption"></div>
            </div>
        `;
        document.body.appendChild(lightbox);
    }

    const closeBtn = lightbox.querySelector('.lightbox-close');
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');

    // Select all cards with images in gallery or state pages
    const imageCards = document.querySelectorAll('.gallery-grid img, .state-gallery-card img, .hero img');

    imageCards.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            const src = img.getAttribute('src');
            
            // Try to find a caption or title
            let captionText = '';
            // Case 1: Bootstrap card format (img next to card-body)
            const cardBody = img.parentElement.querySelector('.card-body h5') || img.parentElement.nextElementSibling?.querySelector('h5');
            if (cardBody) {
                captionText = cardBody.innerText;
            } else {
                // Case 2: Alt attribute or state title
                captionText = img.getAttribute('alt') || img.parentElement.parentElement.querySelector('h5')?.innerText || '';
            }

            lightboxImg.src = src;
            lightboxCaption.innerText = captionText;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock background scroll
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeLightbox);
    
    // Close lightbox on click outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

/**
 * Contact Form Verification & Toast notifications
 */
function initContactForm() {
    const contactForm = document.querySelector('form');
    if (!contactForm) return;

    // We only process if it is a contact page with inputs
    const submitBtn = contactForm.querySelector('button[type="submit"]') || contactForm.querySelector('button');
    if (!submitBtn) return;

    // Setup toast notification element if not present
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Perform basic validations
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('mo');

        if (nameInput && nameInput.value.trim() === '') {
            showToast('Please enter your name.', 'error');
            nameInput.focus();
            return;
        }

        if (emailInput && !validateEmail(emailInput.value.trim())) {
            showToast('Please enter a valid email address.', 'error');
            emailInput.focus();
            return;
        }

        if (phoneInput && phoneInput.value.trim().length !== 10) {
            showToast('Please enter a valid 10-digit mobile number.', 'error');
            phoneInput.focus();
            return;
        }

        // Simulate successful submit
        showToast('Thank you! Your inquiry has been submitted successfully.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

/**
 * Show animated toast message
 */
function showToast(message, type = 'success') {
    const container = document.querySelector('.toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    if (type === 'error') {
        toast.style.borderLeftColor = '#ef4444'; // Red for error
        toast.innerHTML = `
            <span class="toast-icon" style="color: #ef4444;">⚠️</span>
            <span class="toast-message">${message}</span>
        `;
    } else {
        toast.innerHTML = `
            <span class="toast-icon">✓</span>
            <span class="toast-message">${message}</span>
        `;
    }

    container.appendChild(toast);

    // Fade in
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);

    // Dismiss after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 4000);
}

/**
 * Validate Email address format
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
