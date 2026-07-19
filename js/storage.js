// ===============================
// LifeTrack Storage Manager
// ===============================

const STORAGE_KEY = "lifetrack_data_v1";

const defaultData = {
  habits: [],
  history: {},
  settings: {
    darkMode: false
  }
};

// Load data
function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return structuredClone(defaultData);
  }

  return JSON.parse(data);
}

// Save data
function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Get habits
function getHabits() {
  return loadData().habits;
}

// Save habits
function saveHabits(habits) {
  const data = loadData();
  data.habits = habits;
  saveData(data);
}

// Add habit
function addHabit(name, category) {

  const data = loadData();

  data.habits.push({
    id: Date.now(),
    name,
    category,
    completed: false,
    streak: 0,
    createdAt: new Date().toISOString()
  });

  saveData(data);
}

// Delete habit
function deleteHabit(id) {

  const data = loadData();

  data.habits = data.habits.filter(h => h.id !== id);

  saveData(data);

}

// Toggle habit
function toggleHabit(id) {

  const data = loadData();

  const habit = data.habits.find(h => h.id === id);

  if (!habit) return;

  habit.completed = !habit.completed;

  saveData(data);

}

// Save today's history
function saveTodayHistory() {

  const data = loadData();

  const today = new Date().toISOString().split("T")[0];

  data.history[today] = data.habits.map(h => ({
    id: h.id,
    name: h.name,
    category: h.category,
    completed: h.completed
  }));

  saveData(data);

}

// Get history
function getHistory() {

  return loadData().history;

}

// Reset today's completion
function resetDailyCompletion() {

  const data = loadData();

  data.habits.forEach(h => {

    h.completed = false;

  });

  saveData(data);

}