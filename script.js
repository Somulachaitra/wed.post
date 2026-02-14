// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// 1. Initialize Smooth Scroll (Lenis)
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
    smooth: true,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. Custom Cursor
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

if (cursorDot && cursorOutline) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows immediately
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Outline follows with lag
        gsap.to(cursorOutline, {
            x: posX,
            y: posY,
            duration: 0.15,
            ease: "power2.out"
        });
    });

    // Cursor Hover Effects
    const hoverTargets = document.querySelectorAll('a, button, .theory-card');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursorOutline, {
                scale: 1.5,
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                duration: 0.2
            });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(cursorOutline, {
                scale: 1,
                backgroundColor: "transparent",
                duration: 0.2
            });
        });
    });
}


// 3. Hero Animations
const tl = gsap.timeline();

tl.from(".hero-title .line", {
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power4.out",
    delay: 0.5
})
.from(".overline", {
    y: 20,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out"
}, "-=0.5")
.from(".scroll-indicator", {
    opacity: 0,
    duration: 1
}, "-=0.5")
.from(".hero-bg-accent", {
    scale: 0.5,
    opacity: 0,
    duration: 1.5,
    ease: "power2.out"
}, "-=1.5");


// 4. Horizontal Scroll Section (Theories)
const theoriesContainer = document.querySelector(".theories-container");
const theoriesWrapper = document.querySelector(".theories-wrapper");

if (theoriesContainer && theoriesWrapper) {
    function getScrollAmount() {
        let theoriesWidth = theoriesContainer.scrollWidth;
        return -(theoriesWidth - window.innerWidth);
    }

    const tween = gsap.to(theoriesContainer, {
        x: getScrollAmount,
        ease: "none",
    });

    ScrollTrigger.create({
        trigger: ".theories-wrapper",
        start: "top top",
        end: () => `+=${theoriesContainer.scrollWidth - window.innerWidth}`,
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true,
    });
}


// 6. Intro Text Reveal
gsap.from(".intro-header h3", {
    scrollTrigger: {
        trigger: ".intro",
        start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

const introText = document.querySelectorAll(".intro-text p");
if(introText.length > 0) {
    gsap.from(introText, {
        scrollTrigger: {
            trigger: ".intro",
            start: "top 70%",
        },
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    });
}

// 7. Author Section
const authorCard = document.querySelector(".author-card");
if(authorCard){
    gsap.from(authorCard, {
        scrollTrigger: {
            trigger: ".author",
            start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
}

// Update ScrollTrigger on resize
window.addEventListener("resize", ScrollTrigger.update);
