const questions = [
 {
    question: `<p>The derivative of a function \\( f \\) is given by \\( f'(x) = 0.1x + e^{0.25x} \\). At what value of \\( x \\) for \\( x > 0 \\) does the line tangent to the graph of \\( f \\) at \\( x \\) have slope 2?</p>`,
    choices: ["0.512", "1.849", "2.287", "8.113"],
    correctAnswer: 2,
    hint: "Set f'(x) = 2 and solve for x numerically.",
    explanation: "To find when the tangent has slope 2, solve \\( 0.1x + e^{0.25x} = 2 \\), which gives approximately \\( x = 2.287 \\)."
  },
  {
    question: `<p>Let \\( f \\) be the function given by \\( f(x) = 2^{x^3} \\). Selected values of \\( f \\) are given in the table above. If the values in the table are used to approximate \\( f'(0.5) \\), what is the difference between the approximation and the actual value of \\( f'(0.5) \\)?<br><img src='https://i.ibb.co/GQsWbkpg/Screen-Shot-2025-05-05-at-1-01-56-AM.png;' style='width: 300px;'></p>`,
    choices: ["0", "0.433", "0.567", "1"],
    correctAnswer: 1,
    hint: "Use the difference quotient to approximate the derivative and compare to the actual derivative.",
  explanation: "The approximation using the table gives 1, but the actual derivative is about 1.433. The difference is 0.433."

  },
  {
    question: `<p>Let \\( f \\) be the function given by \\( f(x) = \\frac{1}{7}x^7 + \\frac{1}{2}x^6 - x^5 - \\frac{15}{4}x^4 + \\frac{4}{3}x^3 + 6x^2 \\). Which of the following statements is true?</p>`,
    choices: [
      "\\( f'(-3.1) < f'(-1.5) < f'(0.4) \\)",
      "\\( f'(-3.1) < f'(0.4) < f'(-1.5) \\)",
      "\\( f'(-1.5) < f'(0.4) < f'(-3.1) \\)",
      "\\( f'(0.4) < f'(-1.5) < f'(-3.1) \\)"
    ],
    correctAnswer: 3,
    hint: "Compare the signs and magnitudes of the derivatives at those x-values.",
  explanation: "Evaluating the derivative function shows that the values follow the order in choice D."
  },
  {
    question: `<p>Selected values of a function \\( f \\) are shown in the table above. What is the average rate of change of \\( f \\) over the interval \\([1, 5]\\)?<br><img src='https://i.ibb.co/jkpZGNHw/Screen-Shot-2025-05-05-at-1-03-21-AM.png;' style='width: 300px;' style='width: 300px;'></p>`,
    choices: [
      "\\( \\frac{5 - 1}{14 - 2} \\)",
      "\\( \\frac{14 + 2}{5 + 1} \\)",
      "\\( \\frac{14 - 2}{5 - 1} \\)",
      "\\( \\frac{2 + 3 + 5 + 6 + 14}{5} \\)"
    ],
    correctAnswer: 2,
    hint: "Use the average rate of change formula: \\( \\frac{f(5) - f(1)}{5 - 1} \\).",
  explanation:"Using the formula: \\( \\frac{14 - 2}{5 - 1} = \\frac{12}{4} = 3 \\)."
  },
  {
    question: `<p>The graph of the function \\( f \\), shown above, consists of three line segments. What is the average rate of change of \\( f \\) over the interval \\( -1 \\leq x \\leq 6 \\)?<br><img src='https://i.ibb.co/9k36SpRt/Screen-Shot-2025-05-05-at-1-03-02-AM.png;' style='width: 300px;'></p>`,
    choices: ["\\( -\\frac{5}{2} \\)", "0", "\\( \\frac{1}{6} \\)", "4"],
    correctAnswer: 1,
    hint: "Find \\( \\frac{f(6) - f(-1)}{6 - (-1)} \\).",
  explanation: "The endpoints have the same y-value, so the net change is 0 over the interval."
  },
  {
    question: `<p>The function \\( f \\) is given by \\( f(x) = 1 + 3\\cos x \\). What is the average rate of change of \\( f \\) over the interval \\([0, \\pi]\\)?</p>`,
    choices: ["\\( -\\frac{6}{\\pi} \\)", "\\( -\\frac{2}{\\pi} \\)", "\\( \\frac{2}{\\pi} \\)", "1"],
    correctAnswer: 0,
    hint:"Apply the formula \\( \\frac{f(\\pi) - f(0)}{\\pi - 0} \\).",
  explanation: "At x = 0, f = 4; at x = π, f = -2. Difference: -6; so \\( \\frac{-6}{\\pi} \\)."
  },
  {
    question: `<p>The derivative of the function \\( f \\) is given by \\( f'(x) = -3x + 4 \\) for all \\( x \\), and \\( f(-1) = 6 \\). Which of the following is an equation of the line tangent to the graph of \\( f \\) at \\( x = -1 \\)?</p>`,
    choices: [
      "\\( y = -3x + 3 \\)",
      "\\( y = -3x + 4 \\)",
      "\\( y = 7x + 6 \\)",
      "\\( y = 7x + 13 \\)"
    ],
    correctAnswer: 3,
    hint: "Use the point-slope form: y - y₁ = m(x - x₁), with m = f'(-1) and point (-1,6).",
  explanation: "f'(-1) = 7, and with point (-1,6), the tangent line is \\( y = 7x + 13 \\)."
  },
  {
    question: `<p>The graph of \\( f' \\), the derivative of a function \\( f \\), is shown above. The points \\((2, 6)\\) and \\((4, 18)\\) are on the graph of \\( f \\). Which of the following is an equation of the line tangent to the graph of \\( f \\) at \\( x = 2 \\)?<br><img src="https://i.ibb.co/6R3W6kvR/Screen-Shot-2025-05-05-at-1-02-45-AM.png;" width="300"></p>`,
    choices: ["\\( y = 2x + 1 \\)", "\\( y = 5x - 4 \\)", "\\( y = 5x - 10 \\)", "\\( y = 6x - 6 \\)"],
    correctAnswer: 1,
    hint:"Use the derivative graph to find slope at x = 2, and plug into point-slope form.",
  explanation:"Slope at x = 2 is 5; point is (2,6); equation is \\( y = 5x - 4 \\)." 
  },
  {
    question: `<p>The graph of the trigonometric function \\( f \\) is shown above for \\( a \\leq x \\leq b \\). At which of the following points on the graph of \\( f \\) could the instantaneous rate of change of \\( f \\) equal the average rate of change of \\( f \\) on the interval \\([a, b]\\)?<br><img src="https://i.ibb.co/LDmvQgT2/Screen-Shot-2025-05-05-at-1-02-29-AM.png;" width="300"></p>`,
    choices: ["\\( A \\)", "\\( B \\)", "\\( C \\)", "\\( D \\)"],
    correctAnswer: 1,
    hint:"Mean Value Theorem says the tangent line must equal average rate at some point in the interval.",
  explanation:"Only point B appears to have a tangent matching the average rate."
  },
  {
    question: `<p>Which of the following statements, if true, can be used to conclude that \\( f(2) \\) exists?<br>
      1. \\( \\lim\\limits_{x \\to 2} f(x) \\) exists.<br>
      2. \\( f \\) is continuous at \\( x = 2 \\).<br>
      3. \\( f \\) is differentiable at \\( x = 2 \\).</p>`,
    choices: ["I only", "II only", "II and III only", "I, II, and III"],
    correctAnswer: 2,
    hint:"Differentiability implies continuity, which implies existence of f(x).",
  explanation:"If f is continuous and differentiable, then f(2) must exist."
  },
  {
    question: `<p>Let \\( f \\) be the function defined above. Which of the following statements is true?<br>
      \\[
      f(x) = \\begin{cases}
      3x + 1 & \\text{for } x \\leq 2 \\\\
      5x - 3 & \\text{for } x > 2
      \\end{cases}
      \\]</p>`,
    choices: [
      "\\( f \\) is neither continuous nor differentiable at \\( x = 2 \\).",
      "\\( f \\) is continuous but not differentiable at \\( x = 2 \\).",
      "\\( f \\) is differentiable but not continuous at \\( x = 2 \\).",
      "\\( f \\) is both continuous and differentiable at \\( x = 2 \\)."
    ],
   correctAnswer: 1,
    hint: "Check both continuity and differentiability conditions at the transition point x = 2.",
    explanation: "Both pieces of the function give the same value at x = 2, so it’s continuous. But the slopes from the left and right differ (3 vs. 5), so it’s not differentiable."
  },
  {
    question: `<p>The graph of the function \\( f \\), shown above, has a vertical tangent at \\( x = -2 \\) and horizontal tangents at \\( x = -3 \\) and \\( x = -1 \\). Which of the following statements is false?<br><img src="https://i.ibb.co/ZRktx6vb/Screen-Shot-2025-05-05-at-1-02-11-AM.png;" width="300"></p>`,
    choices: [
      "\\( f \\) is not differentiable at \\( x = -2 \\) because the graph of \\( f \\) has a vertical tangent at \\( x = -2 \\).",
      "\\( f \\) is not differentiable at \\( x = 0 \\) and \\( x = 2.5 \\) because \\( f \\) is not continuous at \\( x = 0 \\) and \\( x = 2.5 \\).",
      "\\( f \\) is not differentiable at \\( x = 1.5 \\) and \\( x = 4 \\) because the graph of \\( f \\) has sharp corners at \\( x = 1.5 \\) and \\( x = 4 \\).",
      "\\( f \\) is not differentiable at \\( x = -3 \\) and \\( x = -1 \\) because the graph of \\( f \\) has horizontal tangents at \\( x = -3 \\) and \\( x = -1 \\)."
    ],
     correctAnswer: 3,
    hint: "Remember: a function can still be differentiable at a horizontal tangent point.",
    explanation: "Having a horizontal tangent does not prevent differentiability. So option D is false — it incorrectly claims differentiability fails there."
  },
  {
    question: `<p>If \\( f(x) = x^5 \\), then \\( f'(x) = \\)</p>`,
    choices: ["\\( x^4 \\)", "\\( 4x^4 \\)", "\\( 5x^4 \\)", "\\( 5x^5 \\)"],
  correctAnswer: 2,
    hint: "Apply the power rule: \\( \\frac{d}{dx}(x^n) = nx^{n-1} \\).",
    explanation: "Using the power rule, \\( \\frac{d}{dx}(x^5) = 5x^4 \\)."
  },
  {
    question: `<p>If \\( f(x) = \\frac{1}{x^7} \\), then \\( f'(x) = \\)</p>`,
    choices: [
      "\\( \\frac{1}{7x^6} \\)",
      "\\( -\\frac{7}{x^6} \\)",
      "\\( -\\frac{1}{7x^8} \\)",
      "\\( -\\frac{7}{x^8} \\)"
    ],
  correctAnswer: 3,
    hint: "Rewrite as \\( x^{-7} \\) before applying the power rule.",
    explanation: "Derivative of \\( x^{-7} \\) is \\( -7x^{-8} = -\\frac{7}{x^8} \\)."
  },
  {
    question: `<p>If \\( f \\) is the function defined by \\( f(x) = \\sqrt[4]{x} \\), what is \\( f'(x) \\)?</p>`,
    choices: [
      "\\( \\frac{1}{4}x^{\\frac{1}{4}} \\)",
      "\\( x^{-\\frac{3}{4}} \\)",
      "\\( \\frac{1}{4}x^{-\\frac{3}{4}} \\)",
      "\\( 4 \\cdot \\sqrt[3]{x} \\)"
    ],
   correctAnswer: 2,
    hint: "Convert the root to a rational exponent: \\( x^{1/4} \\), then differentiate.",
    explanation: "Using the power rule: \\( \\frac{d}{dx}x^{1/4} = \\frac{1}{4}x^{-3/4} \\)."
  },
{
    question: `<p>Let g be the function given by g(x) = x⁴ − 3x³ − x. What are all values of x such that g′(x) = 1/2?</p>`,
    choices: ["−2.750", "2.297", "2.320", "−0.353 and 3.119"],
    correctAnswer: 2,
    hint: "Try finding g′(x) using the power rule and setting it equal to 1/2.",
    explanation: "g′(x) = 4x³ − 9x² − 1. Solving 4x³ − 9x² − 1 = 1/2 gives x ≈ 2.320."
  },
  {
    question: `<p>Let f be the function given by f(x) = x³ + 3x² − 4. What is the value of f′(2)?</p>`,
    choices: ["48", "24", "20", "10"],
    correctAnswer: 1,
    hint: "Differentiate the function and evaluate at x = 2.",
    explanation: "f′(x) = 3x² + 6x; f′(2) = 3(4) + 6(2) = 12 + 12 = 24."
  },
  {
    question: `<p>If f(x) = 4x⁶ − 3x⁴ + 2x³ + e², then f′(x) =</p>`,
    choices: [
      "4x⁵ − 3x³ + 2x²",
      "24x⁵ − 12x³ + 6x²",
      "24x⁵ − 12x³ + 6x² + 2e",
      "24x⁶ − 12x⁴ + 6x³"
    ],
    correctAnswer: 1,
    hint: "Differentiate term-by-term. Constants like e² stay constants.",
    explanation: "The derivative is 24x⁵ − 12x³ + 6x²."
  },
  {
    question: `<p>If g(x) = 4cos(x) + 2sin(x) + 1, then g′(π/6) =</p>`,
    choices: ["−2 + √3", "2 − √3", "2 + √3", "2 + 2√3"],
    correctAnswer: 0,
    hint: "Differentiate g and plug in π/6; recall d/dx[cos(x)] = −sin(x), d/dx[sin(x)] = cos(x).",
    explanation: "g′(x) = −4sin(x) + 2cos(x); g′(π/6) = −4(1/2) + 2(√3/2) = −2 + √3."
  },
  {
    question: `<p>Let g be the function given by g(x) = limₕ→₀ (sin(x+h) − sin(x)) / h. What is the instantaneous rate of change of g with respect to x at x = π/3?</p>`,
    choices: ["−√3/2", "−1/2", "1/2", "√3/2"],
    correctAnswer: 0,
    hint: "This is the definition of the derivative of sin(x).",
    explanation: "g′(x) = cos(x); at x = π/3, g′(x) = cos(π/3) = 1/2, so the limit expression equals cos(π/3) = 1/2."
  },
  {
    question: `<p>limₕ→₀ (5e² − 5e^{2+h}) / 3h =</p>`,
    choices: ["−5e²", "5e²", "−5/3 e²", "5/3 e²"],
    correctAnswer: 2,
    hint: "Factor out constants and apply derivative of e^x.",
    explanation: "This is equivalent to (−5/3) * d/dx[e^x] at x = 2 → (−5/3)e²."
  },
  {
    question: `<p>The function f is given by f(x) = (x³ + bx + 6)g(x), where b is a constant and g is a differentiable function satisfying g(2) = 3 and g′(2) = −1. For what value of b is f′(2) = 0?</p>`,
    choices: ["−7", "−10", "−12", "−22"],
    correctAnswer: 3,
    hint: "Use the product rule: f′ = u′g + ug′",
    explanation: "f′(x) = (3x² + b)g(x) + (x³ + bx + 6)g′(x). Plug in x = 2 and solve for b so that f′(2) = 0."
  },
  {
    question: `<p>If f(x) = √x cos(x), then f′(x) =</p>`,
    choices: [
      "−sin(x) / (2√x)",
      "(1 − 2√x sin(x)) / (2√x)",
      "(cos(x) − 2x sin(x)) / (2√x)",
      "(cos(x) + 2x sin(x)) / (2√x)"
    ],
    correctAnswer: 2,
    hint: "Use the product rule on f(x) = x^{1/2} · cos(x).",
    explanation: "f′(x) = (1/2√x)cos(x) − √x sin(x) = (cos(x) − 2x sin(x)) / (2√x)."
  },
{
  question: `<p>If \\( f(x) = \\frac{2x^2 - 1}{5x + 3} \\), then \\( f'(−1) \\) =</p>`,
  choices: ["\\( -\\frac{3}{2} \\)", "\\( -\\frac{4}{5} \\)", "\\( \\frac{3}{4} \\)", "\\( \\frac{13}{4} \\)"],
  correctAnswer: 2,
  hint: "Use the quotient rule: \\( f'(x) = \\frac{g \\cdot f' - f \\cdot g'}{g^2} \\).",
  explanation: "Using the quotient rule, we get \\( f'(x) = \\frac{(4x)(5x + 3) - (2x^2 - 1)(5)}{(5x + 3)^2} \\). Substituting \\( x = -1 \\) yields \\( f'(-1) = \\frac{3}{4} \\)."
},
{
  question: `<p>The graphs of the functions \\( f \\) and \\( g \\) are shown above.<br>If \\( h(x) = \\frac{f(x)+4}{g(x)+2x} \\), then \\( h′(3) \\) =<br><img src="https://i.ibb.co/Wv9bBHkV/Screen-Shot-2025-05-05-at-1-39-14-AM.png" width="300"></p>`,
  choices: ["\\( -\\frac{1}{2} \\)", "\\( -\\frac{1}{16} \\)", "\\( \\frac{3}{16} \\)", "\\( \\frac{3}{2} \\)"],
  correctAnswer: 2,
  hint: "Use the quotient rule. Estimate the slopes of \\( f \\) and \\( g \\) at \\( x = 3 \\) from the graph.",
  explanation: "Apply the quotient rule using the slopes at \\( x = 3 \\) from the graph. This gives \\( h'(3) = \\frac{3}{16} \\)."
},
{
  question: `<p>What is the slope of the line tangent to the graph of \\( y = \\frac{9x^2}{x+2} \\) at \\( x = 1 \\)?</p>`,
  choices: ["3", "5", "7", "18"],
  correctAnswer: 1,
  hint: "Use the quotient rule: \\( \\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{u'v - uv'}{v^2} \\)",
  explanation: "Let \\( u = 9x^2 \\), \\( v = x + 2 \\). Then, \\( y' = \\frac{(18x)(x+2) - 9x^2(1)}{(x+2)^2} \\). Plugging in \\( x = 1 \\), you get \\( y' = 5 \\)."
},
{
  question: `<p>\\( \\frac{d}{dx} (\\tan x) = \\)</p>`,
  choices: ["\\( -\\cot x \\)", "\\( -\\csc^2 x \\)", "\\( \\cot x \\)", "\\( \\sec^2 x \\)"],
  correctAnswer: 3,
  hint: "This is a standard trig derivative—try writing \\( \\tan x \\) as \\( \\frac{\\sin x}{\\cos x} \\).",
  explanation: "The derivative of \\( \\tan x \\) is \\( \\sec^2 x \\). This is a basic identity in differential calculus."
},
{
  question: `<p>\\( \\frac{d}{dx} (\\csc x) = \\)</p>`,
  choices: ["\\( \\sec x \\)", "\\( -\\sec x \\)", "\\( \\csc x \\cot x \\)", "\\( -\\csc x \\cot x \\)"],
  correctAnswer: 3,
  hint: "Use the identity for the derivative of \\( \\csc x \\): it’s the negative of the product of \\( \\csc x \\) and \\( \\cot x \\).",
  explanation: "The derivative of \\( \\csc x \\) is \\( -\\csc x \\cot x \\)."
},
{
  question: `<p>Below is an attempt to derive the derivative of \\( \\sec x \\) using the product rule.<br><br>Step 1: \\( \\sec x \\cdot \\cos x = 1 \\)<br>Step 2: \\( \\frac{d}{dx}(\\sec x \\cdot \\cos x) = 0 \\)<br>Step 3: \\( (\\sec x)' \\cdot \\cos x - \\sec x \\cdot \\sin x = 0 \\)<br>Step 4: \\( \\frac{d}{dx}(\\sec x) = \\sec x \\cdot \\tan x \\)</p>`,
  choices: ["Step 1", "Step 2", "Step 3", "There is no error."],
  correctAnswer: 3,
  hint: "Carefully apply the product rule in Step 2 and check whether the differentiation of \\( \\cos x \\) was handled correctly.",
  explanation: "All steps correctly apply rules of differentiation. There is no error."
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