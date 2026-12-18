
// HONEY PREMIUM JAVASCRIPT

console.log("HONEY Premium Website Ready!");

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        mainNav.classList.toggle("open");
        menuToggle.textContent =
            mainNav.classList.contains("open") ? "✕" : "☰";
    });
}

// NAVIGATION LINKS
document.querySelectorAll("#mainNav a").forEach(function (link) {
    link.addEventListener("click", function () {
        document.querySelectorAll("#mainNav a").forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        if (mainNav) mainNav.classList.remove("open");
        if (menuToggle) menuToggle.textContent = "☰";
    });
});

// SERVICE CARD EFFECTS
document.querySelectorAll(".service-card").forEach(function (card) {
    card.addEventListener("mouseenter", function () {
        card.style.borderColor = "#FF4FA3";
    });

    card.addEventListener("mouseleave", function () {
        card.style.borderColor = "rgba(255,79,163,0.2)";
    });
});

// PORTFOLIO CARD EFFECTS
document.querySelectorAll(".project-card").forEach(function (card) {
    card.addEventListener("mouseenter", function () {
        card.style.borderColor = "#FF4FA3";
    });

    card.addEventListener("mouseleave", function () {
        card.style.borderColor = "rgba(255,79,163,0.18)";
    });
});

// SCROLL REVEAL
const revealElements = document.querySelectorAll(
    "#about, #services, #portfolio, #contact, .service-card, .project-card"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
        observer.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("active");
    });
}

// MOUSE FOLLOW GLOW
const mouseGlow = document.createElement("div");

Object.assign(mouseGlow.style, {
    position: "fixed",
    width: "220px",
    height: "220px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255,79,163,0.16), transparent 70%)",
    pointerEvents: "none",
    transform: "translate(-50%, -50%)",
    zIndex: "9999",
    display: "none"
});

document.body.appendChild(mouseGlow);

document.addEventListener("mousemove", function (event) {
    mouseGlow.style.display = "block";
    mouseGlow.style.left = event.clientX + "px";
    mouseGlow.style.top = event.clientY + "px";
});

document.addEventListener("mouseleave", function () {
    mouseGlow.style.display = "none";
});

// BUTTON CLICK EFFECT
document.querySelectorAll(".btn").forEach(function (button) {
    button.addEventListener("click", function () {
        button.style.transform = "scale(0.95)";

        setTimeout(function () {
            button.style.transform = "";
        }, 150);
    });
});

// FOOTER YEAR
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        "© " + new Date().getFullYear() +
        " HONEY. All Rights Reserved.";
}

// PRELOADER
window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");

    if (preloader) {
        setTimeout(function () {
            preloader.classList.add("hide");
        }, 1200);
    }
});

// ANIMATED COUNTERS
const counters = document.querySelectorAll(".counter");

if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = Number(counter.dataset.target);
                let current = 0;
                const increment = Math.max(1, Math.ceil(target / 60));

                const timer = setInterval(function () {
                    current += increment;

                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }

                    counter.textContent = current;
                }, 25);

                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(function (counter) {
        counterObserver.observe(counter);
    });
}

// FAQ ACCORDION
document.querySelectorAll(".faq-question").forEach(function (button) {
    button.addEventListener("click", function () {
        const currentItem = button.parentElement;

        document.querySelectorAll(".faq-item").forEach(function (item) {
            if (item !== currentItem) {
                item.classList.remove("active");
            }
        });

        currentItem.classList.toggle("active");
    });
});

// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* HONEY FLOATING PARTICLES */

for (let i = 0; i < 18; i++) {
    const particle = document.createElement("div");

    particle.className = "honey-particle";

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.animationDelay = Math.random() * 10 + "s";
    particle.style.animationDuration = (7 + Math.random() * 8) + "s";

    if (i % 2 === 0) {
        particle.style.background = "#8B35FF";
        particle.style.boxShadow = "0 0 15px #8B35FF";
    }

    document.body.appendChild(particle);
}

// HONEY THEME TOGGLE
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        themeToggle.textContent =
            document.body.classList.contains("light-mode") ? "🌙" : "☀️";
    });
}// HONEY ACTIVE NAVIGATION
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("#mainNav a");

window.addEventListener("scroll", function () {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});// HONEY SCROLL PROGRESS
window.addEventListener("scroll", function () {
    const scrollProgress = document.getElementById("scrollProgress");

    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    scrollProgress.style.width = progress + "%";
});// HONEY TYPING ANIMATION
const typingText = document.getElementById("typingText");

if (typingText) {
    const words = [
        "Creative Digital Studio",
        "Web Design Experts",
        "Digital Solutions"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        typingText.textContent = currentWord.substring(0, charIndex);

        if (!deleting && charIndex < currentWord.length) {
            charIndex++;
            setTimeout(typeEffect, 100);
        } else if (deleting && charIndex > 0) {
            charIndex--;
            setTimeout(typeEffect, 50);
        } else {
            deleting = !deleting;

            if (!deleting) {
                wordIndex = (wordIndex + 1) % words.length;
            }

            setTimeout(typeEffect, 700);
        }
    }

    typeEffect();
}
// HONEY ANIMATED COUNTERS
document.addEventListener("DOMContentLoaded", function () {

    const counters = document.querySelectorAll(".stat-card h2");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                if (counter.dataset.started === "true") return;

                counter.dataset.started = "true";

                const originalText = counter.textContent.trim();
                const target = parseInt(originalText.replace(/\D/g, ""), 10);
                const suffix = originalText.includes("%") ? "%" : "+";

                let current = 0;
                const duration = 2000;
                const startTime = performance.now();

                function animate(time) {

                    const progress = Math.min((time - startTime) / duration, 1);

                    current = Math.floor(target * progress);

                    counter.textContent = current + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    } else {
                        counter.textContent = target + suffix;
                    }
                }

                requestAnimationFrame(animate);
                observer.unobserve(counter);
            }
        });

    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));

});// HONEY CLIENT INQUIRY FORM

const inquiryForm = document.getElementById("inquiryForm");

if (inquiryForm) {

    inquiryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("clientName").value;
        const email = document.getElementById("clientEmail").value;
        const service = document.getElementById("clientService").value;
        const details = document.getElementById("projectDetails").value;

        const message =
            `Hello HONEY! New Project Inquiry:

Name: ${name}
Email: ${email}
Service: ${service}
Project Details: ${details}`;

        const whatsappURL =
            "https://wa.me/923320513045?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
document.getElementById("formSuccess").classList.add("show");
inquiryForm.reset();
    });

}
/* HONEY INTERACTIVE MOUSE GLOW */

const heroSection = document.querySelector(".hero");

if (heroSection) {
    heroSection.addEventListener("mousemove", function(event) {
        const rect = heroSection.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        heroSection.style.setProperty("--mouse-x", `${x}px`);
        heroSection.style.setProperty("--mouse-y", `${y}px`);
    });
}

/* HONEY MAGNETIC BUTTON EFFECT */

document.querySelectorAll(".hero .btn").forEach(button => {

    button.addEventListener("mousemove", function(event) {

        const rect = button.getBoundingClientRect();

        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        button.style.transform =
            `translate(${x * 0.12}px, ${y * 0.12}px)`;

    });

    button.addEventListener("mouseleave", function() {
        button.style.transform = "";
    });

});
