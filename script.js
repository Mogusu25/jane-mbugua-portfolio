
/* ==========================================
   JANE MBUGUA - ACADEMIC PORTFOLIO
   Interactive Learning Journey
========================================== */

const weeklyJourney = [

    {
        week: "WEEK 01",
        title: "Introduction to Learner-Centred Education",
        summary: "Understanding the shift from teacher-centred to learner-centred education.",
        topics: [
            "Overview of learner-centred pedagogy",
            "Teacher roles versus learner roles",
            "Shifting from content-driven to learner-driven instruction",
            "Global and local trends"
        ],
        reflection: "This week introduced the principles of learner-centred education. I explored the changing roles of teachers and learners and understood why teaching should focus on the needs, interests and active participation of learners. The discussions helped me appreciate the importance of giving learners greater responsibility in the learning process."
    },

    {
        week: "WEEK 02",
        title: "Foundations of Learning Theories I",
        summary: "Exploring behaviourism, cognitivism and constructivism.",
        topics: [
            "Behaviourism and classroom applications",
            "Cognitivism and information processing",
            "Piaget's constructivism",
            "Vygotsky's social constructivism"
        ],
        reflection: "This week focused on three major learning theories. Behaviourism helped me understand how reinforcement and feedback influence behaviour. Cognitivism highlighted how learners process and retain information. Constructivism demonstrated the importance of learners actively building knowledge through experience and interaction. I recognised that understanding these theories helps teachers make informed instructional decisions."
    },

    {
        week: "WEEK 03",
        title: "Foundations of Learning Theories II",
        summary: "Understanding social, experiential, humanistic and digital learning.",
        topics: [
            "Social learning theory",
            "Kolb's experiential learning",
            "Humanistic learning theory",
            "Connectivism and digital learning"
        ],
        reflection: "This week expanded my understanding of learning through social interaction, experience and personal development. I explored how observation, collaboration and practical experiences influence learning. Connectivism also highlighted how technology and digital networks have changed the way knowledge is accessed and shared."
    },

    {
        week: "WEEK 04",
        title: "Learning Styles and Multiple Intelligences",
        summary: "Recognising individual strengths and different ways of engaging with learning.",
        topics: [
            "Learning styles debates",
            "Gardner's Multiple Intelligences theory",
            "Identifying learner strengths",
            "Designing instruction for diverse abilities"
        ],
        reflection: "This week focused on learning styles and Gardner's Multiple Intelligences theory. I explored how learners demonstrate different strengths and abilities. The discussions reinforced the importance of varying classroom activities and giving learners different opportunities to demonstrate their understanding. I also appreciated the need to avoid limiting learners through fixed labels."
    },

    {
        week: "WEEK 05",
        title: "Inclusive Education and Learner Diversity",
        summary: "Creating learning environments where every learner can participate.",
        topics: [
            "Principles of inclusive education",
            "Universal Design for Learning",
            "Differentiated instruction",
            "Culturally responsive pedagogy"
        ],
        reflection: "This week helped me understand the importance of inclusive education and recognising learner diversity. I explored Universal Design for Learning, differentiated instruction and culturally responsive pedagogy. I learnt that inclusion requires teachers to identify and reduce barriers to learning while providing equal opportunities for participation and achievement."
    },

    {
        week: "WEEK 06",
        title: "Learning Difficulties and Special Educational Needs",
        summary: "Understanding learning difficulties and supporting learners with diverse needs.",
        topics: [
            "Dyslexia",
            "Dyscalculia",
            "Attention Deficit Hyperactivity Disorder (ADHD)",
            "Instructional adaptations and accommodations",
            "Collaboration with parents and support services"
        ],
        reflection: "This week explored common learning difficulties such as dyslexia, dyscalculia and ADHD. I learnt about the barriers that learners may experience and the importance of appropriate instructional adaptations. Group presentations on different learning difficulties helped me appreciate the need for patience, understanding and collaboration when supporting learners with additional needs."
    },

    {
        week: "WEEK 07",
        title: "Learner-Centred Pedagogical Strategies",
        summary: "Exploring active, collaborative and inquiry-based learning.",
        topics: [
            "Active learning strategies",
            "Inquiry-based learning",
            "Problem-based learning",
            "Project-based learning",
            "Collaborative and cooperative learning"
        ],
        reflection: "This week focused on practical teaching strategies that encourage learner participation. I explored active learning, inquiry-based learning, problem-based learning and project-based learning. I understood that learners develop deeper understanding when they investigate questions, solve problems, share ideas and work collaboratively."
    },

    {
        week: "WEEK 08",
        title: "Technology-Enhanced Learner-Centred Learning",
        summary: "Using digital tools and assistive technologies to improve learning.",
        topics: [
            "Digital tools for learner engagement",
            "Blended and online learning",
            "Assistive technologies",
            "Ethical and responsible use of technology"
        ],
        reflection: "This week examined the role of technology in supporting learner-centred education. I explored digital tools, blended learning and assistive technologies. I learnt that technology can improve engagement and accessibility when used purposefully. Responsible and ethical use of digital tools is equally important."
    },

    {
        week: "WEEK 09",
        title: "Learner-Centred Assessment I",
        summary: "Understanding assessment for learning and the importance of feedback.",
        topics: [
            "Principles of formative assessment",
            "Feedback for learning",
            "Self-assessment",
            "Peer assessment",
            "Rubrics and success criteria"
        ],
        reflection: "This week focused on formative assessment and how assessment can support learning rather than simply measure achievement. I explored feedback, self-assessment, peer assessment, rubrics and success criteria. I recognised that timely and constructive feedback helps learners identify their progress and areas that need improvement."
    },

    {
        week: "WEEK 10",
        title: "Authentic and Inclusive Assessment",
        summary: "Using practical assessment approaches to recognise learner competencies.",
        topics: [
            "Authentic assessment",
            "Performance-based assessment",
            "Competency-based assessment",
            "Assessment adaptations",
            "Using assessment data to inform instruction"
        ],
        reflection: "This week explored authentic, performance-based and competency-based assessment. I examined how assessment can be adapted to accommodate learners with different needs and abilities. I learnt the importance of using assessment information to identify learning gaps, adjust teaching approaches and improve learner outcomes."
    },

    {
        week: "WEEK 11",
        title: "Practicum: Planning and Implementation",
        summary: "Applying learner-centred principles in lesson planning and teaching.",
        topics: [
            "Learner-centred lesson planning",
            "Micro-teaching",
            "Peer feedback",
            "Classroom-based or simulated practicum",
            "Observation and mentoring"
        ],
        reflection: "This week connected educational theory with teaching practice. I explored lesson planning using learner-centred approaches, micro-teaching, classroom implementation and peer feedback. I appreciated the importance of planning lessons that encourage participation, accommodate learner differences and provide opportunities for meaningful assessment."
    },

    {
        week: "WEEK 12",
        title: "Practicum Reflection and Course Integration",
        summary: "Reflecting on professional growth and connecting theory with practice.",
        topics: [
            "Reflective practice",
            "Professional growth",
            "Evaluating the impact of teaching",
            "Integrating theory and practice",
            "Portfolio presentation"
        ],
        reflection: "The final week brought together the key concepts explored throughout the course. I reflected on the importance of learner-centred teaching, professional development and evidence-based practice. I recognised that becoming an effective teacher requires continuous reflection, adaptation and a commitment to improving learning experiences for all learners."
    }

];


