// Dropsown Menu
const dropdownBtn = document.getElementById("dropdownBtn");
const menuBox = document.getElementById("menuBox");
// Dashboard Modules
const moduleDashboard = document.getElementById("dashboardModule");
moduleDashboard.classList.remove("hidden");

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
  BMI_Calculator.classList.add("hidden");
  moduleDashboard.classList.add("hidden");
});

close_Module_AnalyScore.addEventListener("click", () => {
  module_Analy_Score.classList.add("hidden");
  moduleDashboard.classList.remove("hidden");
});

// analy Score
const mathInput = document.getElementById("mathInput");
const statisticInput = document.getElementById("statisticInput");
const khmerInput = document.getElementById("khmerInput");
const submitScore = document.getElementById("submitScore");
const result_Module = document.getElementById("result_Module");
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

// Bmi modules
const BMI_Calculator = document.getElementById("BMI_Calculator");
const open_BMI_Calculator = document.getElementById("open_BMI_Calculator");

open_BMI_Calculator.addEventListener("click", () => {
  BMI_Calculator.classList.remove("hidden");
  menuBox.classList.add("hidden");
  module_Analy_Score.classList.add("hidden");
  moduleDashboard.classList.add("hidden");
});

// BMI
// រូបមន្ត: BMI = ទម្ងន់ (kg) ÷ [កម្ពស់ (m) × កម្ពស់ (m)]
const weightLive = document.getElementById("weightInput");
const heightLive = document.getElementById("heightInput");
const submitBMILive = document.getElementById("submitBMI");
const openresultBmi = document.getElementById("resultBmi_Module");

const errorWeightLive = document.getElementById("errorWeight");
const errorHeightLive = document.getElementById("errorHeight");
const bmitStatusLive = document.getElementById("bmiStatus");
const bmiRel = document.getElementById("bmiResult");

submitBMILive.addEventListener("click", () => {
  weightVal = weightLive.value;
  heightVal = heightLive.value;

  const heightM = heightVal / 100;

  const errorHeight = "Please enter a height between 91.44 cm and 271.78 cm.";
  const errorWeight =
    "Please enter a weight between 24.947 kgs and 453.592 kgs.";

  if (Number.isNaN(heightVal) || heightVal < 91.44 || heightVal > 271.78) {
    errorHeightLive.textContent = errorHeight;
    console.log(errorHeight);
  } else if (
    Number.isNaN(weightVal) ||
    weightVal < 24.947 ||
    weightVal > 453.592
  ) {
    errorWeightLive.textContent = errorWeight;
    console.log(errorWeight);
  } else if (!Number(heightVal) || !Number(weightVal)) {
    console.log("Please enter only Number");
  } else {
    openresultBmi.classList.remove("hidden");

    const bmi = Number(weightVal) / (Number(heightM) * Number(heightM));
    console.log(bmi.toFixed(2));
    bmiRel.textContent = bmi.toFixed(2);
    console.log(weightVal, heightVal);

    if (bmi > 30.0) {
      console.log("Obesity");
      bmitStatusLive.style.color = "Red";
      bmitStatusLive.textContent = "Obesity";
    } else if (bmi > 25.0 && bmi <= 29.9) {
      console.log("Overweight");
      bmitStatusLive.style.color = "yellow";
      bmitStatusLive.textContent = "Overweight";
    } else if (bmi > 18.5 && bmi <= 24.9) {
      console.log("Healthy");
      bmitStatusLive.style.color = "green";
      bmitStatusLive.textContent = "Healthy";
    } else if (bmi < 18.5) {
      console.log("Underweight");
      bmitStatusLive.style.color = "#B8CFB3";
      bmitStatusLive.textContent = "Underweight";
    }
  }
});

const resetBmi = document.getElementById("bmiReset");
resetBmi.addEventListener("click", () => {
  weightLive.value = "";
  heightLive.value = "";

  // bmiRel.textContent = "";
  // bmitStatusLive.textContent = "";
  openresultBmi.classList.add("hidden");
});

const closeBmi = document.getElementById("closeBmi_Module");
closeBmi.addEventListener("click", function () {
  BMI_Calculator.classList.add("hidden");
  moduleDashboard.classList.remove("hidden");
});
