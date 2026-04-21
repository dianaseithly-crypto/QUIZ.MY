function goToMenu(){
  window.location.href = "menu.html";
}
function loadLeaderboard(){
  let data = JSON.parse(localStorage.getItem("leaderboard")) || [];

  data.sort((a,b) => b.score - a.score);

  let table = document.getElementById("leaderboardBody");
  table.innerHTML = "";

  if(data.length === 0){
    table.innerHTML = `
      <tr>
        <td colspan="6">No data yet. Take the quiz first.</td>
      </tr>
    `;
    return;
  }

  data.forEach((item,index)=>{
    table.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.name || "Unknown"}</td>
        <td>${item.id || "-"}</td>
        <td>${item.score}</td>
        <td>${item.percent}%</td>
        <td>${item.date}</td>
      </tr>
    `;
  });
}
let name = localStorage.getItem("studentName");
let id = localStorage.getItem("studentID");

let percent = ((score/questions.length)*100).toFixed(2);

let studentData = {
  name: name,
  id: id,
  score: score,
  percent: percent,
  date: new Date().toLocaleString()
};

let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
leaderboard.push(studentData);
saveScore(studentName, studentId, score, totalQuestions);
saveScore("Diana", "UFH240029", 29, 35);
// ===============================
// QUIZ.MY - script.js
// ===============================

// SAVE SCORE AFTER QUIZ SUBMISSION
function saveScore(name, studentId, score, totalQuestions) {
    const percentage = Math.round((score / totalQuestions) * 100);
    const date = new Date().toLocaleDateString("en-GB"); // dd/mm/yyyy

    // Get existing scores from localStorage
    let scores = JSON.parse(localStorage.getItem("leaderboard")) || [];

    // Add new score entry
    scores.push({
        name: name,
        id: studentId,
        score: score,
        percent: percentage,
        date: date
    });

    // Sort by score (highest first)
    scores.sort((a, b) => b.score - a.score);

    // Keep only top 10
    scores = scores.slice(0, 10);

    // Save back to localStorage
    localStorage.setItem("leaderboard", JSON.stringify(scores));
}

// DISPLAY LEADERBOARD
function displayLeaderboard() {
    let data = JSON.parse(localStorage.getItem("leaderboard")) || [];
    let table = document.getElementById("leaderboardBody");
    if (!table) return; // only run if leaderboard page exists

    table.innerHTML = "";

    data.forEach((item, index) => {
        let row = document.createElement("tr");

        // Highlight top scorer
        if (index === 0) row.classList.add("rank1");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.name}</td>
            <td>${item.id}</td>
            <td>${item.score}</td>
            <td>${item.percent}%</td>
            <td>${item.date}</td>
        `;
        table.appendChild(row);
    });
}

// QUIZ SUBMISSION EXAMPLE
// Call this after student finishes quiz
function submitQuiz() {
    let studentName = localStorage.getItem("studentName");
    let studentId = localStorage.getItem("studentId");
    let totalQuestions = 35;

    // Example: calculate score (replace with your quiz logic)
    let score = calculateScore(); // <-- you must define this function

    // Save score
    saveScore(studentName, studentId, score, totalQuestions);

    // Redirect to leaderboard
    window.location.href = "leaderboard.html";
}

// AUTO LOAD LEADERBOARD WHEN PAGE OPENS
window.onload = function() {
    displayLeaderboard();
};
// Get student info (from login page localStorage)
const name = localStorage.getItem("studentName") || "Student";
const id = localStorage.getItem("studentId") || "-";

// Save score into leaderboard
saveScore(name, id, score, questions.length);
document.getElementById("result").innerHTML =
`Score: ${score}/${questions.length}<br>
Percentage: ${percent}%<br>
Grade: ${grade}`;

// Save score into leaderboard
const name = localStorage.getItem("studentName") || "Student";
const id = localStorage.getItem("studentId") || "-";
saveScore(name, id, score, questions.length);

// Keep your existing localStorage for certificate
localStorage.setItem("score", score);
localStorage.setItem("percent", percent);
localStorage.setItem("grade", grade);

localStorage.setItem("leaderboard", JSON.stringify(leaderboard));