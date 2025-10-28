document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav a');

    // Mark active link based on current URL path (works across pages)
    const setActiveFromLocation = () => {
        const path = location.pathname.split('/').pop();
        navLinks.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === path || (a.getAttribute('href') === 'index.html' && path === ''));
        });
    };

    // Attach click handlers to add immediate feedback (keeps existing behavior)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            link.classList.add('active');
        });
    });

    setActiveFromLocation();
    
    /* Contact form handling: build mailto link and open user's mail client */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const status = document.getElementById('contact-status');

            if (!name || !email || !message) {
                status.textContent = 'Veuillez remplir tous les champs.';
                return;
            }

            const to = 'NHHK266@GMAIL.COM';
            const subject = encodeURIComponent(`Message du site — ${name}`);
            const body = encodeURIComponent(`Nom: ${name}%0AEmail: ${email}%0A%0A${message}`);

            // Open default mail client
            window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
            status.textContent = 'Ouverture de votre client mail...';
        });
    }
});
