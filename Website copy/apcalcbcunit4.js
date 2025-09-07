const questions = [
{
    question: `<p>A balloon is rising vertically at a constant rate of 5 feet per second. A person stands 30 feet away from the point on the ground directly beneath the balloon. At the moment when the balloon is 40 feet in the air, how fast is the distance between the person and the balloon increasing?</p>`,
    choices: ["6 ft/s", "4 ft/s", "5 ft/s", "3 ft/s"],
    correct: "4 ft/s",
    hint: "Use the Pythagorean Theorem to relate the height of the balloon and the fixed horizontal distance, then differentiate.",
    explanation: "Let y be the balloon’s height and s be the distance from the balloon to the person. s² = y² + 30². Differentiate: 2s(ds/dt) = 2y(dy/dt). When y = 40, dy/dt = 5, s = √(40² + 30²) = 50. So 100(ds/dt) = 2(40)(5) = 400 → ds/dt = 4 ft/s."
  },
  {
    question: `<p>The position of a particle moving along a line is given by s(t) = t³ / (t + 1), where t > 0. At what time t is the acceleration of the particle zero?</p>`,
    choices: ["2", "3", "4", "5"],
    correct: "2",
    hint: "Acceleration is the second derivative of position.",
    explanation: "Use the quotient rule to find s'(t) and then differentiate again to find a(t). Solve a(t) = 0 and you'll find t = 2."
  },
  {
    question: `<p>Water is being poured into a conical tank at a rate of 6 cubic meters per minute. The tank points downward and has a height of 12 meters and a base radius of 4 meters. How fast is the water level rising when the water is 9 meters deep?</p>`,
    choices: ["(4/9π) m/min", "(1/π) m/min", "(2/3π) m/min", "(3/4π) m/min"],
    correct: "(2/3π) m/min",
    hint: "Relate height and radius first using similar triangles.",
    explanation: "From similar triangles, r = h/3. So V = (1/3)π(h²/9)h = πh³/27. Then dV/dt = (πh²/9)(dh/dt). Plug in h = 9 and solve for dh/dt."
  },
  {
    question: `<p>Let f(x) = ln(x² + 1). For which value of x is the tangent line to the graph of f most nearly horizontal?</p>`,
    choices: ["0", "1", "-1", "2"],
    correct: "0",
    hint: "The tangent is horizontal where the derivative equals 0.",
    explanation: "f'(x) = (2x)/(x² + 1). Set this equal to 0 → 2x = 0 → x = 0."
  },
  {
    question: `<p>Suppose that a population of bacteria grows such that its rate of change is proportional to the population, but the environment limits the population to 1000. If the rate of growth is modeled by dP/dt = 0.2P(1 - P/1000), at what population size is the growth rate maximized?</p>`,
    choices: ["1000", "500", "200", "800"],
    correct: "500",
    hint: "Maximize the logistic growth rate expression: 0.2P(1 - P/1000).",
    explanation: "This is a quadratic expression in P. Its maximum occurs at P = 500, which is the vertex of the parabola."
  },
  {
    question: `<p>Evaluate \\( \\lim\\limits_{x \\to 0} \\frac{x^2}{\\sin(x^2)} \\)</p>`,
    choices: ["1", "0", "Does not exist", "2"],
    correct: "1",
    hint: "Use the identity \\( \\frac{\\sin u}{u} \\to 1 \\) as \\( u \\to 0 \\).",
    explanation: "Let u = x². Then the limit becomes u/sin(u), which tends to 1 as u → 0."
  },
  {
    question: `<p>A police car is driving north at 60 mph and is 3 miles south of an intersection. At the same moment, a truck is driving east at 40 mph and is 4 miles west of the same intersection. How fast is the distance between the two vehicles changing at that moment?</p>`,
    choices: ["68 mph", "72 mph", "60 mph", "55 mph"],
    correct: "68 mph",
    hint: "Use the Pythagorean Theorem to relate the positions of the two vehicles and differentiate with respect to time.",
    explanation: "s² = x² + y². Differentiate: 2s(ds/dt) = 2x(dx/dt) + 2y(dy/dt). Plug in x = 4, dx/dt = 40; y = 3, dy/dt = 60 → s = 5 → ds/dt = 68."
  },
  {
    question: `<p>Let f be a twice-differentiable function such that f(2) = 3, f'(2) = -1, and f''(2) = 5. Use local linearity to approximate f(2.1).</p>`,
    choices: ["2.9", "3.1", "2.95", "3.05"],
    correct: "2.9",
    hint: "Use the tangent line approximation: f(a + h) ≈ f(a) + f'(a)h.",
    explanation: "f(2.1) ≈ f(2) + f'(2)(0.1) = 3 - 0.1 = 2.9."
  },
  {
    question: `<p>A spherical balloon is being inflated such that the radius is increasing at a constant rate of 0.5 cm/min. At the moment when the radius is 4 cm, how fast is the volume of the balloon increasing?</p>`,
    choices: ["8π cm³/min", "12π cm³/min", "16π cm³/min", "32π cm³/min"],
    correct: "32π cm³/min",
    hint: "Use \\( V = \\frac{4}{3}\\pi r^3 \\) and differentiate.",
    explanation: "dV/dt = 4πr²(dr/dt). Plug in r = 4 and dr/dt = 0.5 → dV/dt = 4π(16)(0.5) = 32π."
  },
  {
    question: `<p>Evaluate \\( \\lim\\limits_{x \\to 0} \\frac{\\tan(5x)}{\\sin(2x)} \\)</p>`,
    choices: ["5/2", "2/5", "1", "10"],
    correct: "5/2",
    hint: "Use L'Hospital's Rule or small angle approximations.",
    explanation: "Differentiate numerator and denominator: 5sec²(5x), 2cos(2x). At x = 0, it becomes 5/2."
  },
{
    question: `<p>An observer watches a rocket rise vertically from a distance of 200 meters from the launch pad. At the instant when the rocket is 400 meters high, its vertical velocity is 50 m/s. How fast is the distance from the observer to the rocket increasing?</p>`,
    choices: ["(400/√(200² + 400²)) × 50", "(50/√(200² + 400²))", "(200/√(200² + 400²)) × 50", "(50/√(400² + 50²))"],
    correct: "(400/√(200² + 400²)) × 50",
    hint: "Use the Pythagorean Theorem and differentiate to relate distance to velocity.",
    explanation: "Distance s = √(x² + y²). Then ds/dt = (y/s)(dy/dt). Plug in values: s = √(200² + 400²), y = 400, dy/dt = 50."
  },
  {
    question: `<p>Let f(x) = \\( \\frac{x^3 - x}{x^2} \\). Find \\( \\lim\\limits_{x \\to 0} f(x) \\) using L’Hospital’s Rule.</p>`,
    choices: ["1", "0", "Does not exist", "-1"],
    correct: "Does not exist",
    hint: "Use L'Hospital's Rule on this 0/0 form.",
    explanation: "Differentiate numerator: 3x² - 1; denominator: 2x. Limit becomes (3x² - 1)/(2x) → -∞ as x → 0⁺. So limit does not exist."
  },
  {
    question: `<p>A particle moves along a curve so that at any time t, its x-coordinate is x(t) = e^t and its y-coordinate is y(t) = ln(t), for t > 0. At time t = 1, what is the slope of the particle’s path?</p>`,
    choices: ["1", "e", "1/e", "0"],
    correct: "1/e",
    hint: "Use dy/dx = (dy/dt) / (dx/dt).",
    explanation: "dy/dt = 1/t, dx/dt = e^t. At t = 1, dy/dx = 1/e."
  },
  {
    question: `<p>A 15-foot ladder is leaning against a vertical wall. The bottom of the ladder is sliding away from the wall at a rate of 3 ft/s. How fast is the top sliding down when the bottom is 9 feet from the wall?</p>`,
    choices: ["-2.25 ft/s", "-2.4 ft/s", "-3 ft/s", "-1.5 ft/s"],
    correct: "-2.25 ft/s",
    hint: "Use Pythagorean Theorem and differentiate.",
    explanation: "x² + y² = 15². Differentiate: 2x(dx/dt) + 2y(dy/dt) = 0. At x = 9, y = 12, dx/dt = 3 → dy/dt = -2.25."
  },
  {
    question: `<p>A cup of coffee has a temperature of 90°C in a room at 20°C. It cools to 70°C after 5 minutes. How fast is it cooling at that moment?</p>`,
    choices: ["-3.4 °C/min", "-4.2 °C/min", "-2.8 °C/min", "-5.0 °C/min"],
    correct: "-3.4 °C/min",
    hint: "Use Newton’s Law of Cooling: dT/dt = -k(T - Ta).",
    explanation: "Set up exponential model and find k using known values. Then compute dT/dt at T = 70."
  },
  {
    question: `<p>Evaluate \\( \\lim\\limits_{x \\to \\infty} \\frac{x}{\\ln x} \\)</p>`,
    choices: ["∞", "0", "1", "Does not exist"],
    correct: "∞",
    hint: "Use L’Hospital’s Rule on ∞/∞.",
    explanation: "L'Hospital: numerator → 1, denominator → 1/x → x → ∞."
  },
  {
    question: `<p>Sand is being poured into a conical pile such that the height and radius are always equal. If height increases at 2 cm/min when it's 6 cm, how fast is volume increasing?</p>`,
    choices: ["24π", "72π", "48π", "96π"],
    correct: "72π",
    hint: "Use V = (1/3)πr²h with r = h.",
    explanation: "V = (1/3)πh³ → dV/dt = πh²(dh/dt). At h = 6, dh/dt = 2 → dV/dt = π·36·2 = 72π."
  },
  {
    question: `<p>Let f(x) = ln(x)/x. For what x > 0 is f(x) maximized?</p>`,
    choices: ["1", "e", "√e", "e²"],
    correct: "e",
    hint: "Find where f'(x) = 0.",
    explanation: "f'(x) = (1 - ln x)/x². Set equal to 0 → ln x = 1 → x = e."
  },
  {
    question: `<p>Let f(x) = x ln(x). Find the equation of the tangent line at x = 1.</p>`,
    choices: ["y = x", "y = ln(1) + x", "y = x - 1", "y = x ln(x)"],
    correct: "y = x - 1",
    hint: "Use point-slope: y - f(a) = f'(a)(x - a).",
    explanation: "f(1) = 0, f'(x) = ln x + 1 → f'(1) = 1 → y = 1(x - 1) = x - 1."
  },
  {
    question: `<p>A spherical bubble is shrinking. Volume is decreasing at 10 cm³/s. At r = 2 cm, how fast is radius changing?</p>`,
    choices: ["-5/(8π)", "-10/(16π)", "-5/(4π)", "-10/(4π)"],
    correct: "-5/(8π)",
    hint: "Differentiate V = (4/3)πr³.",
    explanation: "dV/dt = 4πr²(dr/dt) → -10 = 16π(dr/dt) → dr/dt = -5/(8π)."
  },
  {
    question: `<p>Let f(x) = x^x. Find f'(x) using logarithmic differentiation.</p>`,
    choices: ["x^x(1 + ln x)", "x^x(1 - ln x)", "x^x ln x", "x^{x-1} ln x"],
    correct: "x^x(1 + ln x)",
    hint: "Take ln of both sides: ln y = x ln x, then differentiate.",
    explanation: "ln y = x ln x → dy/dx = y(ln x + 1) = x^x(1 + ln x)."
  },
  {
    question: `<p>Evaluate \\( \\lim\\limits_{x \\to 0} \\frac{e^{2x} - 1 - 2x}{x^2} \\)</p>`,
    choices: ["2", "1", "0", "∞"],
    correct: "2",
    hint: "Use L'Hospital’s Rule twice.",
    explanation: "First application: numerator → 2e^{2x} - 2. Second: 4e^{2x} → limit = 2."
  },
  {
    question: `<p>An object moves with position s(t) = t³ - 6t² + 9t. When is it farthest from the origin on [0, 4]?</p>`,
    choices: ["0", "1", "3", "4"],
    correct: "1",
    hint: "Check |s(t)| at critical points and endpoints.",
    explanation: "s'(t) = 3t² - 12t + 9 = 0 → t = 1, 3. Evaluate s(t) at 0,1,3,4 → max |s| = 4 at t = 1 or 4."
  },
  {
    question: `<p>Evaluate \\( \\lim\\limits_{x \\to 0^+} \\frac{\\ln(\\sin x)}{\\ln x} \\)</p>`,
    choices: ["1", "0", "∞", "Does not exist"],
    correct: "1",
    hint: "Use substitution or L'Hospital’s Rule.",
    explanation: "ln(sin x)/ln x ≈ ln(x)/ln x = 1 as x → 0⁺."
  },
  {
    question: `<p>Let f(x) = \\( \\frac{\\ln(x)}{x^2} \\). Where does f(x) attain its maximum?</p>`,
    choices: ["1", "e", "√e", "2"],
    correct: "√e",
    hint: "Use f'(x) = (1 - 2ln x)/x³, set = 0.",
    explanation: "1 - 2ln x = 0 → ln x = 1/2 → x = √e."
  },
  {
    question: `<p>A cylindrical tank with radius 5 meters is filled at 3 m³/min. How fast is height rising?</p>`,
    choices: ["3/(25π)", "3/(5π)", "3/(10π)", "3/(50π)"],
    correct: "3/(25π)",
    hint: "V = πr²h, radius is constant.",
    explanation: "dV/dt = π(25)dh/dt → 3 = 25π(dh/dt) → dh/dt = 3/(25π)."
  },
  {
    question: `<p>Let f(x) = sin(x) ln(x). Evaluate \\( \\lim\\limits_{x \\to 0^+} f(x) \\)</p>`,
    choices: ["0", "1", "-∞", "Does not exist"],
    correct: "0",
    hint: "Use sin x ≈ x near 0.",
    explanation: "f(x) ≈ x ln x → 0 as x → 0⁺."
  },
  {
    question: `<p>Let f(x) = √(x² + 1). Estimate f(1.01) using linear approximation.</p>`,
    choices: ["1.421", "1.418", "1.417", "1.419"],
    correct: "1.421",
    hint: "Use f(a) + f'(a)(x - a) at a = 1.",
    explanation: "f(1) = √2 ≈ 1.414, f'(x) = x/√(x² + 1) → f'(1) ≈ 0.707 → f(1.01) ≈ 1.414 + 0.0071 = 1.421."
  },
  {
    question: `<p>Use definition of derivative to evaluate \\( \\lim\\limits_{h \\to 0} \\frac{1}{x + h} - \\frac{1}{x} \\over h \\)</p>`,
    choices: ["-1/x²", "1/x²", "-2/x³", "-1/x³"],
    correct: "-1/x²",
    hint: "Use algebra to simplify.",
    explanation: "Common denominator: [(x - x - h)/(x(x + h))] / h = -1/(x² + hx) → limit = -1/x²."
  },
 {
    question: `<p>Let f(x) = x ln(x). What is the second derivative of f(x)?</p>`,
    choices: ["1/x", "1 + ln(x)", "1 + 1/x", "ln(x) + 1/x"],
    correct: "1 + 1/x",
    hint: "Use the product rule twice.",
    explanation: "f(x) = x ln(x) → f'(x) = ln(x) + 1 → f''(x) = 1/x."
  },
  {
    question: `<p>The radius of a sphere is increasing at a rate of 0.2 m/min. At the instant when the volume is 36π m³, how fast is the surface area changing?</p>`,
    choices: ["4.8π m²/min", "5.4π m²/min", "7.2π m²/min", "2.4π m²/min"],
    correct: "4.8π m²/min",
    hint: "Use the relation between volume and radius to find r, then differentiate surface area.",
    explanation: "V = (4/3)πr³ = 36π → r = 3. A = 4πr² → dA/dt = 8πr(dr/dt) = 8π(3)(0.2) = 4.8π."
  },
  {
    question: `<p>Evaluate \\( \\lim\\limits_{x \\to \\infty} \\frac{\\ln x}{x} \\)</p>`,
    choices: ["0", "1", "∞", "Does not exist"],
    correct: "0",
    hint: "Use L'Hospital's Rule.",
    explanation: "This is ∞/∞ → derivative of ln x is 1/x, derivative of x is 1 → limit = 0."
  },
  {
    question: `<p>Let f(x) = \\( \\frac{1}{x} \\). What is the second derivative of f(x)?</p>`,
    choices: ["2/x³", "-2/x³", "1/x²", "-1/x²"],
    correct: "2/x³",
    hint: "Differentiate twice using power rule.",
    explanation: "f(x) = x⁻¹ → f'(x) = -x⁻², f''(x) = 2x⁻³ = 2/x³."
  },
  {
    question: `<p>A particle moves so that s(t) = t²e^t. What is the acceleration at t = 0?</p>`,
    choices: ["0", "2", "1", "3"],
    correct: "2",
    hint: "Find the second derivative.",
    explanation: "s'(t) = 2te^t + t²e^t, s''(t) = 2e^t + 2te^t + 2te^t = 2e^t + 4te^t → s''(0) = 2."
  },
  {
    question: `<p>Evaluate \\( \\lim\\limits_{x \\to 0^+} x^x \\)</p>`,
    choices: ["1", "0", "e", "Does not exist"],
    correct: "1",
    hint: "Take natural log and use L'Hospital’s Rule.",
    explanation: "Let y = x^x → ln y = x ln x → lim x→0 x ln x = 0 → y = e⁰ = 1."
  },
  {
    question: `<p>Find \\( \\lim\\limits_{x \\to 0} \\frac{1 - \\cos x}{x^2} \\)</p>`,
    choices: ["1/2", "1", "0", "Does not exist"],
    correct: "1/2",
    hint: "Use standard trig limit identity.",
    explanation: "lim (1 - cos x)/x² = 1/2 is a known standard limit."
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