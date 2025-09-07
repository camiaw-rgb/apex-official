const questions = [
  {
    question: `<p>A rod of negligible mass is pivoted at a point that is off-center, so that length l<sub>1</sub> is different from length l<sub>2</sub>. The figures above show two cases in which masses are suspended from the ends of the rod. In each case the unknown mass m is balanced by a known mass, M<sub>1</sub> or M<sub>2</sub>, so that the rod remains horizontal. What is the value of m in terms of the known masses?</p><img src="https://i.ibb.co/7djXXbzg/Screen-Shot-2025-05-03-at-9-29-36-PM.png" alt="Question 4 Diagram">`,
    choices: [
      "M<sub>1</sub> + M<sub>2</sub>",
      "½(M<sub>1</sub> + M<sub>2</sub>)",
      "M<sub>1</sub>M<sub>2</sub>",
      "√M<sub>1</sub>M<sub>2</sub>"
    ],
    correctAnswer: 3,
    hint: "This is a torque balance problem. Consider the distances from the pivot and the fact that the rod must remain horizontal.",
    explanation: "To maintain equilibrium, the torque produced by m on one side must equal the torque produced by either M<sub>1</sub> or M<sub>2</sub> on the other side. Solving the system using torque equations gives m = √(M<sub>1</sub>M<sub>2</sub>), which balances the moments."
  },
  {
    question: `<p>A system of two wheels fixed to each other is free to rotate about a frictionless axis through the common center of the wheels and perpendicular to the page. Four forces are exerted tangentially to the rims of the wheels, as shown above. The magnitude of the net torque on the system about the axis is</p><img src="https://i.ibb.co/sh6yTrT/Screen-Shot-2025-05-03-at-9-30-11-PM.png" alt="Question 5 Diagram">`,
    choices: [
      "zero",
      "FR",
      "2FR",
      "5FR"
    ],
    correctAnswer: 2,
    hint: "Add the torques from all the forces, remembering to consider both direction and radius from the axis.",
    explanation: "Each force creates a torque equal to the force times the radius at which it acts. Summing clockwise and counterclockwise torques while keeping directionality in mind gives a net torque of 2FR."
  },
  {
    question: `<p>For the wheel-and-axle system shown above, which of the following expresses the condition required for the system to be in static equilibrium?</p><img src="https://i.ibb.co/zHTzm26n/Screen-Shot-2025-05-03-at-9-35-38-PM.png" alt="Question 6 Diagram">`,
    choices: [
      "m<sub>1</sub> = m<sub>2</sub>",
      "am<sub>1</sub> = bm<sub>2</sub>",
      "am<sub>2</sub> = bm<sub>1</sub>",
      "a<sup>2</sup>m<sub>1</sub> = b<sup>2</sup>m<sub>2</sub>"
    ],
    correctAnswer: 2,
    hint: "In equilibrium, the clockwise torque must equal the counterclockwise torque.",
    explanation: "Torque is calculated as force times radius. For equilibrium: m<sub>1</sub>a = m<sub>2</sub>b, which rearranges to am<sub>2</sub> = bm<sub>1</sub>."
  },
{
    question: `<p>A cylinder rotates with constant angular acceleration about a fixed axis. The cylinder’s moment of inertia about the axis is 4 kg·m². At time t = 0 the cylinder is at rest. At time t = 2 seconds its angular velocity is 1 radian per second.</p><p>What is the angular acceleration of the cylinder between t = 0 and t = 2 seconds?</p>`,
    choices: [
      "0.5 radian/s²",
      "1 radian/s²",
      "2 radian/s²",
      "4 radian/s²"
    ],
    correctAnswer: 0,
    hint: "Use the definition of angular acceleration, considering change in angular velocity over time.",
    explanation: "Angular acceleration α = Δω / Δt = (1 rad/s - 0 rad/s) / 2 s = 0.5 rad/s²."
  },
  {
    question: `<p>What is the kinetic energy of the cylinder at time t = 2 seconds?</p>`,
    choices: [
      "1 J",
      "2 J",
      "3 J",
      "4 J"
    ],
    correctAnswer: 1,
    hint: "Use the formula for rotational kinetic energy: (1/2)Iω².",
    explanation: "K.E. = ½ * I * ω² = ½ * 4 * (1)² = 2 J."
  },
  {
    question: `<p>A particle is moving in a circle of radius 2 meters according to the relation θ = 3t² + 2t, where θ is measured in radians and t in seconds. The speed of the particle at t = 4 seconds is</p>`,
    choices: [
      "13 m/s",
      "16 m/s",
      "26 m/s",
      "52 m/s"
    ],
    correctAnswer: 3,
    hint: "Differentiate the angular position to get angular velocity and use v = rω.",
    explanation: "θ = 3t² + 2t → ω = dθ/dt = 6t + 2. At t = 4 s, ω = 6×4 + 2 = 26 rad/s. v = rω = 2 × 26 = 52 m/s."
  },
  {
    question: `<p>A uniform stick has length L. The moment of inertia about the center of the stick is I<sub>0</sub>. A particle of mass M is attached to one end of the stick. The moment of inertia of the combined system about the center of the stick is</p>`,
    choices: [
      "I<sub>0</sub> + ¼ML²",
      "I<sub>0</sub> + ½ML²",
      "I<sub>0</sub> + ¾ML²",
      "I<sub>0</sub> + ML²"
    ],
    correctAnswer: 0,
    hint: "Apply the parallel axis theorem to the particle mass at the end of the stick.",
    explanation: "Moment of inertia = I<sub>0</sub> + M(L/2)² = I<sub>0</sub> + (1/4)ML²."
  },
  {
    question: `<p>A light rigid rod with masses attached to its ends is pivoted about a horizontal axis as shown above. When released from rest in a horizontal orientation, the rod begins to rotate with an angular acceleration of magnitude</p><img src="https://i.ibb.co/dJ1XtF8y/Screen-Shot-2025-05-03-at-9-38-11-PM.png" alt="Question 5 Diagram">`,
    choices: [
      "g / 7L",
      "g / 5L",
      "g / 4L",
      "5g / 7L"
    ],
    correctAnswer: 0,
    hint: "Find torques about the pivot point using τ = mgr for each mass and set τ = Iα.",
    explanation: "Net torque = 3M<sub>0</sub>gL - M<sub>0</sub>g(2L) = M<sub>0</sub>gL. I = 10M<sub>0</sub>L², so α = τ/I = g / 7L."
  },
  {
    question: `<p>It will be most difficult for the ant to adhere to the wheel as it revolves past which of the four points?</p><img src="https://i.ibb.co/1fDqbT56/Screen-Shot-2025-05-03-at-10-13-06-PM.png" alt="Question 7 Diagram">`,
    choices: [
      "I",
      "II",
      "III",
      "IV"
    ],
    correctAnswer: 2,
    hint: "Centrifugal effects are strongest where radial direction is outward against gravity.",
    explanation: "Point III is where the ant is at the bottom, requiring maximum adhesion due to combined centripetal and gravitational forces."
  },
  {
    question: `<p>What is the magnitude of the minimum adhesion force necessary for the ant to stay on the flywheel at point III?</p>`,
    choices: [
      "mg",
      "mω²r",
      "mω²r + mg",
      "mω²r - mg"
    ],
    correctAnswer: 2,
    hint: "Total force must overcome both the weight and required centripetal force.",
    explanation: "The minimum adhesion force is mω²r + mg since both centripetal and gravitational forces act on the ant."
  },
  {
    question: `<p>Two blocks are joined by a light string that passes over the pulley shown above, which has radius R and moment of inertia I about its center. T<sub>1</sub> and T<sub>2</sub> are the tensions in the string on either side of the pulley and α is the angular acceleration of the pulley. Which of the following equations best describes the pulley’s rotational motion during the time the blocks accelerate?</p><img src="https://i.ibb.co/DDY1d11q/Screen-Shot-2025-05-03-at-10-17-27-PM.png" alt="Question 13 Diagram">`,
    choices: [
      "m<sub>2</sub>gR = Iα",
      "(T<sub>1</sub> + T<sub>2</sub>)R = Iα",
      "T<sub>2</sub>R = Iα",
      "(T<sub>2</sub> - T<sub>1</sub>)R = Iα"
    ],
    correctAnswer: 3,
    hint: "Net torque = Iα and torque = T<sub>2</sub>R - T<sub>1</sub>R.",
    explanation: "Torque about pulley = (T<sub>2</sub> - T<sub>1</sub>)R = Iα."
  },
  {
    question: `<p>A solid cylinder of mass m and radius R has a string wound around it. A person holding the string pulls it vertically upward, as shown above, such that the cylinder is suspended in midair for a brief time interval Δt and its center of mass does not move. The tension in the string is T, and the rotational inertia of the cylinder about its axis is ½MR²</p><img src="https://i.ibb.co/1YZy2W4G/Screen-Shot-2025-05-03-at-10-18-15-PM.png" alt="Question 15 Diagram">`,
    choices: [
      "T",
      "mg",
      "T - mgR",
      "mgR - T"
    ],
    correctAnswer: 3,
    hint: "Net torque equals change in angular momentum, which depends on tension and radius.",
    explanation: "Since the center of mass doesn't move, net force must be zero. But torque must still produce angular acceleration, hence mgR - T = Iα."
  },
  {
    question: `<p>The linear acceleration of the person's hand during the time interval Δt is</p>`,
    choices: [
      "(T - mg)/m",
      "2g",
      "g/2",
      "T/m"
    ],
    correctAnswer: 1,
    hint: "Use Newton's second law considering the tension and gravity.",
    explanation: "If the center of mass doesn't move, all of the force goes into angular acceleration. Resulting acceleration is 2g."
  },
  {
    question: `<p>A block of mass m is placed against the inner wall of a hollow cylinder of radius R that rotates about a vertical axis with a constant angular velocity ω, as shown above. In order for friction to prevent the mass from sliding down the wall, the coefficient of static friction μ between the mass and the wall must satisfy which of the following inequalities?</p><img src="https://i.ibb.co/hR6xrznk/Screen-Shot-2025-05-03-at-10-19-08-PM.png" alt="Question 17 Diagram">`,
    choices: [
      "μ ≥ mg",
      "μ ≥ g / ω²R",
      "μ ≥ ω²R / g",
      "μ ≤ g / ω²R"
    ],
    correctAnswer: 1,
    hint: "Centripetal force provided by normal force must be enough for friction to balance weight.",
    explanation: "Normal force = mω²R, so friction = μmω²R ≥ mg ⇒ μ ≥ g / ω²R."
  },
 {
    question: `<p>A bowling ball of mass M and radius R, whose moment of inertia about its center is (2/5)MR², rolls without slipping along a level surface at speed v. The maximum vertical height to which it can roll if it ascends an incline is</p>`,
    choices: [
      "v² / 5g",
      "2v² / 5g",
      "v² / 2g",
      "7v² / 10g"
    ],
    correctAnswer: 3,
    hint: "Use conservation of energy, including both translational and rotational kinetic energy.",
    explanation: "Total initial energy is translational + rotational: (1/2)Mv² + (1/2)(2/5)Mv² = (7/10)Mv². Setting this equal to Mgh gives h = (7/10)v²/g."
  },
  {
    question: `<p>A wheel of mass M and radius R rolls on a level surface without slipping. If the angular velocity of the wheel is ω, what is its linear momentum?</p>`,
    choices: [
      "MωR",
      "Mω²R",
      "MωR²",
      "Mω²R²/2"
    ],
    correctAnswer: 0,
    hint: "Linear momentum is based on translational speed of the center of mass.",
    explanation: "If the wheel rolls without slipping, v = ωR. Linear momentum = Mv = MωR."
  },
  {
    question: `<p>A sphere of mass M, radius r, and rotational inertia I is released from rest at the top of an inclined plane of height h as shown above.</p><p>If the plane is frictionless, what is the speed v<sub>cm</sub> of the center of mass of the sphere at the bottom of the incline?</p><img src="https://i.ibb.co/jvM3yh4J/Screen-Shot-2025-05-03-at-10-20-22-PM.png" alt="Question 3 Diagram">`,
    choices: [
      "√2gh",
      "2Mgh / I",
      "2Mghr² / I",
      "√(2Mghr² / I)"
    ],
    correctAnswer: 0,
    hint: "If there is no friction, the sphere does not rotate, so only translational energy is considered.",
    explanation: "Without rotation, all gravitational potential converts to translational kinetic energy: Mgh = ½Mv² → v = √2gh."
  },
  {
    question: `<p>If the plane has friction so that the sphere rolls without slipping, what is the speed v<sub>cm</sub> of the center of mass at the bottom of the incline?</p>`,
    choices: [
      "√2gh",
      "2Mgh / I",
      "2Mghr² / I",
      "√(2Mghr² / (I + Mr²))"
    ],
    correctAnswer: 3,
    hint: "Now the total energy includes both translational and rotational kinetic energy.",
    explanation: "Gravitational potential converts to both forms: Mgh = ½Mv² + ½Iv²/r². Solving gives v² = 2Mghr² / (I + Mr²)."
  },
  {
    question: `<p>A wheel of 0.5 m radius rolls without slipping on a horizontal surface. The axle of the wheel advances at constant velocity, moving a distance of 20 m in 5 s. The angular speed of the wheel about its point of contact on the surface is</p>`,
    choices: [
      "2 radians·s⁻¹",
      "4 radians·s⁻¹",
      "8 radians·s⁻¹",
      "16 radians·s⁻¹"
    ],
    correctAnswer: 2,
    hint: "Use the relationship between linear and angular velocity: v = ωr.",
    explanation: "Linear speed = 20/5 = 4 m/s, so ω = v/r = 4 / 0.5 = 8 rad/s."
  },
  {
    question: `<p>A car travels forward with constant velocity. It goes over a small stone, which gets stuck in the groove of a tire. The initial acceleration of the stone, as it leaves the surface of the road, is</p>`,
    choices: [
      "vertically upward",
      "horizontally forward",
      "horizontally backward",
      "zero"
    ],
    correctAnswer: 0,
    hint: "Right as the stone leaves the ground, the point of contact is at the bottom of the wheel.",
    explanation: "The point of contact on a rolling wheel is instantaneously at rest with respect to the ground. When it detaches, the stone's initial velocity is directed upward from that point."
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