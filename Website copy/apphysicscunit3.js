const questions = [
{
    question: `<p>A person pushes a box across a horizontal surface at a constant speed of 0.5 meter per second. The box has a mass of 40 kilograms, and the coefficient of sliding friction is 0.25. The power supplied to the box by the person is</p>`,
    choices: ["0.2 W", "5 W", "50 W", "100 W"],
    correctAnswer: 2,
    hint: "Friction force times velocity gives power.",
    explanation: "Friction force = μmg = 0.25 × 40 × 9.8 = 98 N. Power = 98 × 0.5 = 49 W ≈ 50 W."
  },
  {
    question: `<p>If a particle moves in such a way that its position x is described as a function of time t by x = t^(3/2), then its kinetic energy is proportional to</p>`,
    choices: ["t²", "t^(3/2)", "t", "t^(1/2)"],
    correctAnswer: 2,
    hint: "Kinetic energy is proportional to the square of the velocity.",
    explanation: "x = t^(3/2) → v = dx/dt = (3/2)t^(1/2), so KE ∝ v² ∝ t."
  },
  {
    question: `<p>From the top of a 70-meter-high building, a 1-kilogram ball is thrown directly downward with an initial speed of 10 meters per second. If the ball reaches the ground with a speed of 30 meters per second, the energy lost to friction is most nearly</p>`,
    choices: ["0 J", "100 J", "300 J", "400 J"],
    correctAnswer: 2,
    hint: "Compare total mechanical energy at the start and at the end.",
    explanation: "Initial PE = 1×9.8×70 = 686 J; Initial KE = 50 J; Final KE = 450 J. Total energy lost = 736 - 450 = 286 ≈ 300 J."
  },
  {
    question: `<p>A pendulum consists of a ball of mass m suspended at the end of a massless cord of length L as shown above. The pendulum is drawn aside through an angle of 60° with the vertical and released. At the low point of its swing, the speed of the pendulum ball is</p><img src="https://i.ibb.co/JjF3q4GK/Screen-Shot-2025-05-03-at-3-53-35-AM.png">`,
    choices: ["√gL", "√2gL", "gL/2", "gL"],
    correctAnswer: 0,
    hint: "Convert potential energy to kinetic energy at the bottom.",
    explanation: "Height dropped = L(1 - cos60°) = L/2, so PE = mgL/2 = KE = ½mv² → v = √(gL)."
  },
  {
    question: `<p>A rock is lifted for a certain time by a force F that is greater in magnitude than the rock's weight W. The change in kinetic energy of the rock during this time is equal to the</p>`,
    choices: ["work done by the net force (F - W)", "work done by F alone", "work done by W alone", "difference in the momentum of the rock before and after this time"],
    correctAnswer: 0,
    hint: "Apply the work-energy theorem.",
    explanation: "Change in KE = net work = (F - W) × d."
  },
  {
    question: `<p>A 10-kilogram body is constrained to move along the x-axis. The potential energy U of the body in joules is given as a function of its position x in meters by U(x) = 6x² - 4x + 3. The force on the particle at x = 3 meters is</p>`,
    choices: ["32 N in +x direction", "32 N in -x direction", "45 N in +x direction", "45 N in -x direction"],
    correctAnswer: 1,
    hint: "Force is the negative derivative of potential energy with respect to position.",
    explanation: "F = -dU/dx = -(12x - 4). At x = 3, F = -32 N, so 32 N in -x direction."
  },
  {
    question: `<p>A ball is thrown upward. At a height of 10 meters above the ground, the ball has a potential energy of 50 joules (with the potential energy equal to zero at ground level) and is moving upward with a kinetic energy of 50 joules. Air friction is negligible. The maximum height reached by the ball is most nearly</p>`,
    choices: ["10 m", "20 m", "30 m", "40 m"],
    correctAnswer: 1,
    hint: "Total energy remains constant during projectile motion.",
    explanation: "Total energy = 100 J, so at top: PE = 100 → h = 100/9.8 ≈ 10.2 m. Since it's already at 10 m, max height = 20 m."
  },
  {
    question: `<p>During a certain time interval, a constant force delivers an average power of 4 watts to an object. If the object has an average speed of 2 meters per second and the force acts in the direction of motion of the object, the magnitude of the force is</p>`,
    choices: ["16 N", "8 N", "4 N", "2 N"],
    correctAnswer: 3,
    hint: "Power = Force × Speed when directions align.",
    explanation: "P = Fv → F = 4 / 2 = 2 N."
  },
{
    question: `<p>A weight lifter lifts a mass m at constant speed to a height h in time t. How much work is done by the weight lifter?</p>`,
    choices: ["mg", "mh", "mgh", "mght"],
    correctAnswer: 2,
    hint: "Work is the product of force and distance.",
    explanation: "Since motion is at constant speed, work = weight × height = mgh."
  },
  {
    question: `<p>A conservative force has the potential energy function U(x), shown by the graph above. A particle moving in one dimension under the influence of this force has kinetic energy 1.0 joule when it is at position x1. Which of the following is a correct statement about the motion of the particle?</p><img src="https://i.ibb.co/yBRvjwry/Screen-Shot-2025-05-03-at-3-53-49-AM.png">`,
    choices: [
      "It oscillates with maximum position x2 and minimum position x0.",
      "It moves to the right of x3 and does not return.",
      "It moves to the left of x0 and does not return.",
      "It comes to rest at either x0 or x2."
    ],
    correctAnswer: 4 - 1, // Option E originally
    hint: "The particle cannot move into regions where its total energy would be less than the potential energy.",
    explanation: "At x1, KE = 1.0 J. The particle can only move in regions where total energy ≥ potential energy. It cannot reach x0 or x2 because U > 1 J at those points."
  },
  {
    question: `<p>When an object is moved from rest at point A to rest at point B in a gravitational field, the net work done by the field depends on the mass of the object and</p>`,
    choices: [
      "the positions of A and B only",
      "the path taken between A and B only",
      "both the positions of A and B and the path taken between them",
      "the velocity of the object as it moves between A and B"
    ],
    correctAnswer: 0,
    hint: "Work done by conservative forces depends only on initial and final positions.",
    explanation: "Gravity is a conservative force, so the work done only depends on the vertical displacement, which relates to the positions A and B."
  },
  {
    question: `<p>A force F is exerted by a broom handle on the head of the broom, which has a mass m. The handle is at an angle θ to the horizontal, as shown above. The work done by the force on the head of the broom as it moves a distance d across a horizontal floor is</p><img src="https://i.ibb.co/Q3tRT1nc/Screen-Shot-2025-05-03-at-3-54-04-AM.png">`,
    choices: ["Fd sinθ", "Fd cosθ", "Fm cosθ", "Fm tanθ"],
    correctAnswer: 1,
    hint: "Only the component of force in the direction of motion contributes to work.",
    explanation: "The horizontal component of force = F cosθ. Work = F cosθ × d = Fd cosθ."
  },
  {
    question: `<p>A spring has a force constant of 100 N/m and an unstretched length of 0.07 m. One end is attached to a post that is free to rotate in the center of a smooth table, as shown in the top view above. The other end is attached to a 1 kg disc moving in uniform circular motion on the table, which stretches the spring by 0.03 m. Friction is negligible. What is the work done on the disc by the spring during one full circle?</p><img src="https://i.ibb.co/qY4YWXZp/Screen-Shot-2025-05-03-at-3-54-17-AM.png">`,
    choices: ["0 J", "94 J", "186 J", "314 J"],
    correctAnswer: 0,
    hint: "Work done over a full circular motion by a conservative force with no net displacement is zero.",
    explanation: "The spring force is conservative and always acts radially inward. Since the displacement over one full circle is zero, net work = 0."
  },
  {
    question: `<p>If the particle is released from rest at position r0, its speed at position 2r0 is most nearly</p><img src="https://i.ibb.co/6Ry4g39p/Screen-Shot-2025-05-03-at-3-54-36-AM.png">`,
    choices: ["√(8U0/m)", "√(6U0/m)", "√(4U0/m)", "√(2U0/m)"],
    correctAnswer: 2,
    hint: "Use conservation of energy: KE = initial PE - final PE.",
    explanation: "Initial PE = 3U0, final PE = U0, so KE = 3U0 - U0 = 2U0. KE = ½mv² → v = √(4U0/m)."
  },
  {
    question: `<p>If the potential energy function is given by U(r) = br^(-3/2) + c, where b and c are constants, which of the following is an expression for the force on the particle?</p>`,
    choices: [
      "3b/2 r^(-5/2)",
      "3b/2 r^(-1/2)",
      "3/r^(1/2)",
      "2br^(-1/2) + cr"
    ],
    correctAnswer: 0,
    hint: "Force is the negative derivative of potential energy.",
    explanation: "F = -dU/dr = -d/dr [br^(-3/2)] = (3b/2)r^(-5/2)."
  },
  {
    question: `<p>A frictionless pendulum of length 3 m swings with an amplitude of 10°. At its maximum displacement, the potential energy of the pendulum is 10 J. What is the kinetic energy of the pendulum when its potential energy is 5 J?</p>`,
    choices: ["3.3 J", "5 J", "6.7 J", "10 J"],
    correctAnswer: 1,
    hint: "Use total mechanical energy conservation: KE + PE = constant.",
    explanation: "Total energy = 10 J. At that moment, PE = 5 J → KE = 10 - 5 = 5 J."
  },
  {
    question: `<p>A descending elevator of mass 1,000 kg is uniformly decelerated to rest over a distance of 8 m by a cable in which the tension is 11,000 N. The speed vi of the elevator at the beginning of the 8 m descent is most nearly</p><img src="https://i.ibb.co/chv4nqzq/Screen-Shot-2025-05-03-at-3-54-49-AM.png">`,
    choices: ["4 m/s", "10 m/s", "13 m/s", "16 m/s"],
    correctAnswer: 0,
    hint: "Use work-energy theorem: net work = change in kinetic energy.",
    explanation: "Net force = T - mg = 11,000 - 9800 = 1,200 N. Work = 1,200 × 8 = 9,600 J = ½mv² → v² = 19.2 → v ≈ 4.4 m/s."
  },
{
    question: `<p>To stretch a certain nonlinear spring by an amount x requires a force F given by F = 40x - 6x², where F is in newtons and x is in meters. What is the change in potential energy when the spring is stretched 2 meters from its equilibrium position?</p>`,
    choices: ["16 J", "28 J", "56 J", "64 J"],
    correctAnswer: 3,
    hint: "Potential energy is the integral of force over distance.",
    explanation: "U = ∫ F dx from 0 to 2 = ∫ (40x - 6x²) dx = [20x² - 2x³] from 0 to 2 = (80 - 16) = 64 J."
  },
  {
    question: `<p>When a block slides a certain distance down an incline, the work done by gravity is 300 J. What is the work done by gravity if this block slides the same distance up the incline?</p>`,
    choices: ["300 J", "Zero", "-300 J", "It cannot be determined without knowing the distance the block slides"],
    correctAnswer: 2,
    hint: "Gravity does negative work when moving opposite the direction of force.",
    explanation: "Downhill: gravity does +300 J. Uphill: displacement is opposite force, so work = -300 J."
  },
  {
    question: `<p>A student holds one end of a string in a fixed position. A ball of mass 0.2 kg attached to the other end of the string moves in a horizontal circle of radius 0.5 m with a constant speed of 5 m/s. How much work is done on the ball by the string during each revolution?</p>`,
    choices: ["0 J", "0.5 J", "1.0 J", "2π J"],
    correctAnswer: 0,
    hint: "Work is force times displacement in the direction of the force.",
    explanation: "Tension is always perpendicular to displacement (circular path), so no work is done by the string."
  },
  {
    question: `<p>For a particular nonlinear spring, the relationship between the magnitude of the applied force F and the resultant displacement x from equilibrium is given by the equation F = kx². What is the amount of work done by stretching the spring a distance x0?</p>`,
    choices: ["kx0³", "½kx0²", "½kx0³", "1/3kx0²"],
    correctAnswer: 4 - 1, // (E) 1/3kx0³
    hint: "Work is the integral of F with respect to x.",
    explanation: "U = ∫ kx² dx = (1/3)kx³ from 0 to x0 → (1/3)kx0³."
  },
  {
    question: `<p>A 1000 W electric motor lifts a 100 kg safe at constant velocity. The vertical distance through which the motor can raise the safe in 10 s is most nearly</p>`,
    choices: ["1 m", "3 m", "10 m", "32 m"],
    correctAnswer: 2,
    hint: "Power = work/time. Work = mgh.",
    explanation: "P = mgh/t → h = Pt/mg = (1000×10)/(100×9.8) ≈ 10.2 m."
  },
  {
    question: `<p>All of the following are units of power EXCEPT</p>`,
    choices: ["watts", "joules per second", "electron volts per second", "kilogram meters per second"],
    correctAnswer: 3,
    hint: "Power is a rate of doing work or transferring energy.",
    explanation: "Power = energy/time → watts, J/s, eV/s are valid. kg·m/s is momentum, not power."
  },
  {
    question: `<p>A disc of mass m slides with negligible friction along a flat surface with a velocity v. The disc strikes a wall head-on and bounces back in the opposite direction with a kinetic energy one-fourth of its initial kinetic energy. What is the final velocity of the disc?</p>`,
    choices: ["v/4", "v/2", "-v", "-v/2"],
    correctAnswer: 3,
    hint: "Use KE = ½mv² to find v after energy drops to ¼.",
    explanation: "Final KE = ¼ initial → (1/2)mv²_f = (1/4)(1/2)mv² → v_f = v/2, and it bounces back, so direction is negative → -v/2."
  },
  {
    question: `<p>A 2000 kg car, initially at rest, is accelerated along a horizontal roadway at 3 m/s². What is the average power required to bring the car to a final speed of 20 m/s?</p>`,
    choices: ["6 × 10³ W", "2 × 10⁴ W", "3 × 10⁴ W", "4 × 10⁴ W"],
    correctAnswer: 4 - 1, // (E) 6 × 10⁴ W
    hint: "Use work = change in kinetic energy. Then power = work/time. Use v = at to find time.",
    explanation: "KE = 0.5×2000×(20²) = 400,000 J. Time = 20/3 ≈ 6.67 s → Power = 400,000 / 6.67 ≈ 60,000 W."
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