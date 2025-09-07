const questions = [
  {
    question: `<p>A system consists of two objects having masses m<sub>1</sub> and m<sub>2</sub> (m<sub>1</sub> < m<sub>2</sub>). The objects are connected by a massless string, hung over a pulley as shown above, and then released. When the speed of each object is v, the magnitude of the total linear momentum of the system is</p><img src="https://i.ibb.co/XrTJTSNS/Screen-Shot-2025-05-03-at-4-40-27-AM.png">`,
    choices: ["(m<sub>1</sub> + m<sub>2</sub>)v", "(m<sub>2</sub> - m<sub>1</sub>)v", "½(m<sub>1</sub> + m<sub>2</sub>)v", "½(m<sub>2</sub> - m<sub>1</sub>)v"],
    correctAnswer: 1,
    hint: "Each object has speed v, but they move in opposite directions.",
    explanation: "Since the two masses move in opposite directions, their momenta subtract. As the momentum is a vector, the net has a magnitude of (m<sub>2</sub> - m<sub>1</sub>)v."
  },
  {
    question: `<p>Two particles of equal mass m₀, moving with equal speeds v₀ along paths inclined at 60° to the x-axis as shown above, collide and stick together. Their velocity after the collision has magnitude</p><img src="https://i.ibb.co/Ndbg6Zfs/Screen-Shot-2025-05-03-at-4-40-41-AM.png">`,
    choices: ["v₀/4", "v₀/2", "√2v₀/2", "√3v₀/2"],
    correctAnswer: 1,
    hint: "Use vector addition of momenta; x-components cancel.",
    explanation: "The y momentums are equal and opposite and will cancel out leaving only the x momentums which are also equal and will add together to give a total momentum equal to twice the x component momentum before hand. p<sub>before</sub> = p<sub>after</sub> 2m<sub>0</sub>v<sub>o</sub>cos60 = (2m<sub>o</sub>) v<sub>f</sub>"
  },
  {
    question: `<p>A 4-kilogram mass has a speed of 6 meters per second on a horizontal frictionless surface, as shown above. The mass collides head-on and elastically with an identical 4-kilogram mass initially at rest. The second 4-kilogram mass then collides head-on and sticks to a third 4-kilogram mass initially at rest.</p><p>The final speed of the first 4-kilogram mass is</p><img src="https://i.ibb.co/jPb26T4G/Screen-Shot-2025-05-03-at-4-41-05-AM.png">`,
    choices: ["0 m/s", "2 m/s", "3 m/s", "4 m/s"],
    correctAnswer: 0,
    hint: "Elastic collision between equal masses: they swap speeds.",
    explanation: "The first mass comes to rest, and second takes all its velocity: 0 m/s."
  },
  {
    question: `<p>The final speed of the two 4-kilogram masses that stick together is</p><img src="https://i.ibb.co/jPb26T4G/Screen-Shot-2025-05-03-at-4-41-05-AM.png">`,
    choices: ["0 m/s", "2 m/s", "3 m/s", "4 m/s"],
    correctAnswer: 2,
    hint: "Use conservation of momentum for a perfectly inelastic collision.",
    explanation: "After getting 6 m/s, the second mass sticks to a third. Final v = (4×6)/(4+4) = 3 m/s."
  },
  {
    question: `<p>A projectile of mass M₁ is fired horizontally from a spring gun that is initially at rest on a frictionless surface. The combined mass of the gun and projectile is M₂. If the kinetic energy of the projectile after firing is K, the gun will recoil with a kinetic energy equal to</p>`,
    choices: ["K", "M₂/M₁ K", "M₁²/M₂² K", "M₁/(M₂ - M₁) K"],
    correctAnswer: 3,
    hint: "Use conservation of momentum and relate energy via velocity.",
    explanation: "First use the given kinetic energy of mass M1 to determine the projectile speed after. K= ½M<sub>1</sub>v<sub>1f</sub>^2 … v1f = √(2K/M<sub>1</sub>). Now solve the explosion problem with p<sub>before</sub>=0 = p<sub>after</sub>. Note that the mass of the gun is M<sub>2</sub>–M<sub>1</sub> since M<sub>2</sub> was given as the total mass. 0 = M<sub>1</sub>v<sub>1f</sub> + (M<sub>2</sub>–M<sub>1</sub>)v<sub>2f</sub> … now sub in from above for v<sub>1f</sub>. M<sub>1</sub>(√(2K/M<sub>1</sub>)) = – (M<sub>2</sub>–M<sub>1</sub>) v<sub>2f</sub> and find v<sub>2f</sub> … v<sub>2f</sub> = – M<sub>1</sub>(√(2K/M<sub>1</sub>)) / (M<sub>2</sub>–M<sub>1</sub>). Now sub this into K<sub>2</sub> = ½ (M<sub>2</sub>–M<sub>1</sub>) v<sub>2f</sub>^2 and simplify."
  },
  {
    question: `<p>A balloon of mass M is floating motionless in the air. A person of mass less than M is on a rope ladder hanging from the balloon. The person begins to climb the ladder at a uniform speed v relative to the ground. How does the balloon move relative to the ground?</p>`,
    choices: ["Up with speed v", "Up with a speed less than v", "Down with speed v", "Down with a speed less than v"],
    correctAnswer: 3,
    hint: "The balloon and person system is isolated; momentum must be conserved.",
    explanation: "If the person moves up, the balloon must move down. The lighter the person, the less the balloon's speed."
  },
  {
    question: `<p>If one knows only the constant resultant force acting on an object and the time during which this force acts, one can determine the</p>`,
    choices: ["change in momentum of the object", "change in velocity of the object", "change in kinetic energy of the object", "mass of the object"],
    correctAnswer: 0,
    hint: "Impulse equals change in momentum.",
    explanation: "Impulse = F × t = Δp. No mass or acceleration needed to compute that."
  },
  {
    question: `<p>An object of mass m is moving with speed v₀ to the right on a horizontal frictionless surface, as shown above, when it explodes into two pieces. Subsequently, one piece of mass 2/5 m moves with a speed v₀/2 to the left. The speed of the other piece of the object is</p><img src="https://i.ibb.co/DfFYVymB/Screen-Shot-2025-05-03-at-4-41-28-AM.png">`,
    choices: ["v₀/2", "v₀/3", "7v₀/5", "2v₀"],
    correctAnswer: 3,
    hint: "Total momentum is conserved before and after the explosion.",
    explanation: "Initial p = mv₀, final = -2/5m×v₀/2 + 3/5m×v → solve: v = 2v₀."
  },
  {
    question: `<p>The graph above shows the force on an object of mass M as a function of time. For the time interval 0 to 4 s, the total change in the momentum of the object is</p><img src="https://i.ibb.co/7twmJzLj/Screen-Shot-2025-05-03-at-4-41-40-AM.png">`,
    choices: ["40 kg m/s", "20 kg m/s", "0 kg m/s", "-20 kg m/s"],
    correctAnswer: 2,
    hint: "Impulse = area under the force-time graph.",
    explanation: "Area from 0–2 s is +20, area from 2–4 s is -20. Total change = 0."
  },
  {
    question: `<p>As shown in the top view above, a disc of mass m is moving horizontally to the right with speed v on a table with negligible friction when it collides with a second disc of mass 2m. The second disc is moving horizontally to the right with speed v/2 at the moment of impact. The two discs stick together upon impact. The speed of the composite body immediately after the collision is</p><img src="https://i.ibb.co/CS4Fq8S/Screen-Shot-2025-05-03-at-4-41-59-AM.png">`,
    choices: ["v/3", "v/2", "2v/3", "3v/2"],
    correctAnswer: 2,
    hint: "This is a perfectly inelastic collision. Use momentum conservation.",
    explanation: "Initial p = mv + 2m×(v/2) = 2mv. Final mass = 3m → v = 2v/3."
  },
{
    question: `<p>Two people are initially standing still on frictionless ice. They push on each other so that one person, of mass 120 kg, moves to the left at 2 m/s, while the other person, of mass 80 kg, moves to the right at 3 m/s. What is the velocity of their center of mass?</p>`,
    choices: ["Zero", "0.5 m/s to the left", "1 m/s to the right", "2.4 m/s to the left"],
    correctAnswer: 0,
    hint: "The center of mass velocity depends on total momentum divided by total mass.",
    explanation: "Initial total momentum is zero. After the push, total momentum is still zero. So velocity of center of mass = 0."
  },
  {
    question: `<p>The momentum p of a moving object as a function of time t is given by the expression p = kt³, where k is a constant. The force causing this motion is given by the expression</p>`,
    choices: ["3kt²", "3kt²/2", "kt²/3", "kt⁴"],
    correctAnswer: 0,
    hint: "Force is the derivative of momentum with respect to time.",
    explanation: "F = dp/dt = d(kt³)/dt = 3kt²."
  },
  {
    question: `<p>Two pucks moving on a frictionless air table are about to collide, as shown above. The 1.5 kg puck is moving directly east at 2.0 m/s. The 4.0 kg puck is moving directly north at 1.0 m/s.</p><p>What is the total kinetic energy of the two-puck system before the collision?</p><img src="https://i.ibb.co/MxqYPYdB/Screen-Shot-2025-05-03-at-4-42-17-AM.png">`,
    choices: ["√13 J", "5.0 J", "7.0 J", "10 J"],
    correctAnswer: 1,
    hint: "KE = ½mv² for each puck. Total energy is the sum.",
    explanation: "KE₁ = 0.5×1.5×(2)² = 3.0 J, KE₂ = 0.5×4.0×(1)² = 2.0 J → Total = 5.0 J."
  },
  {
    question: `<p>What is the magnitude of the total momentum of the two-puck system after the collision?<img src="https://i.ibb.co/MxqYPYdB/Screen-Shot-2025-05-03-at-4-42-17-AM.png"></p>`,
    choices: ["1.0 kg·m/s", "3.5 kg·m/s", "5.0 kg·m/s", "7.0 kg·m/s"],
    correctAnswer: 2,
    hint: "Use vector addition: total momentum is the vector sum of each puck's momentum.",
    explanation: "p₁ = 1.5×2 = 3.0 kg·m/s east, p₂ = 4×1 = 4.0 kg·m/s north. Magnitude = √(3² + 4²) = 5.0 kg·m/s."
  },
  {
    question: `<p>As shown above, two students sit at opposite ends of a boat that is initially at rest. The student in the front throws a heavy ball to the student in the back. What is the motion of the boat at the time immediately after the ball is thrown and, later, after the ball is caught? (Assume that air and water friction are negligible.)</p><img src="https://i.ibb.co/TxQLMZsf/Screen-Shot-2025-05-03-at-4-42-30-AM.png">`,
    choices: [
      "Boat moves forward, Boat moves forward",
      "Boat moves forward, Boat moves backward",
      "Boat moves forward, Boat does not move",
      "Boat moves backward, Boat does not move"
    ],
    correctAnswer: 2,
    hint: "Momentum is conserved, and internal forces can't change total system momentum.",
    explanation: "After the throw, the boat moves forward to conserve momentum. When the ball is caught, total system momentum returns to zero, so boat stops."
  },
  {
    question: `<p>A person holds a portable fire extinguisher that ejects 1.0 kg of water per second horizontally at a speed of 6.0 m/s. What horizontal force in newtons must the person exert on the extinguisher in order to prevent it from accelerating?</p>`,
    choices: ["0 N", "6 N", "10 N", "18 N"],
    correctAnswer: 1,
    hint: "Use Newton’s second law applied to the rate of change of momentum.",
    explanation: "Force = Δp/Δt = (1 kg/s)(6 m/s) = 6 N."
  },
  {
    question: `<p>Objects 1 and 2 have the same momentum. Object 1 can have more kinetic energy than object 2 if, compared with object 2, it</p>`,
    choices: ["has more mass", "has the same mass", "is moving at the same speed", "is moving faster"],
    correctAnswer: 3,
    hint: "KE = p²/(2m), so for same p, smaller mass means greater KE.",
    explanation: "If momentum is the same, the object with smaller mass has higher kinetic energy. So object 1 must be moving faster."
  },
  {
    question: `<p>A 5 kg object is propelled from rest at time t = 0 by a net force F that always acts in the same direction. The magnitude of F in newtons is given as a function of t in seconds by F = 0.5t. What is the speed of the object at t = 4 s?</p>`,
    choices: ["0.5 m/s", "0.8 m/s", "2.0 m/s", "4.0 m/s"],
    correctAnswer: 1,
    hint: "Use impulse = change in momentum, and solve for v.",
    explanation: "Impulse = ∫0.5t dt from 0 to 4 = 0.25t²|₀⁴ = 4 Ns. p = mv → v = 4/5 = 0.8 m/s."
  },
 {
    question: `<p>A hockey stick hitting a 0.5 kg puck is in contact with the puck for a time of 0.05 s. The puck travels in a straight line as it approaches and then leaves the hockey stick. If the puck arrives at the stick with a velocity of 6.4 m/s and leaves with a velocity of -3.6 m/s, what is the magnitude of the change in momentum of the puck?</p>`,
    choices: [
      "2 kg·m/s",
      "3 kg·m/s",
      "5 kg·m/s",
      "6 kg·m/s"
    ],
    correctAnswer: 2,
    hint: "Change in momentum is mass times change in velocity. Be careful with direction signs.",
    explanation: "Δp = m(v<sub>final</sub> - v<sub>initial</sub>) = 0.5(-3.6 - 6.4) = -5 kg·m/s. Magnitude = 5 kg·m/s."
  },
  {
    question: `<p>A hockey stick hitting a 0.5 kg puck is in contact with the puck for a time of 0.05 seconds. The puck travels in a straight line as it approaches and then leaves the hockey stick. If the puck arrives at the stick with a velocity of 6.4 m/s and leaves with a velocity of -3.6 m/s, what is the magnitude of the average force acting on the puck?</p>`,
    choices: [
      "100 N",
      "150 N",
      "200 N",
      "300 N"
    ],
    correctAnswer: 0,
    hint: "Use impulse-momentum theorem: F·Δt = Δp.",
    explanation: "Δp = 5 kg·m/s (from previous question). F = Δp / Δt = 5 / 0.05 = 100 N."
  },
  {
    question: `<p>A 6 kg block moves with a constant speed of 5 m/s on a horizontal frictionless surface and collides elastically with an identical block initially at rest. The second block then collides and sticks to the last 6 kg block initially at rest.</p><p>What is the speed of the second 6 kg block after the first collision?</p><img src="https://i.ibb.co/tT14M16m/Screen-Shot-2025-05-04-at-2-39-08-AM.png" alt="Collision Diagram">`,
    choices: [
      "zero",
      "2 m/s",
      "2.5 m/s",
      "3 m/s"
    ],
    correctAnswer: 3,
    hint: "Use elastic collision equations for identical masses.",
    explanation: "For identical masses in a 1D elastic collision, the first object stops, and the second takes its velocity: 5 m/s."
  },
  {
    question: `<p>A 6 kg block moves with a constant speed of 5 m/s on a horizontal frictionless surface and collides elastically with an identical block initially at rest. The second block then collides and sticks to the last 6 kg block initially at rest.</p><img src="https://i.ibb.co/tT14M16m/Screen-Shot-2025-05-04-at-2-39-08-AM.png" alt="Collision Diagram"><p>What is the speed of the third 6 kg block after the second collision?</p>`,
    choices: [
      "zero",
      "2 m/s",
      "2.5 m/s",
      "3 m/s"
    ],
    correctAnswer: 2,
    hint: "Treat the second and third blocks as an inelastic collision.",
    explanation: "After second block (now at 5 m/s) sticks to third block (at rest), use momentum conservation: (6)(5) = (12)v → v = 2.5 m/s."
  },
  {
    question: `<p>Two balls of equal mass m move with equal speeds v along paths inclined at 30° from the horizontal as shown. After the collision they stick together. What is the magnitude of their velocity after the collision?</p>`,
    choices: [
      "√2 v",
      "v/2",
      "(√2 v)/2",
      "(√3 v)/2"
    ],
    correctAnswer: 3,
    hint: "Use vector addition of momentum and conserve momentum in both x and y directions.",
    explanation: "Horizontal components cancel. Vertical components add: v<sub>y</sub> = v·sin(30°) = v/2. Combined velocity = √[(v/2)² + (v/2)²] = (√3 v)/2."
  },
  {
    question: `<p>Block m<sub>1</sub> is moving with speed v<sub>0</sub> towards a stationary block m<sub>2</sub>, then collides and sticks to it. After the collision, the speed of the center of mass of the system is:</p>`,
    choices: [
      "(m<sub>1</sub> / m<sub>2</sub>) v<sub>0</sub>",
      "((m<sub>2</sub> + m<sub>1</sub>) / m<sub>2</sub>) v<sub>0</sub>",
      "((m<sub>2</sub> + m<sub>1</sub>) / m<sub>1</sub>) v<sub>0</sub>",
      "(m<sub>1</sub> / (m<sub>1</sub> + m<sub>2</sub>)) v<sub>0</sub>"
    ],
    correctAnswer: 3,
    hint: "Use momentum conservation for an inelastic collision.",
    explanation: "Total momentum = m<sub>1</sub>v<sub>0</sub>, total mass = m<sub>1</sub> + m<sub>2</sub>. v = (m<sub>1</sub>v<sub>0</sub>) / (m<sub>1</sub> + m<sub>2</sub>)"
  },
  {
    question: `<p>A cannonball of mass 2m is moving towards the right with initial velocity v<sub>0</sub>, and explodes into two equal pieces each with mass m. What is the speed of the center of mass after the explosion?</p>`,
    choices: [
      "v<sub>0</sub>",
      "0.5 v<sub>0</sub>",
      "2 v<sub>0</sub>",
      "0"
    ],
    correctAnswer: 0,
    hint: "The explosion is internal to the system; external forces determine center of mass velocity.",
    explanation: "No external force acts, so center of mass velocity remains the same as before: v<sub>0</sub>."
  },
  {
    question: `<p>Person A and Person B are standing on a sheet of frictionless ice. Person A pushes Person B so that Person B who is 60 kg, moves to the right at 3 m/s, while Person A, who is 90 kg, moves to the left at 2 m/s. What is the velocity of their center of mass?</p>`,
    choices: [
      "Zero",
      "0.5 m/s to the left",
      "1 m/s to the right",
      "2.4 m/s to the left"
    ],
    correctAnswer: 0,
    hint: "Use the definition of center of mass velocity: (Σmv) / Σm.",
    explanation: "Total momentum = (60)(3) + (90)(-2) = 180 - 180 = 0. Total mass = 150 kg. v<sub>cm</sub> = 0 / 150 = 0."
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