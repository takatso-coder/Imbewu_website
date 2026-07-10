const menuButton = document.getElementById("menuButton");
const sidebar = document.getElementById("sidebar");

if (menuButton && sidebar) {

    const toggleSidebar = () => {

        if (window.innerWidth <= 900) {
            sidebar.classList.toggle("show");
            sidebar.classList.remove("collapsed");
        } else {
            sidebar.classList.toggle("collapsed");
            sidebar.classList.remove("show");
        }

    };

    menuButton.addEventListener("click", toggleSidebar);

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            sidebar.classList.remove("show");
        } else {
            sidebar.classList.remove("collapsed");
        }
    });

}


const sidebarLinks = document.querySelectorAll('.sidebar-nav a[href^="#"]');
const dashboardSections = document.querySelectorAll('.dashboard-section');

function showDashboardSection(sectionId) {
    dashboardSections.forEach(section => {
        section.classList.toggle('active', section.id === sectionId);
    });

    sidebarLinks.forEach(link => {
        const matches = link.getAttribute('href') === `#${sectionId}`;
        link.closest('li')?.classList.toggle('active', matches);
    });

    window.scrollTo({ top: 0, behavior: 'auto' });
}

if (sidebarLinks.length && dashboardSections.length) {
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href')?.replace('#', '');
            if (targetId) {
                event.preventDefault();
                showDashboardSection(targetId);
            }
        });
    });

    showDashboardSection('overview');
}

const themeButton = document.getElementById("themeToggle");

if (themeButton) {

    themeButton.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            themeButton.textContent = "☀️";

        } else {

            themeButton.textContent = "🌙";

        }

    });

}


const fundingButtons = document.querySelectorAll(".mode-buttons button");

fundingButtons.forEach(button => {

    button.addEventListener("click", () => {

        fundingButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        if (button.textContent.includes("Loan")) {

            console.log("Loan Funding Selected");

        } else {

            console.log("Equity Investment Selected");

        }

    });

});


const searchBusiness = document.getElementById("searchBusiness");

if (searchBusiness) {

    searchBusiness.addEventListener("keyup", function () {

        console.log("Searching:", this.value);

    });

}


document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function () {

        console.log(this.textContent);

    });

});


window.addEventListener("load", () => {

    console.log("Imbewu Funder Dashboard Loaded");

});



if (typeof dashboardData !== "undefined") {

    const welcomeMessage = document.getElementById("WelcomeMessage");
    const totalFunding = document.getElementById("totalFunding");
    const activeInvestments = document.getElementById("activeInvestments");
    const savedInvestment = document.getElementById("savedInvestment");
    const pendingReviews = document.getElementById("pendingReviews");

    if (welcomeMessage) {
        welcomeMessage.textContent = "Welcome, " + dashboardData.funder.name;
    }

    if (totalFunding) {
        totalFunding.textContent = dashboardData.funder.totalFunding;
    }

    if (activeInvestments) {
        activeInvestments.textContent = dashboardData.funder.activeInvestments;
    }

    if (savedInvestment) {
        savedInvestment.textContent = dashboardData.funder.savedBusinesses;
    }

    if (pendingReviews) {
        pendingReviews.textContent = dashboardData.funder.pendingReviews;
    }

}