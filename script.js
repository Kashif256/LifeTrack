// ===============================
// LifeTrack - Main Script
// ===============================

// Elements
const todayDate = document.getElementById("todayDate");
const addHabitBtn = document.getElementById("addHabitBtn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const saveHabitBtn = document.getElementById("saveHabit");

const habitName = document.getElementById("habitName");
const habitCategory = document.getElementById("habitCategory");

const habitList = document.getElementById("habitList");

const totalHabits = document.getElementById("totalHabits");
const completedHabits = document.getElementById("completedHabits");
const streak = document.getElementById("streak");
const completionRate =
document.getElementById("completionRate");

const todayHabits =
document.getElementById("todayHabits");

const bestStreak =
document.getElementById("bestStreak");

const progressBar = document.querySelector(".progress");
const progressText = document.getElementById("progressText");

const themeBtn = document.getElementById("themeBtn");

// ----------------------
// Load Data
// ----------------------

let habits = JSON.parse(localStorage.getItem("lifetrack")) || [];

// ----------------------
// Date
// ----------------------

todayDate.textContent = new Date().toDateString();

// ----------------------
// Popup
// ----------------------

addHabitBtn.addEventListener("click", () => {
    popup.style.display = "flex";
});

closePopup.addEventListener("click", () => {
    popup.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === popup) {
        popup.style.display = "none";
    }
});

// ----------------------
// Save Habit
// ----------------------

saveHabitBtn.addEventListener("click", () => {

    const name = habitName.value.trim();

    if (!name) {
        alert("Please enter a habit.");
        return;
    }

    habits.push({
        id: Date.now(),
        name: name,
        category: habitCategory.value,
        completed: false,
        created: new Date().toISOString()
    });

    saveData();

    habitName.value = "";

    popup.style.display = "none";

    renderHabits();

});

// ----------------------
// Save Local Storage
// ----------------------

function saveData() {

    localStorage.setItem("lifetrack", JSON.stringify(habits));

    // Save today's history
    if (typeof saveTodayHistory === "function") {
        saveTodayHistory();
    }

}

// ----------------------
// Render Habits
// ----------------------

function renderHabits() {

    habitList.innerHTML = "";

    habits.forEach(habit => {

        const card = document.createElement("div");

        card.className = "habit";

        card.innerHTML = `
            <div class="habit-left">

                <input
                    type="checkbox"
                    ${habit.completed ? "checked" : ""}
                >

                <div>

                    <h3>${habit.name}</h3>

                    <small>${habit.category}</small>

                </div>

            </div>

            <button class="delete">Delete</button>
        `;

        const checkbox = card.querySelector("input");

        checkbox.addEventListener("change", () => {

            habit.completed = checkbox.checked;

            saveData();

            updateDashboard();

        });

        const deleteBtn = card.querySelector(".delete");

        deleteBtn.addEventListener("click", () => {

            habits = habits.filter(h => h.id !== habit.id);

            saveData();

            renderHabits();

        });

        habitList.appendChild(card);

    });

    updateDashboard();

}

// ----------------------
// Dashboard
// ----------------------

function updateDashboard() {

    const total = habits.length;

    const completed = habits.filter(h => h.completed).length;

    totalHabits.textContent = total;

    completedHabits.textContent = completed;

    todayHabits.textContent = total;

    let percent = 0;

    if (total > 0) {

        percent = Math.round((completed / total) * 100);

    }

    progressBar.style.width = percent + "%";

    progressText.textContent = percent + "%";

    completionRate.textContent = percent + "%";

    streak.textContent = completed;

    bestStreak.textContent =
        Math.max(completed, Number(bestStreak.textContent));

}

// ----------------------
// Theme
// ----------------------

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark")
            ? "dark"
            : "light"
    );

});

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

// ----------------------
// Start
// ----------------------

renderHabits();

if (typeof renderHistory === "function") {
    renderHistory(7);
}