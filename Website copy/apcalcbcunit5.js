const questions = [
{
    question: `<p>The second derivative of the function <em>f</em> is given by \\( f''(x) = x^2 \\cos(\\sqrt{x}) - 2x \\cos(\\sqrt{x}) + \\cos(\\sqrt{x}) \\). At what values of <em>x</em> in the interval (0, 3) does the graph of <em>f</em> have a point of inflection?</p>`,
    choices: [
      "2.467 only",
      "1 and 2.467",
      "1.443 and 2.734",
      "1 and 1.962"
    ],
    correctAnswer: 0,
    hint: "Inflection points occur where the second derivative changes sign. Solve f''(x) = 0 and check sign changes.",
    explanation: "Only at x ≈ 2.467 does f''(x) change sign in the interval (0, 3), so this is the point of inflection."
  },
  {
    question: `<p>The second derivative of the function <em>f</em> is given by \\( f''(x) = e^{\\sin^2 x} (2 \\cos x - x \\sin x + x \\cos^2 x) \\). The function <em>f</em> has many critical points, two of which are at \\( x = 2.074 \\) and \\( x = 7.980 \\). Which of the following statements is true?</p>`,
    choices: [
      "<em>f</em> has local minima at \\( x = 2.074 \\) and \\( x = 7.980 \\).",
      "<em>f</em> has a local minimum at \\( x = 2.074 \\) and a local maximum at \\( x = 7.980 \\).",
      "<em>f</em> has a local maximum at \\( x = 2.074 \\) and a local minimum at \\( x = 7.980 \\).",
      "<em>f</em> has local maxima at \\( x = 2.074 \\) and \\( x = 7.980 \\)."
    ],
    correctAnswer: 3,
    hint: "Check the concavity at each x-value by evaluating f'' at those points.",
    explanation: "Both values result in negative second derivative values, indicating local maxima at both points."
  },
  {
    question: `<p>Let <em>f</em> be the function given by \\( f(x) = -x^3 + 3x^2 + 24x \\). What is the absolute maximum value of <em>f</em> on the closed interval \\( [-6, 6] \\)?</p>`,
    choices: [
      "-6",
      "36",
      "80",
      "180"
    ],
    correctAnswer: 3,
    hint: "Evaluate the function at endpoints and critical points found by solving f'(x) = 0.",
    explanation: "The critical point and endpoints give values -6, 80, and 180. The maximum value is 180 at x = 6."
  },
  {
    question: `<p>Let <em>f</em> be the function defined by \\( f(x) = x^3 - \\frac{3}{2}x^2 - 6x \\). What is the absolute maximum value of <em>f</em> on the interval \\( [-2, 3] \\)?</p>`,
    choices: [
      "-10",
      "-\\( \\frac{9}{2} \\)",
      "\\( \\frac{7}{2} \\)",
      "3"
    ],
    correctAnswer: 2,
    hint: "Check endpoints and any critical points where f'(x) = 0 within the interval.",
    explanation: "After evaluating f at endpoints and critical points, the maximum value on the interval is \\( \\frac{7}{2} \\)."
  },
{
    question: `<p>Let <em>f</em> be the function defined by \\( f(x) = x \\cos x - \\sin x \\). What is the absolute maximum value of <em>f</em> on the interval \\( \\left[ -\\frac{\\pi}{2}, 2\\pi \\right] \\)?</p>`,
    choices: [
      "-π",
      "2π",
      "0",
      "1"
    ],
    correctAnswer: 1,
    hint: "Check values at endpoints and any x such that f'(x) = 0.",
    explanation: "Evaluating f(x) at endpoints and critical points shows the maximum value of f is 2π."
  },
  {
    question: `<p><img src="https://i.ibb.co/nsGKxctf/Screen-Shot-2025-05-09-at-12-56-24-AM.png" width="300"/><br/>
    The graph of <em>f'</em>, the derivative of the function <em>f</em>, is shown above. On which of the following open intervals is the graph of <em>f</em> concave down?</p>`,
    choices: [
      "(-2, 0) and (2, 4)",
      "(-3, 2) and (0, 2)",
      "(-3, -1) only",
      "(0, 4)"
    ],
    correctAnswer: 0,
    hint: "Concavity of f is determined by the sign of f''(x), i.e., when f' is decreasing.",
    explanation: "f is concave down when f' is decreasing. That happens on intervals (-2, 0) and (2, 4)."
  },
  {
    question: `<p><img src="https://i.ibb.co/DZhbjVV/Screen-Shot-2025-05-09-at-12-56-38-AM.png" width="300"/><br/>
    Let <em>f</em> be the function defined by \\( f(x) = \\frac{x^5}{20} - \\frac{x^4}{12} - \\frac{x^3}{3} \\). The graph of <em>f'</em>, the derivative of <em>f</em>, is shown above. On which of the following intervals is the graph of <em>f</em> concave up?</p>`,
    choices: [
      "\\( x < -1 \\) and \\( 0 < x < 2 \\)",
      "\\( -1 < x < 0 \\) and \\( x > 2 \\)",
      "\\( x < \\frac{2}{3} - \\frac{2\\sqrt{10}}{3} \\) and \\( x > \\frac{2}{3} + \\frac{2\\sqrt{10}}{3} \\)",
      "\\( \\frac{2}{3} - \\frac{2\\sqrt{10}}{3} < x < \\frac{2}{3} + \\frac{2\\sqrt{10}}{3} \\)"
    ],
    correctAnswer: 1,
    hint: "f is concave up where f' is increasing.",
    explanation: "On the graph, f' is increasing on (-1, 0) and (2, ∞), so f is concave up on those intervals."
  },
  {
    question: `<p>The Second Derivative Test cannot be used to conclude that \\( x = 1 \\) is the location of a relative minimum or relative maximum for which of the following functions?</p>`,
    choices: [
      "<em>f</em>(x) = cos(x² - 1), where f′(x) = −2x sin(x² − 1) and f″(x) = −2 sin(x² − 1) − 4x² cos(x² − 1)",
      "<em>f</em>(x) = e<sup>(x−1)²</sup>, where f′(x) = 2(x − 1)e<sup>(x−1)²</sup> and f″(x) = 4(x − 1)²e<sup>(x−1)²</sup> + 2e<sup>(x−1)²</sup>",
      "<em>f</em>(x) = \\( \\frac{x^3}{3} - 3x + 1 \\), where f′(x) = x² + 2x − 3 and f″(x) = 2x + 2",
      "<em>f</em>(x) = x⁴ − 4x³ + 6x² − 4x + 1, where f′(x) = 4x³ − 12x² + 12x − 4 and f″(x) = 12x² − 24x + 12"
    ],
    correctAnswer: 3,
    hint: "The Second Derivative Test fails when f''(x) = 0 at the critical point.",
    explanation: "At x = 1, f′(x) = 0 and f″(x) = 0. Since the second derivative test requires f″ ≠ 0, it cannot be used."
  },
 {
    question: `<p><img src="https://i.ibb.co/gL2YtMjr/Screen-Shot-2025-05-09-at-12-56-57-AM.png" width="300"/><br/>
    The graph of <em>f''</em>, the second derivative of the continuous function <em>f</em>, is shown above on the interval \\( [0, \\frac{\\pi}{2}] \\). On this interval <em>f</em> has only one critical point, which occurs at \\( x = \\frac{\\pi}{16} \\). Which of the following statements is true about the function <em>f</em> on the interval \\( [0, \\frac{\\pi}{2}] \\)?</p>`,
    choices: [
      "<em>f</em> has a relative minimum at \\( x = \\frac{\\pi}{16} \\) but not an absolute minimum.",
      "The absolute minimum of <em>f</em> is at \\( x = \\frac{\\pi}{16} \\).",
      "<em>f</em> has a relative maximum at \\( x = \\frac{\\pi}{16} \\) but not an absolute maximum.",
      "The absolute maximum of <em>f</em> is at \\( x = \\frac{\\pi}{16} \\)."
    ],
    correctAnswer: 1,
    hint: "Use the sign of f'' and the behavior of f' to determine the nature of the critical point.",
    explanation: "Since f'' changes from negative to positive at \\( x = \\frac{\\pi}{16} \\), it's a relative (and absolute) minimum."
  },
  {
    question: `<p><img src="https://i.ibb.co/dwY01kd7/Screen-Shot-2025-05-09-at-12-57-16-AM.png" width="300"/><br/>
    The graph of <em>f'</em>, the derivative of the continuous function <em>f</em>, is shown above on the interval \\( [-8, 4] \\). The graph of <em>f'</em> has horizontal tangent lines at \\( x = -6, -2, \\text{ and } 2 \\). On which of the following intervals is the graph of <em>f</em> both decreasing and concave up?</p>`,
    choices: [
      "(-8, -6)",
      "(-6, -4.5)",
      "(-2, 0)",
      "(1, 2)"
    ],
    correctAnswer: 1,
    hint: "For f to be decreasing and concave up, f′ must be negative and f″ must be positive.",
    explanation: "In the interval (-6, -4.5), f′ is negative (f is decreasing), and f′ is increasing (f″ > 0), so f is concave up."
  },
  {
    question: `<p><img src="https://i.ibb.co/cS0tRqt1/Screen-Shot-2025-05-09-at-1-04-53-AM.png" width="300"/><br/>
    The function <em>f</em> is continuous on the interval (0, 5) and is twice differentiable except at \\( x = 2 \\), where the derivatives do not exist (DNE). Information about the first and second derivatives of <em>f</em> for some values of x in the interval (0, 5) is given in the table above. Which of the following statements could be false?</p>`,
    choices: [
      "The function <em>f</em> has a relative maximum at \\( x = 1 \\).",
      "The function <em>f</em> has a relative minimum at \\( x = 2 \\).",
      "The graph of <em>f</em> has a point of inflection at \\( x = 3 \\).",
      "The graph of <em>f</em> has a point of inflection at \\( x = 4 \\)."
    ],
    correctAnswer: 3,
    hint: "Check if f'' changes sign at the x-value in question.",
    explanation: "f″ is positive before and unknown after x = 4, so we cannot conclude that a point of inflection occurs there — this could be false."
  },
  {
    question: `<p><img src="https://i.ibb.co/1GmqgQPx/Screen-Shot-2025-05-09-at-12-57-33-AM.png" width="300"/><br/>
    The graph of <em>f'</em>, the derivative of the continuous function <em>f</em>, is shown above on the interval \\( -3 < x < 7 \\). Which of the following statements is true about <em>f</em> on the interval \\( -3 < x < 7 \\)?</p>`,
    choices: [
      "<em>f</em> has three relative extrema, and the graph of <em>f</em> has one point of inflection.",
      "<em>f</em> has three relative extrema, and the graph of <em>f</em> has four points of inflection.",
      "<em>f</em> has four relative extrema, and the graph of <em>f</em> has two points of inflection.",
      "<em>f</em> has four relative extrema, and the graph of <em>f</em> has four points of inflection."
    ],
    correctAnswer: 3,
    hint: "Relative extrema occur where f′ changes sign; points of inflection occur where f′ changes concavity.",
    explanation: "There are four sign changes in f′ (extrema) and four concavity changes (inflection points)."
  },
{
    question: `<p>Let \( f(x) = x^3 - 6x^2 + 9x + 5 \). On the closed interval \([0, 4]\), how many points satisfy the conclusion of the Mean Value Theorem?</p>`,
    choices: [
      "One",
      "Two",
      "Three",
      "Zero"
    ],
    correctAnswer: 1,
    hint: "Apply the MVT on a closed interval and solve \( f'(c) = \frac{f(b)-f(a)}{b-a} \).",
    explanation: "MVT applies since f is continuous and differentiable. Solve f'(x) = 1 and you’ll find two such c-values in (0, 4)."
  },
  {
    question: `<p>A particle moves along the x-axis so that its position at time \( t \) is \( s(t) = t^4 - 8t^2 + 16 \). What is the total number of local extrema and inflection points on the interval \([-3, 3]\)?</p>`,
    choices: [
      "2 extrema and 1 inflection point",
      "4 extrema and 2 inflection points",
      "2 extrema and 2 inflection points",
      "4 extrema and 1 inflection point"
    ],
    correctAnswer: 0,
    hint: "Find where \( s'(t) = 0 \) and \( s''(t) \) changes sign.",
    explanation: "s has critical points at t = -2, 0, 2 and a single inflection point where s''(t) changes sign. This gives 2 extrema and 1 inflection point."
  },
  {
    question: `<p>Let f be a twice-differentiable function with \( f(1) = 4 \), \( f'(1) = -3 \), and \( f''(x) > 0 \) for all \( x \in (1, 5) \). What is the behavior of f on (1, 5)?</p>`,
    choices: [
      "f is increasing and concave down",
      "f is decreasing and concave down",
      "f is decreasing and concave up",
      "f is increasing and concave up"
    ],
    correctAnswer: 2,
    hint: "The sign of f′ determines increase/decrease; f″ determines concavity.",
    explanation: "Since f′ < 0 and f″ > 0, f is decreasing and concave up on the interval."
  },
  {
    question: `<p>Let \( g(x) = \ln(x^2 + 3x + 2) \). On which interval is g increasing and concave down?</p>`,
    choices: [
      "(-2, -1)",
      "(-1, 0)",
      "(0, 1)",
      "(1, 2)"
    ],
    correctAnswer: 1,
    hint: "g′ > 0 means increasing; g″ < 0 means concave down.",
    explanation: "Using the derivatives, the function increases and is concave down on (-1, 0)."
  },
  {
    question: `<p>A rectangle is inscribed under the parabola \( y = 9 - x^2 \) with base on the x-axis. What is the maximum area of the rectangle?</p>`,
    choices: [
      "36",
      "40.5",
      "27",
      "18"
    ],
    correctAnswer: 0,
    hint: "Use symmetry and maximize area A = 2x(9 - x^2).",
    explanation: "A(x) = 18x - 2x³. Max occurs at x = √3, giving area = 36."
  },
{
    question: `<p>Let \\( f(x) = \\frac{x}{\sqrt{x^2 + 1}} \\). On which interval is f increasing and concave down?</p>`,
    choices: [
      "(-∞, -1)",
      "(0, ∞)",
      "(-1, 1)",
      "(1, ∞)"
    ],
    correctAnswer: 3,
    hint: "f' > 0 implies increasing; f'' < 0 implies concave down. Check signs.",
    explanation: "f is increasing everywhere. f''(x) < 0 when x > 0, so increasing and concave down occurs on (1, ∞)."
  },
  {
    question: `<p>Let \\( f(x) = x^4 - 8x^2 + 5 \\). Where is f decreasing and concave up?</p>`,
    choices: [
      "(-∞, -1)",
      "(-2, 0)",
      "(0, 2)",
      "(2, ∞)"
    ],
    correctAnswer: 2,
    hint: "Use first and second derivatives to check signs.",
    explanation: "f′ < 0 and f″ > 0 on (0, 2), so function is decreasing and concave up there."
  },
  {
    question: `<p>A right circular cylinder is inscribed in a cone of height 10 and radius 5. What is the maximum volume of the cylinder?</p>`,
    choices: [
      "(500π)/27",
      "(125π)/9",
      "(250π)/9",
      "(625π)/27"
    ],
    correctAnswer: 3,
    hint: "Express radius and height using similar triangles, then optimize volume.",
    explanation: "Max volume occurs when r = (10/3), h = 10/3, giving V = (625π)/27."
  },
  {
    question: `<p>Let \\( f(x) = \\ln(x^2 + 1) \\). What is the x-coordinate of the inflection point of the graph of f?</p>`,
    choices: [
      "0",
      "1",
      "√2",
      "2"
    ],
    correctAnswer: 0,
    hint: "Find f″(x) and solve for sign change.",
    explanation: "f″(x) changes sign at x = 0, making it an inflection point."
  },
  {
    question: `<p>Given \\( x^2 + xy + y^2 = 7 \\), find \\( \\frac{d^2y}{dx^2} \\) at the point (1, 2).</p>`,
    choices: [
      "-3/5",
      "-4/9",
      "-6/7",
      "-2/3"
    ],
    correctAnswer: 1,
    hint: "Use implicit differentiation twice.",
    explanation: "First compute dy/dx, then differentiate again. You get d²y/dx² = -4/9."
  },
  {
    question: `<p>Let \\( f(x) = x^3 - 3x + 1 \\). How many relative extrema and inflection points does f have on \\([-3, 3]\\)?</p>`,
    choices: [
      "1 extrema, 0 inflections",
      "1 max, 1 inflection",
      "2 extrema, 1 inflection",
      "2 inflections, 0 extrema"
    ],
    correctAnswer: 2,
    hint: "Set f′ and f″ equal to 0 and evaluate sign changes.",
    explanation: "Two critical points at x = ±1 → extrema; f″(x) = 6x → inflection at x = 0."
  },
  {
    question: `<p>Let \\( f(x) = \\frac{x}{x^2 + 1} \\). What is the maximum value of f?</p>`,
    choices: [
      "1/2",
      "1",
      "2/3",
      "1/√2"
    ],
    correctAnswer: 0,
    hint: "Set f′ = 0 and test values.",
    explanation: "f′(x) = (1 - x^2)/(x^2 + 1)^2. Max at x = 1 gives f(1) = 1/2."
  },
  {
    question: `<p>Let \\( f(x) = x \\ln(x) \\). What is the minimum value on \\([1, e]\\)?</p>`,
    choices: [
      "1",
      "0",
      "e",
      "e ln e"
    ],
    correctAnswer: 0,
    hint: "Evaluate endpoints since f′ has no critical points in the interval.",
    explanation: "f′(x) = ln x + 1. No zero in domain. f(1) = 0 is the min."
  },
  {
    question: `<p>Given \\( x^3 + y^3 = 6xy \\), find \\( \\frac{dy}{dx} \\) at (3, 3).</p>`,
    choices: [
      "1",
      "0",
      "-1",
      "1/2"
    ],
    correctAnswer: 2,
    hint: "Use implicit differentiation.",
    explanation: "Differentiate and solve → dy/dx = -1 at (3, 3)."
  },
  {
    question: `<p>A rectangle is inscribed in a semicircle of radius 10. What is the maximum area?</p>`,
    choices: [
      "50",
      "75",
      "100",
      "125"
    ],
    correctAnswer: 2,
    hint: "Area = 2x√(r² - x²), then maximize.",
    explanation: "Max area occurs at x = r/√2 → area = 100."
  },
  {
    question: `<p>Let \\( f(x) = x^4 - 4x^3 + 6x^2 \\). How many relative extrema are on [0, 4]?</p>`,
    choices: [
      "1",
      "2",
      "3",
      "0"
    ],
    correctAnswer: 1,
    hint: "Set f′ = 0 and analyze sign change.",
    explanation: "f′ has only one real root in [0, 4] → one extrema."
  },
  {
    question: `<p>Let \\( f(x) = e^{-x^2} \\). How many times does f change concavity?</p>`,
    choices: [
      "Once",
      "Twice",
      "Three times",
      "Infinitely many"
    ],
    correctAnswer: 1,
    hint: "Check sign changes in f″(x).",
    explanation: "f″ changes sign twice at ±1/√2 → two inflection points."
  },
  {
    question: `<p>Let \\( g(2) = 4 \]), \\( g'(2) = 3 \\), and \\( g''(x) < 0 \\). What's true about g?</p>`,
    choices: [
      "Concave down and increasing",
      "Concave up and increasing",
      "Concave down and decreasing",
      "Local minimum"
    ],
    correctAnswer: 0,
    hint: "g′ > 0 → increasing, g″ < 0 → concave down.",
    explanation: "Both conditions satisfied at x = 2."
  },
  {
    question: `<p>Let \\( f(x) = \\frac{x^2 - 4x + 5}{x - 2} \\). What happens at x = 2?</p>`,
    choices: [
      "Removable discontinuity",
      "Vertical asymptote",
      "Cusp",
      "Continuous"
    ],
    correctAnswer: 1,
    hint: "Check for limit and whether it's undefined.",
    explanation: "At x = 2, denominator = 0, numerator = 1 → vertical asymptote."
  },
  {
    question: `<p>A box with square base must have volume 500. Base costs 3/unit², sides 1/unit², top 2/unit². What's the minimum cost?</p>`,
    choices: [
      "600",
      "750",
      "700",
      "650"
    ],
    correctAnswer: 2,
    hint: "Write cost in terms of x and minimize with constraint V = 500.",
    explanation: "Use C(x) = 5x² + 2000/x. Minimum occurs at x = 10, cost = 700."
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