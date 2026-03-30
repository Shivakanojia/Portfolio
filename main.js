// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Mobile Navigation Toggle ---
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
            navLinks.style.flexDirection = "column";
            navLinks.style.position = "absolute";
            navLinks.style.top = "70px";
            navLinks.style.left = "0";
            navLinks.style.width = "100%";
            navLinks.style.background = "rgba(2, 18, 14, 0.95)";
            navLinks.style.padding = "2rem";
            navLinks.style.borderRadius = "0 0 20px 20px";
            navLinks.style.backdropFilter = "blur(10px)";
        });
    }

    // --- 2. GSAP Animations ---
    
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initial Hero Animation
    const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    heroTimeline.fromTo(".greeting", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 })
                .fromTo(".name", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 }, "-=0.6")
                .fromTo(".title", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, "-=0.6")
                .fromTo(".summary", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, "-=0.6")
                .fromTo(".hero-actions", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.8 }, "-=0.4")
                .fromTo(".glass-navbar", { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1 }, "-=1");

    // Scroll Animations for sections
    
    // Reveal Text elements
    gsap.utils.toArray('.reveal-text').forEach(text => {
        gsap.fromTo(text, 
            { opacity: 0, y: 30 },
            { 
                scrollTrigger: {
                    trigger: text,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                opacity: 1, 
                y: 0, 
                duration: 0.8,
                ease: "power2.out"
            }
        );
    });

    // Reveal Glass Cards (Staggered)
    const sections = ['#about', '#skills', '#projects', '#education', '#certificates', '#contact'];
    
    sections.forEach(secId => {
        const section = document.querySelector(secId);
        if(!section) return;

        const cards = section.querySelectorAll('.reveal-card');
        
        gsap.fromTo(cards, 
            { opacity: 0, y: 50 },
            { 
                scrollTrigger: {
                    trigger: section,
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                },
                opacity: 1, 
                y: 0, 
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out"
            }
        );
    });

});
