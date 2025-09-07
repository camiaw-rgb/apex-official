const questions = [
 {
    question: `<p>The function f is given by f(x) = 0.2x⁴ − 1.0x³ − 6.6x² + 15.4x − 1.99. For how many positive values of b does \\( \\lim\\limits_{x \\to b} f(x) = 6 \\)?</p>`,
    choices: ["One", "Two", "Three", "Four"],
    answer: "Three",
    hint: "Check how many real roots the equation f(x) = 6 has on the positive x-axis.",
    explanation: "To solve \\( \\lim\\limits_{x \\to b} f(x) = 6 \\), we set f(x) = 6 and solve for x. That leads to a quartic equation. Solving it shows there are three positive real solutions."
  },
  {
    question: `<p>A particle is moving on the x-axis and the position of the particle at time t is given by x(t), whose graph is given above. Which of the following is the best estimate for the speed of the particle at time \\( t = 4 \\)?</p><img src="https://i.ibb.co/Y7T9KW7x/Screen-Shot-2025-05-08-at-1-02-06-AM.png" width="300"/>`,
    choices: ["0", "5", "\\( \\frac{20}{3} \\)", "20"],
    answer: "0",
    hint: "Speed is the absolute value of the derivative of position. Is the graph flat at t = 4?",
    explanation: "At t = 4, the graph of x(t) is constant, indicating the particle is not moving. Therefore, the speed is 0."
  },
  {
    question: `<p>A model rocket leaves the ground at time t = 0 and travels straight up from the ground. The height, in feet, of the rocket above the ground is given by y(t), where t is measured in seconds for \\( 0 \\leq t \\leq 120 \\). Values of y(t) for selected values of t are given in the table. Of the following values of t, at which value would the velocity of the rocket most likely be greatest based on the data in the table?</p><img src="https://i.ibb.co/tM9YNbYB/Screen-Shot-2025-05-08-at-1-02-49-AM.png" width="300"/>`,
    choices: ["\\( t = 20 \\)", "\\( t = 40 \\)", "\\( t = 60 \\)", "\\( t = 80 \\)"],
    answer: "\\( t = 80 \\)",
    hint: "Velocity is the rate of change of y(t). Look where y(t) is increasing most rapidly.",
    explanation: "Velocity corresponds to the steepest slope in y(t). The biggest change is from 60 to 80 seconds, where the height jumps from 900 to 2400 feet. Hence, \\( t = 80 \\)."
  },
  {
    question: `<p>The position of a particle moving to the right on the x-axis is given by x(t), where x(t) is measured in centimeters and t is measured in seconds for \\( 0 \\leq t \\leq 50 \\). If y = x(t) is a linear function, which of the following would most likely give the best estimate of the speed of the particle, in centimeters per second, at time \\( t = 10 \\) seconds?</p>`,
    choices: ["x(10)", "\\( \\frac{x(10)}{10} \\)", "\\( x(11) - x(9) \\)", "The slope of the graph of \\( y = x(t) \\)"],
    answer: "The slope of the graph of \\( y = x(t) \\)",
    hint: "The derivative (or slope) of a linear function is constant and gives the speed directly.",
    explanation: "For a linear function, the rate of change is constant. The slope of the graph directly represents the speed."
  },
  {
    question: `<p>Let \\( f \\) be the function given by \\( f(x) = \\frac{e^x - 1}{x} \\) for \\( x \\neq 0 \\). Which of the following equations expresses the property that \\( f(x) \\) can be made arbitrarily close to 3 by taking \\( x \\) sufficiently close to 0, but not equal to 0?</p>`,
    choices: ["\\( f(0) = 3 \\)", "\\( f \\left( \\lim\\limits_{x \\to 0} x \\right) = 3 \\)", "\\( \\lim\\limits_{x \\to 0} f(x) = 3 \\)", "\\( \\lim\\limits_{x \\to 3} f(x) = 0 \\)"],
    answer: "\\( \\lim\\limits_{x \\to 0} f(x) = 3 \\)",
    hint: "This is a formal definition of a limit. What expression means 'f(x) approaches 3 as x approaches 0'?",
    explanation: "The limit notation \\( \\lim\\limits_{x \\to 0} f(x) = 3 \\) precisely means that as x gets close to 0, f(x) gets close to 3."
  },
  {
    question: `<p>The graph of the function \\( f \\) is shown above. Which of the following expressions equals 2?</p><img src="https://i.ibb.co/gLhVnKtG/Screen-Shot-2025-05-08-at-1-03-08-AM.png" width="300"/>`,
    choices: ["\\( f(6) \\)", "\\( \\lim\\limits_{x \\to 6} f(x) \\)", "\\( \\lim\\limits_{x \\to 6^+} f(x) \\)", "\\( \\lim\\limits_{x \\to 6^-} f(x) \\)"],
    answer: "\\( \\lim\\limits_{x \\to 6} f(x) \\)",
    hint: "Look at the y-value the function approaches from both sides as x approaches 6.",
    explanation: "The limit as x approaches 6 from both sides is 2. The function is not necessarily defined at x = 6, but the two-sided limit exists."
  },
  {
    question: `<p>The graph of the function \\( f \\) is shown above. The value of \\( \\lim\\limits_{x \\to 4} f(x) \\) is</p><img src="https://i.ibb.co/BVJ81BQ5/Screen-Shot-2025-05-08-at-1-03-23-AM.png" width="300"/>`,
    choices: ["2", "\\( \\frac{5}{2} \\)", "3", "nonexistent"],
    answer: "nonexistent",
    hint: "Does the left-hand limit equal the right-hand limit at x = 4?",
    explanation: "From the graph, the left-hand and right-hand limits as x approaches 4 are different. Therefore, the limit does not exist."
  },
  {
    question: `<p>The table above gives selected values for a continuous function \\( f \\). Based on the data in the table, which of the following is the best approximation for \\( \\lim\\limits_{x \\to 4} f(x) \\)?</p><img src="https://i.ibb.co/spDWvdWG/Screen-Shot-2025-05-08-at-1-03-37-AM.png" width="300"/>`,
    choices: ["0", "4", "7", "There is no best approximation, because the limit does not exist."],
    answer: "7",
    hint: "Look at the trend of f(x) values as x gets closer to 4 from both sides.",
    explanation: "As x approaches 4 from both sides in the table, f(x) values approach 7. This suggests the limit is 7."
  },
  {
    question: `<p>The graphs of the functions \\( f \\) and \\( g \\) are shown above. The value of \\( \\lim\\limits_{x \\to 4} \\frac{f(x) + 6}{g(x)} \\) is</p><img src="https://i.ibb.co/XxgcRWHf/Screen-Shot-2025-05-08-at-1-04-25-AM.png" width="300"/>`,
    choices: ["\\( \\frac{3}{5} \\)", "\\( \\frac{7}{5} \\)", "\\( \\frac{9}{5} \\)", "nonexistent"],
    answer: "\\( \\frac{9}{5} \\)",
    hint: "Use the graph to evaluate \\( f(4) \\) and \\( g(4) \\), then compute the expression.",
    explanation: "From the graphs: \\( f(4) = 3 \\) and \\( g(4) = 5 \\). Thus, \\( \\frac{f(4)+6}{g(4)} = \\frac{3+6}{5} = \\frac{9}{5} \\)."
  },
{
    question: `<p>Let \\( f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} & x \\neq 3 \\\\ c & x = 3 \\end{cases} \\). What value of c makes the function f continuous at x = 3?</p>`,
    choices: ["c = 0", "c = 3", "c = 6", "c = 9"],
    answer: "c = 6",
    hint: "Factor the numerator and simplify before evaluating the limit as x approaches 3.",
    explanation: "The numerator factors as (x - 3)(x + 3), so f(x) = x + 3 for x ≠ 3. As x approaches 3, the function approaches 6. For continuity, f(3) = 6, so c = 6."
  },
  {
    question: `<p>A function g is continuous on the interval [−2, 2] and g(−2) = −4, g(2) = 4. Which of the following values must g(x) take on at least once on (−2, 2)?</p>`,
    choices: ["g(x) = 8", "g(x) = 2", "g(x) = −6", "g(x) = −8"],
    answer: "g(x) = 2",
    hint: "Use the Intermediate Value Theorem and look for a value between g(−2) and g(2).",
    explanation: "Since g is continuous on [−2, 2] and 2 is between −4 and 4, IVT guarantees that some x in (−2, 2) gives g(x) = 2."
  },
  {
    question: `<p>Which of the following statements about the function \\( f(x) = \\frac{1}{x - 5} \\) is true?</p>`,
    choices: [
      "f is continuous for all real numbers",
      "f has a jump discontinuity at x = 5",
      "f has a removable discontinuity at x = 5",
      "f has a vertical asymptote at x = 5"
    ],
    answer: "f has a vertical asymptote at x = 5",
    hint: "What happens to the function as x gets closer to 5?",
    explanation: "As x approaches 5, the denominator approaches 0, causing the function to diverge. This indicates a vertical asymptote at x = 5."
  },
  {
    question: `<p>Let \\( f(x) = \\sqrt{x - 3} \\). For which values of x is f continuous?</p>`,
    choices: [
      "All real numbers",
      "x > 3",
      "x ≥ 3",
      "x < 3"
    ],
    answer: "x ≥ 3",
    hint: "Check the domain of the square root function.",
    explanation: "The square root function \\( \\sqrt{x - 3} \\) is only defined when \\( x - 3 \\geq 0 \\), so \\( x \\geq 3 \\). f is continuous wherever it is defined."
  },
  {
    question: `<p>Let \\( f(x) = \\frac{1}{x} \\) and g(x) = 0. Which of the following correctly applies the Squeeze Theorem to \\( \\lim\\limits_{x \\to 0} x^2 \\sin\\left(\\frac{1}{x}\\right) \\)?</p>`,
    choices: [
      "Since \\( \\sin(1/x) \\) is bounded, the limit is 0.",
      "The function diverges because \\( \\sin(1/x) \\) oscillates.",
      "The limit is undefined due to discontinuity at x = 0.",
      "The function has no maximum or minimum near 0."
    ],
    answer: "Since \\( \\sin(1/x) \\) is bounded, the limit is 0.",
    hint: "Use the fact that \\( -1 \\leq \\sin(1/x) \\leq 1 \\) and multiply by \\( x^2 \\).",
    explanation: "Because \\( -1 \\leq \\sin(1/x) \\leq 1 \\), then \\( -x^2 \\leq x^2\\sin(1/x) \\leq x^2 \\). Since both outer bounds go to 0 as x → 0, the Squeeze Theorem gives limit 0."
  },
  {
    question: `<p>If a function f is defined on an interval and its graph has no jumps, holes, or asymptotes, which of the following best describes f?</p>`,
    choices: [
      "Differentiable",
      "Continuous",
      "Bounded",
      "Increasing"
    ],
    answer: "Continuous",
    hint: "Think of what property guarantees no gaps or breaks in the graph.",
    explanation: "A function with no jumps, holes, or asymptotes is continuous. Differentiability requires continuity but also smoothness."
  },
  {
    question: `<p>The graph of a function f has a vertical asymptote at x = 2 and a horizontal asymptote at y = 0. Which of the following could describe the behavior of f?</p>`,
    choices: [
      "As x → ∞, f(x) → 2",
      "As x → 2, f(x) → 0",
      "As x → 2, f(x) → ∞",
      "As x → ∞, f(x) → ∞"
    ],
    answer: "As x → 2, f(x) → ∞",
    hint: "A vertical asymptote means the function becomes unbounded near that x-value.",
    explanation: "A vertical asymptote at x = 2 means f(x) grows without bound as x approaches 2. A horizontal asymptote at y = 0 means f(x) → 0 as x → ±∞."
  },
  {
    question: `<p>Which of the following is the best description of why \\( \\lim\\limits_{x \\to 0} \\frac{\\sin x}{x} = 1 \\) is useful in calculus?</p>`,
    choices: [
      "It helps prove that sine is continuous at x = 0",
      "It allows us to evaluate certain trigonometric limits and derivatives",
      "It explains why all trig functions are periodic",
      "It proves that all functions are continuous"
    ],
    answer: "It allows us to evaluate certain trigonometric limits and derivatives",
    hint: "This is a foundational identity used when taking derivatives of trig functions.",
    explanation: "The limit \\( \\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\) is used when deriving the derivative of sin(x) and is critical in evaluating trig-related limits."
  },
 {
    question: `<p>The function g is defined by g(x) = (x² + 2x − 8)/(x − 2). For all x ≠ 2, g(x) simplifies to a linear function. What is the value of \\( \\lim\\limits_{x \\to 2} g(x) \\)?</p>`,
    choices: ["2", "4", "6", "8"],
    answer: "6",
    hint: "Try factoring the numerator and simplifying the expression before evaluating the limit.",
    explanation: "Factor the numerator: x² + 2x − 8 = (x + 4)(x − 2). Cancel out (x − 2) to get g(x) = x + 4. Then \\( \\lim\\limits_{x \\to 2} g(x) = 2 + 4 = 6 \\)."
  },
  {
    question: `<p>The function h is defined piecewise by h(x) = x² for x ≤ 1 and h(x) = 3x − 2 for x > 1. Is the function continuous at x = 1?</p>`,
    choices: [
      "Yes, because the function is defined and the two-sided limit exists",
      "No, because the one-sided limits do not agree",
      "Yes, because both expressions yield h(1) = 1",
      "No, because the limit does not exist"
    ],
    answer: "Yes, because the function is defined and the two-sided limit exists",
    hint: "Check the left-hand and right-hand limits and compare with h(1).",
    explanation: "From the left, h(1⁻) = 1² = 1; from the right, h(1⁺) = 3(1) − 2 = 1. Since both sides equal h(1), the function is continuous at x = 1."
  },
  {
    question: `<p>Evaluate \\( \\lim\\limits_{x \\to \\infty} \\frac{4x^2 + 3x - 5}{2x^2 - x + 7} \\).</p>`,
    choices: ["0", "2", "4", "\\( \\infty \\)"],
    answer: "2",
    hint: "Divide numerator and denominator by x², the highest degree term.",
    explanation: "As x → ∞, the dominant terms are 4x² and 2x². So the limit is \\( \\frac{4}{2} = 2 \\)."
  },
  {
    question: `<p>The function f is continuous on [2, 5] with f(2) = −3 and f(5) = 4. Which of the following values must f(x) equal at least once on the interval (2, 5)?</p>`,
    choices: ["−6", "0", "5", "−4"],
    answer: "0",
    hint: "Use the Intermediate Value Theorem to determine what values the function must take.",
    explanation: "Since f is continuous and 0 lies between f(2) and f(5), by the IVT there exists c in (2, 5) such that f(c) = 0."
  },
  {
    question: `<p>Given \\( -1 \\leq \\sin(1/x) \\leq 1 \\), what is \\( \\lim\\limits_{x \\to 0} x^2 \\sin(1/x) \\)?</p>`,
    choices: ["0", "1", "Does not exist", "2"],
    answer: "0",
    hint: "Use the Squeeze Theorem to bound x²⋅sin(1/x) between two expressions.",
    explanation: "Because sin(1/x) is bounded between -1 and 1, then \\( -x^2 \\leq x^2\\sin(1/x) \\leq x^2 \\). As x → 0, both bounds → 0. So, the limit is 0."
  },
  {
    question: `<p>The function r has a vertical asymptote at x = 3. Which of the following could represent the behavior of \\( \\lim\\limits_{x \\to 3^-} r(x) \\)?</p>`,
    choices: ["0", "3", "∞", "−2"],
    answer: "∞",
    hint: "Vertical asymptotes often result from division by zero that leads to unbounded behavior.",
    explanation: "As x approaches 3 from the left, if the function increases without bound, then the limit is ∞."
  },
  {
    question: `<p>The function s is continuous everywhere except at x = 5, where it is not defined. Which of the following best describes the discontinuity?</p>`,
    choices: ["Jump", "Removable", "Infinite", "Essential"],
    answer: "Removable",
    hint: "Is the limit defined at x = 5 even though the function is not?",
    explanation: "If \\( \\lim\\limits_{x \\to 5} s(x) \\) exists but s(5) is undefined, the discontinuity is removable."
  },
  {
    question: `<p>Evaluate \\( \\lim\\limits_{x \\to 0} \\frac{\\tan(x)}{x} \\).</p>`,
    choices: ["0", "1", "Does not exist", "∞"],
    answer: "1",
    hint: "Use the identity that \\( \\tan(x) \\approx x \\) for small x.",
    explanation: "As x → 0, tan(x) behaves like x, so \\( \\frac{\\tan(x)}{x} \\to 1 \\)."
  },
  {
    question: `<p>If f is continuous and \\( \\lim\\limits_{x \\to a} f(x) = L \\), which of the following must be true?</p>`,
    choices: ["f(a) = L", "f is differentiable at x = a", "f is not defined at a", "f(x) is increasing at a"],
    answer: "f(a) = L",
    hint: "Recall the definition of continuity at a point.",
    explanation: "Continuity means \\( \\lim\\limits_{x \\to a} f(x) = f(a) \\), so if the limit is L, then f(a) must also equal L."
  },
 {
    question: `<p>The function f is defined as f(x) = ln(x − 1). Which of the following best describes the behavior of \\( \\lim\\limits_{x \\to 1^+} \\ln(x - 1) \\)?</p>`,
    choices: ["0", "1", "∞", "−∞"],
    answer: "−∞",
    hint: "As x approaches 1 from the right, what happens to (x − 1)?",
    explanation: "As x → 1⁺, (x − 1) → 0⁺, and ln(x − 1) → −∞. The natural log of a very small positive number is very negative."
  },
  {
    question: `<p>Which of the following limits demonstrates a horizontal asymptote?</p><p>\\( \\lim\\limits_{x \\to \\infty} f(x) = 3 \\)</p>`,
    choices: [
      "The graph has a vertical asymptote at y = 3",
      "The function approaches a constant as x becomes large",
      "The function is undefined at x = ∞",
      "The function has a removable discontinuity at x = 3"
    ],
    answer: "The function approaches a constant as x becomes large",
    hint: "A horizontal asymptote means the function levels off at some y-value as x → ∞.",
    explanation: "If \\( \\lim\\limits_{x \\to \\infty} f(x) = 3 \\), then the graph of f levels out at y = 3 for large x-values."
  },
  {
    question: `<p>The function f is not defined at x = 2, but \\( \\lim\\limits_{x \\to 2} f(x) = 7 \\). What can be concluded about f at x = 2?</p>`,
    choices: [
      "f is continuous at x = 2",
      "f(2) must equal 7",
      "There is a removable discontinuity at x = 2",
      "f is not defined anywhere near x = 2"
    ],
    answer: "There is a removable discontinuity at x = 2",
    hint: "If the limit exists but the function is not defined at that point, what kind of discontinuity is it?",
    explanation: "Since the limit exists but f is not defined at x = 2, this is a removable discontinuity."
  },
  {
    question: `<p>The function h is defined by \\( h(x) = \\frac{x^3 + 2x^2 - x - 2}{x + 2} \\). What is \\( \\lim\\limits_{x \\to -2} h(x) \\)?</p>`,
    choices: ["−8", "0", "1", "4"],
    answer: "1",
    hint: "Try factoring the numerator and canceling out the denominator.",
    explanation: "Factor the numerator: (x + 2)(x² − 1). Cancel (x + 2), and plug in x = −2 into the simplified form to get 1."
  },
  {
    question: `<p>Which of the following is true about a function f that has \\( \\lim\\limits_{x \\to c^-} f(x) = L \\) and \\( \\lim\\limits_{x \\to c^+} f(x) = M \\), with L ≠ M?</p>`,
    choices: [
      "The function is continuous at x = c",
      "The limit \\( \\lim\\limits_{x \\to c} f(x) \\) exists",
      "f(c) must equal L",
      "The two-sided limit does not exist at x = c"
    ],
    answer: "The two-sided limit does not exist at x = c",
    hint: "For a two-sided limit to exist, what must be true of the one-sided limits?",
    explanation: "If the left- and right-hand limits are not equal, the overall limit does not exist."
  },
  {
    question: `<p>Evaluate \\( \\lim\\limits_{x \\to 0} \\frac{1 - \\cos x}{x^2} \\).</p>`,
    choices: ["1", "0", "∞", "\\( \\frac{1}{2} \\)"],
    answer: "\\( \\frac{1}{2} \\)",
    hint: "Use a known trig limit identity for \\( \\frac{1 - \\cos x}{x^2} \\).",
    explanation: "This is a well-known limit: \\( \\lim\\limits_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2} \\). It comes from Taylor expansion or L'Hôpital's Rule."
  },
  {
    question: `<p>Suppose a function is defined on [a, b] and satisfies all the hypotheses of the Intermediate Value Theorem. Which of the following must be true?</p>`,
    choices: [
      "f is increasing on [a, b]",
      "f(a) = f(b)",
      "f takes on every value between f(a) and f(b)",
      "f is differentiable on [a, b]"
    ],
    answer: "f takes on every value between f(a) and f(b)",
    hint: "Focus on what IVT guarantees for continuous functions.",
    explanation: "The IVT states that if f is continuous on [a, b], then f must attain every value between f(a) and f(b)."
  },
  {
    question: `<p>Which of the following limits justifies why the derivative of \\( \\sin(x) \\) is \\( \\cos(x) \\)?</p>`,
    choices: [
      "\\( \\lim\\limits_{x \\to 0} \\frac{\\sin x}{x} = 1 \\)",
      "\\( \\lim\\limits_{x \\to 0} \\frac{1 - \\cos x}{x} = 0 \\)",
      "\\( \\lim\\limits_{x \\to 0} \\frac{\\tan x}{x} = 1 \\)",
      "\\( \\lim\\limits_{x \\to 0} \\frac{\\cos x - 1}{x} = 0 \\)"
    ],
    answer: "\\( \\lim\\limits_{x \\to 0} \\frac{\\sin x}{x} = 1 \\)",
    hint: "This limit is used in the definition of the derivative of sine.",
    explanation: "The derivative of \\( \\sin x \\) is derived using the limit definition of derivative and depends on \\( \\lim\\limits_{x \\to 0} \\frac{\\sin x}{x} = 1 \\)."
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