/* ==========================================
   DISPLAY WEEKLY LEARNING CARDS
========================================== */

const weeksContainer = document.getElementById("weeksContainer");

if (weeksContainer) {

    weeksContainer.innerHTML = weeklyJourney.map((item, index) => `

        <article class="week-card">

            <span class="week-number">${item.week}</span>

            <h3>${item.title}</h3>

            <p>${item.summary}</p>

            <button
                class="reflection-toggle"
                data-index="${index}"
                aria-expanded="false"
                aria-controls="week-${index}"
            >
                Explore This Week +
            </button>

            <div class="week-details" id="week-${index}">

                <h4>Key Learning Areas</h4>

                <ul>
                    ${item.topics.map(topic => `<li>${topic}</li>`).join("")}
                </ul>

                <h4>Learning Reflection</h4>

                <p>${item.reflection}</p>

            </div>

        </article>

    `).join("");

}


/* ==========================================
   EXPAND WEEKLY REFLECTIONS
========================================== */

document.addEventListener("click", function(event) {

    const button = event.target.closest(".reflection-toggle");

    if (!button) return;

    const index = button.dataset.index;
    const details = document.getElementById(`week-${index}`);

    const isOpen = details.classList.toggle("active");

    button.textContent = isOpen
        ? "Close Reflection −"
        : "Explore This Week +";

    button.setAttribute("aria-expanded", isOpen);

});


/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* ==========================================
   AUTOMATIC FOOTER YEAR
========================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ==========================================
   NAVIGATION SCROLL EFFECT
========================================== */

window.addEventListener("scroll", function() {

    const navbar = document.getElementById("navbar");

    if (navbar) {

        navbar.classList.toggle("scrolled", window.scrollY > 50);

    }

});

console.log("Jane Mbugua's Academic Portfolio Loaded Successfully.");
