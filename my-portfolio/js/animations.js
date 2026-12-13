/* =====================================
   FOUNDMORTAL - ANIMATION ENGINE
===================================== */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const intro = document.querySelector("#intro");


// =====================================
// 1. INTRO ANIMATION
// =====================================

if (!prefersReducedMotion && typeof gsap !== "undefined") {

    gsap.registerPlugin(ScrollTrigger);

    const introTimeline = gsap.timeline({
        onComplete: () => {
            intro.style.display = "none";
        }
    });

    introTimeline
        .to(".intro-line", {
            width: "180px",
            duration: 0.8,
            ease: "power2.inOut"
        })

        .to(".intro-logo", {
            opacity: 0,
            y: -25,
            duration: 0.5
        })

        .to(".intro-screen", {
            yPercent: -100,
            duration: 1.2,
            ease: "power4.inOut"
        });


    // =====================================
    // 2. HERO TEXT REVEAL
    // =====================================

    gsap.from(".hero-content .reveal", {
        y: 60,
        opacity: 0,
        duration: 1.3,
        stagger: 0.16,
        ease: "power4.out",
        delay: 1.8
    });


    // =====================================
    // 3. CINEMATIC CAMERA MOVEMENT
    // =====================================

    const desktop = window.matchMedia(
        "(min-width: 992px)"
    ).matches;

    if (desktop) {

        gsap.to(".hero-image", {
            scale: 1.18,
            yPercent: 8,
            ease: "none",

            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 1
            }
        });

    }


    // =====================================
    // 4. MOUSE PARALLAX
    // =====================================

    if (desktop) {

        const hero = document.querySelector(".hero");

        hero.addEventListener("mousemove", (event) => {

            const x = (event.clientX / window.innerWidth) - 0.5;
            const y = (event.clientY / window.innerHeight) - 0.5;

            gsap.to(".hero-image", {
                x: x * -20,
                y: y * -15,
                duration: 1,
                ease: "power2.out",
                overwrite: "auto"
            });

            gsap.to(".parallax-layer", {
                x: x * 30,
                y: y * 20,
                duration: 1.2,
                ease: "power2.out",
                overwrite: "auto"
            });

            gsap.to(".hero-content", {
                x: x * 8,
                y: y * 5,
                duration: 1.2,
                ease: "power2.out",
                overwrite: "auto"
            });

        });

    }


    // =====================================
    // 5. FLOATING PARTICLES
    // =====================================

    const particleContainer = document.querySelector("#particles");

    if (particleContainer) {

        const particleCount = desktop ? 35 : 12;

        for (let i = 0; i < particleCount; i++) {

            const particle = document.createElement("span");

            particle.classList.add("particle");

            particle.style.left = Math.random() * 100 + "%";
            particle.style.top = Math.random() * 100 + "%";

            particle.style.animationDuration =
                (5 + Math.random() * 8) + "s";

            particle.style.animationDelay =
                Math.random() * 8 + "s";

            particleContainer.appendChild(particle);

        }

    }


    // =====================================
    // 6. SECTION REVEALS
    // =====================================

    gsap.utils.toArray(".content-section").forEach(section => {

        gsap.from(section.querySelectorAll(".section-label, h2"), {

            y: 70,
            opacity: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: "power3.out",

            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                once: true
            }

        });

    });


} else {

    // REDUCED MOTION FALLBACK

    intro.style.display = "none";

    document.querySelectorAll(".reveal").forEach(element => {
        element.style.opacity = "1";
    });

}