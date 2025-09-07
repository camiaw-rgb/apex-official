const questions = [
 {
  question: `<p>The function \\( f(x) = 0.1x^4 - 0.5x^3 - 3.3x^2 + 7.7x - 1.99 \\). For how many positive values of \\( b \\) does \\( \\lim\\limits_{x \\to b} f(x) = 2 \\)?</p>`,
  choices: ["One", "Two", "Three", "Four"],
  correctAnswer: 2,
  hint: "Check how many times the function intersects the line y = 2.",
  explanation: "Since f is continuous, this is equivalent to finding where f(b) = 2. The graph intersects y = 2 three times for positive b."
},
{
  question: `<p>A particle is moving on the \\( x \\)-axis. The position of the particle at time \\( t \\) is given by \\( x(t) \\), shown in the graph below. Which of the following is the best estimate for the speed of the particle at time \\( t = 8 \\)? <br><img src='https://i.ibb.co/27Dqj7mr/Screen-Shot-2025-05-04-at-10-51-46-PM.png' style='width: 300px;'></p>`,
  choices: ["0", "\\( \\frac{15}{4} \\)", "5", "30"],
  correctAnswer: 0,
  hint: "What is the slope of the graph at \\( t = 8 \\)?",
  explanation: "The graph is flat at t = 8, indicating zero speed. So the answer is 0."
},
{
  question: `<p>A rocket’s height is given in the table. At which value of \\( t \\) is the speed of the rocket greatest?<br><img src='https://i.ibb.co/6cxVHZQ6/Screen-Shot-2025-05-04-at-10-52-02-PM.png' style='width: 300px;'></p>`,
  choices: ["\\( t = 100 \\)", "\\( t = 200 \\)", "\\( t = 300 \\)", "\\( t = 400 \\)"],
  correctAnswer: 3,
  hint: "Compare the changes in y(t) between time intervals.",
  explanation: "From t = 300 to t = 400, the height increases the most. That’s where speed is highest."
},
{
  question: `<p>The position of a particle is given by \\( x(t) \\). If \\( y = x(t) \\) is linear, which of the following gives the best estimate for speed at \\( t = 20 \\)?</p>`,
  choices: ["\\( x(20) \\)", "\\( \\frac{x(20)}{20} \\)", "\\( x(21) - x(19) \\)", "The slope of the graph of \\( y = x(t) \\)"],
  correctAnswer: 3,
  hint: "In a linear function, the speed is constant.",
  explanation: "The slope of x(t) gives the speed directly in this case."
},
{
  question: `<p>Let \\( f(x) = \\frac{e^{2x} - 1}{x} \\). Which of the following expresses the limit property that \\( f(x) \\) approaches 2 as \\( x \\to 0 \\)?</p>`,
  choices: [
    "\\( f(0) = 2 \\)",
    "\\( f(\\lim\\limits_{x \\to 0} x) = 2 \\)",
    "\\( \\lim\\limits_{x \\to 0} f(x) = 2 \\)",
    "\\( \\lim\\limits_{x \\to 2} f(x) = 0 \\)"
  ],
  correctAnswer: 2,
  hint: "Look for a statement that directly uses the limit definition.",
  explanation: "Only (C) states the correct limit notation."
},
{
  question: `<p>The function \\( f \\) has the property that as \\( x \\) gets closer and closer to 4, the values of \\( f(x) \\) get closer to 7. Which must be true?</p>`,
  choices: [
    "\\( f(4) = 7 \\)",
    "\\( f(7) = 4 \\)",
    "\\( \\lim\\limits_{x \\to 4} f(x) = 7 \\)",
    "\\( \\lim\\limits_{x \\to 7} f(x) = 4 \\)"
  ],
  correctAnswer: 2,
  hint: "This describes what a limit means as  x to 4.",
  explanation: "It’s a direct definition of a limit approaching 7."
},
{
    question: `<p>The graph of the function f is shown. Which of the following expressions equals 2?<br><img src='https://i.ibb.co/hFx6k371/Screen-Shot-2025-05-04-at-10-52-25-PM.png' style='width: 300px;'></p>`,
    choices: [
      "\\( f(3) \\)",
      "\\( \\lim\\limits_{x \\to 3^-} f(x) \\)",
      "\\( \\lim\\limits_{x \\to 3^+} f(x) \\)",
      "\\( \\lim\\limits_{x \\to 3} f(x) \\)"
    ],
    correctAnswer: 1,
    hint: "Examine the graph as x approaches 3 from the left.",
    explanation: "From the left, the value of \\( f(x) \\) approaches 2, so the one-sided limit \\( \\lim\\limits_{x \\to 3^-} f(x) = 2 \\)."
  },
  {
    question: `<p>The graph of f is shown. The value of \\( \\lim\\limits_{x \\to 5} f(x) \\) is:<br><img src='https://i.ibb.co/1ygByPP/Screen-Shot-2025-05-04-at-10-52-51-PM.png' style='width: 300px;'></p>`,
    choices: ["2", "3", "4", "nonexistent"],
    correctAnswer: 3,
    hint: "Check if the left- and right-hand limits are equal at x = 5.",
    explanation: "The left-hand and right-hand limits do not match (2 ≠ 4), so the limit does not exist."
  },
  {
    question: `<p>Given table data for f(x), what's the best approximation for \\( \\lim\\limits_{x \\to 3} f(x) \\)?<br><img src='https://i.ibb.co/Cq6LG3K/Screen-Shot-2025-05-04-at-10-53-14-PM.png' style='width: 300px;'></p>`,
    choices: ["0", "3", "5", "No best approximation"],
    correctAnswer: 2,
    hint: "Look at values approaching 3 from both sides.",
    explanation: "The values of f(x) approach 5 from both sides of 3, so the best estimate is 5."
  },
  {
    question: `<p>What conclusion is supported by the table data?<br><img src='https://i.ibb.co/1Yf4CTYg/Screen-Shot-2025-05-04-at-10-53-43-PM.png' style='width: 300px;'></p>`,
    choices: [
      "\\( \\lim\\limits_{x \\to 4} f(x) = 6 \\)",
      "\\( \\lim\\limits_{x \\to 4^-} f(x) = 6 \\)",
      "\\( \\lim\\limits_{x \\to 4^+} f(x) = 6 \\)",
      "\\( \\lim\\limits_{x \\to 6^+} f(x) = 4 \\)"
    ],
    correctAnswer: 2,
    hint: "Focus on behavior from the right-hand side of 4.",
    explanation: "The function approaches 6 from the right side of 4 based on table values."
  },
  {
    question: `<p>Which of the following must be true based on the data?<br><img src='https://i.ibb.co/0jy2HbJy/Screen-Shot-2025-05-04-at-10-54-00-PM.png' style='width: 300px;'></p>`,
    choices: [
      "\\( \\lim\\limits_{x \\to 1} f(x) = 2 \\)",
      "\\( \\lim\\limits_{x \\to 1} f(x) = 7 \\)",
      "\\( \\lim\\limits_{x \\to 1} f(x) \\) does not exist",
      "\\( \\lim\\limits_{x \\to 1} f(x) \\) cannot be definitively determined from the data"
    ],
    correctAnswer: 3,
    hint: "Can we tell what f(x) approaches as x to 1 from a table?",
    explanation: "Finite data points don’t conclusively show what the function approaches at x = 1."
  },
  {
    question: `<p>If \\( f(x) = \\begin{cases} x+3 & x<1 \\\\ -2x+7 & x>1 \\end{cases} \\), then \\( \\lim\\limits_{x \\to 1^-} f(x) \\) is:</p>`,
    choices: ["2", "4", "5", "nonexistent"],
    correctAnswer: 1,
    hint: "Use the left-hand formula for x < 1.",
    explanation: "From the left, f(x) = x+3. So \\( \\lim\\limits_{x \\to 1^-} f(x) = 4 \\)."
  },
  {
    question: `<p>The graphs of \\( f \\) and \\( g \\) are shown. The value of \\( \\lim\\limits_{x \\to 4} \\frac{f(x)+7}{g(x)} \\) is:<br><img src='https://i.ibb.co/pBjSwgYq/Screen-Shot-2025-05-04-at-10-54-40-PM.png' style='width: 300px;'></p>`,
    choices: ["\\( \\frac{3}{5} \\)", "\\( \\frac{8}{5} \\)", "2", "nonexistent"],
    correctAnswer: 2,
    hint: "Break the limit into \\( \\frac{\\lim f(x) + 7}{\\lim g(x)} \\).",
    explanation: "If \\( \\lim f(x) = 3 \\) and \\( \\lim g(x) = 5 \\), then the full limit is \\( \\frac{3+7}{5} = 2 \\)."
  },
  {
    question: `<p>\\( \\lim\\limits_{x \\to 0} \\frac{\\cos x + 3e^x}{2e^x} \\) is:</p>`,
    choices: ["\\( \\frac{1}{2} \\)", "\\( \\frac{3}{2} \\)", "2", "nonexistent"],
    correctAnswer: 2,
    hint: "Take limits of numerator and denominator separately.",
    explanation: "Numerator becomes \\( \\cos(0) + 3e^0 = 1 + 3 = 4 \\), denominator is \\( 2e^0 = 2 \\), so the result is 2."
  },
  {
    question: `<p>If \\( f(x) = \\frac{x - 9}{\\sqrt{x} - 3} \\), then \\( \\lim\\limits_{x \\to 9} f(x) \\) is equivalent to:</p>`,
    choices: [
      "\\( \\lim\\limits_{x \\to 9} (\\sqrt{x} - 3) \\)",
      "\\( \\lim\\limits_{x \\to 9} (\\sqrt{x} + 3) \\)",
      "\\( \\lim\\limits_{x \\to 9} \\frac{x^2 - 81}{x - 9} \\)",
      "\\( \\lim\\limits_{x \\to 9} ((x - 9)(\\sqrt{x} - 3)) \\)"
    ],
    correctAnswer: 1,
    hint: "Rationalize the denominator or factor.",
    explanation: "You multiply numerator and denominator by \\( \\sqrt{x} + 3 \\), so you end up with \\( \\lim\\limits_{x \\to 9} (\\sqrt{x} + 3) \\)."
  },
  {
    question: `<p>\\( \\lim\\limits_{x \\to 0} \\frac{7x^5 + 5x^2 + 12x}{3x^5 + 4x} \\) is:</p>`,
    choices: ["0", "\\( \\frac{7}{3} \\)", "3", "\\( \\infty \\)"],
    correctAnswer: 2,
    hint: "Factor out \\( x \\) from numerator and denominator.",
    explanation: "You cancel \\( x \\) and plug in \\( x = 0 \\), and it becomes \\( \\frac{12}{4} = 3 \\)."
  },
  {
    question: `<p>If \\( f(x) = \\frac{\\sin x - 1}{\\cos^2 x} \\), then \\( \\lim\\limits_{x \\to \\frac{\\pi}{2}} f(x) \\) is equivalent to:</p>`,
    choices: [
      "\\( \\lim\\limits_{x \\to \\frac{\\pi}{2}} \\frac{-1}{1 + \\sin x} \\)",
      "\\( \\lim\\limits_{x \\to \\frac{\\pi}{2}} \\frac{\\sin x - 1}{1 + \\sin^2 x} \\)",
      "\\( \\lim\\limits_{x \\to \\frac{\\pi}{2}} \\sec x \\)",
      "\\( \\lim\\limits_{x \\to \\frac{\\pi}{2}} (\\tan x - \\sec x) \\)"
    ],
    correctAnswer: 0,
    hint: "Try rewriting using trig identities.",
    explanation: "Function simplifies to \\( \\frac{-1}{1 + \\sin x} \\) as \\( x \\to \\frac{\\pi}{2} \\)."
  },
{
    question: `<p>If <em>f</em> is the function defined by <br>\\( f(x) = \\frac{\\frac{1}{x} - 1}{x - 1} \\),<br> then \\( \\lim_{x \\to 1} f(x) \\) is equivalent to which of the following?</p>`,
    choices: [
      "\\( \\lim_{x \\to 1} \\left(-\\frac{1}{x}\\right) \\)",
      "\\( \\lim_{x \\to 1} \\left(\\frac{1}{x^2} - 1\\right) \\)",
      "\\( \\lim_{x \\to 1} \\left(\\frac{x - 1}{x - 1}\\right) \\)",
      "\\( \\lim_{x \\to 1} \\left(\\frac{\\frac{1}{x} - 1}{x - 1}\\right) \\)"
    ],
    correctAnswer: 0,
    hint: "Try simplifying the expression and evaluating directly.",
    explanation: "The expression simplifies to \\( -\\frac{1}{x} \\), so the limit is \\( -1 \\) at \\( x = 1 \\)."
  },
  {
    question: `<p>Let <em>f</em> and <em>g</em> be functions such that<br>\\( \\lim_{x \\to 4} g(x) = 2 \\)<br>and<br>\\( \\lim_{x \\to 4} \\frac{f(x)}{g(x)} = \\pi \\).<br>What is \\( \\lim_{x \\to 4} f(x) \\)?</p>`,
    choices: ["\\( \\frac{\\pi}{2} \\)", "\\( 2 + \\pi \\)", "\\( 2\\pi \\)", "The limit cannot be determined from the information given."],
    correctAnswer: 2,
    hint: "Use limit laws: \\( \\lim f(x) = \\lim \\left( \\frac{f(x)}{g(x)} \\right) \\cdot \\lim g(x) \\).",
    explanation: "Using the product of limits: \\( \\pi \\cdot 2 = 2\\pi \\)."
  },
  {
    question: `<p>\\( f(x) = \\begin{cases} \\frac{x}{|x|} & x \\ne 0 \\\\ 0 & x = 0 \\end{cases} \\)<br>If <em>f</em> is the function defined above, then \\( \\lim_{x \\to 0} f(x) \\) is</p>`,
    choices: ["–1", "0", "1", "nonexistent"],
    correctAnswer: 3,
    hint: "Try evaluating from the left and right of 0.",
    explanation: "The left-hand and right-hand limits are not equal, so the limit does not exist."
  },
  {
    question: `<p>The function <em>f</em> is defined for all <em>x</em> in the interval \\( 4 < x < 6 \\).<br>Which of the following statements, if true, implies that<br>\\( \\lim_{x \\to 5} f(x) = 17 \\)?</p>`,
    choices: [
      "There exists a function <em>g</em> with \\( f(x) \\le g(x) \\) for \\( 4 < x < 6 \\), and \\( \\lim_{x \\to 5} g(x) = 17 \\).",
      "There exists a function <em>g</em> with \\( g(x) \\le f(x) \\) for \\( 4 < x < 6 \\), and \\( \\lim_{x \\to 5} g(x) = 17 \\).",
      "There exist functions <em>g</em> and <em>h</em> with \\( f(x) \\le g(x) \\le h(x) \\) for \\( 4 < x < 6 \\), and<br>\\( \\lim_{x \\to 5} g(x) = \\lim_{x \\to 5} h(x) = 17 \\).",
      "There exist functions <em>g</em> and <em>h</em> with \\( g(x) \\le f(x) \\le h(x) \\) for \\( 4 < x < 6 \\), and<br>\\( \\lim_{x \\to 5} g(x) = \\lim_{x \\to 5} h(x) = 17 \\)."
    ],
    correctAnswer: 3,
    hint: "This is a direct application of the Squeeze Theorem.",
    explanation: "If \\( g(x) \\le f(x) \\le h(x) \\) and both \\( g(x) \\) and \\( h(x) \\) approach 17, then so does \\( f(x) \\)."
  },
  {
    question: `<p>\\( f(x) = \\begin{cases} \\frac{2x^2 - 3x - 2}{x - 2} & x \\ne 2 \\\\ 7 & x = 2 \\end{cases} \\)<br>The function <em>f</em> is defined above. Which of the following statements is true?</p>`,
    choices: [
      "f is continuous at \\( x = 2 \\).",
      "f has a removable discontinuity at \\( x = 2 \\).",
      "f has a jump discontinuity at \\( x = 2 \\).",
      "f has a discontinuity due to a vertical asymptote at \\( x = 2 \\)."
    ],
    correctAnswer: 1,
    hint: "Try factoring the expression for \\( x \\ne 2 \\).",
    explanation: "The limit exists but does not match the value at \\( x = 2 \\), so it's a removable discontinuity."
  },
  {
    question: `<p><strong>Graph of f</strong><br><img src="https://i.ibb.co/FkympB89/Screen-Shot-2025-05-05-at-12-50-35-AM.png" style="width: 300px;"><br>The graph of a function <em>f</em> is shown in the figure above.<br>At what value of <em>x</em> does <em>f</em> have a removable discontinuity?</p>`,
    choices: ["\\( x = 1 \\)", "\\( x = 3 \\)", "\\( x = 4 \\)", "\\( x = 5 \\)"],
    correctAnswer: 1,
    hint: "A removable discontinuity occurs where there's a hole in the graph but the limit exists.",
    explanation: "There is a hole at \\( x = 3 \\) with a defined limit, so the discontinuity is removable."
  },
  {
    question: `<p>If \\( \\lim_{x \\to 6} f(x) \\) exists with \\( \\lim_{x \\to 6} f(x) < 5 \\) and \\( f(6) = 10 \\),<br>which of the following statements must be false?</p>`,
    choices: [
      "\\( \\lim_{x \\to 6^-} f(x) = 0 \\)",
      "\\( \\lim_{x \\to 6^+} f(x) < 5 \\)",
      "\\( \\lim_{x \\to 6} f(x) = \\lim_{x \\to 6^+} f(x) \\)",
      "f is continuous at \\( x = 6 \\)"
    ],
    correctAnswer: 3,
    hint: "Use the definition of continuity: \\( \\lim f(x) = f(c) \\).",
    explanation: "The limit is not equal to \\( f(6) \\), so the function is not continuous at \\( x = 6 \\)."
  },
  {
    question: `<p>\\( f(x) = \\begin{cases} 2x & \\text{for } 0 < x < 1 \\\\ \\frac{1}{2}x^2 - x + \\frac{5}{2} & \\text{for } 1 < x < 2 \\end{cases} \\)<br>Let <em>f</em> be the function defined above.<br>Which of the following statements is true?</p>`,
    choices: [
      "f is continuous at \\( x = 1 \\).",
      "f is not continuous at \\( x = 1 \\) because \\( f(1) \\) does not exist.",
      "f is not continuous at \\( x = 1 \\) because \\( \\lim_{x \\to 1^-} f(x) \\ne \\lim_{x \\to 1^+} f(x) \\).",
      "f is not continuous at \\( x = 1 \\) because \\( \\lim_{x \\to 1^+} f(x) \\) does not exist."
    ],
    correctAnswer: 1,
    hint: "Continuity at a point requires the function to be defined there.",
    explanation: "Since neither piece defines \\( f(1) \\), the function is not defined at \\( x = 1 \\)."
  }
]; 

