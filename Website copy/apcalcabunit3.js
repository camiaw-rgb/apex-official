const questions = [
 {
    question: `<p>If \\( g(x) = \\ln x \\) and if \\( f \\) is a differentiable function of \\( x \\), which of the following is equivalent to the derivative of \\( f(g(x)) \\) with respect to \\( x \\)?</p>`,
    choices: [
      "\\( f'\\left(\\frac{1}{x}\\right) \\)",
      "\\( \\frac{f'(x)}{x} \\)",
      "\\( f'(\\ln x) \\)",
      "\\( \\frac{f'(\\ln x)}{x} \\)"
    ],
    correctAnswer: 3,
    hint: "Use the chain rule: derivative of the outside times the derivative of the inside.",
    explanation: "Let \\( u = \\ln x \\), then \\( f(g(x)) = f(u) \\), so the derivative is \\( f'(u) \\cdot \\frac{du}{dx} = f'(\\ln x) \\cdot \\frac{1}{x} \\)."
  },
  {
    question: `<p>For which of the following functions is the chain rule an appropriate method to find the derivative with respect to \\( x \\)?</p><p>I. \\( y = \\sin(3x^2) \\)<br>II. \\( y = e^x \\tan x \\)<br>III. \\( y = \\frac{1}{8x^4 - 2x} \\)</p>`,
    choices: [
      "I only",
      "II only",
      "III only",
      "I and III only"
    ],
    correctAnswer: 3,
    hint: "The chain rule applies when you have a function inside another function.",
    explanation: "I has a function inside sine. III is a rational function or can be written as a power, which also requires the chain rule. II is a product, not a composition."
  },
  {
    question: `<p>Let \\( f \\) be a differentiable function. If \\( h(x) = (1 + f(3x))^2 \\), which of the following gives a correct expression for finding \\( h'(x) \\)?</p>`,
    choices: [
      "\\( h'(x) = 2(1 + f(3x)) \\)",
      "\\( h'(x) = 2(1 + f(3x)) \\cdot f'(3x) \\)",
      "\\( h'(x) = 2(1 + f(3x)) \\cdot f'(x) \\)",
      "\\( h'(x) = 2(1 + f(3x)) \\cdot f'(3x) \\cdot 3 \\)"
    ],
    correctAnswer: 3,
    hint: "Use the chain rule and remember to apply the derivative to the inside function.",
    explanation: "Let \\( u = 1 + f(3x) \\). Then \\( h(x) = u^2 \\), and so \\( h'(x) = 2u \\cdot f'(3x) \\cdot 3 \\)."
  },
  {
    question: `<p>What is the slope of the line tangent to the curve \\( y^3 - xy^2 + x^3 = 5 \\) at the point \\( (1, 2) \\)?</p>`,
    choices: [
      "\\( \\frac{1}{10} \\)",
      "\\( \\frac{1}{8} \\)",
      "\\( \\frac{1}{6} \\)",
      "\\( \\frac{11}{4} \\)"
    ],
    correctAnswer: 1,
    hint: "Use implicit differentiation, then plug in the values.",
    explanation: "Differentiate both sides implicitly with respect to x, solve for \\( \\frac{dy}{dx} \\), then substitute \\( x = 1 \\), \\( y = 2 \\) to find the slope."
  },
  {
    question: `<p>If \\( \\sin(x + y) = 3x - 2y \\), then \\( \\frac{dy}{dx} = \\)</p>`,
    choices: [
      "\\( \\frac{3 - \\cos(x+y)}{2} \\)",
      "\\( \\frac{1 - \\cos(x+y)}{\\cos(x+y)} \\)",
      "\\( \\frac{3}{2 + \\cos(x+y)} \\)",
      "\\( \\frac{3 - \\cos(x+y)}{2 + \\cos(x+y)} \\)"
    ],
    correctAnswer: 3,
    hint: "Implicitly differentiate both sides with respect to x.",
    explanation: "Differentiate both sides: \\( \\cos(x + y)(1 + \\frac{dy}{dx}) = 3 - 2\\frac{dy}{dx} \\), then solve for \\( \\frac{dy}{dx} \\)."
  },
  {
    question: `<p>The point \\( (-2, 4) \\) lies on the curve in the xy-plane given by the equation \\( f(x)g(y) = 17 - x - y \\). What is the value of \\( \\frac{dy}{dx} \\) at the point \\( -2, 4 \\)?</p>`,
    choices: [
      "-27",
      "\\( -\\frac{11}{3} \\)",
      "-3",
      "\\( -\\frac{4}{7} \\)"
    ],
    correctAnswer: 2,
    hint: "Use the product rule and chain rule carefully.",
    explanation: "Differentiate both sides using the product rule: \\( f'(x)g(y) + f(x)g'(y)\\frac{dy}{dx} = -1 - \\frac{dy}{dx} \\), then solve for \\( \\frac{dy}{dx} \\)."
  },
  {
    question: `<p>Let \\( f \\) be the increasing function defined by \\( f(x) = x^3 + 2x^2 + 4x + 5 \\), where \\( f(-1) = 2 \\). If \\( g \\) is the inverse function of \\( f \\), which of the following is a correct expression for \\( g'(2) \\)?</p>`,
    choices: [
      "\\( \\frac{1}{f'(2)} \\)",
      "\\( \\frac{1}{f'(-1)} \\)",
      "\\( f'(-1) \\)",
      "\\( f'(2) \\)"
    ],
    correctAnswer: 1,
    hint: "Remember the formula for the derivative of an inverse function.",
    explanation: "If \\( g \\) is the inverse of \\( f \\), then \\( g'(a) = \\frac{1}{f'(b)} \\), where \\( f(b) = a \\). Since \\( f(-1) = 2 \\), \\( g(2) = -1 \\), and \\( g'(2) = \\frac{1}{f'(-1)} \\)."
  },
  {
    question: `<p>\\( \\frac{d}{dx} \\left( \\sin^{-1} x \\right) \\Big|_{x = \\frac{1}{2}} = \\)</p>`,
    choices: [
      "\\( \\frac{1}{1 + (\\frac{1}{2})^2} \\)",
      "\\( \\frac{1}{\\sqrt{1 - (\\frac{1}{2})^2}} \\)",
      "\\( \\cos^{-1}\\left(\\frac{1}{2}\\right) \\)",
      "\\( -\\csc\\left(\\frac{1}{2}\\right) \\cot\\left(\\frac{1}{2}\\right) \\)"
    ],
    correctAnswer: 1,
    hint: "Recall the derivative formula for \\( \\sin^{-1} x \\).",
    explanation: "The derivative of \\( \\sin^{-1} x \\) is \\( \\frac{1}{\\sqrt{1 - x^2}} \\). Plugging in \\( x = \\frac{1}{2} \\), we get \\( \\frac{1}{\\sqrt{1 - \\frac{1}{4}}} = \\frac{1}{\\sqrt{\\frac{3}{4}}} = \\frac{2}{\\sqrt{3}} \\)."
  },
{
    question: `<p>Which of the following expressions can be differentiated using the product rule?</p>`,
    choices: [
      "\\( \\cos(\\sqrt{x}) \\)",
      "\\( x^2 \\tan^{-1} x \\)",
      "\\( x^4 + \\arcsin x \\)",
      "\\( \\left(8x^{\\frac{3}{5}} - \\frac{5}{x^2} + 2\\right)^7 \\)"
    ],
    correctAnswer: 1,
    hint: "The product rule is used when multiplying two distinct functions of x.",
    explanation: "Only choice B is a product of two functions: \\( x^2 \\) and \\( \\tan^{-1} x \\). The others require chain rule or basic differentiation."
  },
  {
    question: `<p>Which of the following requires the use of implicit differentiation to find \\( \\frac{dy}{dx} \\)?</p>`,
    choices: [
      "\\( y - x^2 - 3x + 5 = 0 \\)",
      "\\( y = \\ln(3 + x) + x^2 \\)",
      "\\( y = \\ln(3 + y) + x^2 \\)",
      "\\( y = \\frac{x^2 + 1}{x^2 + 2} \\)"
    ],
    correctAnswer: 2,
    hint: "Implicit differentiation is needed when y appears on both sides or inside another function.",
    explanation: "Only option C includes y inside a logarithm, requiring the chain rule with respect to y and implicit differentiation."
  },
  {
    question: `<p>For which of the following functions would the quotient rule be considered the best method for finding the derivative?</p>`,
    choices: [
      "\\( y = \\frac{(2x + 1)^2}{\\sqrt{x}} \\)",
      "\\( y = \\frac{2x + 1}{x} \\)",
      "\\( y = \\sin^{-1}(2x + 1) \\)",
      "\\( y = \\frac{\\sin^{-1}(2x + 1)}{2x + 1} \\)"
    ],
    correctAnswer: 3,
    hint: "The quotient rule is ideal when both numerator and denominator are functions of x.",
    explanation: "Option D has both a complex numerator and denominator as functions of x, making the quotient rule most appropriate."
  },
  {
    question: `<p>If \\( y = 2 \\ln x \\), then \\( \\frac{d^2 y}{dx^2} = \\)</p>`,
    choices: [
      "\\( \\frac{2}{x} \\)",
      "\\( \\frac{-2}{x^2} \\)",
      "\\( \\frac{16}{x^3} \\)",
      "\\( \\frac{-10}{x^4} \\)"
    ],
    correctAnswer: 1,
    hint: "You’ll need to take the derivative of the derivative.",
    explanation: "First derivative is \\( \\frac{2}{x} \\), and the second derivative is \\( -\\frac{2}{x^2} \\)."
  },
  {
    question: `<p>Let \\( y = f(x) \\) be a twice-differentiable function such that \\( f(1) = 3 \\) and \\( \\frac{dy}{dx} = 4\\sqrt{y^2 + 7x^2} \\). What is the value of \\( \\frac{d^2 y}{dx^2} \\) at \\( x = 1 \\)?</p>`,
    choices: [
      "10",
      "23",
      "55",
      "160"
    ],
    correctAnswer: 2,
    hint: "Use the chain rule on \\( \\sqrt{y^2 + 7x^2} \\), and plug in values.",
    explanation: "Using the product and chain rule: \\( \\frac{d^2 y}{dx^2} = 2 \\cdot (\\frac{dy}{dx} \\cdot \\frac{d^2y}{dx^2} + 14x) / \\sqrt{y^2 + 7x^2} \\), substituting the given values gives 55."
  },
{
    question: `<p>Let f(x) = sin(x² + 3x). What is f'(x)?</p>`,
    choices: [
      "A. cos(x² + 3x)(2x + 3)",
      "B. cos(x² + 3x)(x + 3)",
      "C. cos(x² + 3x)(2x)",
      "D. cos(x² + 3x)(2x + 1)"
    ],
    correctAnswer: 0,
    hint: "Use the chain rule — differentiate the outer function first, then multiply by the derivative of the inside.",
    explanation: "We take the derivative of sin(u) as cos(u), where u = x² + 3x. Then multiply by the derivative of u: 2x + 3. So the answer is cos(x² + 3x)(2x + 3)."
  },
  {
    question: `<p>Given the equation x² + xy + y² = 7, what is dy/dx at the point (1, 2)?</p>`,
    choices: [
      "A. -4/5",
      "B. -5/4",
      "C. 5/4",
      "D. 4/5"
    ],
    correctAnswer: 0,
    hint: "Differentiate both sides with respect to x, using the product rule for xy.",
    explanation: "Differentiating gives 2x + (x dy/dx + y) + 2y dy/dx = 0. Plugging in x = 1 and y = 2, we get dy/dx = -4/5."
  },
  {
    question: `<p>If f(3) = 5 and f'(3) = 4, what is (f⁻¹)'(5)?</p>`,
    choices: [
      "A. 1/4",
      "B. 4",
      "C. 1/5",
      "D. 5"
    ],
    correctAnswer: 0,
    hint: "Use (f⁻¹)'(a) = 1 / f'(f⁻¹(a))",
    explanation: "Since f(3) = 5, then f⁻¹(5) = 3, so (f⁻¹)'(5) = 1 / f'(3) = 1/4."
  },
  {
    question: `<p>Let f(x) = e^(x²). What is f''(x)?</p>`,
    choices: [
      "A. e^(x²)(4x² + 2)",
      "B. e^(x²)(2x² + 2)",
      "C. e^(x²)(4x² - 2)",
      "D. 2x e^(x²)(2x + 1)"
    ],
    correctAnswer: 0,
    hint: "First find f'(x) using the chain rule, then apply the product rule for f''(x).",
    explanation: "f'(x) = 2x e^(x²). Then f''(x) = derivative of 2x is 2, so 2e^(x²) + 2x(2x e^(x²)) = e^(x²)(4x² + 2)."
  },
  {
    question: `<p>If g(x) = ln(cos(3x)), what is g'(x)?</p>`,
    choices: [
      "A. -3 tan(3x)",
      "B. -3 sec(3x)",
      "C. -3 tan(3x) sec(3x)",
      "D. 3 tan(3x)"
    ],
    correctAnswer: 0,
    hint: "Use derivative of ln(u) and chain rule.",
    explanation: "g'(x) = (1/cos(3x)) * (-sin(3x)) * 3 = -3 tan(3x)."
  },
  {
    question: `<p>Given <strong>x² + y² = 25</strong>, find d²y/dx² in terms of x and y.</p>`,
    choices: [
      "A. (-x² - y²)/y³",
      "B. (-x² + y²)/y³",
      "C. -25/y³",
      "D. -x²/y³"
    ],
    correctAnswer: 1,
    hint: "First use implicit differentiation to get dy/dx. Then differentiate that again.",
    explanation: "dy/dx = -x/y. Then d²y/dx² = (-y - x(-x/y))/y² = (-y² - x²)/y³ = (-x² + y²)/y³."
  },
  {
    question: `<p>Suppose f(1) = 4, f(2) = 7, and f'(2) = 3. What is (f⁻¹)'(7)?</p>`,
    choices: [
      "A. 1/3",
      "B. 1/2",
      "C. 3",
      "D. 2"
    ],
    correctAnswer: 0,
    hint: "Apply the inverse function derivative rule.",
    explanation: "f(2) = 7 so f⁻¹(7) = 2. Then (f⁻¹)'(7) = 1 / f'(2) = 1/3."
  },
  {
    question: `<p>Let f(x) = √tan(x). What is f'(x)?</p>`,
    choices: [
      "A. 1/(2√tan(x)) * sec²(x)",
      "B. 1/√tan(x) * sec(x)",
      "C. 1/(2√tan(x)) * csc²(x)",
      "D. 1/(2tan(x)) * sec²(x)"
    ],
    correctAnswer: 0,
    hint: "Use chain rule for sqrt(u) and for tan(x).",
    explanation: "Let u = tan(x), so f(x) = u^(1/2). Then f'(x) = (1/2) u^(-1/2) * sec²(x) = 1/(2√tan(x)) * sec²(x)."
  },
  {
    question: `<p>Let h(x) = ln(e^(x² + 1)). What is h'(x)?</p>`,
    choices: [
      "A. 2x / e^(x² + 1)",
      "B. 2x",
      "C. e^(x² + 1) * 2x",
      "D. 2x / (x² + 1)"
    ],
    correctAnswer: 1,
    hint: "Simplify the log expression before differentiating.",
    explanation: "ln(e^(x² + 1)) simplifies to x² + 1, so the derivative is 2x."
  },
  {
    question: `<p>Find f''(x) if f(x) = cos(2x²)</p>`,
    choices: [
      "A. 4 sin(2x²) - 8x² cos(2x²)",
      "B. -8x sin(2x²) - 8x² cos(2x²)",
      "C. -4x sin(2x²) + 8x² cos(2x²)",
      "D. 4x sin(2x²) - 8x² cos(2x²)"
    ],
    correctAnswer: 1,
    hint: "Take two derivatives using chain and product rules.",
    explanation: "f'(x) = -4x sin(2x²), then f''(x) = -4 sin(2x²) - 16x² cos(2x²) = -8x sin(2x²) - 8x² cos(2x²)."
  },
  {
    question: `<p>Given f(2) = 5, f'(2) = 4, and f''(2) = 7, find (f⁻¹)''(5).</p>`,
    choices: [
      "A. -7/64",
      "B. 7/64",
      "C. 1/16",
      "D. -1/16"
    ],
    correctAnswer: 0,
    hint: "Use the formula for second derivative of an inverse function.",
    explanation: "(f⁻¹)''(a) = -f''(x) / (f'(x))³. So (f⁻¹)''(5) = -7 / 4³ = -7/64."
  },
  {
    question: `<p>Let f(x) = (√(1 + x⁴))³. Find f'(x).</p>`,
    choices: [
      "A. 6x³ / √(1 + x⁴)",
      "B. 12x³ / √(1 + x⁴)",
      "C. 6x³ / (1 + x⁴)^{1/2}",
      "D. 6x³ / (1 + x⁴)^{1/2} * (1 + x⁴)"
    ],
    correctAnswer: 0,
    hint: "Rewrite with exponents and apply chain rule twice.",
    explanation: "f(x) = (1 + x⁴)^{3/2}, so f'(x) = (3/2)(1 + x⁴)^{1/2} * 4x³ = 6x³ / √(1 + x⁴)."
  },
  {
    question: `<p>Let h(x) = tan³(ln(x² + 1)). What is h'(x)?</p>`,
    choices: [
      "A. 3tan²(ln(x² + 1)) · sec²(ln(x² + 1)) · (2x / (x² + 1))",
      "B. 3ln²(x² + 1) · sec²(ln(x² + 1)) · (2x / (x² + 1))",
      "C. 3sec²(ln(x² + 1)) / (x² + 1)",
      "D. tan²(ln(x² + 1)) · 2x / (x² + 1)"
    ],
    correctAnswer: 0,
    hint: "Chain rule 3 layers: outer cube, tan, and log.",
    explanation: "Using chain rule: derivative of u³ is 3u², where u = tan(ln(x² + 1)). Then multiply by derivative of tan (which is sec²) and then derivative of ln(x² + 1) is 2x/(x² + 1)."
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