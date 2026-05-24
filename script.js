/* ========== Site settings (yahan apni details update karo) ========== */
const CONFIG = {
    formspree: "https://formspree.io/f/xpqnjrgb",
    email: "abdullahkhandev186@gmail.com",
    phone: "+92 329 2331635",
    linkedin: "https://www.linkedin.com/in/abdullah-khan-984b81331",
    github: "https://github.com/abdullah-khan41",
};

/* Project links — demo = Netlify live URL, github = repo URL */
const PROJECTS = {
    calculator: {
        demo: "https://ios-style-calculator.netlify.app/",
        github: "https://github.com/abdullah-khan41",
        description:
            "An iOS-style calculator with add, subtract, multiply, and divide. Built with HTML, CSS, and JavaScript with a clean responsive layout.",
    },
    clock: {
        demo: "https://stellular-gaufre-326c64.netlify.app/",
        github: "https://github.com/abdullah-khan41",
        description:
            "A live digital clock that shows the current time in hours, minutes, and seconds. Made with HTML, CSS, and JavaScript.",
    },
    amazon: {
        demo: "https://amazon-clone-teamproject.netlify.app/",
        github: "https://github.com/abdullah-khan41",
        team: true,
        description:
            "A team project — Amazon-inspired e-commerce clone built with HTML, CSS, and JavaScript. Collaborated on navbar, product grid, cart UI, and responsive layout.",
    },
};

const SKILLS = [
    { name: "HTML & CSS", percent: 95 },
    { name: "JavaScript", percent: 85 },
    { name: "Responsive Design", percent: 90 },
    { name: "Bootstrap", percent: 82 },
    { name: "Git & GitHub", percent: 75 },
];

/* ========== Elements ========== */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navLinkItems = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");
const scrollTopBtn = document.getElementById("scrollTop");
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");
const formError = document.getElementById("formError");
const submitBtn = document.getElementById("submitBtn");
const skillsList = document.getElementById("skillsList");

/* ========== Navbar ========== */
hamburger.addEventListener("click", () => navLinks.classList.toggle("active"));

navLinkItems.forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
});

document.addEventListener("click", (event) => {
    if (event.target.closest('a[href^="http"]')) return;
    if (!navLinks.contains(event.target) && !hamburger.contains(event.target)) {
        navLinks.classList.remove("active");
    }
});

function updateActiveNav() {
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let activeId = "home";

    sections.forEach((section) => {
        if (section.offsetHeight < 50) return;
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        if (scrollPos >= top && scrollPos < bottom) activeId = section.id;
    });

    navLinkItems.forEach((link) => {
        const id = link.getAttribute("href").slice(1);
        link.classList.toggle("active", id === activeId);
    });
}

function updateScrollTopBtn() {
    scrollTopBtn?.classList.toggle("show", window.scrollY > 400);
}

/* ========== Skills list (HTML se auto banega) ========== */
function renderSkills() {
    if (!skillsList) return;

    skillsList.innerHTML = SKILLS.map(
        (skill) => `
        <div class="skill-item reveal">
            <div class="skill-info">
                <span>${skill.name}</span>
                <span>${skill.percent}%</span>
            </div>
            <div class="skill-bar">
                <div class="skill-progress" style="--progress: ${skill.percent}%"></div>
            </div>
        </div>`
    ).join("");

    skillsList.querySelectorAll(".skill-item.reveal").forEach((el) => revealObserver.observe(el));
}

/* ========== Social links (data-link se auto set) ========== */
function setSocialLinks() {
    const map = {
        github: CONFIG.github,
        linkedin: CONFIG.linkedin,
        email: `mailto:${CONFIG.email}`,
    };

    document.querySelectorAll("[data-link]").forEach((link) => {
        const url = map[link.dataset.link];
        if (url) link.href = url;
    });

    if (contactForm) contactForm.action = CONFIG.formspree;
}

function setProjectLinks() {
    document.querySelectorAll("[data-project]").forEach((card) => {
        const project = PROJECTS[card.dataset.project];
        if (!project) return;

        const demoBtn = card.querySelector("[data-project-demo]");
        const githubBtn = card.querySelector("[data-project-github]");
        const desc = card.querySelector("[data-project-desc]");
        const teamBadge = card.querySelector("[data-team-badge]");

        if (teamBadge) {
            teamBadge.hidden = !project.team;
        }

        if (demoBtn) {
            demoBtn.href = project.demo;
            demoBtn.target = "_blank";
            demoBtn.rel = "noopener noreferrer";
        }

        if (githubBtn) {
            githubBtn.href = project.github;
            githubBtn.target = "_blank";
            githubBtn.rel = "noopener noreferrer";
        }

        if (desc) desc.textContent = project.description;
    });
}

/* ========== Scroll animations ========== */
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
        });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const progressObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.querySelectorAll(".skill-progress").forEach((bar) => bar.classList.add("animate"));
            progressObserver.unobserve(entry.target);
        });
    },
    { threshold: 0.3 }
);

if (skillsList) progressObserver.observe(skillsList);

/* ========== Contact form ========== */
function showMessage(element, show) {
    element.classList.toggle("show", show);
    if (show) setTimeout(() => element.classList.remove("show"), 5000);
}

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const formAction = contactForm.getAttribute("action");

        if (!formAction || formAction.includes("YOUR_FORM_ID")) {
            alert("Formspree ID index.html mein set karo.");
            return;
        }

        const btnText = submitBtn.textContent;
        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;
        formSuccess.classList.remove("show");
        formError.classList.remove("show");

        try {
            const response = await fetch(formAction, {
                method: "POST",
                body: new FormData(contactForm),
                headers: { Accept: "application/json" },
            });
            const data = await response.json();

            if (!response.ok) throw new Error(data.error || "Failed");

            showMessage(formSuccess, true);
            contactForm.reset();
        } catch {
            showMessage(formError, true);
        } finally {
            submitBtn.textContent = btnText;
            submitBtn.disabled = false;
        }
    });
}

scrollTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

window.addEventListener("scroll", () => {
    updateActiveNav();
    updateScrollTopBtn();
});

function updateProjectClocks() {
    const now = new Date();
    const time = now.toLocaleTimeString("en-US", { hour12: false });
    const date = now.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "2-digit",
    });

    document.querySelectorAll(".preview-clock-time").forEach((el) => {
        el.textContent = time;
    });

    document.querySelectorAll(".preview-clock-date").forEach((el) => {
        el.textContent = date;
    });
}

window.addEventListener("load", () => {
    setSocialLinks();
    setProjectLinks();
    renderSkills();
    updateActiveNav();
    updateScrollTopBtn();
    updateProjectClocks();
    setInterval(updateProjectClocks, 1000);

    document.querySelectorAll(".hero .reveal").forEach((el, i) => {
        setTimeout(() => el.classList.add("in-view"), 150 + i * 120);
    });
});
