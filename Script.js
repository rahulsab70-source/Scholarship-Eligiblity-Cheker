
// DEMO DATA
// These are fictional examples for testing.
// Replace them with verified official schemes.

const schemes = [
    {
        name: "National Merit Scholarship (Demo)",
        state: "All",
        education: ["PUC", "UG", "PG"],
        courses: ["All"],
        maxIncome: 500000,
        minPercentage: 75,
        benefit: "Financial assistance for education",
        description: "Sample merit-based scholarship.",
        link: "https://scholarships.gov.in/"
    },

    {
        name: "Karnataka Student Support (Demo)",
        state: "Karnataka",
        education: ["School", "PUC", "UG"],
        courses: ["All"],
        maxIncome: 300000,
        minPercentage: 60,
        benefit: "Education fee assistance",
        description: "Sample state-level education support.",
        link: "https://ssp.postmatric.karnataka.gov.in/"
    },

    {
        name: "Higher Education Assistance (Demo)",
        state: "All",
        education: ["UG", "PG"],
        courses: ["Engineering", "Medical", "Science"],
        maxIncome: 400000,
        minPercentage: 65,
        benefit: "Higher education financial support",
        description: "Sample higher education assistance.",
        link: "https://scholarships.gov.in/"
    },

    {
        name: "School Education Support (Demo)",
        state: "All",
        education: ["School"],
        courses: ["All"],
        maxIncome: 250000,
        minPercentage: 50,
        benefit: "School education assistance",
        description: "Sample school-level financial support.",
        link: "https://scholarships.gov.in/"
    }
];

const form = document.getElementById("eligibilityForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student information

    const name = document
        .getElementById("studentName").value.trim();

    const state = document
        .getElementById("state").value;

    const education = document
        .getElementById("education").value;

    const course = document
        .getElementById("course").value;

    const income = Number(
        document.getElementById("income").value
    );

    const percentage = Number(
        document.getElementById("percentage").value
    );

    // Validate inputs

    if (
        !name ||
        !state ||
        !education ||
        !course ||
        !Number.isFinite(income) ||
        !Number.isFinite(percentage) ||
        income < 0 ||
        percentage < 0 ||
        percentage > 100
    ) {
        alert("Please enter valid student details.");
        return;
    }

    // Check eligibility

    const eligibleSchemes = schemes.filter(scheme => {

        const stateMatch =
            scheme.state === "All" ||
            scheme.state === state;

        const educationMatch =
            scheme.education.includes(education);

        const courseMatch =
            scheme.courses.includes("All") ||
            scheme.courses.includes(course);

        const incomeMatch =
            income <= scheme.maxIncome;

        const percentageMatch =
            percentage >= scheme.minPercentage;

        return (
            stateMatch &&
            educationMatch &&
            courseMatch &&
            incomeMatch &&
            percentageMatch
        );

    });

    // Display student summary

    document.getElementById("studentSummary")
        .innerHTML = `
            <strong>Student:</strong> ${escapeHTML(name)}<br>
            <strong>State:</strong> ${escapeHTML(state)}<br>
            <strong>Education:</strong> ${escapeHTML(education)}<br>
            <strong>Annual Income:</strong> ₹${income.toLocaleString("en-IN")}<br>
            <strong>Percentage:</strong> ${percentage}%
        `;

    // Display results

    const results = document.getElementById("results");

    results.innerHTML = "";

    if (eligibleSchemes.length === 0) {

        results.innerHTML = `
            <div class="scheme-card">
                <h3>No matching demo schemes found</h3>
                <p>
                    No sample schemes match all your
                    entered criteria. Check official
                    scholarship portals for other opportunities.
                </p>
            </div>
        `;

    } else {

        eligibleSchemes.forEach(scheme => {

            const card = document.createElement("div");

            card.className = "scheme-card";

            card.innerHTML = `
                <span class="status">
                    Potential Match
                </span>

                <h3>${escapeHTML(scheme.name)}</h3>

                <p>
                    <strong>Benefit:</strong>
                    ${escapeHTML(scheme.benefit)}
                </p>

                <p>
                    <strong>Maximum Income:</strong>
                    ₹${scheme.maxIncome.toLocaleString("en-IN")}
                </p>

                <p>
                    <strong>Minimum Percentage:</strong>
                    ${scheme.minPercentage}%
                </p>

                <p>${escapeHTML(scheme.description)}</p>

                <a
                    href="${scheme.link}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="scheme-link">
                    Visit Portal
                </a>
            `;

            results.appendChild(card);

        });

    }

    // Show results section

    const resultSection =
        document.getElementById("resultsSection");

    resultSection.style.display = "block";

    resultSection.scrollIntoView({
        behavior: "smooth"
    });

});

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}
