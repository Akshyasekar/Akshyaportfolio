// Smooth Scrolling for Navigation Links
// Smooth Scroll for Navigation & Buttons
document.querySelectorAll('nav a, .btn-touch, .btn-primary, .btn-outline').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');

        // Only apply smooth scroll if it's an internal link
        if (targetId.startsWith("#")) {
            e.preventDefault();
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80, // adjust for header height
                    behavior: 'smooth'
                });
            }
        }
    });
});


// Contact Form Submission
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}
