// ============================
// LifeTrack - Habit Tracker
// ============================

// Elements
const todayDate = document.getElementById("todayDate");
const addHabitBtn = document.getElementById("addHabitBtn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const saveHabit = document.getElementById("saveHabit");

const habitName = document.getElementById("habitName");
const habitCategory = document.getElementById("habitCategory");

const habitList = document.getElementById("habitList");

const totalHabits = document.getElementById("totalHabits");
const completedHabits = document.getElementById("completedHabits");
const streak = document.getElementById("streak");

const progress = document.querySelector(".progress");
const progressText = document.getElementById("progressText");

const themeBtn = document.getElementById("themeBtn");

// ----------------------------
// Today's Date
// ----------------------------

const today = new Date();

todayDate.innerHTML = today.toDateString();

// ----------------------------
// Local Storage
// ----------------------------

let habits = JSON.parse(localStorage.getItem("habits")) || [];

// ----------------------------
// Popup
// ----------------------------

addHabitBtn.onclick = () => {
    popup.style.display = "flex";
};

closePopup.onclick = () => {
    popup.style.display = "none";
};

// ----------------------------
// Save Habit
// ----------------------------

saveHabit.onclick = () => {

    if(habitName.value.trim() === ""){
        alert("Enter Habit Name");
        return;
    }

    habits.push({
        name: habitName.value,
        category: habitCategory.value,
        completed:false
    });

    localStorage.setItem("habits",JSON.stringify(habits));

    habitName.value="";

    popup.style.display="none";

    renderHabits();

}

// ----------------------------
// Render Habits
// ----------------------------

function renderHabits(){

    habitList.innerHTML="";

    habits.forEach((habit,index)=>{

        const div=document.createElement("div");

        div.className="habit";

        div.innerHTML=`

        <div class="habit-left">

            <input
            type="checkbox"
            ${habit.completed ? "checked":""}
            onchange="toggleHabit(${index})">

            <div>

                <h3>${habit.name}</h3>

                <small>${habit.category}</small>

            </div>

        </div>

        <i
        class="fa-solid fa-trash delete"
        onclick="deleteHabit(${index})"></i>

        `;

        habitList.appendChild(div);

    });

    updateDashboard();

}

// ----------------------------
// Toggle Habit
// ----------------------------

function toggleHabit(index){

    habits[index].completed=!habits[index].completed;

    localStorage.setItem("habits",JSON.stringify(habits));

    renderHabits();

}

window.toggleHabit=toggleHabit;

// ----------------------------
// Delete Habit
// ----------------------------

function deleteHabit(index){

    habits.splice(index,1);

    localStorage.setItem("habits",JSON.stringify(habits));

    renderHabits();

}

window.deleteHabit=deleteHabit;

// ----------------------------
// Dashboard
// ----------------------------

function updateDashboard(){

    totalHabits.innerHTML=habits.length;

    const completed=habits.filter(h=>h.completed).length;

    completedHabits.innerHTML=completed;

    streak.innerHTML=completed;

    let percent=0;

    if(habits.length>0){

        percent=(completed/habits.length)*100;

    }

    progress.style.width=percent+"%";

    progressText.innerHTML=Math.round(percent)+"%";

}

// ----------------------------
// Dark Mode
// ----------------------------

themeBtn.onclick=()=>{

    document.body.classList.toggle("dark");

};

// ----------------------------
// Chart
// ----------------------------

const ctx=document.getElementById("habitChart");

new Chart(ctx,{

    type:"doughnut",

    data:{

        labels:["Completed","Remaining"],

        datasets:[{

            data:[0,100]

        }]

    }

});

// ----------------------------

renderHabits();