/* TYPING ANIMATION WITH STICKERS */
var typed = new Typed(".typing", {
    strings: [
        "💻 Computer Science Diploma Student",
        "🚀 Future Web Developer",
        "💡 Learning HTML & CSS",
        "💾 Jamia Institute of Technology, Akkalkuwa"
    ],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true
});

/* PARTICLE BACKGROUND */
let particleCount = window.innerWidth < 600 ? 50 : 120;
particlesJS("particles-js", {
    particles: {
        number: { value: particleCount },
        color: { value: ["#cce0ff", "#7b68ee", "#00ffff"] },
        shape: { type: "circle" },
        opacity: { value: [0.4, 0.6, 0.8] },
        size: { value: [1, 2, 3] },
        move: { enable: true, speed: 1.5, direction: "none", random: true, straight: false, out_mode: "out" },
        line_linked: { enable: true, color: "#7b68ee", distance: 120, opacity: 0.2 }
    },
    interactivity: {
        detect_on: "canvas",
        events: { onhover: { enable: true, mode: "repulse" }, onclick: { enable: true, mode: "push" } }
    }
});

/* 3D Tilt Cards */
VanillaTilt.init(document.querySelectorAll(".card"), { max: 20, speed: 500, glare: true, "max-glare": 0.4 });

/* SPARK CURSOR */
document.addEventListener("mousemove", function(e) {
    if (window.innerWidth > 600) {
        let spark = document.createElement("div");
        spark.className = "spark";
        spark.style.left = e.pageX + "px";
        spark.style.top = e.pageY + "px";
        document.body.appendChild(spark);
        setTimeout(() => { spark.remove(); }, 500);
    }
});

/* MAGNETIC BUTTON */
const button = document.querySelector(".btn");
button.addEventListener("mousemove", function(e) {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x*0.3}px,${y*0.3}px)`;
});
button.addEventListener("mouseleave", function() { button.style.transform = "translate(0px,0px)"; });

/* SCROLL REVEAL */
const scrollElements = document.querySelectorAll(".card, .fullpage");
const elementInView = (el, offset = 100) => el.getBoundingClientRect().top <= (window.innerHeight - offset);
const displayScrollElement = el => el.classList.add("show");
const handleScrollAnimation = () => { scrollElements.forEach(el => { if (elementInView(el, 100)) displayScrollElement(el); }); };
window.addEventListener("scroll", handleScrollAnimation);
handleScrollAnimation();