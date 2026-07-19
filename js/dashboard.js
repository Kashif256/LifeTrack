// =====================================
// dashboard.js
// Dashboard Functions
// =====================================

// Dashboard Elements
const greetingElement = document.getElementById("greeting");
const dateElement = document.getElementById("todayDate");
const totalHabitsElement = document.getElementById("totalHabits");
const completedHabitsElement = document.getElementById("completedHabits");
const streakElement = document.getElementById("streak");
const progressBar = document.querySelector(".progress");
const progressText = document.getElementById("progressText");

// ============================
// Greeting
// ============================

function updateGreeting() {

    const hour = new Date().getHours();

    let greeting = "";

    if (hour < 12) {

        greeting = "🌞 Good Morning";

    } else if (hour < 17) {

        greeting = "☀️ Good Afternoon";

    } else {

        greeting = "🌙 Good Evening";

    }

    if (greetingElement) {

        greetingElement.innerHTML = greeting;

    }

}

// ============================
// Today's Date
// ============================

function updateDate() {

    const options = {

        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"

    };

    const today = new Date();

    if (dateElement) {

        dateElement.innerHTML =
            today.toLocaleDateString("en-IN", options);

    }

}

// ============================
// Dashboard Statistics
// ============================

function updateDashboard() {

    const habits = getHabits();

    const total = habits.length;

    const completed =
        habits.filter(h => h.completed).length;

    totalHabitsElement.innerHTML = total;

    completedHabitsElement.innerHTML = completed;

    let percent = 0;

    if (total > 0) {

        percent = (completed / total) * 100;

    }

    progressBar.style.width = percent + "%";

    progressText.innerHTML =
        Math.round(percent) + "% Completed";

}

// ============================
// Fake Streak
// ============================

function calculateStreak() {

    const habits = getHabits();

    const completed =
        habits.filter(h => h.completed).length;

    streakElement.innerHTML = completed;

}

// ============================
// Initialize Dashboard
// ============================

function initDashboard() {

    updateGreeting();

    updateDate();

    updateDashboard();

    calculateStreak();

}

initDashboard();
// =====================================
// dashboard.js - Part 2
// =====================================

// ============================
// Weekly Progress
// ============================

function getWeeklyProgress() {

    const habits = getHabits();

    const completed = habits.filter(h => h.completed).length;

    const total = habits.length;

    if (total === 0) return 0;

    return Math.round((completed / total) * 100);

}

// ============================
// Statistics Object
// ============================

function getDashboardStats() {

    const habits = getHabits();

    const total = habits.length;

    const completed = habits.filter(h => h.completed).length;

    const pending = total - completed;

    return {
        total,
        completed,
        pending,
        percentage: total === 0 ? 0 : Math.round((completed / total) * 100)
    };

}

// ============================
// Animate Counter
// ============================

function animateValue(element, start, end, duration = 800) {

    if (!element) return;

    let startTime = null;

    function animation(currentTime) {

        if (!startTime) startTime = currentTime;

        const progress = Math.min((currentTime - startTime) / duration, 1);

        const value = Math.floor(progress * (end - start) + start);

        element.textContent = value;

        if (progress < 1) {

            requestAnimationFrame(animation);

        }

    }

    requestAnimationFrame(animation);

}

// ============================
// Refresh Dashboard
// ============================

function refreshDashboard() {

    const stats = getDashboardStats();

    animateValue(totalHabitsElement, 0, stats.total);

    animateValue(completedHabitsElement, 0, stats.completed);

    animateValue(streakElement, 0, stats.completed);

    progressBar.style.width = stats.percentage + "%";

    progressText.textContent = stats.percentage + "% Completed";

}

// ============================
// Call this after habit changes
// ============================

refreshDashboard();