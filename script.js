const skillsButton = document.querySelector("#skills-button");
const skillsList = document.querySelector("#skills-list");
skillsButton.hidden = false;
skillsList.hidden = true;

skillsButton.addEventListener("click", function () {
  if (skillsList.hidden) {
    skillsList.hidden = false;
    skillsButton.textContent = "Hide my skills";
  } else {
    skillsList.hidden = true;
    skillsButton.textContent = "Show my skills";
  }
});
