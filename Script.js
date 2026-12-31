const main = document.querySelector(".Resume-Builder");
const inputField = document.querySelector(".inputfield");
const outputContainer = document.querySelector(".output_container");
let isHidden = false;

function getValue(...names) {
  for (const name of names) {
    const field = inputField.elements?.[name] || inputField[name];
    if (field) {
      return field.value;
    }
  }
  return "";
}

function hide() {
  if (!isHidden) {
    main.style.display = "none";
    isHidden = true;
    outputContainer.style.display = "block";
    outputContainer.innerHTML = `<div class="output">
<div class="heading">
<h1>${getValue("title")}</h1>
</div>
<div class="box">
<h2>Name</h2>
<h2>${getValue("name")}</h2>

<div class="info">
<div class="left">
<div class="box">
<h2>Objective</h2>
<p>${getValue("Objective")}</p>
</div>
<div class="box">
<h2>Skills</h2>
<p>${getValue("skills", "Skills")}</p>
</div>
<div class="box">
<h2>Academic Details</h2>
<p>${getValue("academic_Details", "Academic_details")}</p>
</div>
<div class="box">
<h2>Contact</h2>
<p>${getValue("Contact")}</p>
</div>
</div>
<div class="right">
<div class="box">
<h2>Coding Experience</h2>
<p>${getValue("work_experience", "work-experience")}</p>
</div>
<div class="box">
<h2>Achievements</h2>
<p>${getValue("Achievements")}</p>
</div>
<div class="box">
<h2>Projects</h2>
<p>${getValue("projects", "Projects")}</p>
</div>
</div>
</div>
<button onclick="print()">Print Resume</button>
</div>`;
  } else {
    main.style.display = "block";
    isHidden = false;
    outputContainer.style.display = "none";
    outputContainer.innerHTML = "";
  }
}
