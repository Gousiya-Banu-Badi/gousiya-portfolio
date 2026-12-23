// JavaScript interactions: DOM selection, event listeners and conditions.
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// Switch between dark and light colour themes.
if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
    themeToggle.textContent = document.body.classList.contains("light-theme") ? "☾" : "☼";
  });
}

// Show or hide the navigation links on smaller screens.
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("open");
  });
}


// Expand project information when a visitor selects a project card.
const projectInfo = {
  azure: {
    type: "CLOUD & WEB HOSTING PROJECT",
    title: "Azure VM & DNS Web Hosting",
    overview: "This project involved creating a website and configuring an Azure virtual machine with DNS settings so the website could be hosted and reached through a domain name.",
    role: "Worked as a team lead on the Azure VM and DNS configuration work, coordinating the project tasks and contributing to the website hosting setup.",
    tools: "Microsoft Azure Virtual Machine, DNS configuration and website technologies.",
    learning: "Gained practical exposure to cloud virtual machines, DNS concepts, website hosting and teamwork."
  },
  book: {
    type: "PERSONAL LEARNING PROJECT",
    title: "Book Chatbot Prototype",
    overview: "A local Flask-based prototype where a user can choose a book and interact with its content through a chatbot-style interface.",
    role: "Designed and developed the prototype, including the book-selection flow and the basic chat interface.",
    tools: "Python, Flask, HTML and CSS.",
    learning: "Practised connecting a Python web application with a user interface and organizing content for an interactive prototype."
  }
};
const projectDetail = document.getElementById("projectDetail");
document.querySelectorAll("[data-project]").forEach(function (card) {
  card.addEventListener("click", function () {
    const info = projectInfo[card.dataset.project];
    if (!info || !projectDetail) return;
    document.getElementById("detailType").textContent = info.type;
    document.getElementById("detailTitle").textContent = info.title;
    document.getElementById("detailOverview").textContent = info.overview;
    document.getElementById("detailRole").textContent = info.role;
    document.getElementById("detailTools").textContent = info.tools;
    document.getElementById("detailLearning").textContent = info.learning;
    projectDetail.hidden = false;
    projectDetail.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
const closeProject = document.getElementById("closeProject");
if (closeProject && projectDetail) {
  closeProject.addEventListener("click", function () {
    projectDetail.hidden = true;
  });
}
