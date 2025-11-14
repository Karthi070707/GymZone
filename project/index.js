
const exercises = {
  Monday: [
    { name: "Push-ups", img: "images/pushups.gif", reps: "3 sets x 15 reps", duration: "5 min" },
    { name: "Pull-ups", img: "images/pullups.gif", reps: "3 sets x 10 reps", duration: "4 min" },
    { name: "Squats", img: "images/squats.gif", reps: "4 sets x 20 reps", duration: "6 min" }
  ],
  Tuesday: [
    { name: "Bench Press", img: "images/benchpress.gif", reps: "4 sets x 12 reps", duration: "7 min" },
    { name: "Lunges", img: "images/lunges.gif", reps: "3 sets x 15 reps", duration: "6 min" },
    { name: "Deadlifts", img: "images/deadlift.gif", reps: "4 sets x 10 reps", duration: "8 min" }
  ],
  Wednesday: [
    { name: "Bicep Curls", img: "images/bicepcurl.gif", reps: "4 sets x 12 reps", duration: "5 min" },
    { name: "Tricep Dips", img: "images/tricepdip.gif", reps: "3 sets x 15 reps", duration: "5 min" },
    { name: "Planks", img: "images/plank.gif", reps: "3 sets", duration: "60 sec each" }
  ],
  Thursday: [
    { name: "Running", img: "images/run.gif", reps: "-", duration: "15 min" },
    { name: "Jump Rope", img: "images/jumprope.gif", reps: "-", duration: "10 min" },
    { name: "Burpees", img: "images/burpees.gif", reps: "3 sets x 12 reps", duration: "6 min" }
  ],
  Friday: [
    { name: "Leg Press", img: "images/legpress.gif", reps: "4 sets x 12 reps", duration: "7 min" },
    { name: "Shoulder Press", img: "images/shoulderpress.gif", reps: "4 sets x 10 reps", duration: "6 min" },
    { name: "Lat Pulldown", img: "images/latpulldown.gif", reps: "4 sets x 12 reps", duration: "6 min" }
  ],
  Saturday: [
    { name: "Yoga", img: "images/yoga.jpeg", reps: "-", duration: "20 min" },
    { name: "Cycling", img: "images/cycle.gif", reps: "-", duration: "15 min" },
    { name: "Stretching", img: "images/stretch.gif", reps: "-", duration: "10 min" }
  ],
  Sunday: [
    { name: "Rest Day 💤", img: "images/rest.gif", reps: "-", duration: "-" }
  ]
};

let progressData = Object.create(null);

let lastDay = null;

window.addEventListener('DOMContentLoaded', async () => {
  try {
    const res = await fetch("load_progress.php", { credentials: "same-origin" });
    if (res.ok) {
      const json = await res.json();
      progressData = (json && typeof json === "object") ? json : {};
    } else {
      console.warn("Failed to load progress:", res.status);
      progressData = {};
    }
  } catch (err) {
    console.error("Error loading progress:", err);
    progressData = {};
  }
  updateWeeklyProgress();
});

async function saveProgress() {
  try {
    const plainData = JSON.parse(JSON.stringify(progressData));
    console.log("Sending to server:", plainData);

    const res = await fetch("save_progress.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(plainData),
      credentials: "include"
    });

    const result = await res.json();
    console.log("Save response:", result);
  } catch (err) {
    console.error("Save failed:", err);
  }
}


function showExercises(day) {
  const list = document.getElementById("exercise-list");
  const title = document.getElementById("day-title");
  const progressBox = document.getElementById("progress-box");

  title.innerText = `${day} Plan`;
  list.innerHTML = "";
  lastDay = day;
  progressBox.style.display = "block";

  updateProgress(day);

  exercises[day].forEach((ex, index) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Array.isArray(progressData[day]) && progressData[day].includes(index);
    checkbox.addEventListener("change", () => toggleExercise(day, index));

    const span = document.createElement("span");
    span.style.cursor = "pointer";
    span.innerText = ex.name;
    span.addEventListener("click", () => showExerciseDetails(ex));

    li.appendChild(checkbox);
    li.appendChild(span);
    list.appendChild(li);
  });

  clearExerciseDetails();
}

function toggleExercise(day, index) {
  if (!progressData || typeof progressData !== "object") progressData = {};
  if (!Array.isArray(progressData[day])) progressData[day] = [];

  if (progressData[day].includes(index)) {
    progressData[day] = progressData[day].filter(i => i !== index);
  } else {
    progressData[day].push(index);
  }

  console.log("Current progressData before saving:", progressData);

  updateProgress(day);
  saveProgress();
}

function updateProgress(day) {
  const done = progressData[day]?.length || 0;
  const total = exercises[day].length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  const progressText = document.getElementById("progress-text");
  const progressBar = document.getElementById("progress-bar");

  if (progressText) progressText.innerText = `${percent}%`;
  if (progressBar) progressBar.style.width = `${percent}%`;

  updateWeeklyProgress();
}

function updateWeeklyProgress() {
  let total = 0, done = 0;
  Object.keys(exercises).forEach(day => {
    total += exercises[day].length;
    done += (progressData[day]?.length || 0);
  });

  const percent = total ? Math.round((done / total) * 100) : 0;
  const weeklyText = document.getElementById("weekly-progress-text");
  const weeklyBar = document.getElementById("weekly-progress-bar");

  if (weeklyText) weeklyText.innerText = `${percent}%`;
  if (weeklyBar) weeklyBar.style.width = `${percent}%`;
}

function showExerciseDetails(ex) {
  clearExerciseDetails();
  const box = document.createElement("div");
  box.id = "exercise-detail";
  box.style.marginTop = "20px";
  box.style.padding = "15px";
  box.style.background = "rgba(255,255,255,0.1)";
  box.style.borderRadius = "12px";

  box.innerHTML = `
    <h3>${escapeHtml(ex.name)}</h3>
    <img src="${escapeHtml(ex.img)}" style="width:220px;border-radius:12px;margin:10px 0;">
    <p><b>Reps:</b> ${escapeHtml(ex.reps)}</p>
    <p><b>Duration:</b> ${escapeHtml(ex.duration)}</p>
  `;

  const container = document.querySelector(".exercises");
  if (container) container.appendChild(box);
}

function clearExerciseDetails() {
  const old = document.getElementById("exercise-detail");
  if (old) old.remove();
}
function logout() {
  window.location.href = "logout.php";
}
function escapeHtml(str) {
  if (typeof str !== "string") return str;
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
