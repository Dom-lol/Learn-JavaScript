// Dropsown Menu

const dropdownBtn = document.getElementById("dropdownBtn");
const menuBox = document.getElementById("menuBox");

dropdownBtn.addEventListener("click", () => {
  menuBox.classList.toggle("hidden");
});

// Analy Score Module
const open_Module_AnalyScore = document.getElementById(
  "open_Module_AnalyScore",
);
const module_Analy_Score = document.getElementById("module_Analy_Score");
const close_Module_AnalyScore = document.getElementById(
  "close_Module_AnalyScore",
);

open_Module_AnalyScore.addEventListener("click", () => {
  module_Analy_Score.classList.remove("hidden");
  menuBox.classList.add("hidden");
});

close_Module_AnalyScore.addEventListener("click", () => {
  module_Analy_Score.classList.add("hidden");
});

// analy Score
const mathInput = document.getElementById("mathInput");
const statisticInput = document.getElementById("statisticInput");
const khmerInput = document.getElementById("khmerInput");
const submitScore = document.getElementById("submitScore");

submitScore.addEventListener("click", () => {
  // Inout Values
  const mathVal = mathInput.value;
  const statisticVal = statisticInput.value;
  const khmerVal = khmerInput.value;

  const totalScore = Number(mathVal) + Number(statisticVal) + Number(khmerVal);

  const avg = totalScore / 3;
  let status;
  let grade;

  if (mathInput.value == "") {
    alert("Please input your math score..");
  } else if (statisticInput.value == "") {
    alert("Please input your Statistic score..");
  } else if (khmerInput.value == "") {
    alert("Please input your Khmer score..");
  } else if (avg > 100 || avg < 0) {
    alert("Please input your score from 0-100");
  } else {
    module_Analy_Score.classList.add("hidden");
    result_Module.classList.remove("hidden");
  }
  console.log("Total Score : " + totalScore);
  console.log(mathVal);

  if (avg >= 90) {
    grade = "A";
  } else if (avg >= 80) {
    grade = "B";
  } else if (avg >= 70) {
    grade = "C";
  } else if (avg >= 60) {
    grade = "D";
  } else if (avg >= 50) {
    grade = "E";
  } else {
    grade = "F";
  }

  if (avg >= 50) {
    status = "Passed";
  } else {
    status = "Falsed";
  }

  // Result Module
  // show Values
  const math = document.getElementById("mathShow");
  const statistic = document.getElementById("statisticShow");
  const khmer = document.getElementById("khmerShow");
  const totalScores = document.getElementById("totalScoreShow");
  const averages = document.getElementById("averageShow");
  const statusLive = document.getElementById("statusShow");
  const gradeLive = document.getElementById("gradeShow");

  gradeLive.textContent = grade;
  statusLive.textContent = status;
  averages.textContent = avg.toFixed(2);
  math.textContent = mathVal;
  statistic.textContent = statisticVal;
  khmer.textContent = khmerVal;
  totalScores.textContent = totalScore;
});

const close_Module_Result = document.getElementById("close_Module_Result");
const home = document.getElementById("home");

close_Module_Result.addEventListener("click", () => {
  result_Module.classList.add("hidden");
  module_Analy_Score.classList.remove("hidden");
});
