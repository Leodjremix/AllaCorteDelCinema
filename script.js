// Registra il plugin ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Funzione di inizializzazione per assicurarsi che il DOM sia caricato
document.addEventListener("DOMContentLoaded", () => {

    /* -----------------------------------------------------------------
       1. HERO ANIMATION (Intro "Titoli di testa")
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
    }, "-=1") // Inizia 1 secondo prima della fine dell'animazione precedente
    .to(".scroll-indicator", {
        opacity: 1,
        bottom: "5vh",
        duration: 1,
        ease: "back.out(1.7)"
    }, "-=0.5");

    // Parallax effect on hero background on scroll
    gsap.to("#hero", {
        backgroundPosition: `50% ${innerHeight / 2}px`,
        ease: "none",
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true // Lega l'animazione direttamente allo scroll
        }
    });

    /* -----------------------------------------------------------------
       2. ABOUT SECTION (Chi Siamo - Fade In on Scroll)
    ----------------------------------------------------------------- */
    const fadeTexts = gsap.utils.toArray(".fade-text");

    fadeTexts.forEach((text, i) => {
        gsap.to(text, {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: text,
                start: "top 80%", // Inizia quando la cima dell'elemento raggiunge l'80% dello schermo
                toggleActions: "play none none reverse" // play all'andata, reverse al ritorno
            }
        });
    });

    /* -----------------------------------------------------------------
       3. CORE SECTION ("Il Cinema..." - Scrollytelling Pinned)
    ----------------------------------------------------------------- */
    // Pin della sezione "core"
    const coreSection = document.querySelector("#core");
    const coreTexts = gsap.utils.toArray(".core-text");

    // Sfondo che zooma lentamente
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

    // Anima il contenitore del testo in base allo scroll
    gsap.to(".core-text-blocks", {
        y: () => -(coreTexts.length * window.innerHeight) + window.innerHeight * 0.5, // Scorri in su
        ease: "none",
        scrollTrigger: {
            trigger: coreSection,
            start: "top top",
            end: () => "+=" + (coreTexts.length * window.innerHeight), // L'end è lungo in base al numero di testi
            pin: true, // Blocca la sezione
            scrub: 1, // Sincronizza con ritardo per effetto fluido
            anticipatePin: 1
        }
    });

    // Fade per ogni blocco di testo individualmente mentre passa
    coreTexts.forEach((text, i) => {
        gsap.fromTo(text,
            { opacity: 0.2, scale: 0.8 },
            {
                opacity: 1,
                scale: 1,
                scrollTrigger: {
                    trigger: text,
                    start: "top center+=20%",
                    end: "top center-=20%",
                    scrub: true,
                    //markers: true // Uncomment for debugging
                }
            }
        );
    });

    /* -----------------------------------------------------------------
       4. TIMELINE SECTION (Le edizioni - Slide In)
    ----------------------------------------------------------------- */
    const timelineItems = gsap.utils.toArray(".timeline-item");

    timelineItems.forEach((item, i) => {
        // Determina la direzione da cui entrare (sinistra o destra)
        // Note: CSS already positions them using left/right. We animate X offset
        const xOffset = i % 2 === 0 ? -100 : 100; // Even comes from left (since they are pinned to left in logic), odd from right

        // CSS in styles.css:
        // nth-child(1) is odd -> right side -> comes from right
        // nth-child(2) is even -> left side -> comes from left

        // In CSS we used:
        // :nth-child(even) -> left:0
        // :nth-child(odd) -> left:50%
        // Let's rely on Y axis and simple opacity for consistency on mobile/desktop, or do X based on screen size.

        let animationConfig;

        if (window.innerWidth > 768) {
            // Desktop: Slide from sides
            animationConfig = {
                opacity: 1,
                y: 0,
                x: 0,
                duration: 1,
                ease: "back.out(1.5)",
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            };

            // Set initial state for desktop
            gsap.set(item, { x: (i+1) % 2 === 0 ? -50 : 50, y: 50, opacity: 0 }); // 1, 3 (odd) go right, 2 (even) go left

        } else {
            // Mobile: Just slide up
            animationConfig = {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: item,
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                }
            };
            gsap.set(item, { y: 50, opacity: 0 });
        }

        gsap.to(item, animationConfig);
    });

    /* -----------------------------------------------------------------
       5. FOOTER (Titoli di coda - Reveal da sotto)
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

    // Gestione del resize per aggiornare ScrollTrigger
    window.addEventListener("resize", () => {
        ScrollTrigger.refresh();
    });

});