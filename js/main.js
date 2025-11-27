// Close all popups before opening a new one
function closeAllPopups() {
  const aboutPopup = document.getElementById("aboutPopup");
  const skillsPopup = document.getElementById("skillsPopup");

  if (aboutPopup) {
    aboutPopup.classList.remove("show");
    aboutPopup.classList.remove("open");
  }

  if (skillsPopup) {
    skillsPopup.classList.remove("show");
    skillsPopup.classList.remove("open");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Get elements from the DOM
  const aboutLink = document.getElementById("aboutLink");
  const popup = document.getElementById("aboutPopup");
  const closeBtn = document.getElementById("aboutPopupClose");

  const titleEl = document.getElementById("aboutPopupTitle");
  const subtitleEl = document.getElementById("aboutPopupSubtitle");
  const bodyEl = document.getElementById("aboutPopupBody");

  let hideTimeout = null;
  let aboutData = null;

  // Fetch JSON data only once and store it in memory
  fetch("../data/about.json")
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to load About data");
      }
      return res.json();
    })
    .then((data) => {
      // Store the JSON data so we can use it later
      aboutData = data;
    })
    .catch((err) => {
      console.error("Error loading About data:", err);
    });

  // Function to show the popup window
  function showAboutPopup() {
    // If data is not loaded yet, do nothing
    if (!aboutData) return;

    // Insert data into the popup
    titleEl.textContent = aboutData.title || "About Me";
    subtitleEl.textContent = aboutData.subtitle || "";

    // Clear previous content and add new paragraphs
    bodyEl.innerHTML = "";
    if (Array.isArray(aboutData.paragraphs)) {
      aboutData.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        bodyEl.appendChild(p);
      });
    }

    // Show popup with animation
    popup.classList.add("show");

    // Clear previous timeout if it exists
    if (hideTimeout) {
      clearTimeout(hideTimeout);
    }

    // Hide the popup after 15 seconds automatically
    hideTimeout = setTimeout(() => {
      popup.classList.remove("show");
    }, 15000); // 15000 ms = 15 seconds
  }

  // Function to hide popup immediately
  function hideAboutPopup() {
    popup.classList.remove("show");
    if (hideTimeout) {
      clearTimeout(hideTimeout);
      hideTimeout = null;
    }
  }

 // Click event for "About Me" link
if (aboutLink) {
  aboutLink.addEventListener("click", (e) => {
    e.preventDefault();

    closeAllPopups();   // 🧹 FIRST: close other popups (like Skills)

    showAboutPopup();   // 🟢 THEN: show About popup
  });
}


  // Click event for close (X) button
  if (closeBtn) {
    closeBtn.addEventListener("click", hideAboutPopup);
  }
});
// ================================
// SKILLS POPUP ELEMENTS
// ================================
const skillsPopup = document.getElementById("skillsPopup");
const closeSkillsPopup = document.getElementById("closeSkillsPopup");
const skillsPopupBody = document.getElementById("skillsPopupBody");
const skillsLink = document.querySelector('a[href="#skills"]');

// ================================
// OPEN SKILLS POPUP WHEN LINK IS CLICKED
// ================================
// Make sure this function exists somewhere above:
function closeAllPopups() {
  const aboutPopup = document.getElementById("aboutPopup");
  const skillsPopup = document.getElementById("skillsPopup");

  if (aboutPopup) aboutPopup.classList.remove("show", "open");
  if (skillsPopup) skillsPopup.classList.remove("show", "open");
}

// Skills popup click handler
if (skillsLink && skillsPopup && skillsPopupBody) {
  skillsLink.addEventListener("click", function (event) {
    event.preventDefault();

    // 🔹 Close any other open popups (like About)
    closeAllPopups();

    // Show loading state
    skillsPopupBody.innerHTML = "<p>Loading skills...</p>";

    // Fetch skills data from JSON
    fetch("../data/skills.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load skills data");
        }
        return response.json();
      })
      .then((skillsData) => {
        if (!Array.isArray(skillsData)) {
          throw new Error("Skills data is not in array format");
        }

        const html = skillsData
          .map(
            (skill) => `
              <div class="skill-row">
                <strong>${skill.name || ""}</strong>
                <span>${skill.level || ""}</span>
              </div>
            `
          )
          .join("");

        skillsPopupBody.innerHTML = html || "<p>No skills to show yet.</p>";
      })
      .catch((error) => {
        console.error("Error loading skills:", error);
        skillsPopupBody.innerHTML = "<p>Could not load skills data.</p>";
      });

    // Finally show the popup
    skillsPopup.classList.add("show");
  });
}

// ================================
// CLOSE BUTTON FOR SKILLS POPUP
// ================================
if (closeSkillsPopup && skillsPopup) {
  closeSkillsPopup.addEventListener("click", function () {
    skillsPopup.classList.remove("show");
  });
}