let current = 0;
let userAnswers = {};

window.onload = () => {
  const questionEl = document.querySelector(".quiz h2");
  const choicesContainer = document.querySelector(".choice-group");
  const checkBtn = document.querySelector(".check");
  const skipBtn = document.querySelector(".skip");
  const footer = document.querySelector(".footer");
  const progressEl = document.getElementById("progress");

  const feedbackEl = document.createElement("div");
  feedbackEl.id = "feedback";
  feedbackEl.style.marginTop = "20px";
  feedbackEl.style.fontSize = "16px";
  footer.insertAdjacentElement("beforebegin", feedbackEl);

  const savedProgress = localStorage.getItem("quizProgress");
  const savedAnswers = localStorage.getItem("quizAnswers");
  if (savedProgress) current = parseInt(savedProgress);
  if (savedAnswers) userAnswers = JSON.parse(savedAnswers);

  const nextBtn = document.createElement("button");
  nextBtn.id = "nextBtn";
  nextBtn.textContent = "Next";
  nextBtn.classList.add("check");
  nextBtn.style.display = "none";
  footer.appendChild(nextBtn);

  const backBtn = document.createElement("button");
  backBtn.id = "backBtn";
  backBtn.textContent = "Back";
  backBtn.classList.add("check");
  footer.insertBefore(backBtn, checkBtn);
  backBtn.style.display = "none";

  function loadQuestion(index) {
    const q = questions[index];
    questionEl.innerHTML = q.question;
    feedbackEl.innerHTML = "";
    progressEl.textContent = `Question ${index + 1} of ${questions.length}`;
    choicesContainer.innerHTML = "";
    nextBtn.style.display = "none";

    q.choices.forEach((choice, i) => {
      const label = document.createElement("label");
      label.classList.add("choice");
      const checked = userAnswers[index] === i ? 'checked' : '';
      label.innerHTML = `
        <input type="radio" name="answer" value="${i}" ${checked} />
        <div class="choice-circle">${String.fromCharCode(65 + i)}</div>
        <div class="choice-text">${choice}</div>
      `;
      choicesContainer.appendChild(label);
    });

    backBtn.style.display = index === 0 ? "none" : "inline-block";
    nextBtn.textContent = index === questions.length - 1 ? "Finish" : "Next";

    document.getElementById("current-q").textContent = index + 1;
    updateDropdownUI();
    MathJax.typeset();
  }

  checkBtn.addEventListener("click", () => {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
      feedbackEl.innerHTML = "⚠️ Please select an answer.";
      feedbackEl.style.color = "#d9534f";
      return;
    }

    const selectedIndex = parseInt(selected.value);
    userAnswers[current] = selectedIndex;
    const correctIndex = questions[current].correctAnswer;

    if (selectedIndex === correctIndex) {
      feedbackEl.innerHTML = `✅ Correct!<br><br><strong>Explanation:</strong> ${questions[current].explanation}`;
      feedbackEl.style.color = "#28a745";
      nextBtn.style.display = "inline-block";
    } else {
      feedbackEl.innerHTML = `❌ Incorrect.<br><br><strong>Hint:</strong> ${questions[current].hint}`;
      feedbackEl.style.color = "#d9534f";
      nextBtn.style.display = "none";
    }

    // ✅ Make LaTeX render inside feedback
    MathJax.typeset();

    localStorage.setItem("quizProgress", current);
    localStorage.setItem("quizAnswers", JSON.stringify(userAnswers));
  });

  skipBtn.addEventListener("click", () => {
    userAnswers[current] = null;
    feedbackEl.innerHTML = `⏭️ Skipped.<br><br><strong>Explanation:</strong> ${questions[current].explanation}`;
    feedbackEl.style.color = "#666";
    nextBtn.style.display = "inline-block";

    // ✅ Make LaTeX render inside feedback
    MathJax.typeset();

    localStorage.setItem("quizProgress", current);
    localStorage.setItem("quizAnswers", JSON.stringify(userAnswers));
  });

  nextBtn.addEventListener("click", () => {
    if (current < questions.length - 1) {
      current++;
      localStorage.setItem("quizProgress", current);
      loadQuestion(current);
    } else {
      showCompletion();
    }
  });

  backBtn.addEventListener("click", () => {
    if (current > 0) {
      current--;
      localStorage.setItem("quizProgress", current);
      loadQuestion(current);
    }
  });

  function showCompletion() {
    const score = Object.entries(userAnswers).filter(([i, ans]) => parseInt(ans) === questions[i].correctAnswer).length;

    questionEl.innerHTML = `✅ Quiz Complete!`;
    progressEl.innerHTML = `<strong>Score: ${score} / ${questions.length}</strong>`;
    choicesContainer.innerHTML = "";
    feedbackEl.innerHTML = `<p>Great job! You're done ✅</p>`;

    skipBtn.style.display = "none";
    checkBtn.style.display = "none";
    nextBtn.style.display = "none";
    backBtn.style.display = "none";
    localStorage.removeItem("quizProgress");
    localStorage.removeItem("quizAnswers");
  }

  function goToQuestion(index) {
    current = index;
    localStorage.setItem("quizProgress", current);
    loadQuestion(current);
  }

  function updateDropdownUI() {
    const buttons = document.querySelectorAll("#question-buttons button");
    buttons.forEach((btn, i) => {
      btn.classList.toggle("active", i === current);
    });
  }

  function generateQuestionButtons() {
    const container = document.getElementById("question-buttons");
    container.innerHTML = "";
    for (let i = 0; i < questions.length; i++) {
      const btn = document.createElement("button");
      btn.textContent = i + 1;
      btn.onclick = () => goToQuestion(i);
      container.appendChild(btn);
    }
    updateDropdownUI();
    document.getElementById("total-q").textContent = questions.length;
  }

  generateQuestionButtons();
  loadQuestion(current);
};

// Toggle dropdown
function toggleDropdown() {
  document.getElementById("dropdown-menu").classList.toggle("hidden");
}

// Sidebar toggler for lessons
const lessonBtns = document.querySelectorAll(".lesson-btn");
lessonBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const subtopics = btn.nextElementSibling;
    const isVisible = subtopics.style.display === "block" || getComputedStyle(subtopics).display === "block";
    subtopics.style.display = isVisible ? "none" : "block";
    btn.innerHTML = isVisible
      ? btn.innerHTML.replace("▾", "▸")
      : btn.innerHTML.replace("▸", "▾");
  });
});