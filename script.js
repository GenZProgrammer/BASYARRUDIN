/* ==========================
   LOADER
========================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1000);

});

/* ==========================
   AOS ANIMATION
========================== */

AOS.init({

    duration: 1800,
    once: true,
    easing: "ease-in-out-back",

});

/* ==========================
   TYPING EFFECT
========================== */

new Typed("#typing", {

    strings: [

            "Mahasiswa Teknik Elektro",
            "Embedded System Enthusiast",
            "IoT Developer",
            "Founder Dinzz Barber",
            "Professional Hair Stylist"

    ],

    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1500,
    loop: true

});

/* ==========================
   COUNTER ANIMATION
========================== */

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = target / 100;

        if (count < target) {

            counter.innerText =
                Math.ceil(count + increment);

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});

/* ==========================
   NAVBAR SCROLL EFFECT
========================== */

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {

        nav.style.background =
            "rgba(15,23,42,0.95)";

        nav.style.boxShadow =
            "0 4px 20px rgba(0,0,0,0.3)";

    } else {

        nav.style.background =
            "rgba(255,255,255,0.05)";

        nav.style.boxShadow = "none";

    }

});

/* ==========================
   PROFILE PARALLAX EFFECT
========================== */

const profile =
    document.querySelector(".profile");

document.addEventListener(
    "mousemove",
    (e) => {

        const x =
            (window.innerWidth / 2 - e.pageX) / 40;

        const y =
            (window.innerHeight / 2 - e.pageY) / 40;

        profile.style.transform =
            `translate(${x}px, ${y}px)`;

    }
);

/* ==========================
   PARTICLES BACKGROUND
========================== */

particlesJS("particles-js", {

    particles: {

        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 800
            }
        },

        color: {
            value: "#00e5ff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5
        },

        size: {
            value: 3
        },

        line_linked: {

            enable: true,

            distance: 150,

            color: "#00e5ff",

            opacity: 0.4,

            width: 1

        },

        move: {

            enable: true,

            speed: 3

        }

    },

    interactivity: {

        detect_on: "canvas",

        events: {

            onhover: {

                enable: true,

                mode: "repulse"

            },

            onclick: {

                enable: true,

                mode: "push"

            }

        }

    },

    retina_detect: true

});

/* ==========================
   SKILL BAR ANIMATION
========================== */

const skillBars =
    document.querySelectorAll(".skill-fill");

const animateSkills = () => {

    skillBars.forEach(bar => {

        const width =
            window.getComputedStyle(bar).width;

        bar.style.width = "0";

        setTimeout(() => {

            bar.style.transition =
                "2s ease";

            bar.style.width = width;

        }, 200);

    });

};

const skillSection =
    document.getElementById("skills");

window.addEventListener("scroll", () => {

    const position =
        skillSection.getBoundingClientRect().top;

    const screenPosition =
        window.innerHeight / 1.2;

    if (position < screenPosition) {

        animateSkills();

    }

});

/* ==========================
   PROJECT CARD EFFECT
========================== */

const cards =
    document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener(
        "mousemove",
        (e) => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            card.style.transform =
                `
                perspective(1000px)
                rotateX(${-(y - rect.height / 2) / 20}deg)
                rotateY(${(x - rect.width / 2) / 20}deg)
                scale(1.03)
                `;
        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0)";

        }
    );

});

/* ==========================
   SMOOTH SCROLL
========================== */

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(e) {

            e.preventDefault();

            document.querySelector(
                this.getAttribute("href")
            ).scrollIntoView({

                behavior: "smooth"

            });

        }
    );

});

/* ==========================
   SCROLL REVEAL EFFECT
========================== */

const reveals =
    document.querySelectorAll(
        ".project-card, .glass-card, .stat-card"
    );

window.addEventListener(
    "scroll",
    revealElements
);

function revealElements() {

    const windowHeight =
        window.innerHeight;

    reveals.forEach(reveal => {

        const elementTop =
            reveal.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            reveal.style.opacity = "1";

            reveal.style.transform =
                "translateY(0)";

        }

    });

}

reveals.forEach(reveal => {

    reveal.style.opacity = "0";

    reveal.style.transform =
        "translateY(50px)";

    reveal.style.transition =
        "all 0.8s ease";

});

/* ==========================
   CONSOLE MESSAGE
========================== */

console.log(
`
====================================

MUHAMMAD BASYARRUDIN PORTFOLIO

Teknik Elektro
Universitas Pamulang
Angkatan 2023

====================================
`
);

/* ==========================
   GALLERY LIGHTBOX
========================== */

const galleryImages =
document.querySelectorAll(".gallery img");

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightbox-img");

const closeBtn =
document.getElementById("close");

galleryImages.forEach(img=>{

    img.addEventListener("click",()=>{

        lightbox.style.display="flex";

        lightboxImg.src=img.src;

    });

});

closeBtn.addEventListener("click",()=>{

    lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});

/* ==========================
   ACTIVE MENU ON SCROLL
========================== */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if (
            pageYOffset >= sectionTop
        ) {
            current =
            section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});

const mobileMenu = document.getElementById("mobile-menu");
const navMenu = document.querySelector(".nav-menu");

mobileMenu.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});