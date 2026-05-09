// ==================== SEPARATED JAVASCRIPT ====================
// Smooth scroll animation enhancement and any interactive behaviors
document.addEventListener('DOMContentLoaded', function() {
    // All interactive behaviors (if any additional future features)
    // The scroll behavior is handled by CSS scroll-behavior: smooth
    console.log('Interactive climate awareness project loaded');
    
    // Optional: Add active navigation highlight on scroll
    const sections = document.querySelectorAll('section, #home');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    function updateActiveNav() {
        let current = '';
        const scrollPos = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.style.color = '';
            link.style.background = '';
            if (link.getAttribute('href') === '#' + current) {
                link.style.color = 'var(--green-bright)';
                link.style.background = 'rgba(82,183,136,0.15)';
            } else {
                link.style.color = 'rgba(255,255,255,0.7)';
                link.style.background = 'transparent';
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
    
    // Ensure all external links open safely
    const externalLinks = document.querySelectorAll('a[href^="http"]');
    externalLinks.forEach(link => {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    });
});