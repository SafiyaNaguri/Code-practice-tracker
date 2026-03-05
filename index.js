let problems = JSON.parse(localStorage.getItem("problems")) || [];
let dailyGoal = localStorage.getItem("dailyGoal") || 0;
let streak = localStorage.getItem("streak") || 0;
function addProblem() {
    let name = document.getElementById("problemName").value;
    let difficulty = document.getElementById("difficulty").value;
    let topic = document.getElementById("topic").value;
    let link = document.getElementById("problemLink").value;

    if (name === "") {
        alert("Enter problem name");
        return;
    }

    let problem = {
        name: name,
        difficulty: difficulty,
        topic: topic,
        completed: false,
        link: link
    };

    problems.push(problem);
    saveData();

    document.getElementById("problemName").value = "";
    document.getElementById("topic").value = "";
    document.getElementById("problemLink").value = "";

    displayProblems();
}

function saveData() {
    localStorage.setItem("problems", JSON.stringify(problems));
}

function displayProblems() {
    let list = document.getElementById("problemList");
    list.innerHTML = "";

    let filter = document.getElementById("filterDifficulty").value;
    let search = document.getElementById("searchInput").value.toLowerCase();

    let completedCount = 0;

    problems.forEach((problem, index) => {

        if ((filter !== "All" && problem.difficulty !== filter) ||
            !problem.name.toLowerCase().includes(search)) {
            return;
        }

        let li = document.createElement("li");

        li.innerHTML = `
            <span>
                <input type="checkbox" ${problem.completed ? "checked" : ""}
                onchange="toggleComplete(${index})">

                ${
                    problem.link
                    ? `<a href="${formatLink(problem.link)}" target="_blank" class="problem-link">
                        ${problem.name}
                       </a>`
                    : `<span>${problem.name}</span>`
                }

                <span class="${problem.difficulty}">
                    (${problem.difficulty})
                </span>
            </span>

            <button onclick="deleteProblem(${index})">Delete</button>
        `;

        list.appendChild(li);

        if (problem.completed) completedCount++;
    });

    updateStats(completedCount);
}
function formatLink(link) {
    if (!link.startsWith("http://") && !link.startsWith("https://")) {
        return "https://" + link;
    }
    return link;
}

function toggleComplete(index) {
    problems[index].completed = !problems[index].completed;
    saveData();
    displayProblems();
}

function deleteProblem(index) {
    problems.splice(index, 1);
    saveData();
    displayProblems();
}

function updateStats(completedCount) {
    let total = problems.length;
    let percentage = total === 0 ? 0 : Math.round((completedCount / total) * 100);

    document.getElementById("statsText").innerText =
        `Completed ${completedCount} out of ${total} problems`;

    document.getElementById("progressBar").style.width = percentage + "%";
}


function toggleDarkMode() {
    document.body.classList.toggle("dark");

    let icon = document.getElementById("themeIcon");

    if (document.body.classList.contains("dark")) {
        icon.innerText = "☀️";
    } else {
        icon.innerText = "🌙";
    }
}

displayProblems();
function setGoal() {
    let goalInput = document.getElementById("dailyGoal").value;
    if (goalInput <= 0) {
        alert("Enter valid goal");
        return;
    }

    dailyGoal = goalInput;
    localStorage.setItem("dailyGoal", dailyGoal);
    updateGoalStatus();
}

function updateGoalStatus() {
    let completedToday = problems.filter(p => p.completed).length;

    let statusText = "";
    if (dailyGoal == 0) {
        statusText = "No goal set.";
    } else {
        let percentage = Math.min(100, Math.round((completedToday / dailyGoal) * 100));
        statusText = `Goal: ${completedToday}/${dailyGoal} completed (${percentage}%)`;

        if (completedToday >= dailyGoal) {
            streak++;
            localStorage.setItem("streak", streak);
        }
    }

    document.getElementById("goalStatus").innerText = statusText;
    document.getElementById("streakStatus").innerText = `🔥 Current Streak: ${streak}`;
}