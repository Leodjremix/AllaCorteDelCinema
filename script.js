// Registra il plugin ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Funzione di inizializzazione per assicurarsi che il DOM sia caricato
document.addEventListener("DOMContentLoaded", () => {

    /* -----------------------------------------------------------------
       1. HERO ANIMATION (Titoli di testa)
    ----------------------------------------------------------------- */
    const heroTl = gsap.timeline();

    heroTl.to(".hero-title", {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "power3.out",
        delay: 0.5
    })
    .to(".hero-subtitle", {
        opacity: 1,
        duration: 1.5,
        ease: "power2.out"
    }, "-=1")
    .to(".scroll-indicator", {
        opacity: 1,
        bottom: "5vh",
        duration: 1,
        ease: "back.out(1.7)"
    }, "-=0.5");

    /* -----------------------------------------------------------------
       2. ABOUT SECTION (Chi Siamo)
    ----------------------------------------------------------------- */
    const fadeTexts = gsap.utils.toArray(".fade-text");

    fadeTexts.forEach((text) => {
        gsap.to(text, {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: text,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    });

    /* -----------------------------------------------------------------
       3. DIETRO LE QUINTE SECTION (New)
    ----------------------------------------------------------------- */
    const dietrosLeft = gsap.utils.toArray(".fade-text-left");

    // Animate texts sliding in from left
    dietrosLeft.forEach((text) => {
        gsap.to(text, {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: text,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // Parallax effect on the behind the scenes image
    gsap.to(".parallax-img", {
        yPercent: -20, // Move image up slightly as user scrolls down
        ease: "none",
        scrollTrigger: {
            trigger: ".parallax-img-container",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    /* -----------------------------------------------------------------
       4. CORE SECTION (Il Cinema...)
    ----------------------------------------------------------------- */
    const coreSection = document.querySelector("#core");
    const coreTexts = gsap.utils.toArray(".core-text");

    gsap.to(".core-bg", {
        scale: 1,
        opacity: 0.5,
        ease: "none",
        scrollTrigger: {
            trigger: coreSection,
            start: "top center",
            end: "bottom center",
            scrub: true
        }
    });

    gsap.to(".core-text-blocks", {
        y: () => -(coreTexts.length * window.innerHeight) + window.innerHeight * 0.5,
        ease: "none",
        scrollTrigger: {
            trigger: coreSection,
            start: "top top",
            end: () => "+=" + (coreTexts.length * window.innerHeight),
            pin: true,
            scrub: 1,
            anticipatePin: 1
        }
    });

    coreTexts.forEach((text) => {
        gsap.fromTo(text,
            { opacity: 0.2, scale: 0.8 },
            {
                opacity: 1,
                scale: 1,
                scrollTrigger: {
                    trigger: text,
                    start: "top center+=20%",
                    end: "top center-=20%",
                    scrub: true
                }
            }
        );
    });

    /* -----------------------------------------------------------------
       5. EDIZIONI PASSATE SECTION (Immersive Timeline)
    ----------------------------------------------------------------- */
    const edizioniBlocks = gsap.utils.toArray(".edizione-block");

    edizioniBlocks.forEach((block) => {
        const year = block.querySelector(".edizione-year");
        const cards = block.querySelectorAll(".card");

        // Populate the data-year attribute for the CSS pseudo-element
        if(year) {
            year.setAttribute('data-year', year.textContent.trim());
        }

        // Create a timeline for each block
        const blockTl = gsap.timeline({
            scrollTrigger: {
                trigger: block,
                start: "top 70%",
                toggleActions: "play none none reverse"
            }
        });

        // Fade in the header
        blockTl.fromTo(block.querySelector(".edizione-header"),
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
        );

        // Animate cards up and fade in
        cards.forEach((card, i) => {
            blockTl.to(card, {
                opacity: 1,
                y: 0, // Resets the initial Y offset
                duration: 1.2,
                ease: "back.out(1.2)"
            }, "-=0.6"); // Overlap animations
        });

        // Add subtle parallax to the images inside the cards on scroll
        cards.forEach((card) => {
            const img = card.querySelector("img");
            gsap.fromTo(img,
                { scale: 1.1, yPercent: 10 },
                {
                    scale: 1, yPercent: -5,
                    scrollTrigger: {
                        trigger: card,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true
                    }
                }
            );
        });
    });

    /* -----------------------------------------------------------------
       6. FOOTER (Titoli di coda)
    ----------------------------------------------------------------- */
    gsap.from("#footer .container", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#footer",
            start: "top 95%",
            toggleActions: "play none none reverse"
        }
    });

    // Resize handler
    window.addEventListener("resize", () => {
        ScrollTrigger.refresh();
    });

});