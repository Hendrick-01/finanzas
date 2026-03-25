document.addEventListener('DOMContentLoaded', () => {
    // 1. Reveal animations on scroll
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        reveals.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            const revealPoint = 150;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // 2. Form Handling
    const form = document.getElementById('squeeze-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                countryCode: document.getElementById('country-code').value,
                phone: document.getElementById('phone').value
            };
            
            console.log('Lead Captured:', formData);
            localStorage.setItem('user_lead', JSON.stringify(formData));
            
            // Redirection to VSL
            window.location.href = 'vsl.html';
        });
    }

    // 3. Infinite Testimonial Carousel Logic
    const marquee = document.getElementById('testimonial-marquee');
    if (marquee) {
        // Clone contents to create seamless loop
        const originalContent = marquee.innerHTML;
        marquee.innerHTML = originalContent + originalContent + originalContent;
        
        let scrollPos = 0;
        let isPaused = false;
        const speed = 0.5; // Pixels per frame
        
        const animateMarquee = () => {
            if (!isPaused) {
                scrollPos -= speed;
                
                // Reset position seamlessly
                // All testimonials are in 3 sets, we reset when we pass the first set
                const firstSetWidth = marquee.scrollWidth / 3;
                if (Math.abs(scrollPos) >= firstSetWidth) {
                    scrollPos = 0;
                }
                
                marquee.style.transform = `translateX(${scrollPos}px)`;
            }
            requestAnimationFrame(animateMarquee);
        };

        // Pause on hover
        marquee.parentElement.addEventListener('mouseenter', () => isPaused = true);
        marquee.parentElement.addEventListener('mouseleave', () => isPaused = false);

        // Start animation
        animateMarquee();
    }

    // 4. Smooth scroll function
    window.scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // 5. VSL Button Delay (For vsl.html)
    const vslCta = document.getElementById('vsl-cta');
    if (vslCta) {
        vslCta.style.display = 'none';
        vslCta.style.opacity = '0';
        vslCta.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        vslCta.style.transform = 'translateY(20px)';
        
        // Show after 5 seconds (5000ms)
        setTimeout(() => {
            vslCta.style.display = 'flex';
            setTimeout(() => {
                vslCta.style.opacity = '1';
                vslCta.style.transform = 'translateY(0)';
            }, 100);
        }, 5000);
    }
});
