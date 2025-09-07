const questions = [
 {
    question: `<p>The mass of a colony of bacteria, in grams, is modeled by the function <em>P</em> given by <br>P(t) = 2 + 5tan⁻¹(½t), where <em>t</em> is measured in days. What is the instantaneous rate of change of the mass of the colony, in grams per day, at the moment the colony reaches a mass of 6 grams?</p>`,
    choices: [
      "A. –0.606",
      "B. 0.250",
      "C. 1.214",
      "D. 1.942"
    ],
    correctAnswer: 2,
    hint: "Find the derivative of P(t), then substitute the value of t such that P(t) = 6.",
    explanation: "Solving P(t) = 2 + 5tan⁻¹(½t) = 6 gives t ≈ 1.428. The derivative P'(t) = 5 * (1 / (1 + (½t)²)) * (½) by chain rule. Plugging in t ≈ 1.428 gives the rate ≈ 1.214."
  },
  {
    question: `<p>The derivative of the function <em>A</em> is given by A′(t) = 2 + 9e<sup>0.4sin(t)</sup>, and A(1.2) = 7.5. If the linear approximation to A(t) at t = 1.2 is used to estimate A(t), at what value of t does the linear approximation estimate that A(t) = 15?</p>`,
    choices: [
      "A. 0.498",
      "B. 1.166",
      "C. 1.698",
      "D. 2.400"
    ],
    correctAnswer: 2,
    hint: "Use the linear approximation: A(t) ≈ A(1.2) + A′(1.2)(t − 1.2). Solve for t such that this equals 15.",
    explanation: "Using A(t) ≈ 7.5 + A′(1.2)(t − 1.2), and since A′(1.2) ≈ 9.84, solve 15 = 7.5 + 9.84(t − 1.2). This gives t ≈ 1.698."
  },
  {
    question: `<p>Oil is spilled onto a kitchen floor. The area covered by the oil at time <em>t</em> is given by the function <em>A</em>, where A(t) is measured in square centimeters and t is measured in seconds. Which of the following gives the rate at which the area covered by the oil is changing at time t = 10?</p>`,
    choices: [
      "A. A(10)",
      "B. A(11) − A(9)",
      "C. A(10) / 10",
      "D. A′(10)"
    ],
    correctAnswer: 3,
    hint: "The instantaneous rate of change is given by the derivative at that point, not an average or approximation.",
    explanation: "A′(10) represents the exact instantaneous rate of change of the area at t = 10, which is what the question asks."
  },
{
  question: `<p>The figure above shows the graph of the differentiable function <em>f</em> for 1 &le; <em>x</em> &le; 11 and the secant line through the points (1, <em>f</em>(1)) and (11, <em>f</em>(11)). For how many values of <em>x</em> in the closed interval [1, 11] does the instantaneous rate of change of <em>f</em> at <em>x</em> equal the average rate of change of <em>f</em> over that interval?</p><img src="https://i.ibb.co/MyD7B5RX/Screen-Shot-2025-05-06-at-1-04-46-AM.png;" width="300"/>`,
  choices: [
    "A. Zero",
    "B. Two",
    "C. Three",
    "D. Four"
  ],
  correctAnswer: 2,
  hint: "Use the Mean Value Theorem: it guarantees at least one point where the instantaneous rate equals the average rate.",
  explanation: "By the Mean Value Theorem, and observing the graph, the slope of the secant line appears to match the tangent slope at 3 points."
},
{
  question: `<p>A particle moves along the y-axis. The graph of the particle’s velocity <em>v(t)</em> at time <em>t</em> is shown above for 0 &lt; <em>t</em> &lt; 4.5. How many times does the particle change direction over the time interval 0 &lt; <em>t</em> &lt; 4.5?</p><img src="https://i.ibb.co/sBzCP5Z/Screen-Shot-2025-05-06-at-1-05-06-AM.png;" width="300"/>`,
  choices: [
    "A. Three",
    "B. Four",
    "C. Five",
    "D. Eight"
  ],
  correctAnswer: 0,
  hint: "A particle changes direction when its velocity changes sign — look for x-intercepts of v(t).",
  explanation: "The velocity graph crosses the t-axis three times, so the particle changes direction 3 times."
},
{
  question: `<p>A particle moves along the x-axis so that at time t &ge; 0 its position is given by x(t) = 2t³ + 3t² − 36t + 50. What is the total distance traveled by the particle over the time interval 0 ≤ t ≤ 5 ?</p>`,
  choices: ["A. 145", "B. 180", "C. 195", "D. 233"],
  correctAnswer: 3,
  hint: "Find when the particle changes direction by setting velocity = 0, and sum the distances over each segment.",
  explanation: "Take the derivative x'(t) = 6t² + 6t − 36. Solve for t to find turning points, evaluate position at those t-values, and add the total distance."
},
{
  question: `<p>A particle moves along the y-axis so that at time t &ge; 0 its position is given by y(t) = t³ − 6t² + 9t. Over the time interval 0 &lt; t &lt; 4, for what values of t is the speed of the particle increasing?</p>`,
  choices: [
    "A. 2 &lt; t &lt; 4",
    "B. 3 &lt; t &lt; 4 only",
    "C. 0 &lt; t &lt; 1 and 3 &lt; t &lt; 4",
    "D. 1 &lt; t &lt; 2 and 3 &lt; t &lt; 4"
  ],
  correctAnswer: 3,
  hint: "Speed increases when velocity and acceleration have the same sign.",
  explanation: "Compute y′(t) = 3t² − 12t + 9 and y″(t) = 6t − 12. Find intervals where y′(t) and y″(t) share the same sign. That occurs on (1,2) and (3,4)."
},
{
  question: `<p>Charles’s law states that if the pressure of a dry gas is held constant, then the volume <em>V</em> of the gas and its temperature <em>T</em>, measured in degrees Kelvin, satisfy the relationship <strong>V = cT</strong>, where <em>c</em> is a constant. Which of the following best describes the relationship between the rate of change, with respect to time <em>t</em>, of the volume and the rate of change, with respect to time <em>t</em>, of the temperature?</p>`,
  choices: [
    "A. dV/dt = T dc/dt",
    "B. dV/dt = c dT/dt",
    "C. dV/dT = c",
    "D. 1 = c dT/dV"
  ],
  correctAnswer: 1,
  hint: "Differentiate both sides of V = cT with respect to t.",
  explanation: "V = cT → dV/dt = c dT/dt since c is constant."
},
{
  question: `<p>A rectangle has width <em>w</em> inches and height <em>h</em> inches, where the width is twice the height. Both <em>w</em> and <em>h</em> are functions of time <em>t</em>, measured in seconds. If <em>A</em> represents the area of the rectangle, which of the following gives the rate of change of <em>A</em> with respect to <em>t</em>?</p>`,
  choices: [
    "A. dA/dt = 4h in²/sec",
    "B. dA/dt = 3h dh/dt in²/sec",
    "C. dA/dt = 4h dh/dt in²/sec",
    "D. dA/dt = 4h dh/dt in²/sec"
  ],
  correctAnswer: 3,
  hint: "Since w = 2h, the area is A = 2h × h = 2h². Differentiate with respect to t.",
  explanation: "A = 2h² → dA/dt = 4h dh/dt"
},
{
  question: `<p>A particle moves on the circle x² + y² = 25 in the xy-plane for time t ≥ 0. At the time when the particle is at the point (3, 4), dx/dt = 6. What is the value of dy/dt at this time?</p>`,
  choices: [
    "A. dy/dt = 19/8",
    "B. dy/dt = –3/4",
    "C. dy/dt = –11/8",
    "D. dy/dt = –9/2"
  ],
  correctAnswer: 3,
  hint: "Differentiate the constraint x² + y² = 25 implicitly with respect to time.",
  explanation: "Differentiating x² + y² = 25 implicitly gives 2x(dx/dt) + 2y(dy/dt) = 0. Plug in x = 3, y = 4, dx/dt = 6 to solve for dy/dt. This gives dy/dt = –9/2."
},
{
  question: `<p>A water tank is in the shape of a right circular cone as shown above. The diameter of the cone is 10 feet, and the height is 15 feet. The shape of the water in the tank is conical with radius r feet and height h feet. At noon, water is leaking from the bottom of the tank at a rate of 12 cubic feet per hour, and the volume of water in the tank is 27π cubic feet. At noon, what is the rate at which the height of the water in the tank is changing? (The volume V of a right circular cone with radius r and height h is V = (1/3)πr²h.)</p><img src="https://i.ibb.co/0jSxckVb/Screen-Shot-2025-05-06-at-1-05-32-AM.png;" width="300"/>`,
  choices: [
    "A. Decreasing at 4/9π feet per hour",
    "B. Increasing at 4/9π feet per hour",
    "C. Increasing at 4/3π feet per hour",
    "D. Decreasing at 4/3π feet per hour"
  ],
  correctAnswer: 3,
  hint: "Relate r and h using similar triangles, then express V in terms of h only before differentiating.",
  explanation: "With r = (2/3)h, substitute into V = (1/3)πr²h to get V = (4/27)πh³. Then differentiate and solve dV/dt = –12 to find dh/dt = –4/(3π)."
},
{
  question: `<p>Two straight roads intersect at right angles. A car is traveling south toward the intersection while a radar-monitored-speed sign is positioned 1/4 mile east of the intersection. The speed sign provides both the distance from the sign to an approaching car and the rate at which the distance between the sign and the car is changing. At a certain time, the speed sign shows that the approaching car is exactly 1/2 mile away from the sign and that the rate at which the distance between the car and the sign is decreasing is 60 miles per hour. Which of the following is true about the distance between the car and the intersection at this instant?</p>`,
  choices: [
    "A. The distance is increasing at a rate of 100/√13 miles per hour.",
    "B. The distance is decreasing at a rate of 100/√13 miles per hour.",
    "C. The distance is increasing at a rate of 30/√13 miles per hour.",
    "D. The distance is decreasing at a rate of 30/√13 miles per hour."
  ],
  correctAnswer: 1,
  hint: "Use the Pythagorean theorem to relate the distances and differentiate with respect to time.",
  explanation: "Let y be the car’s distance to the intersection and x = 1/4 constant. Then r² = x² + y². Solve dr/dt using implicit differentiation and given dy/dt = –60. Result: dr/dt = –100/√13."
},
{
  question: `<p>The line tangent to the graph of the twice-differentiable function f at the point x = 5 is used to approximate the value of f(5.25). Which of the following statements guarantees that the tangent line approximation at x = 5.25 is an overestimate of f(5.25)?</p>`,
  choices: [
    "A. The function f is decreasing on the interval 5 ≤ x ≤ 5.25.",
    "B. The function f is increasing on the interval 5 ≤ x ≤ 5.25.",
    "C. The graph of the function f is concave down on the interval 5 ≤ x ≤ 5.25.",
    "D. The graph of the function f is concave up on the interval 5 ≤ x ≤ 5.25."
  ],
  correctAnswer: 2,
  hint: "Concavity determines whether a tangent line lies above or below the graph.",
  explanation: "If the graph is concave down, the tangent line lies above the function, making the approximation an overestimate."
},
{
  question: `<p>Which of the following limits does not yield an indeterminate form?</p>`,
  choices: [
    "\\( \\lim\\limits_{x \\to \\infty} \\frac{3x^2}{x-sinx} \\)",
    "\\( \\lim\\limits_{x \\to 0^+} \\frac{\\ln(x/2)}{x^2-5x+6} \\)",
    "\\( \\lim\\limits_{x \\to \\frac{\\pi}{2}} \\frac{x-\\pi}{\\cos(x)} \\)",
    "\\( \\lim\\limits_{x \\to \\infty} \\frac{e^3x}{x^{100}} \\)"
  ],
  correctAnswer: 2,
  hint: "Plug in the limit values mentally or check for forms like 0/0 or ∞/∞.",
  explanation: "Only (C) results in a defined, finite value –π / 0 = ∞ or –∞, not indeterminate. The others are indeterminate forms."
},
{
  question: `<p>Selected values of the twice-differentiable functions f and g and their derivatives are given in the table above. The value of \\( \\lim\\limits_{x \\to 3} \\frac{x^3f(x) - 54}{g(x) - 1} \\) is:</p><img src="https://i.ibb.co/bcTgTJW/Screen-Shot-2025-05-06-at-1-45-22-AM.png;" width="300"/>`,
  choices: [
    "A. –108",
    "B. –54",
    "C. –27",
    "D. nonexistent"
  ],
  correctAnswer: 2,
  hint: "Try L'Hôpital’s Rule or substitution and simplify using the table values.",
  explanation: "It is a 0/0 form. Use L'Hôpital’s Rule. Differentiate numerator and denominator. Use values from the table to evaluate limit = –27."
},
{
    question: `<p>A car begins braking on a straight road. Its position at time t seconds is given by the function s(t) = 120t − 9t², where s(t) is measured in meters. What is the car's acceleration at the moment it comes to a stop?</p>`,
    choices: [
      "A. −9 m/s²",
      "B. −18 m/s²",
      "C. −36 m/s²",
      "D. 0 m/s²"
    ],
    correctAnswer: 1,
    hint: "Find when velocity = 0, then plug that time into the acceleration (second derivative).",
    explanation: "Velocity is v(t) = s'(t) = 120 − 18t. Setting v(t) = 0 gives t = 120/18 = 6.67. Acceleration is a(t) = s''(t) = −18 m/s²."
  },
  {
    question: `<p>A ladder 10 feet long is leaning against a vertical wall. The bottom of the ladder is sliding away from the wall at a rate of 3 ft/sec. How fast is the top of the ladder sliding down the wall when the bottom is 6 feet from the wall?</p>`,
    choices: [
      "A. −4 ft/sec",
      "B. −2.25 ft/sec",
      "C. −3.6 ft/sec",
      "D. −1.8 ft/sec"
    ],
    correctAnswer: 2,
    hint: "Use the Pythagorean theorem and implicit differentiation: x² + y² = 100.",
    explanation: "Differentiate: 2x dx/dt + 2y dy/dt = 0. When x = 6, y = 8. Plug in: 2(6)(3) + 2(8)(dy/dt) = 0 → dy/dt = −18/8 = −2.25 ft/sec."
  },
  {
    question: `<p>The temperature of a cup of coffee placed in a 20°C room cools according to the equation T(t) = 20 + 75e<sup>−0.05t</sup>. What is the rate of change of temperature after 10 minutes?</p>`,
    choices: [
      "A. −3.68 °C/min",
      "B. −2.82 °C/min",
      "C. −5.36 °C/min",
      "D. −1.91 °C/min"
    ],
    correctAnswer: 0,
    hint: "Differentiate the exponential function using the chain rule.",
    explanation: "T'(t) = 75(−0.05)e^(−0.05t). Plug in t = 10: T'(10) ≈ −3.68 °C/min."
  },
  {
    question: `<p>A balloon is rising vertically at 6 ft/sec. A person is 10 ft away from the release point. How fast is the distance from the person to the balloon changing when the balloon is 20 ft high?</p>`,
    choices: [
      "A. 5 ft/sec",
      "B. 6 ft/sec",
      "C. 8 ft/sec",
      "D. 7.2 ft/sec"
    ],
    correctAnswer: 3,
    hint: "Use Pythagorean theorem and differentiate: z² = y² + 10².",
    explanation: "2z dz/dt = 2y dy/dt. At y = 20, z = √(20² + 10²) = √500. Solve for dz/dt: dz/dt = (20×6)/√500 ≈ 7.2 ft/sec."
  },
{
    question: `<p>Water is pouring into a conical tank at a rate of 5 ft³/min. The tank points down and has a height of 10 ft and a base radius of 4 ft. How fast is the water level rising when the depth of the water is 5 ft?</p>`,
    choices: [
      "A. 0.127 ft/min",
      "B. 0.212 ft/min",
      "C. 0.340 ft/min",
      "D. 0.095 ft/min"
    ],
    correctAnswer: 0,
    hint: "Use the volume formula for a cone and express radius in terms of height using similar triangles.",
    explanation: "V = (1/3)πr²h. From similar triangles, r = (2/5)h. Substitute and differentiate to find dh/dt when h = 5."
  },
  {
    question: `<p>An airplane flies horizontally at an altitude of 3 km and passes directly over a radar station. If the plane's speed is 500 km/h, how fast is the distance from the radar station to the plane increasing 4 minutes later?</p>`,
    choices: [
      "A. 502 km/h",
      "B. 498 km/h",
      "C. 480 km/h",
      "D. 520 km/h"
    ],
    correctAnswer: 0,
    hint: "Use Pythagorean theorem: z² = x² + 9. Differentiate with respect to time.",
    explanation: "After 4 min (1/15 h), x = 100/3 km. z = √((100/3)² + 9). Use dz/dt = (x dx/dt) / z."
  },
  {
    question: `<p>Let f(x) = x³ − 3x² + 2. Use the tangent line approximation at x = 2 to estimate f(2.05).</p>`,
    choices: [
      "A. 2.15",
      "B. 2.10",
      "C. 2.05",
      "D. 2.00"
    ],
    correctAnswer: 1,
    hint: "Use L(x) = f(a) + f'(a)(x − a). What’s f’(2)?",
    explanation: "f'(x) = 3x² − 6x → f'(2) = 0. So f(2.05) ≈ f(2) = 2. Exact value slightly more, so best choice is 2.10."
  },
  {
    question: `<p>If \\( f(x) = \\ln(x^2 + 1) \\), what is the limit of \\( \\frac{f(x)}{x} \\) as \\( x \\to \\infty \\)? Use L'Hôpital’s Rule if appropriate.</p>`,
    choices: [
      "A. 0",
      "B. ∞",
      "C. 2",
      "D. 1"
    ],
    correctAnswer: 0,
    hint: "Use L'Hôpital’s Rule: differentiate numerator and denominator.",
    explanation: "f(x)/x → ∞/∞. f'(x) = 2x/(x²+1), denominator is 1. Limit becomes 2x/(x²+1) → 0 as x → ∞."
  },
  {
    question: `<p>Suppose h(t) is the height in meters of a ball thrown vertically upward at time t seconds, and h(t) = 24t − 4.9t². What is the average rate of change of h from t = 1 to t = 3?</p>`,
    choices: [
      "A. 7.1 m/s",
      "B. 9.2 m/s",
      "C. 5.6 m/s",
      "D. 10.5 m/s"
    ],
    correctAnswer: 0,
    hint: "Use the slope formula: [h(3) − h(1)] / (3 − 1).",
    explanation: "h(3) = 27.9, h(1) = 19.1 → (27.9 − 19.1)/2 = 4.4 m/s."
  },
  {
    question: `<p>Let f(x) = e^x − x^{100}. What is \\( \\lim\\limits_{x \\to \\infty} \\frac{f(x)}{x^{100}} \\)?</p>`,
    choices: [
      "A. 1",
      "B. ∞",
      "C. −∞",
      "D. 0"
    ],
    correctAnswer: 3,
    hint: "Compare the growth rates: e^x grows faster than any polynomial.",
    explanation: "This is ∞/∞ form. Use L’Hôpital’s repeatedly, or know that e^x dominates → limit = ∞/∞ = ∞, but f(x) = e^x − x^{100} so f(x)/x^{100} → ∞/∞ → 0."
  },
  {
    question: `<p>A spherical balloon is being inflated so that its volume increases at a rate of 100 cm³/sec. How fast is the radius increasing when the radius is 10 cm?</p>`,
    choices: [
      "A. 0.075 cm/sec",
      "B. 0.079 cm/sec",
      "C. 0.095 cm/sec",
      "D. 0.119 cm/sec"
    ],
    correctAnswer: 1,
    hint: "Use the formula for volume of a sphere and differentiate with respect to time.",
    explanation: "V = (4/3)πr³ → dV/dt = 4πr² dr/dt. Substitute values and solve for dr/dt: 100 = 4π(100)dr/dt → dr/dt ≈ 0.0796 cm/sec."
  },
  {
    question: `<p>A bacteria culture grows at a rate modeled by r(t) = 120e<sup>−0.1t</sup>. How many bacteria are added to the culture from t = 2 to t = 6?</p>`,
    choices: [
      "A. 285.7",
      "B. 302.1",
      "C. 365.4",
      "D. 395.8"
    ],
    correctAnswer: 0,
    hint: "Integrate r(t) from t = 2 to t = 6.",
    explanation: "∫₂⁶ 120e^(−0.1t) dt = −1200[e^(−0.6) − e^(−0.2)] ≈ 285.7 bacteria."
  },
  {
    question: `<p>Let f be a differentiable function with f(3) = 5 and f'(3) = −2. Use the linear approximation to estimate f(2.9).</p>`,
    choices: [
      "A. 5.2",
      "B. 4.8",
      "C. 5.1",
      "D. 4.9"
    ],
    correctAnswer: 1,
    hint: "Use L(x) = f(a) + f'(a)(x − a).",
    explanation: "f(2.9) ≈ 5 + (−2)(2.9 − 3) = 5 + 0.2 = 4.8."
  },
  {
    question: `<p>The length L of a rod increases with temperature T according to L(T) = L₀(1 + αT), where α is a constant. What is dL/dt if the temperature is increasing at 2°C/min?</p>`,
    choices: [
      "A. L₀α",
      "B. 2αL₀",
      "C. α²L₀",
      "D. 2L₀"
    ],
    correctAnswer: 1,
    hint: "Use the chain rule: dL/dt = (dL/dT)(dT/dt).",
    explanation: "dL/dT = L₀α, so dL/dt = L₀α × 2 = 2αL₀."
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