// =====================================
// LifeTrack - History Manager
// =====================================

const HISTORY_KEY = "lifetrack_history";

// Get today's date (YYYY-MM-DD)
function getToday() {
    return new Date().toISOString().split("T")[0];
}

// Load history
function loadHistory() {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || {};
}

// Save history
function saveHistory(history) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

// Save today's habits
function saveTodayHistory() {

    const history = loadHistory();

    history[getToday()] = habits.map(habit => ({
        id: habit.id,
        name: habit.name,
        category: habit.category,
        completed: habit.completed
    }));

    saveHistory(history);
}

// Get history
function getHistory() {
    return loadHistory();
}

// Show last X days
function getLastDays(days) {

    const history = loadHistory();

    const result = [];

    for (let i = 0; i < days; i++) {

        const date = new Date();

        date.setDate(date.getDate() - i);

        const key = date.toISOString().split("T")[0];

        result.push({
            date: key,
            habits: history[key] || []
        });

    }

    return result;

}

// Display history
function renderHistory(days = 7) {

    const historyContainer = document.getElementById("historyList");

    if (!historyContainer) return;

    historyContainer.innerHTML = "";

    const records = getLastDays(days);

    records.forEach(record => {

        const card = document.createElement("div");

        card.className = "history-card";

        let html = `
            <h3>${record.date}</h3>
        `;

        if (record.habits.length === 0) {

            html += `<p>No data available.</p>`;

        } else {

            record.habits.forEach(habit => {

                html += `
                    <p>
                        ${habit.completed ? "✅" : "❌"}
                        ${habit.name}
                        <small>(${habit.category})</small>
                    </p>
                `;

            });

        }

        card.innerHTML = html;

        historyContainer.appendChild(card);

    });

}