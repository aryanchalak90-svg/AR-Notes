// ACCESS SYSTEM
const VALID_CODE = "SR2356";

function activateDevice() {
  const code = document.getElementById("access-code").value.trim();
  const error = document.getElementById("access-error");

  if (code !== VALID_CODE) {
    error.textContent = "Invalid access code!";
    return;
  }

  localStorage.setItem("notes_activated", "true");
  showWebsite();
}

function showWebsite() {
  document.getElementById("access-screen").style.display = "none";
  document.getElementById("website").style.display = "block";
}

if (localStorage.getItem("notes_activated") === "true") {
  window.addEventListener("DOMContentLoaded", showWebsite);
}


// YOUR EXISTING NOTES SYSTEM

const subjects = [
  "Science",
  "Mathematics",
  "History",
  "Geography",
  "English",
  "Marathi",
  "Sanskrit"
];

const notes = {
  "Science": [
    
    { name: "Metallargy", pdf: "pdfs/science/Science I CH8--[Notes]--.pdf" }
  ],

  "Mathematics": [],

  "History": [
    { name: "इतिहासलेखन : पाश्चात्य परंपरा", pdf: "pdfs/History/History CH1--[Notes]--.pdf" },
    { name: "इतिहासलेखन : भारतीय परंपरा", pdf: "pdfs/History/History CH2--[Notes]--.pdf" },
    { name: "उपयोजित इतिहास", pdf: "pdfs/History/History CH3--[Notes]--.pdf" },
    { name: "भारतीय‌ कलांचा इतिहास", pdf: "pdfs/History/History CH4--[Notes]--.pdf" },
    { name: "प्रसारमाध्यमे आणि इतिहास", pdf: "pdfs/History/History CH5--[Notes]--.pdf" }
  ],

  "Geography": [],
  "English": [],
  "Marathi": [],
  "Sanskrit": []
};

const container = document.getElementById("subjects");

function showSubjects() {
  container.innerHTML = subjects.map(subject => `
    <div class="subject-card" onclick="showChapters('${subject}')">
      <h3>${subject}</h3>
      <p>${notes[subject].length} chapters available</p>
    </div>
  `).join("");
}

function showChapters(subject) {
  document.querySelector("#website main").innerHTML = `
    <button onclick="location.reload()">← Back to Subjects</button>
    <h1>${subject}</h1>
    <p class="subtitle">Select a chapter to open its PDF.</p>
    <section class="chapter-list">
      ${notes[subject].map((chapter, index) => `
        <a class="chapter-card" href="${chapter.pdf}" target="_blank" rel="noopener">
          <span class="chapter-number">${String(index + 1).padStart(2, "0")}</span>
          <span>${chapter.name}</span>
          <span>›</span>
        </a>
      `).join("")}
    </section>
  `;
}

showSubjects();