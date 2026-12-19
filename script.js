
/* =====================================================
   JANE MBUGUA | CTIC PROFESSIONAL PORTFOLIO
   Website interactions and course unit content
===================================================== */

const courseUnits = [
    {
        number: "01",
        title: "British National Curriculum (BNC)",
        description: "Understanding the structure, principles and classroom application of the British National Curriculum.",

        topics: [
            "Curriculum structure and organisation",
            "Curriculum planning and learning objectives",
            "Assessment approaches",
            "Teaching and learning strategies",
            "21st-century skills",
            "Differentiation and curriculum adaptation"
        ],

        outcomes: [
            "Understand curriculum expectations",
            "Connect learning objectives with classroom planning",
            "Consider assessment and learner needs"
        ],

        application: "Use curriculum objectives to guide lesson planning, classroom activities and checks for understanding."
    },

    {
        number: "02",
        title: "ICT Applications in Education",
        description: "Exploring how digital tools and resources can support teaching, learning and learner engagement.",

        topics: [
            "ICT integration in teaching and learning",
            "Digital learning resources",
            "Educational technology tools",
            "Interactive learning experiences",
            "Digital literacy",
            "Responsible use of technology"
        ],

        outcomes: [
            "Identify appropriate educational technologies",
            "Connect digital tools to learning purposes",
            "Consider accessibility and responsible use"
        ],

        application: "Select a digital resource that supports a clear learning objective and offers meaningful learner participation."
    },

    {
        number: "03",
        title: "International Baccalaureate (IB)",
        description: "Exploring the IB educational philosophy and its emphasis on inquiry and international-mindedness.",

        topics: [
            "IB educational philosophy and frameworks",
            "Inquiry-based learning",
            "International-mindedness",
            "Learner agency",
            "Approaches to Teaching and Learning",
            "Global perspectives"
        ],

        outcomes: [
            "Understand key elements of IB education",
            "Recognise the role of inquiry and learner agency",
            "Connect learning with international-mindedness"
        ],

        application: "Use open-ended questions and opportunities for learners to explore ideas, make connections and consider different perspectives."
    },

    {
        number: "04",
        title: "International General Certificate of Secondary Education (IGCSE)",
        description: "Understanding the Cambridge international secondary curriculum and its implications for teaching and assessment.",

        topics: [
            "Cambridge international education framework",
            "Curriculum structure and subject outcomes",
            "Assessment and examinations",
            "Teaching methodologies",
            "Independent learning",
            "Subject-focused planning"
        ],

        outcomes: [
            "Relate subject outcomes to lesson planning",
            "Understand the role of assessment",
            "Support independent learning"
        ],

        application: "Align lesson activities with subject learning objectives and use assessment to check learners' understanding."
    },

    {
        number: "05",
        title: "Internationalism and International Education",
        description: "Considering global citizenship, cultural diversity and learning in an interconnected world.",

        topics: [
            "International education perspectives",
            "Global citizenship",
            "Cultural diversity and inclusion",
            "Intercultural understanding",
            "Global competencies",
            "International-mindedness"
        ],

        outcomes: [
            "Recognise the value of multiple perspectives",
            "Promote respectful intercultural understanding",
            "Connect local and global contexts"
        ],

        application: "Include varied cultural perspectives in classroom examples and encourage respectful discussion."
    },

    {
        number: "06",
        title: "Learner-Centred Pedagogy and Practicum",
        description: "Exploring learning theories, inclusive teaching, assessment and reflective classroom practice.",

        topics: [
            "Behaviourism, Cognitivism and Constructivism",
            "Social, Experiential, Humanistic and Connectivist learning",
            "Multiple Intelligences",
            "Inclusive Education and Special Educational Needs",
            "Learner-centred teaching strategies",
            "Technology-enhanced learning",
            "Formative and summative assessment",
            "Self-assessment and peer assessment",
            "Project-based assessment",
            "Portfolio and performance-based assessment",
            "Teaching practice and reflection"
        ],

        outcomes: [
            "Relate learning theories to teaching practice",
            "Plan inclusive learning experiences",
            "Consider assessment approaches that support learning",
            "Reflect on teaching and learner progress"
        ],

        application: "Plan learning that encourages active participation, provides appropriate support and uses assessment evidence to guide next steps."
    }
];


/* =====================================================
   GENERATE CTIC COURSE UNIT CARDS
===================================================== */

const unitsContainer = document.getElementById("course-units");

if (unitsContainer) {

    unitsContainer.innerHTML = courseUnits.map((unit, index) => `

        <article class="week-card unit-card">

            <span class="week-number">
                UNIT ${unit.number}
            </span>

            <h3>${unit.title}</h3>

            <p>${unit.description}</p>

            <div class="unit-preview">

                <strong>Key areas</strong>

                <p>
                    ${unit.topics.slice(0, 3).join(" · ")}
                </p>

            </div>

            <button
                class="reflection-toggle unit-toggle"
                type="button"
                data-index="${index}"
                aria-expanded="false"
                aria-controls="unit-details-${index}">

                Explore Unit
                <span aria-hidden="true">+</span>

            </button>

            <div
                class="week-details unit-details"
                id="unit-details-${index}"
                hidden>

                <h4>Key Areas Covered</h4>

                <ul>
                    ${unit.topics.map(topic => `
                        <li>${topic}</li>
                    `).join("")}
                </ul>

                <h4>Learning Outcomes</h4>

                <ul>
                    ${unit.outcomes.map(outcome => `
                        <li>${outcome}</li>
                    `).join("")}
                </ul>

                <h4>Classroom Application</h4>

                <p>${unit.application}</p>

                <h4>Related Assignments</h4>

                <p>
                    Explore the available group assignments and
                    academic presentations in the
                    <a href="#evidence">Evidence of Learning</a>
                    section.
                </p>

            </div>

        </article>

    `).join("");

}


/* =====================================================
   EXPAND AND COLLAPSE COURSE UNIT DETAILS
===================================================== */

document.addEventListener("click", function(event) {

    const button = event.target.closest(".unit-toggle");

    if (!button) return;

    const details = document.getElementById(
        button.getAttribute("aria-controls")
    );

    if (!details) return;

    const isOpen = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!isOpen));

    details.hidden = isOpen;

    details.classList.toggle("active", !isOpen);

    button.innerHTML = isOpen
        ? 'Explore Unit <span aria-hidden="true">+</span>'
        : 'Close Unit <span aria-hidden="true">−</span>';

});


/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("primaryNav");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.textContent = isOpen ? "×" : "☰";

    });


    // Close mobile menu after selecting a navigation link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}


/* =====================================================
   AUTOMATIC FOOTER YEAR
===================================================== */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =====================================================
   NAVBAR SCROLL EFFECT
===================================================== */

const navbar = document.getElementById("navbar");

function updateNavbar() {

    if (!navbar) return;

    navbar.classList.toggle(
        "scrolled",
        window.scrollY > 30
    );

}

window.addEventListener("scroll", updateNavbar, {
    passive: true
});

updateNavbar();


/* =====================================================
   END OF PORTFOLIO SCRIPT
===================================================== */
