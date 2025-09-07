const questions = [
  {
    question: `<p>An ice skater is spinning about a vertical axis with arms fully extended. If the arms are pulled in closer to the body, in which of the following ways are the angular momentum and kinetic energy of the skater affected?</p>`,
    choices: [
      "Increases; Increases",
      "Increases; Remains Constant",
      "Remains Constant; Increases",
      "Decreases; Remains Constant"
    ],
    correctAnswer: 2,
    hint: "Angular momentum is conserved in the absence of external torques.",
    explanation: "Angular momentum remains constant (L = Iω), but as moment of inertia decreases, ω increases, and kinetic energy increases."
  },
  {
    question: `<p>A cylinder rotates with constant angular acceleration about a fixed axis. The cylinder’s moment of inertia about the axis is 4 kg·m². At time t = 0 the cylinder is at rest. At time t = 2 seconds its angular velocity is 1 radian per second. What is the angular momentum of the cylinder at time t = 2 seconds?</p>`,
    choices: [
      "1 kg·m²/s",
      "2 kg·m²/s",
      "3 kg·m²/s",
      "4 kg·m²/s"
    ],
    correctAnswer: 3,
    hint: "Angular momentum is Iω for a rigid rotating body.",
    explanation: "L = Iω = 4 × 1 = 4 kg·m²/s."
  },
  {
    question: `<p>A figure skater is spinning on frictionless ice with her arms fully extended horizontally. She then drops her arms to her sides. Which of the following correctly describes her rotational kinetic energy and angular momentum as her arms fall?</p>`,
    choices: [
      "Remains constant; Remains constant",
      "Decreases; Increases",
      "Decreases; Decreases",
      "Increases; Remains constant"
    ],
    correctAnswer: 3,
    hint: "Think about conservation of angular momentum when moment of inertia changes.",
    explanation: "Angular momentum remains constant. Moment of inertia decreases, so angular velocity increases, leading to an increase in rotational kinetic energy."
  },
  {
    question: `<p>A particle of mass m moves with a constant speed v along the dashed line y = a. When the x-coordinate of the particle is x<sub>0</sub>, the magnitude of the angular momentum of the particle with respect to the origin of the system is</p><img src="https://i.ibb.co/zHVnmy58/Screen-Shot-2025-05-04-at-3-04-58-AM.png" alt="Diagram for Question 4">`,
    choices: [
      "zero",
      "mva",
      "mvx<sub>0</sub>",
      "mv√(x<sub>0</sub>² + a²)"
    ],
    correctAnswer: 1,
    hint: "Use L = r × p and consider the perpendicular distance to the velocity vector.",
    explanation: "Angular momentum = mvr<sub>⊥</sub>. Perpendicular distance from origin is 'a', so L = mva."
  },
  {
    question: `<p>The rigid body shown in the diagram above consists of a vertical support post and two horizontal crossbars with spheres attached. The masses of the spheres and the lengths of the crossbars are indicated in the diagram. The body rotates about a vertical axis along the support post with constant angular speed ω. If the masses of the support post and the crossbars are negligible, what is the ratio of the angular momentum of the two upper spheres to that of the two lower spheres?</p><img src="https://i.ibb.co/YTjyHdfP/Screen-Shot-2025-05-04-at-3-05-11-AM.png" alt="Diagram for Question 5">`,
    choices: [
      "2/1",
      "1/1",
      "1/2",
      "1/4"
    ],
    correctAnswer: 3,
    hint: "Use L = Iω and I = mr² for point masses.",
    explanation: "Top spheres: L<sub>top</sub> = 2mωl². Bottom spheres: L<sub>bottom</sub> = 2(2m)ω(2l)² = 16mωl². Ratio = (2mωl²)/(16mωl²) = 1/8."
  },
  {
    question: `<p>A long board is free to slide on a sheet of frictionless ice. As shown in the top view above, a skater skates to the board and hops onto one end, causing the board to slide and rotate. In this situation, which of the following occurs?</p><img src="https://i.ibb.co/kgWC6bVr/Screen-Shot-2025-05-04-at-3-05-58-AM.png" alt="Top View of Board and Skater">`,
    choices: [
      "Linear momentum is converted to angular momentum.",
      "Kinetic energy is converted to angular momentum.",
      "Rotational kinetic energy is conserved.",
      "Linear momentum and angular momentum are both conserved."
    ],
    correctAnswer: 3,
    hint: "No external forces or torques are acting on the system.",
    explanation: "In the absence of external forces and torques, both linear and angular momentum are conserved in the system."
  },
  {
    question: `<p>A disk sliding on a horizontal surface that has negligible friction collides with a rod that is free to move and rotate on the surface, as shown in the top view above. Which of the following quantities must be the same for the disk-rod system before and after the collision?</p><p>I. Linear momentum<br>II. Angular momentum<br>III. Kinetic energy</p><img src="https://i.ibb.co/JjvNjW6n/Screen-Shot-2025-05-04-at-3-06-13-AM.png" alt="Top View of Disk and Rod">`,
    choices: [
      "I only",
      "II only",
      "I and II only",
      "II and III only"
    ],
    correctAnswer: 2,
    hint: "No external forces or torques, but energy may be lost.",
    explanation: "Linear and angular momentum are conserved, but some kinetic energy may be converted to heat or deformation in an inelastic collision."
  },
  {
    question: `<p>A figure skater goes into a spin with arms fully extended. Which of the following describes the changes in the rotational kinetic energy and angular momentum of the skater as the skater's arms are brought toward the body?</p>`,
    choices: [
      "Remains the same; Increases",
      "Remains the same; Remains the same",
      "Increases; Remains the same",
      "Decreases; Increases"
    ],
    correctAnswer: 2,
    hint: "Rotational kinetic energy depends on ω²; angular momentum depends on Iω.",
    explanation: "Angular momentum remains constant. Decreasing I increases ω, so kinetic energy (½Iω²) increases."
  },
 {
    question: `<p>A carousel—a horizontal rotating platform—of radius r is initially at rest, and then begins to accelerate constantly until it has reached an angular velocity ω after 2 complete revolutions. What is the angular acceleration of the carousel during this time?</p>`,
    choices: [
      "ω² / 8π",
      "ω² / 4π",
      "ω / 4π",
      "ω² / 4πr"
    ],
    correctAnswer: 0,
    hint: "Use the rotational kinematic formula: ω² = 2αθ, where θ is in radians.",
    explanation: "2 revolutions = 4π radians. α = ω² / (2θ) = ω² / (8π)."
  },
  {
    question: `<p>A horizontally-mounted disk with moment of inertia I spins about a frictionless axle. At time t = 0, the initial angular speed of the disk is ω. A constant torque τ is applied to the disk, causing it to come to a halt in time t. How much Power is required to dissipate the wheel’s energy during this time?</p>`,
    choices: [
      "Iω² / 2t",
      "Iω / t",
      "Iω² / 2τ",
      "Iω / τ"
    ],
    correctAnswer: 0,
    hint: "Use P = ΔE / Δt, and remember rotational kinetic energy is (1/2)Iω².",
    explanation: "Initial energy = (1/2)Iω². Time = t. So power = (1/2)Iω² / t = Iω² / 2t."
  },
  {
    question: `<p>A rigid bar with a mass M and length L is free to rotate about a frictionless hinge at a wall. The bar has a moment of inertia I = 1/3 ML² about the hinge, and is released from rest when it is in a horizontal position as shown. What is the instantaneous angular acceleration when the bar has swung down so that it makes an angle of 30° to the vertical?</p><img src="https://i.ibb.co/wFvds8xY/Screen-Shot-2025-05-04-at-3-20-25-AM.png" alt="Rigid Bar Diagram">`,
    choices: [
      "g / 3L",
      "2g / 3L",
      "g / L",
      "3g / 4L"
    ],
    correctAnswer: 3,
    hint: "Use torque = Iα, where torque is due to the component of weight perpendicular to the lever arm.",
    explanation: "Torque = Mg(L/2)cos(30°), I = (1/3)ML². α = τ / I = [(Mg)(L/2)cos(30°)] / [(1/3)ML²] → α = (3g cos30°) / (2L) ≈ 3g / 4L."
  },
  {
    question: `<p>A certain star, of mass m and radius r, is rotating with a rotational velocity ω. After the star collapses, it has the same mass but with a much smaller radius. Which statement below is true?</p>`,
    choices: [
      "The star's moment of inertia I has decreased, and its angular momentum L has increased.",
      "The star's moment of inertia I has decreased, and its angular velocity ω has decreased.",
      "The star's moment of inertia I remains constant, and its angular momentum L has increased.",
      "The star's angular momentum L remains constant, and its rotational kinetic energy has increased."
    ],
    correctAnswer: 3,
    hint: "Angular momentum is conserved in the absence of external torques.",
    explanation: "As the radius decreases, I decreases. To conserve angular momentum (L = Iω), ω must increase, which increases rotational kinetic energy."
  },
{
    question: `<p>A solid sphere of mass 4.0 kg and radius 0.20 m rolls without slipping down a ramp of height 2.0 m. What is its speed at the bottom?</p>`,
    choices: [
      "4.2 m/s",
      "5.3 m/s",
      "6.1 m/s",
      "7.2 m/s"
    ],
    correctAnswer: 1,
    hint: "Use energy conservation. For spheres: I = (2/5)MR².",
    explanation: "mgh = (7/10)mv² → v² = (10/7)(gh) = (10/7)(9.8)(2) ≈ 28 → v ≈ √28 ≈ 5.3 m/s."
  },
  {
    question: `<p>A ring of radius 0.30 m and mass 1.5 kg is rolling without slipping at a speed of 2.0 m/s. What is its total kinetic energy?</p>`,
    choices: [
      "3.0 J",
      "6.0 J",
      "7.5 J",
      "9.0 J"
    ],
    correctAnswer: 1,
    hint: "For a ring, I = MR² and v = ωR.",
    explanation: "Translational KE = 3.0 J. Rotational KE = 3.0 J. Total = 6.0 J."
  },
  {
    question: `<p>A satellite orbits a planet at radius r with speed v. If it moves to a new orbit of radius 2r, what is the ratio of its new orbital speed to the original?</p>`,
    choices: [
      "1:2",
      "1:√2",
      "√2:1",
      "1:√4"
    ],
    correctAnswer: 1,
    hint: "For circular orbits: v = √(GM/r).",
    explanation: "v₂/v₁ = √(GM/2r) / √(GM/r) = √(1/2) = 1/√2."
  },
  {
    question: `<p>An object of mass m moves in a circular orbit of radius r with speed v. What is the expression for its angular momentum?</p>`,
    choices: [
      "mvr",
      "mv/r",
      "mv²r",
      "(1/2)mv²"
    ],
    correctAnswer: 0,
    hint: "L = r × p.",
    explanation: "For circular motion, momentum is perpendicular to radius → L = mvr."
  },
  {
    question: `<p>A solid cylinder rolls without slipping at 4.0 m/s. Its mass is 3.0 kg and radius is 0.25 m. What is its total kinetic energy?</p>`,
    choices: [
      "24 J",
      "30 J",
      "36 J",
      "40 J"
    ],
    correctAnswer: 2,
    hint: "Use KE = (1/2)mv² + (1/2)Iω² with ω = v/R.",
    explanation: "Trans KE = 24 J. Rotational KE ≈ 12 J. Total ≈ 36 J."
  },
  {
    question: `<p>A satellite in a circular orbit has period T. What is the ratio of the new period T′ if its orbit radius is increased by a factor of 4?</p>`,
    choices: [
      "2",
      "4",
      "8",
      "16"
    ],
    correctAnswer: 2,
    hint: "T² ∝ r³ for orbits.",
    explanation: "T′²/T² = (4r)³/r³ = 64 → T′ = T × √64 = 8T."
  },
  {
    question: `<p>A bowling ball (mass 7.0 kg, radius 0.11 m) rolls without slipping at 6.0 m/s. What is its rotational kinetic energy?</p>`,
    choices: [
      "1.6 J",
      "3.0 J",
      "4.5 J",
      "5.5 J"
    ],
    correctAnswer: 3,
    hint: "KE_rot = (1/2)Iω². For a sphere, I = (2/5)MR².",
    explanation: "I ≈ 0.3388 kg·m², ω ≈ 54.5 rad/s → KE ≈ 5.5 J."
  },
  {
    question: `<p>If a satellite’s angular momentum is conserved and its orbital radius increases, its speed must:</p>`,
    choices: [
      "Increase",
      "Stay the same",
      "Decrease",
      "Double"
    ],
    correctAnswer: 2,
    hint: "L = mvr → if r increases, v must decrease to conserve L.",
    explanation: "As radius increases, speed decreases to conserve angular momentum."
  },
  {
    question: `<p>A marble rolls down a hill without slipping. Which must be true at all times?</p>`,
    choices: [
      "v > ωR",
      "ωR > v",
      "v = ωR",
      "a = αR"
    ],
    correctAnswer: 2,
    hint: "Rolling without slipping relates linear and angular velocity.",
    explanation: "v = ωR is the condition for rolling without slipping."
  },
  {
    question: `<p>A planet's orbit around a star is elliptical. Where is its kinetic energy greatest?</p>`,
    choices: [
      "When closest to the star",
      "When farthest",
      "At midpoint",
      "Constant everywhere"
    ],
    correctAnswer: 0,
    hint: "Use energy and angular momentum conservation.",
    explanation: "Kinetic energy is highest when speed is highest — at closest approach."
  },
  {
    question: `<p>A solid disk of mass 1.2 kg and radius 0.20 m starts from rest. A torque of 0.48 N·m is applied. What is the angular speed after 5 full revolutions?</p>`,
    choices: [
      "14 rad/s",
      "16 rad/s",
      "18 rad/s",
      "20 rad/s"
    ],
    correctAnswer: 1,
    hint: "Use τθ = (1/2)Iω², where θ = 5×2π radians.",
    explanation: "θ = 10π rad, I = 0.024 → Work = 15.08 J → ω ≈ 16 rad/s."
  },
  {
    question: `<p>A 2.0 kg hoop of radius 0.50 m rolls without slipping at 3.0 m/s. What is its total kinetic energy?</p>`,
    choices: [
      "9.0 J",
      "12.0 J",
      "18.0 J",
      "21.0 J"
    ],
    correctAnswer: 2,
    hint: "Total KE = translational + rotational. For a hoop, I = MR².",
    explanation: "Both translational and rotational KE are 9 J → total = 18 J."
  },
  {
    question: `<p>A uniform rod of mass 3.0 kg and length 1.2 m is pivoted at one end and released from horizontal. What is its angular speed when vertical?</p>`,
    choices: [
      "4.0 rad/s",
      "5.2 rad/s",
      "6.3 rad/s",
      "7.1 rad/s"
    ],
    correctAnswer: 1,
    hint: "Use conservation of energy: PE = (1/2)Iω², I = (1/3)ML².",
    explanation: "PE = 17.64 J, I = 1.44 → ω² = 24.5 → ω ≈ 5.0 rad/s."
  },
  {
    question: `<p>A planet is 1.5 × 10¹¹ m from its star moving at 30 km/s. At its farthest (2.5 × 10¹¹ m), what is its speed?</p>`,
    choices: [
      "12.0 km/s",
      "18.0 km/s",
      "25.0 km/s",
      "45.0 km/s"
    ],
    correctAnswer: 1,
    hint: "Use angular momentum conservation: mvr = constant.",
    explanation: "30 × 1.5 = v × 2.5 → v = 45 / 2.5 = 18 km/s."
  },
{
    question: `<p>A solid disk and a thin ring, both with equal mass and radius, roll without slipping down identical inclines. The disk reaches the bottom first. Which reasoning most accurately explains why?</p>`,
    choices: [
      "The disk experiences greater torque due to its shape.",
      "The disk has a lower moment of inertia relative to mass and radius.",
      "The ring rotates faster, so it takes longer to translate.",
      "The incline provides more static friction to the disk."
    ],
    correctAnswer: 1,
    hint: "Compare I/MR² for each object.",
    explanation: "The disk’s mass is more concentrated toward the center (I = 1/2MR²), while the ring’s mass is at the rim (I = MR²). Less rotational inertia means more energy goes into translation for the disk."
  },
  {
    question: `<p>A figure skater spins with arms extended, then pulls them in, halving her moment of inertia. Which is true assuming no external torque?</p>`,
    choices: [
      "Her angular momentum increases and angular speed remains constant.",
      "Her angular momentum decreases and rotational kinetic energy is conserved.",
      "Her angular speed doubles, and her rotational kinetic energy increases.",
      "Her rotational kinetic energy decreases due to reduced inertia."
    ],
    correctAnswer: 2,
    hint: "Use conservation of angular momentum: L = Iω.",
    explanation: "No external torque → L conserved. Halving I → ω doubles. Since KE = (1/2)Iω², and ω² increases by 4, KE increases."
  },
  {
    question: `<p>An astronaut in deep space throws a wrench tangentially at a floating uniform disk. The disk begins to rotate. What must be true?</p>`,
    choices: [
      "Its center of mass starts translating in the direction of the wrench’s throw.",
      "Its angular momentum increases due to internal torque.",
      "Its rotation is opposite the direction of the wrench’s spin.",
      "The disk’s center remains stationary, but it begins to rotate due to conservation of angular momentum."
    ],
    correctAnswer: 3,
    hint: "There’s no external force acting on the system's center of mass.",
    explanation: "The disk's center stays still (no net force), but it must rotate to conserve the system's angular momentum."
  },
  {
    question: `<p>A satellite in an elliptical orbit speeds up near the star. Why is this allowed without an external force doing work?</p>`,
    choices: [
      "The gravitational force increases the satellite's angular momentum.",
      "Angular momentum conservation forces speed to increase at smaller radii.",
      "The gravitational force acts tangentially to the orbit near perihelion.",
      "Total mechanical energy increases near the star."
    ],
    correctAnswer: 1,
    hint: "Gravitational force is radial, so no external torque.",
    explanation: "L = mvr is conserved. As radius decreases, speed must increase to conserve angular momentum. No work is done by radial forces."
  },
  {
    question: `<p>A solid cylinder rolls without slipping on a surface. If it enters a frictionless patch, what happens immediately?</p>`,
    choices: [
      "It stops rotating.",
      "It continues rolling without slipping due to inertia.",
      "It starts sliding forward while continuing to rotate at its original angular speed.",
      "It slows down gradually due to the lack of torque."
    ],
    correctAnswer: 2,
    hint: "Rolling without slipping requires static friction.",
    explanation: "Without static friction, there's no torque to enforce v = ωR, so the cylinder begins to slip: translational and rotational motion become decoupled."
  },
  {
    question: `<p>A planet orbits a star in an ellipse. Where is the gravitational force on the planet greatest?</p>`,
    choices: [
      "When the planet is farthest from the star.",
      "When the planet is moving fastest.",
      "When the planet is at the semi-major axis.",
      "When the planet is closest to the star."
    ],
    correctAnswer: 3,
    hint: "F = GMm/r² — what variable matters most?",
    explanation: "Gravitational force depends on distance. It's strongest at the closest point (smallest r)."
  },
  {
    question: `<p>Two spheres, one solid and one hollow, both roll with the same speed. Which has more total kinetic energy?</p>`,
    choices: [
      "The solid sphere",
      "The hollow sphere",
      "They have the same total energy",
      "It depends on their mass"
    ],
    correctAnswer: 1,
    hint: "Which has more rotational inertia?",
    explanation: "Both have the same translational KE, but the hollow sphere has more rotational KE due to greater moment of inertia → greater total KE."
  },
  {
    question: `<p>A uniform rod is pivoted at its center. A force is briefly applied to one end. What happens immediately after?</p>`,
    choices: [
      "The rod’s center of mass translates and the rod rotates.",
      "The rod rotates about its center without translation.",
      "The rod does not move due to symmetry.",
      "The entire rod translates with no rotation."
    ],
    correctAnswer: 0,
    hint: "The applied force causes both linear and rotational motion.",
    explanation: "The off-center force produces a net force (translation) and a torque (rotation) → the rod both moves and spins."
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