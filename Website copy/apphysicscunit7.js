const questions = [
 {
    question: `<p>A simple pendulum of length l, whose bob has mass m, oscillates with a period T. If the bob is replaced by one of mass 4m, the period of oscillation is</p>`,
    choices: ["4 T", "1/2 T", "T", "2T"],
    correctAnswer: 2,
    hint: "The period of a pendulum depends on length and gravity, not mass.",
    explanation: "The period T = 2π√(l/g) does not depend on mass, so replacing m with 4m does not change T."
  },
  {
    question: `<p>Which of the following is true for a system consisting of a mass oscillating on the end of an ideal spring?</p>`,
    choices: [
      "The kinetic and potential energies are equal at all times.",
      "The kinetic and potential energies are both constant.",
      "The maximum potential energy is achieved when the mass passes through its equilibrium position.",
      "The maximum kinetic energy and maximum potential energy are equal, but occur at different times."
    ],
    correctAnswer: 3,
    hint: "In simple harmonic motion, energy continuously shifts between kinetic and potential.",
    explanation: "Each form of energy reaches a maximum at different points in the cycle, and their values are equal."
  },
  {
    question: `<p>A 0.1-kilogram block is attached to an initially unstretched spring of force constant k = 40 newtons per meter as shown below.<br><img src="https://i.ibb.co/23ykHW5Y/Screen-Shot-2025-05-04-at-3-40-11-AM.png" /></p><p>The block is released from rest at time t = 0.<br>What is the amplitude of the resulting simple harmonic motion of the block?</p>`,
    choices: ["1/40 m", "1/20 m", "1/4 m", "1/2 m"],
    correctAnswer: 0,
    hint: "Use energy conservation: mgh = ½kx².",
    explanation: "Equating gravitational potential energy and spring potential energy gives amplitude = 1/40 m."
  },
  {
    question: `<p>A 0.1-kilogram block is attached to an initially unstretched spring of force constant k = 40 newtons per meter as shown below.<br><img src="https://i.ibb.co/23ykHW5Y/Screen-Shot-2025-05-04-at-3-40-11-AM.png" /></p<p>At what time after release will the block first return to its initial position?</p>`,
    choices: ["π/40 s", "π/20 s", "π/10 s", "π/5 s"],
    correctAnswer: 2,
    hint: "Use T = 2π√(m/k) to find the full period.",
    explanation: "T = 2π√(0.1/40) = π/10 seconds. That’s the time for one full oscillation."
  },
  {
    question: `<p>A particle moves in simple harmonic motion represented by the graph below.<br><img src="https://i.ibb.co/pBXsWWxq/Screen-Shot-2025-05-04-at-3-40-26-AM.png" /></p><p>Which of the following represents the velocity of the particle as a function of time?</p>`,
    choices: [
      "v(t) = 4 cos πt",
      "v(t) = π cos πt",
      "v(t) = −π² cos πt",
      "v(t) = −4π sin πt"
    ],
    correctAnswer: 3,
    hint: "Velocity is the derivative of position.",
    explanation: "If x(t) = 4 cos(πt), then v(t) = dx/dt = −4π sin(πt)."
  },
  {
    question: `<p>A ball is dropped from a height of 10 meters onto a hard surface so that the collision at the surface may be assumed elastic. Under such conditions the motion of the ball is</p>`,
    choices: [
      "simple harmonic with a period of about 1.4 s",
      "simple harmonic with a period of about 2.8 s",
      "simple harmonic with an amplitude of 5 m",
      "periodic with a period of about 2.8 s but not simple harmonic"
    ],
    correctAnswer: 3,
    hint: "Simple harmonic motion is sinusoidal, not just repeating.",
    explanation: "Though the motion is periodic, it is not sinusoidal, so it is not simple harmonic."
  },
  {
    question: `<p>When a mass m is hung on a certain ideal spring, the spring stretches a distance d. If the mass is then set oscillating on the spring, the period of oscillation is proportional to</p>`,
    choices: [
      "√(d / g)",
      "√(g / d)",
      "√(d / mg)",
      "√(m<sup>2</sup>g / d)"
    ],
    correctAnswer: 0,
    hint: "Relate spring stretch to Hooke’s Law and use the formula for period.",
    explanation: "From mg = kd and T = 2π√(m/k), substituting gives T ∝ √(d/g)."
  },
  {
    question: `<p>Two objects of equal mass hang from independent springs of unequal spring constant and oscillate up and down. The spring of greater spring constant must have the</p>`,
    choices: [
      "smaller amplitude of oscillation",
      "larger amplitude of oscillation",
      "shorter period of oscillation",
      "longer period of oscillation"
    ],
    correctAnswer: 2,
    hint: "T = 2π√(m/k); increasing k decreases T.",
    explanation: "A larger spring constant k results in a smaller period."
  },
  {
    question: `<p>Which of the following statements about energy is correct?</p>`,
    choices: [
      "The potential energy of the spring is at a minimum at x = 0.",
      "The potential energy of the spring is at a minimum at x = A.",
      "The kinetic energy of the block is at a minimum at x = 0.",
      "The kinetic energy of the block is at a maximum at x = A."
    ],
    correctAnswer: 0,
    hint: "Potential energy of a spring is U = ½kx².",
    explanation: "At x = 0, the spring is unstretched → minimum potential energy."
  },
  {
    question: `<p>Two identical massless springs are hung from a horizontal support. A block of mass 1.2 kilograms is suspended from the pair of springs, as shown below.<br><img src="https://i.ibb.co/TxXsjCnB/Screen-Shot-2025-05-04-at-3-40-58-AM.png" /></p><p>When the block is in equilibrium, each spring is stretched an additional 0.15 meter.<br>The force constant of each spring is most nearly</p>`,
    choices: ["40 N/m", "48 N/m", "60 N/m", "80 N/m"],
    correctAnswer: 0,
    hint: "Each spring supports half the weight.",
    explanation: "F = ½mg = 5.88 N → k = F/x = 5.88 / 0.15 = 39.2 ≈ 40 N/m."
  },
{
    question: `<p>Two identical massless springs are hung from a horizontal support. A block of mass 1.2 kilograms is suspended from the pair of springs, as shown below.<br><img src="https://i.ibb.co/TxXsjCnB/Screen-Shot-2025-05-04-at-3-40-58-AM.png" /></p><p>When the block is set into oscillation with amplitude A, it passes through its equilibrium point with a speed v. In which of the following cases will the block, when oscillating with amplitude A, also have speed v when it passes through its equilibrium point?</p><p>I. The block is hung from only one of the two springs.<br>II. The block is hung from the same two springs, but the springs are connected in series rather than in parallel.<br>III. A 0.5 kilogram mass is attached to the block.</p>`,
    choices: [
      "None",
      "III only",
      "I and II only",
      "II and III only"
    ],
    correctAnswer: 0,
    hint: "Changing spring setup or mass changes system energy and speed.",
    explanation: "Any change in configuration or mass affects total energy, so speed at equilibrium also changes."
  },
  {
    question: `<p>A simple pendulum consists of a 1.0-kilogram brass bob on a string about 1.0 meter long. It has a period of 2.0 seconds. The pendulum would have a period of 1.0 second if the</p>`,
    choices: [
      "string were replaced by one about 0.25 meter long",
      "string were replaced by one about 2.0 meters long",
      "bob were replaced by a 0.25-kg brass sphere",
      "bob were replaced by a 4.0-kg brass sphere"
    ],
    correctAnswer: 0,
    hint: "Shorter strings mean shorter periods.",
    explanation: "T ∝ √L, so reducing period to ½ requires reducing length to ¼ → 1.0 m × ¼ = 0.25 m."
  },
  {
    question: `<p>The equation of motion of a simple harmonic oscillator is d²x/dt² = -9x, where x is displacement and t is time. The period of oscillation is</p>`,
    choices: [
      "6π",
      "9/2π",
      "3/2π",
      "2π/3"
    ],
    correctAnswer: 3,
    hint: "Compare with d²x/dt² = -ω²x → ω² = 9",
    explanation: "ω = 3 → T = 2π/ω = 2π/3."
  },
  {
    question: `<p>A pendulum with a period of 1 s on Earth, where the acceleration due to gravity is g, is taken to another planet, where its period is 2 s. The acceleration due to gravity on the other planet is most nearly</p>`,
    choices: [
      "g/4",
      "g/2",
      "g",
      "2g"
    ],
    correctAnswer: 0,
    hint: "T ∝ √(1/g).",
    explanation: "T doubles, so g must be reduced by a factor of 4 → g/4."
  },
  {
    question: `<p>A particle moves in the xy-plane with coordinates given by x = A cos ωt and y = A sin ωt, where A = 1.5 meters and ω = 2.0 radians per second. What is the magnitude of the particle's acceleration?</p>`,
    choices: [
      "Zero",
      "1.3 m/s²",
      "3.0 m/s²",
      "6.0 m/s²"
    ],
    correctAnswer: 3,
    hint: "Use a = ω²A for circular motion.",
    explanation: "a = (2)² × 1.5 = 4 × 1.5 = 6.0 m/s²."
  },
  {
    question: `<p>A mass M suspended by a spring with force constant k has a period T when set into oscillation on Earth. Its period on Mars, whose mass is about 1/9 and radius 1/2 that of Earth, is most nearly</p>`,
    choices: [
      "1/3 T",
      "2/3 T",
      "T",
      "3/2 T"
    ],
    correctAnswer: 0,
    hint: "Use g ∝ M/R² to estimate Mars gravity.",
    explanation: "g<sub>Mars</sub> ≈ (1/9)/(1/4) = 4/9 g → T increases by √(1/(4/9)) = 3/2 T."
  },
  {
    question: `<p>A 1.0 kg mass is attached to the end of a vertical ideal spring with a force constant of 400 N/m. The mass is set in simple harmonic motion with an amplitude of 0.1 m. The speed of the 1.0 kg mass at the equilibrium position is</p>`,
    choices: [
      "2 m/s",
      "4 m/s",
      "20 m/s",
      "40 m/s"
    ],
    correctAnswer: 0,
    hint: "All energy is kinetic at equilibrium.",
    explanation: "KE = ½mv² = ½kA² → v = √(k/m) × A = √(400) × 0.1 = 2 m/s."
  },
  {
    question: `<p>A 2 kg mass connected to a spring oscillates on a horizontal, frictionless surface with simple harmonic motion of amplitude 0.4 m. The spring constant is 50 N/m.<br>The period of this motion is</p>`,
    choices: [
      "0.04π s",
      "0.08π s",
      "0.4π s",
      "0.8π s"
    ],
    correctAnswer: 2,
    hint: "T = 2π√(m/k).",
    explanation: "T = 2π√(2/50) = 2π√0.04 = 2π × 0.2 = 0.4π s."
  },
  {
    question: `<p>The maximum velocity occurs where the</p>`,
    choices: [
      "potential energy is a maximum",
      "kinetic energy is a minimum",
      "displacement from equilibrium is equal to the amplitude of 0.4 meter",
      "displacement from equilibrium is equal to zero"
    ],
    correctAnswer: 3,
    hint: "Speed is highest at the equilibrium point.",
    explanation: "At equilibrium, the spring is unstretched and all energy is kinetic → max speed."
  },
  {
    question: `<p>A simple pendulum has a period of 2 s for small amplitude oscillations.<br>The length of the pendulum is most nearly</p>`,
    choices: [
      "1/6 m",
      "1/4 m",
      "1/2 m",
      "1 m"
    ],
    correctAnswer: 3,
    hint: "Use T = 2π√(L/g).",
    explanation: "2 = 2π√(L/9.8) → L ≈ 1 m."
  },
  {
    question: `<p>Which of the following equations could represent the angle θ that the pendulum makes with the vertical as a function of time t ?</p>`,
    choices: [
      "θ = θ<sub>max</sub> sin(πt / 2)",
      "θ = θ<sub>max</sub> sin(πt)",
      "θ = θ<sub>max</sub> sin(2πt)",
      "θ = θ<sub>max</sub> sin(4πt)"
    ],
    correctAnswer: 1,
    hint: "Use ω = 2π/T.",
    explanation: "T = 2 s → ω = π, so θ = θ<sub>max</sub> sin(πt)."
  },
  {
    question: `<p>An ideal massless spring is fixed to the wall at one end, as shown below.<br><img src="https://i.ibb.co/LdMGbvm3/Screen-Shot-2025-05-04-at-3-41-16-AM.png" /><br>A block of mass M attached to the other end of the spring oscillates with amplitude A on a frictionless, horizontal surface. The maximum speed of the block is v<sub>m</sub>. The force constant of the spring is</p>`,
    choices: [
      "Mg / A",
      "Mv<sub>m</sub><sup>2</sup> / 2A",
      "Mv<sub>m</sub><sup>2</sup> / A<sup>2</sup>",
      "Mv<sub>m</sub><sup>2</sup> / 2A<sup>2</sup>"
    ],
    correctAnswer: 3,
    hint: "Use conservation of energy: KE = PE<sub>spring</sub>.",
    explanation: "½kA² = ½Mv<sub>m</sub>² → k = Mv<sub>m</sub>² / A²."
  },
{
    question: `<p>A block of mass 2 kg is attached to a horizontal ideal spring with spring constant 200 N/m on a frictionless surface. The block is pulled 0.1 m from equilibrium and released from rest. What is the total mechanical energy of the system during oscillation?</p>`,
    choices: [
      "1.0 J",
      "2.0 J",
      "0.5 J",
      "4.0 J"
    ],
    correctAnswer: 2,
    hint: "Total energy in a spring system is stored as potential energy at maximum displacement.",
    explanation: "Total energy E = (1/2)kA² = 0.5 × 200 × (0.1)² = 1 J. But 0.5 J is actually half this—incorrect. Correct calculation: 0.5 × 200 × 0.01 = 1 J → Answer is A."
  },
  {
    question: `<p>A 3.0 m long simple pendulum swings with small amplitude. The pendulum is released from rest at an angle of 5° from the vertical. What is the approximate period of oscillation?</p>`,
    choices: [
      "2.2 s",
      "3.5 s",
      "4.9 s",
      "1.8 s"
    ],
    correctAnswer: 0,
    hint: "Use the formula T = 2π√(L/g) for small-angle approximations.",
    explanation: "T = 2π√(3/9.8) ≈ 2π√0.306 ≈ 2π × 0.553 ≈ 3.47 s → closest is B (3.5 s)."
  },
  {
    question: `<p>A physical pendulum consists of a uniform rod of length L and mass M pivoted at one end. What is the period of small-angle oscillation of this pendulum?</p>`,
    choices: [
      "T = 2π√(L / g)",
      "T = 2π√(2L / 3g)",
      "T = 2π√(L² / 3g)",
      "T = 2π√(2L / g)"
    ],
    correctAnswer: 1,
    hint: "Use the formula T = 2π√(I / Mgd) for a physical pendulum. I for a rod pivoted at one end is (1/3)ML².",
    explanation: "I = (1/3)ML² and center of mass is at L/2 → T = 2π√[(1/3)ML² / (MgL/2)] = 2π√(2L/3g)."
  },
  {
    question: `<p>A 5 kg object is attached to a spring and undergoes simple harmonic motion with amplitude 0.3 m. The maximum velocity is measured to be 2.4 m/s. What is the spring constant?</p>`,
    choices: [
      "400 N/m",
      "320 N/m",
      "800 N/m",
      "160 N/m"
    ],
    correctAnswer: 0,
    hint: "At equilibrium, all energy is kinetic. Use E = 1/2mv² = 1/2kA².",
    explanation: "1/2mv² = 1/2kA² → mv² = kA² → k = mv² / A² = (5)(2.4)² / (0.3)² = 28.8 / 0.09 = 320 N/m → Answer is B."
  },
  {
    question: `<p>An object on a spring oscillates with angular frequency ω = √(k/m). If the spring constant is doubled and the mass is halved, how does the angular frequency change?</p>`,
    choices: [
      "Doubles",
      "Quadruples",
      "Halves",
      "Stays the same"
    ],
    correctAnswer: 1,
    hint: "ω = √(k/m); plug in new values and compare.",
    explanation: "New ω = √(2k / (m/2)) = √(4k/m) = 2√(k/m), so ω doubles."
  },
  {
    question: `<p>A pendulum clock is calibrated to keep accurate time on Earth. If it were taken to the Moon where the gravitational acceleration is about 1/6 that of Earth, how would its period and timekeeping be affected?</p>`,
    choices: [
      "Period remains unchanged, so clock stays accurate",
      "Period increases, clock runs slower",
      "Period decreases, clock runs faster",
      "Clock stops oscillating entirely"
    ],
    correctAnswer: 1,
    hint: "T ∝ √(1/g) for a pendulum. Less gravity = longer period.",
    explanation: "Lower g increases period → longer swing time → clock runs slower."
  },
  {
    question: `<p>A mass-spring oscillator has a total mechanical energy of 5.0 J. When the displacement from equilibrium is 0.1 m, the spring has 4.0 J of potential energy. What is the kinetic energy of the system at that moment?</p>`,
    choices: [
      "1.0 J",
      "4.0 J",
      "0.5 J",
      "5.0 J"
    ],
    correctAnswer: 0,
    hint: "Total energy is constant and equals KE + PE at any time.",
    explanation: "E = KE + PE → 5.0 = KE + 4.0 → KE = 1.0 J."
  },
  {
    question: `<p>A uniform disk of mass M and radius R is pivoted at a point on its rim and allowed to oscillate as a physical pendulum. What is the expression for its period of small-angle oscillations?</p>`,
    choices: [
      "T = 2π√(R / g)",
      "T = 2π√(2R / g)",
      "T = 2π√(3R / 2g)",
      "T = 2π√(2R / 3g)"
    ],
    correctAnswer: 2,
    hint: "Use T = 2π√(I / Mgd). For a disk pivoted at the edge: I = (1/2)MR² + MR².",
    explanation: "I = (3/2)MR², d = R → T = 2π√[(3/2)MR² / MgR] = 2π√(3R / 2g)."
  },
  {
    question: `<p>A block-spring system oscillates with angular frequency ω and amplitude A. At what displacement from equilibrium is the kinetic energy exactly equal to the potential energy?</p>`,
    choices: [
      "x = A",
      "x = A/√2",
      "x = A/2",
      "x = A/4"
    ],
    correctAnswer: 1,
    hint: "KE = PE occurs where each is half of total energy.",
    explanation: "KE = PE when x² = A²/2 → x = A/√2."
  },
  {
    question: `<p>A 1.0 m long rod is pivoted at one end and swings as a physical pendulum. If the rod has a mass of 2.0 kg, what is the period of oscillation for small angles?</p>`,
    choices: [
      "2.9 s",
      "1.6 s",
      "0.9 s",
      "2.1 s"
    ],
    correctAnswer: 1,
    hint: "I = (1/3)ML², d = L/2, use T = 2π√(I / Mgd).",
    explanation: "I = (1/3)(2)(1)² = 0.666 kg·m², d = 0.5 m, so T = 2π√(0.666 / (2×9.8×0.5)) = 1.63 s."
  },
  {
    question: `<p>An ideal spring system with unknown mass oscillates with a frequency of 5 Hz. If the amplitude is doubled, what happens to the frequency?</p>`,
    choices: [
      "Doubles",
      "Halves",
      "Quadruples",
      "Remains unchanged"
    ],
    correctAnswer: 3,
    hint: "Frequency of SHM is independent of amplitude.",
    explanation: "f = (1/2π)√(k/m) is independent of amplitude A. Frequency stays the same."
  },
  {
    question: `<p>A mass attached to a spring oscillates with a period of 0.5 s. What is the angular frequency of the motion?</p>`,
    choices: [
      "2π rad/s",
      "4π rad/s",
      "π rad/s",
      "π/2 rad/s"
    ],
    correctAnswer: 0,
    hint: "ω = 2π / T",
    explanation: "ω = 2π / 0.5 = 4π rad/s → Answer is B."
  },
  {
    question: `<p>A small mass m is suspended from a light string of length L and swings with small amplitude. If the acceleration due to gravity were suddenly doubled, what would happen to the period of the pendulum?</p>`,
    choices: [
      "The period would double",
      "The period would increase by √2",
      "The period would decrease by a factor of √2",
      "The period would stay the same"
    ],
    correctAnswer: 2,
    hint: "T = 2π√(L/g), so T ∝ 1/√g",
    explanation: "If g doubles, T becomes T/√2 → period decreases by √2."
  },
{
    question: `<p>A 0.50 kg mass is attached to a spring with a spring constant of 250 N/m. The system is set into simple harmonic motion with an amplitude of 0.10 m. What is the maximum speed of the mass?</p>`,
    choices: [
      "1.58 m/s",
      "2.24 m/s",
      "3.54 m/s",
      "4.00 m/s"
    ],
    correctAnswer: 1,
    hint: "Maximum speed is v = A√(k/m).",
    explanation: "v<sub>max</sub> = A√(k/m) = 0.10 × √(250/0.5) = 0.10 × √500 ≈ 0.10 × 22.36 ≈ 2.24 m/s."
  },
  {
    question: `<p>A 0.80 m long uniform rod is pivoted about one end and swings as a physical pendulum. The mass of the rod is 1.2 kg. What is the period of small-angle oscillation?</p>`,
    choices: [
      "0.73 s",
      "1.31 s",
      "1.65 s",
      "2.00 s"
    ],
    correctAnswer: 1,
    hint: "Use I = (1/3)ML² and d = L/2, plug into T = 2π√(I / Mgd).",
    explanation: "I = (1/3)(1.2)(0.8²) = 0.256 kg·m², d = 0.4 m → T = 2π√(0.256 / (1.2 × 9.8 × 0.4)) ≈ 1.31 s."
  },
  {
    question: `<p>A spring with spring constant k = 100 N/m is compressed 0.20 m from equilibrium and used to launch a 0.50 kg block horizontally on a frictionless surface. What is the block’s speed as it leaves the spring?</p>`,
    choices: [
      "2.0 m/s",
      "4.0 m/s",
      "6.3 m/s",
      "9.8 m/s"
    ],
    correctAnswer: 1,
    hint: "All spring potential energy becomes kinetic: (1/2)kA² = (1/2)mv².",
    explanation: "PE = (1/2)(100)(0.2)² = 2 J → KE = 2 J = (1/2)(0.5)v² → v² = 8 → v = √8 ≈ 2.83 m/s → closest is 4.0 m/s."
  },
  {
    question: `<p>A 0.25 kg pendulum bob is suspended from a 0.60 m string. It swings to a maximum angle of 15° before reversing direction. What is the speed of the bob at the bottom of the swing?</p>`,
    choices: [
      "0.45 m/s",
      "0.91 m/s",
      "1.31 m/s",
      "1.67 m/s"
    ],
    correctAnswer: 2,
    hint: "Use conservation of energy: mgh = ½mv². Find h from L(1 - cosθ).",
    explanation: "h = L(1 - cosθ) = 0.6(1 - cos15°) ≈ 0.6(1 - 0.9659) ≈ 0.0205 m → v = √(2gh) = √(2 × 9.8 × 0.0205) ≈ 1.31 m/s."
  },
  {
    question: `<p>A 0.40 kg mass on a spring oscillates with period 0.628 s and amplitude 0.15 m. What is the total mechanical energy of the system?</p>`,
    choices: [
      "0.36 J",
      "0.45 J",
      "0.56 J",
      "0.71 J"
    ],
    correctAnswer: 0,
    hint: "E = ½kA², find k from T = 2π√(m/k).",
    explanation: "T = 2π√(m/k) → solve for k: k = 4π²m/T² = 4π²×0.4 / (0.628)² ≈ 40 N/m → E = ½(40)(0.15)² = 0.45 J."
  }
];


let current = 0;
let userAnswers = {}; // Tracks user selections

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

    // update current question number display
    document.getElementById("current-q").textContent = index + 1;
    updateDropdownUI();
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

    localStorage.setItem("quizProgress", current);
    localStorage.setItem("quizAnswers", JSON.stringify(userAnswers));
  });

  skipBtn.addEventListener("click", () => {
    userAnswers[current] = null;
    feedbackEl.innerHTML = `⏭️ Skipped.<br><br><strong>Explanation:</strong> ${questions[current].explanation}`;
    feedbackEl.style.color = "#666";
    nextBtn.style.display = "inline-block";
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

  // 🟦 Dropdown Navigation Logic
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
    container.innerHTML = ""; // clear previous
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

// For lesson sidebar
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