// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        const navHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
        
        window.scrollTo({
            top: targetPosition - navHeight,
            behavior: 'smooth'
        });

        // Update active nav item
        document.querySelectorAll('.nav-link').forEach(navLink => {
            navLink.classList.remove('active');
        });
        this.classList.add('active');
    });
});

// Update active nav item on scroll
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navHeight = document.querySelector('.navbar').offsetHeight;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - navHeight - 100;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(navLink => {
        navLink.classList.remove('active');
        if (navLink.getAttribute('href').substring(1) === current) {
            navLink.classList.add('active');
        }
    });
});

// Add scroll indicator arrow
document.querySelectorAll('section').forEach(section => {
    if (section.nextElementSibling && section.nextElementSibling.tagName === 'SECTION') {
        const arrow = document.createElement('div');
        arrow.className = 'scroll-indicator';
        arrow.innerHTML = '<i class="fas fa-chevron-down"></i>';
        arrow.addEventListener('click', () => {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = section.nextElementSibling.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
        section.appendChild(arrow);
    }
});