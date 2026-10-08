// ============================================
//  SUBHASIS BHUYNYA — STUDENT PROFILE SCRIPT
//  Features:
//  - Greeting message
//  - Dark/Light mode toggle (with localStorage)
//  - Form validation
//  - Add/Remove subjects dynamically
//  - Auto-calculate marks average
// ============================================

// ---- THEME (Dark/Light Mode) ----
function toggleTheme() {
  const body = document.body;
  const icon = document.getElementById("themeIcon");
  const isDark = body.classList.toggle("dark");

  icon.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

// Apply saved theme on page load
(function applySavedTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.body.classList.add("dark");
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = "☀️";
  }
})();


// ---- GREETING MESSAGE ----
function showGreeting() {
  const banner = document.getElementById("greeting-banner");
  const text = document.getElementById("greeting-text");

  const messages = [
    "Welcome, Subhasis Bhuynya! 🎉 Great to have you here!",
    "Hey Subhasis! Keep coding and keep growing 🚀",
    "Hello, Subhasis! You're one step closer to your goals today 🌟",
    "Welcome back, Subhasis! Let's build something amazing 💡"
  ];

  const random = messages[Math.floor(Math.random() * messages.length)];
  text.textContent = random;
  banner.classList.remove("hidden");

  // Auto-hide after 5 seconds
  setTimeout(() => {
    banner.classList.add("hidden");
  }, 5000);
}


// ---- FORM VALIDATION ----
function validateForm() {
  const nameVal    = document.getElementById("nameInput").value.trim();
  const classVal   = document.getElementById("classInput").value.trim();
  const messageVal = document.getElementById("messageInput").value.trim();

  const nameErr    = document.getElementById("nameError");
  const classErr   = document.getElementById("classError");
  const messageErr = document.getElementById("messageError");

  const nameInput    = document.getElementById("nameInput");
  const classInput   = document.getElementById("classInput");
  const messageInput = document.getElementById("messageInput");

  let valid = true;

  // Clear previous errors
  [nameErr, classErr, messageErr].forEach(el => el.textContent = "");
  [nameInput, classInput, messageInput].forEach(el => el.classList.remove("error-field"));

  // Name validation
  if (!nameVal) {
    nameErr.textContent = "⚠ Name cannot be empty.";
    nameInput.classList.add("error-field");
    valid = false;
  } else if (nameVal.length < 2) {
    nameErr.textContent = "⚠ Name must be at least 2 characters.";
    nameInput.classList.add("error-field");
    valid = false;
  }

  // Class validation
  if (!classVal) {
    classErr.textContent = "⚠ Class cannot be empty.";
    classInput.classList.add("error-field");
    valid = false;
  }

  // Message validation
  if (!messageVal) {
    messageErr.textContent = "⚠ Message cannot be empty.";
    messageInput.classList.add("error-field");
    valid = false;
  } else if (messageVal.length < 10) {
    messageErr.textContent = "⚠ Message should be at least 10 characters.";
    messageInput.classList.add("error-field");
    valid = false;
  }

  if (!valid) return;

  // All valid — show success alert
  alert(`✅ Message sent successfully!\n\nThank you, ${nameVal}! Subhasis will get back to you soon. 📬`);

  // Reset form fields
  document.getElementById("nameInput").value = "";
  document.getElementById("classInput").value = "";
  document.getElementById("messageInput").value = "";
}


// ---- ADD/REMOVE SUBJECTS DYNAMICALLY ----
function addSubject() {
  const input = document.getElementById("subjectInput");
  const list  = document.getElementById("dynamic-list");
  const val   = input.value.trim();

  if (!val) {
    input.focus();
    input.style.borderColor = "#cc3333";
    setTimeout(() => { input.style.borderColor = ""; }, 1200);
    return;
  }

  // Create list item
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = val;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "✕";
  removeBtn.title = "Remove subject";
  removeBtn.addEventListener("click", () => {
    li.style.opacity = "0";
    li.style.transform = "translateX(20px)";
    li.style.transition = "opacity 0.2s, transform 0.2s";
    setTimeout(() => li.remove(), 220);
  });

  li.appendChild(span);
  li.appendChild(removeBtn);
  list.appendChild(li);

  input.value = "";
  input.focus();
}

// Allow pressing Enter to add subject
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("subjectInput");
  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") addSubject();
    });
  }

  // ---- CALCULATE AVERAGE MARKS ----
  calculateAverage();
});

function calculateAverage() {
  const rows = document.querySelectorAll("tbody tr");
  let total = 0;
  let count = 0;

  rows.forEach(row => {
    const cells = row.querySelectorAll("td");
    if (cells.length >= 2) {
      const marks = parseFloat(cells[1].textContent);
      if (!isNaN(marks)) {
        total += marks;
        count++;
      }
    }
  });

  const avgCell = document.getElementById("avgMarks");
  if (avgCell && count > 0) {
    const avg = (total / count).toFixed(1);
    avgCell.innerHTML = `<strong>${avg}</strong>`;
  }
}


// ---- BUTTON CLICK ANIMATION FEEDBACK ----
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("submit-btn") ||
      e.target.classList.contains("greet-btn") ||
      e.target.classList.contains("project-btn")) {
    const btn = e.target;
    btn.style.transition = "transform 0.08s, box-shadow 0.08s";
  }
});

console.log("✅ Subhasis Bhuynya | Student Profile Script Loaded");
console.log("📌 Features: Greeting | Dark Mode | Form Validation | Dynamic Subjects | Marks Average");