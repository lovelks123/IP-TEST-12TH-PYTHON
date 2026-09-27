const questions = [
  { text: "1. Which command is used in Python to find the Data type used?", id: "Q1", correct: "TYPE" },
  { text: "2. In Python, single line comment is shown by?", id: "Q2", correct: "#" },
  { text: "3. In python multiline comments are shown by either \"\"\" \"\"\" or '''  ''' (TRUE or FALSE?)", id: "Q3", correct: "TRUE" },
  { text: "4. File in Python IDLE are stored using ____ extension?", id: "Q4", correct: ".PY" },
  { text: "5. The data type of a variable can be changed, this can be done with _______?", id: "Q5", correct: "TYPECASTING" },
  { text: "6. Variable Names are case sensitive (TRUE OR FALSE)?", id: "Q6", correct: "TRUE" },
  { text: "7. What is the output of a = float(3) when printed?", id: "Q7", correct: "3.0" },
  { text: "8. The output of print(2**3) is ______?", id: "Q8", correct: "8" },
  { text: "9. if a=5, b=10, print(a>b) will give result(TRUE OR FALSE)", id: "Q9", correct: "FALSE" },
  { text: "10. If a=25.55, b=10, print(int(a+b)) gives _____ result", id: "Q10", correct: "35" },
  { text: "11. In python int, float and str are called ________.", id: "Q11", correct: "DATA TYPES" },
  { text: "12. In for loop, for i in range (1,10+1): print(i+1) will print 1 TO 10. (YES OR NO) ?", id: "Q12", correct: "NO" },
  { text: "13. IF-ELIF-ELSE are used when elements to be compared are more than two (YES OR NO)", id: "Q13", correct: "YES" },
  { text: "14. Operator >= is a ______ operator", id: "Q14", correct: "COMPARISON" },
  { text: "15. The operator *= is a _______ operator", id: "Q15", correct: "ASSIGNMENT" },
  { text: "16. If x=5 then x*=5 gives ______.", id: "Q16", correct: "25" },
  { text: "17. The operator % gives the ____ of division.", id: "Q17", correct: "REMAINDER" },
  { text: "18. The operator and returns True if ____ conditions are true.", id: "Q18", correct: "BOTH" },
  { text: "19. The operator // gives the ____ part of division.", id: "Q19", correct: "INTEGER" },
  { text: "20. In if x == 10:, the == operator is called ____ operator.", id: "20", correct: "EQUALITY" },
  { text: "21. The function len() is often used in loops to get the ____ of a list.", id: "Q21", correct: "LENGTH" },
  { text: "22. In if x > 5:, the condition checks whether x is ____ than 5.", id: "Q22", correct: "GREATER" },
  { text: "23. Which loop requires initialization of a variable (FOR/ WHILE).", id: "Q23", correct: "WHILE" },
  { text: "24. Which loop doesn't require a separate increment step inside the loop (FOR/ WHILE).", id: "Q24", correct: "FOR" },
  { text: "25. The operator ** is called ____ operator.", id: "Q25", correct: "EXPONENT" },
  { text: "26. The operator AND returns True if ____ conditions are true.", id: "Q26", correct: "BOTH" },
  { text: "27. The operator % gives the ____ of division.", id: "Q27", correct: "REMAINDER" },
  { text: "28. To exit a while loop early we use _____statement.", id: "Q28", correct: "BREAK" },
  { text: "29. In while loop we don't require increment (TRUE OR FALSE).", id: "Q29", correct: "FALSE" },
  { text: "30. In For loop we can provide additional increment in loop itself. (TRUE OR FALSE).", id: "Q30", correct: "TRUE" },
  { text: "31. Pandas is a Python library mainly used for ____ analysis.", id: "Q31", correct: "DATA" },
  { text: "32. Pandas provides two main data structures: Series and ____.", id: "Q32", correct: "DATAFRAME" },
  { text: "33. Pandas provides two main data structures: Series and ____.", id: "Q33", correct: "DATAFRAME" },
  { text: "34. Pandas is a Python library mainly used for ____ analysis.", id: "Q34", correct: "DATA" },
  { text: "35. To delete a dictionary completely, use the ____ keyword.", id: "Q35", correct: "DEL" },
  { text: "36. The method ____ removes and returns a value by key.", id: "Q36", correct: "POPY()" },
  { text: "37. The method ____ sorts the list in ascending order by default.", id: "Q37", correct: "SORT()" },
  { text: "38. The method ____ sorts the list in ascending order by default.", id: "Q38", correct: "SORT()" },
  { text: "39. An empty list is created using ____.", id: "Q39", correct: "[]" },
  { text: "40. The method ____ adds an item at the end of a list.", id: "Q40", correct: "APPEND()" }
];
let currentQuestionIndex = 0;
let userAnswers = {};
let timer;
let timeLeft = 30;
let candidateName = "";
let rollno = "";
let finalScore = 0;

