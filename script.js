// ===== EDIT YOUR DATA HERE =====
const techSkills = [
  ["HTML5","devicon-html5-plain colored"], ["CSS3","devicon-css3-plain colored"],
  ["JavaScript","devicon-javascript-plain colored"], 
  ["Tailwind CSS","devicon-tailwindcss-original colored"],
  ["Python","devicon-python-plain colored"]
];
const tools = [
  ["Git","devicon-git-plain colored"], ["GitHub","devicon-github-original"],
  ["VS Code","devicon-vscode-plain colored"],
  ["Netlify","devicon-netlify-plain colored"]
];
// First 3 show by default, the rest appear on "View more projects"
const projects = [
 {
  title: "Aapad Mitra",
  desc: "Emergency and disaster awareness website featuring safety tips, disaster preparedness, activities and emergency helpline information.",
  stack: ["HTML", "CSS", "CSS Grid", "Flexbox", "Media Queries"],
  github: "https://github.com/niranjanpathuri/Aapad-Mitra",
  live: "https://apadmitra.vercel.app/",
  img: "https://res.cloudinary.com/ktbo5bcv/image/upload/v1796741907/Screenshot_2026-12-08_202702.png"
},
{
  title: "Udemy Static Clone",
  desc: "Static recreation of the Udemy learning platform with structured course sections, organized content and a user-friendly interface.",
  stack: ["HTML", "CSS", "CSS Grid", "Flexbox", "Media Queries"],
  github: "https://github.com/niranjanpathuri/udemyclone",
  live: "https://niranjanpathuri.github.io/udemyclone/",
  img: "https://res.cloudinary.com/ktbo5bcv/image/upload/v1796741906/Screenshot_2026-12-08_202759.png"
},
  // { title:"DevConnect", desc:"Community app for developers to post, like and comment, with protected routes.", stack:["React","Node.js","Express","Mongoose"], github:"https://github.com/asha-rao/devconnect", live:"https://devconnect.netlify.app", img:"https://placehold.co/600x340?text=DevConnect" },
  // { title:"WeatherNow", desc:"Weather app that shows current conditions and a 5-day forecast for any city.", stack:["React","REST API","CSS"], github:"https://github.com/asha-rao/weathernow", live:"https://weathernow.netlify.app", img:"https://placehold.co/600x340?text=WeatherNow" }
];
// ===== END OF DATA =====

const skillCard = ([name, icon]) => `<div class="card"><i class="${icon}"></i>${name}</div>`;
document.getElementById("techSkills").innerHTML = techSkills.map(skillCard).join("");
document.getElementById("tools").innerHTML = tools.map(skillCard).join("");

document.getElementById("projectGrid").innerHTML = projects.map((p, i) => `
  <div class="card project ${i > 2 ? "hidden" : ""}">
    <img src="${p.img}" alt="${p.title} cover">
    <div class="project-body">
      <h4>${p.title}</h4><p>${p.desc}</p>
      <div class="tags">${p.stack.map(s => `<span>${s}</span>`).join("")}</div>
      <a href="${p.github}" target="_blank" class="btn btn-outline">GitHub</a>
      <a href="${p.live}" target="_blank" class="btn btn-primary">Live Demo</a>
    </div>
  </div>`).join("");

const moreBtn = document.getElementById("moreBtn");
if (projects.length <= 3) moreBtn.style.display = "none";
moreBtn.onclick = () => {
  const hidden = document.querySelectorAll(".project.hidden");
  const showing = hidden.length === 0;
  document.querySelectorAll(".project").forEach((el, i) => { if (i > 2) el.classList.toggle("hidden", showing); });
  moreBtn.textContent = showing ? "View more projects" : "Show fewer projects";
};

// Mobile menu
const navLinks = document.getElementById("navLinks");
document.getElementById("menuBtn").onclick = () => navLinks.classList.toggle("open");
navLinks.querySelectorAll("a").forEach(a => a.onclick = () => navLinks.classList.remove("open"));