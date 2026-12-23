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
  "Science I",
  "Science II",
  "Math I",
  "Math II",
  "History",
  "Geography",
  "English",
  "Marathi",
  "Sanskrit",
  "Political Science"
];

const notes = {
  "Science I": [
    { name: "Gravitation", pdf: "pdfs/Science I/Science I CH1--[Notes]--.pdf" },
    { name: "Periodic Classification of Elements", pdf: "pdfs/Science I/Science I CH2--[Notes]--.pdf" },
    { name: "Chemical Reactions and Equations", pdf: "pdfs/Science I/Science I CH3--[Notes]--.pdf" },
    { name: "Effects of Electric Current", pdf: "pdfs/Science I/Science I CH4--[Notes]--.pdf" },
    { name: "Heat", pdf: "pdfs/Science I/Science I CH5--[Notes]--.pdf" },
    { name: "Rrfraction of Light", pdf: "pdfs/Science I/Science I CH6--[Notes]--.pdf" },
    { name: "Lenses", pdf: "pdfs/Science I/Science I CH7--[Notes]--.pdf" },
    { name: "Metallargy", pdf: "pdfs/Science I/Science I CH8--[Notes]--.pdf" },
    { name: "Space Missions", pdf: "pdfs/Science I/Science I CH9--[Notes]--.pdf" }
  ],

  "Science II": [
    { name: "Heridity and Evolution", pdf: "pdfs/Science II/Science II CH1--[Notes]--.pdf" },
    { name: "Life Processes in Living Organism Part-1", pdf: "pdfs/science II/Science II CH2--[Notes]--.pdf" },
    { name: "Life Processes in Living Organism Part-2", pdf: "pdfs/science II/Science II CH3--[Notes]--.pdf" },
    { name: "Environmental Management", pdf: "pdfs/Science II/Science II CH4--[Notes]--.pdf" },
    { name: "Towards Green Energy", pdf: "pdfs/Science II/Science II CH5--[Notes]--.pdf" },
    { name: "Animal Classification", pdf: "pdfs/Science II/Science II CH6--[Notes]--.pdf" },
    { name: "Introduction to Microbiology", pdf: "pdfs/Science II/Science II CH7--[Notes]--.pdf" },
    { name: "Cell Biology and Biotechnology", pdf: "pdfs/Science II/Science II CH8--[Notes]--.pdf" },
    { name: "Social Health", pdf: "pdfs/Science II/Science II CH9--[Notes]--.pdf" },
    { name: "Disaster Management", pdf: "pdfs/Science II/Science II CH10--[Notes]--.pdf" }
  ],
  
  "Math I": [],
  
  "Math II": [],

  "History": [
    { name: "इतिहासलेखन : पाश्चात्य परंपरा", pdf: "pdfs/History/History CH1--[Notes]--.pdf" },
    { name: "इतिहासलेखन : भारतीय परंपरा", pdf: "pdfs/History/History CH2--[Notes]--.pdf" },
    { name: "उपयोजित इतिहास", pdf: "pdfs/History/History CH3--[Notes]--.pdf" },
    { name: "भारतीय‌ कलांचा इतिहास", pdf: "pdfs/History/History CH4--[Notes]--.pdf" },
    { name: "प्रसारमाध्यमे आणि इतिहास", pdf: "pdfs/History/History CH5--[Notes]--.pdf" },
    { name: "मनोरंजनाची माध्यमे आणि इतिहास", pdf: "pdfs/History/History CH6--[Notes]--.pdf" },
    { name: "खेळ आणि इतिहास", pdf: "pdfs/History/History CH7--[Notes]--.pdf" },
    { name: "पर्यटन आणि इतिहास", pdf: "pdfs/History/History CH8--[Notes]--.pdf" },
    { name: "एतिहासिक ठेव्यांचे जतन", pdf: "pdfs/History/History CH9--[Notes]--.pdf" }
  ],

  "Geography": [
    { name: "क्षेत्रभेट", pdf: "pdfs/Geography/Geography CH1--[Notes]--.pdf" },
    { name: "स्थान-विस्तार", pdf: "pdfs/Geography/Geography CH2--[Notes]--.pdf" },
    { name: "प्राकृतिक रचना व जलप्रनाली", pdf: "pdfs/Geography/Geography CH3--[Notes]--.pdf" },
    { name: "हवामान", pdf: "pdfs/Geography/Geography CH4--[Notes]--.pdf" },
    { name: "नैसर्गिक वनस्पती व प्राणी", pdf: "pdfs/Geography/Geography CH5--[Notes]--.pdf" },
    { name: "लोकसंख्या", pdf: "pdfs/Geography/Geography CH6--[Notes]--.pdf" },
    { name: "मानवी वस्ती", pdf: "pdfs/Geography/Geography CH7--[Notes]--.pdf" },
    { name: "अर्थव्यवस्था आणि व्यवसाय", pdf: "pdfs/Geography/Geography CH8--[Notes]--.pdf" },
    { name: "पर्यटन,वाहतूक आणि संदेशवहन", pdf: "pdfs/Geography/Geography CH9--[Notes]--.pdf" }
  ],
  
  "English": [],
  
  "Marathi": [],
  
  "Sanskrit": [],

  "Political Science": [
    { name: "संविधानाची वाटचाल", pdf: "pdfs/Political Science/Political Science CH1--[Notes]--.pdf" },
    { name: "निवडनुक प्रक्रिया", pdf: "pdfs/Political Science/Political Science CH2--[Notes]--.pdf" },
    { name: "राजकीय पक्ष", pdf: "pdfs/Political Science/Political Science CH3--[Notes]--.pdf" },
    { name: "सामाजिक व राजकीय चळवळी", pdf: "pdfs/Political Science/Political Science CH4--[Notes]--.pdf" },
    { name: "भारतीय लोकशाहीसमोरील आव्हाने", pdf: "pdfs/Political Science/Political Science CH5--[Notes]--.pdf" }
  ]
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