function startQuiz() {
  candidateName = document.getElementById("candidateName").value.trim();
  rollno = document.getElementById("rollno").value.trim();

  if (!candidateName || !rollno) {
    alert("Please enter both Name and Roll No");
    return;
  }

  document.getElementById("startScreen").style.display = "none";
  document.getElementById("quizScreen").style.display = "block";

  currentQuestionIndex = 0;
  userAnswers = {};
  loadQuestion();
}

function loadQuestion() {
  if (currentQuestionIndex >= questions.length) {
    finishQuiz();
    return;
  }

  const q = questions[currentQuestionIndex];
  const container = document.getElementById("questionContainer");
  container.innerHTML = `
    <div class="question-text">${q.text}</div>
    <input type="text" id="${q.id}" class="answer-input">
  `;

  const nextBtn = document.getElementById("nextButton");
  if (currentQuestionIndex === questions.length - 1) {
    nextBtn.innerText = "Finish";
  } else {
    nextBtn.innerText = "Next";
  }

  // reset timer
  timeLeft = 30;
  updateTimer();
  if (timer) clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      nextQuestion();
    }
  }, 1000);
}

function updateTimer() {
  document.getElementById("timerDisplay").innerText = `Time Left: ${timeLeft}s`;
}

function nextQuestion() {
  const q = questions[currentQuestionIndex];
  const ans = document.getElementById(q.id).value.trim();
  userAnswers[q.id] = ans;

  currentQuestionIndex++;
  loadQuestion();
}

function finishQuiz() {
  clearInterval(timer);

  // scoring
  let score = 0;
  questions.forEach(q => {
    const user = (userAnswers[q.id] || "").toUpperCase().replace(/\s+/g, "");
    const correct = q.correct.toUpperCase().replace(/\s+/g, "");
    if (user !== "" && user === correct) score++;
  });
  finalScore = score;

  // hide quiz, show results
  document.getElementById("quizScreen").style.display = "none";
  document.getElementById("resultScreen").style.display = "block";

  // Build results table for screen
  const rows = questions.map((q, i) => {
    const userRaw = userAnswers[q.id] || "";
    const userNorm = userRaw.toUpperCase().replace(/\s+/g, "");
    const correctNorm = q.correct.toUpperCase().replace(/\s+/g, "");

    let color = "red";
    if (userRaw === "") color = "orange";
    else if (userNorm === correctNorm) color = "green";

    return `
      <tr>
        <td>Q${i + 1}</td>
        <td>${q.correct}</td>
        <td style="color:${color};">${userRaw || "(no answer)"}</td>
      </tr>
    `;
  }).join("");

  document.getElementById("resultSummary").innerHTML = `
    <p><strong>Name:</strong> ${candidateName}</p>
    <p><strong>Roll No:</strong> ${rollno}</p>
    <p><strong>Score:</strong> ${finalScore} / ${questions.length}</p>
    <table border="1" cellspacing="0" cellpadding="5" style="width:100%; border-collapse:collapse;">
      <tr><th>Q</th><th>Correct Answer</th><th>Your Answer</th></tr>
      ${rows}
    </table>
  `;
}

function downloadPDF() {
  const rows = questions.map((q, i) => {
    const userRaw = userAnswers[q.id] || "";
    const userNorm = userRaw.toUpperCase().replace(/\s+/g, "");
    const correctNorm = q.correct.toUpperCase().replace(/\s+/g, "");

    let color = "red";
    if (userRaw === "") color = "orange";
    else if (userNorm === correctNorm) color = "green";

    return `
      <tr>
        <td>Q${i + 1}</td>
        <td>${q.correct}</td>
        <td style="color:${color};">${userRaw || "(no answer)"}</td>
      </tr>
    `;
  }).join("");

  const content = `
    <div style="max-width:750px; margin:0 auto; font-family:Arial, sans-serif;">
      <h1 style="text-align:center; color:red;">GHSS Satwari</h1>
	  <h2 style="text-align:center; color:red;">Subject: IP</h1>
      <h2 style="text-align:center; color:red;">Fill in the Blanks Test on Python Programming</h2>
      <p><strong>Candidate Name:</strong> ${candidateName}</p>
      <p><strong>Roll No:</strong> ${rollno}</p>
      <table style="width:100%; border-collapse: collapse; font-size:12px;" border="1" cellspacing="0" cellpadding="5">
        <tr>
          <th style="width:10%">Q</th>
          <th style="width:45%">Correct Answer</th>
          <th style="width:45%">Your Answer</th>
        </tr>
        ${rows}
      </table>
      <p style="text-align:center; font-weight:bold; color:red; margin-top:10px;">
        Total Correct Answers: ${finalScore} / ${questions.length}
      </p>
    </div>
  `;

  const opt = {
    margin: 10,
    filename: 'GHSS_Satwari_Fill_in_Blanks_Test_on_Python.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, width: 750 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  const element = document.createElement("div");
  element.innerHTML = content;
  html2pdf().from(element).set(opt).save();
}
