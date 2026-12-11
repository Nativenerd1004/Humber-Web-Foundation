console.log("Script.js is connected");

const myProjects = [
  {
    title: "Web Design Fundamentals",
    category: "Web Development & Design",
    description: "This project is a simple HTML and CSS web page that demonstrates basic web development skills.",
    image: "Images/web-design.avif",
    imageAlt: "Liquid metal web design",
  },
  {
    title: "Digital Marketing Fundamentals",
    category: "Digital Marketing",
    description: "This project is a simple HTML and CSS web page that demonstrates basic digital marketing skills.",
    image: "Images/digital_marketing_benefits.webp",
    imageAlt: "Social media marketing with a lady smiling with marketing elements hovering around her",
  },
  {
    title: "Video Editing Fundamentals",
    category: "Video Editing",
    description: "This project is a simple HTML and CSS web page that demonstrates basic video editing skills.",
    image: "Images/video-editing.png",
    imageAlt: "A typical video editing software interface with a timeline and preview window",
  }
];

console.table(myProjects);

const projectContainer = document.querySelector("#projects-container");
console.log(projectContainer);

function renderProjects(projects) {
    if (projects.length === 0) {
    projectContainer.innerHTML = `<p class="no-results">No projects match your search.</p>`;
    return;
  }
  let html = "";

  projects.forEach((project) => {
    html += `
    <article class="project-card">
        <img src="${project.image}" alt="${project.imageAlt}">
        <span class="project-badge">${project.category}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a class="project-button" href="#">View Project</a>
    </article>
    `;
});

projectContainer.innerHTML = html;
}

renderProjects(myProjects);

const searchInput = document.querySelector("#project-search");

searchInput.addEventListener("input", (event) => {
    const searchText = event.target.value.toLowerCase();
  console.log(searchText);

  const filteredProjects = myProjects.filter((project) => {
    return (
      project.title.toLowerCase().includes(searchText) ||
      project.description.toLowerCase().includes(searchText)
    );
  });

  console.log(filteredProjects);
  renderProjects(filteredProjects);

});