// In charge of the top bar navigation buttons, and also loading each page

const missionPage = document.getElementById("page_mission");
const membersPage = document.getElementById("page_members");
const homePage = document.getElementById("page_home");
const recruitmentPage = document.getElementById("page_recruitment");
const newsPage = document.getElementById("page_news");

const missionButton = document.getElementById("nav_mission");
const membersButton = document.getElementById("nav_members");
const homeButton = document.getElementById("nav_home");
const recruitmentButton = document.getElementById("nav_recruitment");
const newsButton = document.getElementById("nav_news");

const mobileQuery = window.matchMedia("(max-width: 767px)");

// Set the active navigation button and update the styles accordingly
const setActiveNavButton = function(activeButton) {
    const navButtons = [missionButton, membersButton, homeButton, recruitmentButton, newsButton];
    navButtons.forEach(function(button) {
        button.classList.remove("homeButton");
        button.classList.add("nothomeButton");
    });

    activeButton.classList.remove("nothomeButton");
    activeButton.classList.add("homeButton");
};

const syncMenuButtonState = function() {
    const menuButton = document.getElementById("config_menu");
    if (!menuButton) {
        return;
    }

    if (mobileQuery.matches) {
        const isOpen = document.body.classList.contains("mobile-menu-open");
        menuButton.innerText = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", String(isOpen));
    } else {
        const isExpanded = !document.body.classList.contains("topbar-collapsed");
        menuButton.innerText = "☰";
        menuButton.setAttribute("aria-expanded", String(isExpanded));
    }
};

const closeMobileMenu = function() {
    document.body.classList.remove("mobile-menu-open");
    syncMenuButtonState();
};

// Load the members groups and members names
document.addEventListener("DOMContentLoaded", function() {
    const getMembersFormattedHTML = function() {
        let htmlContent = "";
        for (let departmentID = 0; departmentID < membersData.length; departmentID++) {
            htmlContent += "<div class=\"departmentmemberslist\">";
            htmlContent += "<h2 class=\"departmentTitles\" id=\"" + membersData[departmentID].id + "\"></h2>";
            for (let memberID = 0; memberID < (membersData[departmentID].departmentMembers).length; memberID++) {
                htmlContent += "<p class=\"departmentText\">" + String(membersData[departmentID].departmentMembers[memberID]) + "</p>";
            }
            htmlContent += "</div>";
        }
        return htmlContent;
    };

    document.getElementById("departments_frame").innerHTML = getMembersFormattedHTML();
    syncMenuButtonState();
});

mobileQuery.addEventListener("change", function() {
    document.body.classList.remove("mobile-menu-open");
    syncMenuButtonState();
});

const switchPage = function(activePage, activeButton) {
    const pages = [missionPage, membersPage, homePage, recruitmentPage, newsPage];
    pages.forEach(function(page) {
        page.style.display = page === activePage ? "block" : "none";
    });

    setActiveNavButton(activeButton);
    closeMobileMenu();
    window.scrollTo(0, 0);
};

const navclick_mission = function() {
    switchPage(missionPage, missionButton);
};

const navclick_members = function() {
    switchPage(membersPage, membersButton);
};

const navclick_home = function() {
    switchPage(homePage, homeButton);
};

const navclick_recruitment = function() {
    switchPage(recruitmentPage, recruitmentButton);
};

const navclick_news = function() {
    switchPage(newsPage, newsButton);
};

function configclick_menu() {
    if (mobileQuery.matches) {
        document.body.classList.toggle("mobile-menu-open");
    } else {
        document.body.classList.toggle("topbar-collapsed");
    }
    syncMenuButtonState();
}
