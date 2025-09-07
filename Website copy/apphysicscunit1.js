const questions = [
  {
    question: `<p><img src="https://i.ibb.co/dSTs25K/Screen-Shot-2025-05-01-at-1-49-56-AM.png" width="250"><br>
    An object slides off a roof 10 meters above the ground with an initial horizontal speed of 5 meters per second as shown above. The time between the object's leaving the roof and hitting the ground is most nearly</p>`,
    choices: ["1/2 s", "1/√2 s", "√2 s", "2 s"],
    correctAnswer: 2,
    hint: "Use h = 1/2gt² to solve for vertical motion.",
    explanation: "Solving 10 = 1/2 × 9.8 × t² gives t ≈ √2 s."
  },
  {
    question: `<p><img src="https://i.ibb.co/0ywcgGfV/Screen-Shot-2025-05-01-at-2-21-34-AM.png" width="250"><br>
    At time t = 0, car X traveling with speed v₀ passes car Y, which is just starting to move. Both cars then travel on two parallel lanes of the same straight road. The graphs of speed v versus time t for both cars are shown above.<br><br>
    2. Which of the following is true at time t = 20 seconds?</p>`,
    choices: [
      "Car Y is behind car X.",
      "Car Y is passing car X.",
      "Car Y is in front of car X.",
      "Both cars have the same acceleration."
    ],
    correctAnswer: 0,
    hint: "Compare areas under both velocity-time curves at t = 20 s.",
    explanation: "Car X has more area under the curve → greater distance → Car Y is still behind."
  },
  {
    question: `<p><img src="https://i.ibb.co/0ywcgGfV/Screen-Shot-2025-05-01-at-2-21-34-AM.png" width="250"><br>
    From time t = 0 to time t = 40 seconds, the areas under both curves are equal. Therefore, which of the following is true at time t = 40 seconds?</p>`,
    choices: [
      "Car Y is behind car X.",
      "Car Y is passing car X.",
      "Car Y is in front of car X.",
      "Both cars have the same acceleration."
    ],
    correctAnswer: 1,
    hint: "Area under v–t graph = distance traveled.",
    explanation: "Equal areas = equal distances. Since Y is faster at t = 40 s, it's overtaking Car X."
  },
  {
    question: `<p> A body moving in the positive x direction passes the origin at time t = 0. Between t = 0 and t = 1 second, the body has a constant speed of 24 meters per second. At t = 1 second, the body is given a constant acceleration of 6 meters per second squared in the negative x direction. The position x of the body at t = 11 seconds is</p>`,
    choices: ["+99 m", "+36 m", "-36 m", "-75 m"],
    correctAnswer: 2,
    hint: "Break motion into 0–1 s and 1–11 s.",
    explanation: "First 1s: 24 m. Then 10s of deceleration: x = 240 − 300 = -60 m. Net: 24 - 60 = -36 m."
  },
  {
    question: `<p> An object released from rest at time t = 0 slides down a frictionless incline a distance of 1 meter during the first second. The distance traveled by the object during the time interval from t = 1 second to t = 2 seconds is</p>`,
    choices: ["1 m", "2 m", "3 m", "4 m"],
    correctAnswer: 2,
    hint: "d₀₋₂ = 4 m, d₀₋₁ = 1 m ⇒ d₁₋₂ = ?",
    explanation: "Total displacement in 2 s is 4 m. 4 − 1 = 3 m."
  },
  {
    question: `<p><img src="https://i.ibb.co/Z6ZMMpHf/Screen-Shot-2025-05-01-at-2-22-24-AM.png" width="250"><br>
    Two people are in a boat that is capable of a maximum speed of 5 kilometers per hour in still water, and wish to cross a river 1 kilometer wide to a point directly across from their starting point. If the speed of the water in the river is 5 kilometers per hour, how much time is required for the crossing?</p>`,
    choices: ["0.05 hr", "0.1 hr", "1 hr", "The point directly across from the starting point cannot be reached under these conditions."],
    correctAnswer: 3,
    hint: "They can’t go directly across if drift = boat speed.",
    explanation: "The water pushes the boat downstream as fast as it can row across — so they’ll never reach the point directly across."
  },
  {
    question: `<p>Vectors V₁ and V₂ shown above have equal magnitudes. The vectors represent the velocities of an object at times t₁ and t₂, respectively. The average acceleration of the object between time t₁ and t₂ was</p>`,
    choices: ["zero", "directed north", "directed west", "directed north of west"],
    correctAnswer: 3,
    hint: "Vector subtraction: V₂ − V₁ points northwest.",
    explanation: "Average acceleration = Δv / Δt. The change points north of west."
  },
  {
    question: `<p>A projectile is fired from the surface of the Earth with a speed of 200 meters per second at an angle of 30° above the horizontal. If the ground is level, what is the maximum height reached by the projectile?</p>`,
    choices: ["5 m", "10 m", "500 m", "1,000 m"],
    correctAnswer: 2,
    hint: "Use h = v_y² / (2g), where v_y = v sin(θ).",
    explanation: "v_y = 200 × sin(30°) = 100 → h = 100² / (2×9.8) ≈ 510 m."
  },
  {
    question: `<p>A particle moves along the x-axis with a nonconstant acceleration described by a = 12t, where a is in meters per second squared and t is in seconds. If the particle starts from rest so that its speed v and position x are zero when t = 0, where is it located when t = 2 seconds?</p>`,
    choices: ["x = 12 m", "x = 16 m", "x = 24 m", "x = 32 m"],
    correctAnswer: 1,
    hint: "Integrate a(t) = 12t twice to find x(t).",
    explanation: "v(t) = ∫a dt = 6t², x(t) = ∫v dt = 2t³ ⇒ x = 16 m."
  },
 {
    question: `<p>The instantaneous acceleration of the object at t = 2 seconds is</p>
    <p>An object moving in a straight line has a velocity v in meters per second that varies with time t in seconds according to the following function: <strong>v = 4 + 0.5t²</strong></p>`,
    choices: ["2 m/s²", "4 m/s²", "5 m/s²", "6 m/s²"],
    correctAnswer: 0,
    hint: "Take the derivative of v(t) with respect to t.",
    explanation: "a(t) = d/dt(4 + 0.5t²) = t → a(2) = 2 m/s²."
  },
  {
    question: `<p>The displacement of the object between t = 0 and t = 6 seconds is</p>`,
    choices: ["22 m", "28 m", "40 m", "42 m"],
    correctAnswer: 3,
    hint: "Integrate v(t) = 4 + 0.5t² from t = 0 to 6.",
    explanation: "∫(4 + 0.5t²) dt = 4t + (1/6)t³ → x = 24 + 18 = 42 m."
  },
  {
    question: `<p>A rock is dropped from the top of a 45-meter tower, and at the same time a ball is thrown from the top of the tower in a horizontal direction. Air resistance is negligible. The ball and the rock hit the level ground a distance of 30 meters apart. The horizontal velocity of the ball thrown was most nearly</p>`,
    choices: ["5 m/s", "10 m/s", "14.1 m/s", "20 m/s"],
    correctAnswer: 1,
    hint: "Both objects take the same time to fall vertically.",
    explanation: "t = √(2h/g) ≈ 3 s → v = 30 / 3 = 10 m/s."
  },
  {
    question: `<p>In the absence of air friction, an object dropped near the surface of the Earth experiences a constant acceleration of about 9.8 m/s². This means that the</p>`,
    choices: [
      "speed of the object increases 9.8 m/s during each second",
      "speed of the object as it falls is 9.8 m/s",
      "object falls 9.8 meters during each second",
      "object falls 9.8 meters during the first second only"
    ],
    correctAnswer: 0,
    hint: "Acceleration is the rate of change of velocity.",
    explanation: "A = 9.8 m/s² means speed increases 9.8 m/s every second."
  },
  {
    question: `<p>A 500-kilogram sports car accelerates uniformly from rest, reaching a speed of 30 meters per second in 6 seconds. During the 6 seconds, the car has traveled a distance of</p>`,
    choices: ["15 m", "30 m", "60 m", "90 m"],
    correctAnswer: 3,
    hint: "Use average velocity × time.",
    explanation: "Average v = 15 m/s → 15 × 6 = 90 m."
  },
  {
    question: `<p>At a particular instant, a stationary observer on the ground sees a package falling with speed v₁ at an angle to the vertical. To a pilot flying horizontally at constant speed relative to the ground, the package appears to be falling vertically with a speed v₂ at that instant. What is the speed of the pilot relative to the ground?</p>`,
    choices: [
      "v₁ + v₂",
      "v₁ − v₂",
      "√(v₁² − v₂²)",
      "√(v₁² + v₂²)"
    ],
    correctAnswer: 3,
    hint: "Use Pythagorean theorem on the velocity components.",
    explanation: "Pilot sees vertical motion only → horizontal component = √(v₁² + v₂²)."
  },
  {
    question: `<p>An object is shot vertically upward into the air with a positive initial velocity. Which of the following correctly describes the velocity and acceleration of the object at its maximum elevation?</p>`,
    choices: [
      "Positive velocity, positive acceleration",
      "Zero velocity, zero acceleration",
      "Negative velocity, negative acceleration",
      "Zero velocity, negative acceleration"
    ],
    correctAnswer: 3,
    hint: "At the top, motion pauses — but gravity still acts.",
    explanation: "v = 0, a = −9.8 m/s² due to gravity."
  },
  {
    question: `<p>A spring-loaded gun can fire a projectile to a height h if it is fired straight up. If the same gun is pointed at an angle of 45° from the vertical, what maximum height can now be reached by the projectile?</p>`,
    choices: ["h/2√2", "h/2", "h/√2", "h"],
    correctAnswer: 2,
    hint: "Use vertical component of initial velocity.",
    explanation: "Vertical velocity is reduced → height = h/√2."
  },
  {
    question: `<p> The velocity of a projectile at launch has a horizontal component vₕ and a vertical component vᵥ. Air resistance is negligible. When the projectile is at the highest point of its trajectory, which of the following show the vertical and horizontal components of its velocity and the vertical component of its acceleration?</p>`,
    choices: [
      "vᵥ, vₕ, 0",
      "vᵥ, 0, 0",
      "0, vₕ, 0",
      "0, vₕ, g"
    ],
    correctAnswer: 3,
    hint: "At peak, vertical velocity = 0, but acceleration ≠ 0.",
    explanation: "v_y = 0 at top, v_x unchanged, a = g downward."
  },
{
    question: `<p> An object is dropped from rest from the top of a 400 m cliff on Earth. If air resistance is negligible, what is the distance the object travels during the first 6 s of its fall?</p>`,
    choices: ["30 m", "60 m", "120 m", "180 m"],
    correctAnswer: 3,
    hint: "Use d = 1/2gt².",
    explanation: "d = 0.5 × 9.8 × 6² = 176.4 m ≈ 180 m."
  },
  {
    question: `<p>The position of an object is given by the equation x = 3.0t² + 1.5t + 4.5, where x is in meters and t is in seconds. What is the instantaneous acceleration of the object at t = 3.0 s?</p>`,
    choices: ["3.0 m/s²", "6.0 m/s²", "9.0 m/s²", "19.5 m/s²"],
    correctAnswer: 1,
    hint: "Take the second derivative of x(t).",
    explanation: "a(t) = d²x/dt² = 2 × 3.0 = 6.0 m/s²."
  },
  {
    question: `<p>A student is testing the kinematic equations for uniformly accelerated motion by measuring the time it takes for light-weight plastic balls to fall to the floor from a height of 3 m in the lab. The student predicts the time to fall using g as 9.80 m/s² but finds the measured time to be 35% greater. Which of the following is the most likely cause of the large percent error?</p>`,
    choices: [
      "The acceleration due to gravity is 70% greater than 9.80 m/s² at this location.",
      "The acceleration due to gravity is 70% less than 9.80 m/s² at this location.",
      "Air resistance increases the downward acceleration.",
      "The plastic balls are not truly spherical."
    ],
    correctAnswer: 3,
    hint: "Think about what could increase air drag inconsistently.",
    explanation: "Irregular shape → inconsistent drag → skewed timing."
  },
  {
    question: `<p><img src="https://i.ibb.co/2xKKQDf/Screen-Shot-2025-05-01-at-2-26-07-AM.png" width="250"><br>
    An object is thrown with velocity v from the edge of a cliff above level ground. Neglect air resistance. In order for the object to travel a maximum horizontal distance from the cliff before hitting the ground, the throw should be at an angle θ with respect to the horizontal of</p>`,
    choices: [
      "greater than 60° above the horizontal",
      "greater than 45° but less than 60° above the horizontal",
      "greater than zero but less than 45° above the horizontal",
      "zero"
    ],
    correctAnswer: 2,
    hint: "From a height, best launch angle is less than 45°.",
    explanation: "Lower angle gives more horizontal velocity, and there’s plenty of fall time."
  },
  {
    question: `<p>Starting from rest, a vehicle accelerates on a straight level road at the rate of 4.0 m/s² for 5.0 s. What is the speed of the vehicle at the end of this time interval?</p>`,
    choices: ["1.3 m/s", "10 m/s", "20 m/s", "80 m/s"],
    correctAnswer: 2,
    hint: "Use v = at.",
    explanation: "v = 4.0 × 5 = 20 m/s."
  },
  {
    question: `<p>What is the total distance the vehicle travels during this time interval?</p>`,
    choices: ["10 m", "20 m", "25 m", "50 m"],
    correctAnswer: 3,
    hint: "Use d = 1/2at².",
    explanation: "d = 0.5 × 4 × 25 = 50 m."
  },
  {
    question: `<p>If air resistance is negligible, the speed of a 2 kg sphere that falls from rest through a vertical displacement of 0.2 m is most nearly</p>`,
    choices: ["1 m/s", "2 m/s", "3 m/s", "4 m/s"],
    correctAnswer: 1,
    hint: "Use v² = 2gh.",
    explanation: "v = √(2 × 9.8 × 0.2) = √3.92 ≈ 2 m/s."
  },
  {
    question: `<p>A projectile is launched from level ground with an initial speed v₀ at an angle θ with the horizontal. If air resistance is negligible, how long will the projectile remain in the air?</p>`,
    choices: [
      "2v₀ / g",
      "2v₀ cos θ / g",
      "v₀ sin θ / g",
      "2v₀ sin θ / g"
    ],
    correctAnswer: 3,
    hint: "Total time is based on vertical velocity component.",
    explanation: "T = 2 × v_y / g = 2v₀ sin θ / g."
  },
  {
    question: `<p>An object of unknown mass is initially at rest and dropped from a height h. It reaches the ground with a velocity v₁. The same object is then raised again to the same height h but this time is thrown downward with velocity v₁. It now reaches the ground with a new velocity v₂. How is v₂ related to v₁?</p>`,
    choices: [
      "v₂ = v₁ / 2",
      "v₂ = v₁",
      "v₂ = √2 × v₁",
      "v₂ = 2v₁"
    ],
    correctAnswer: 2,
    hint: "Use conservation of energy or kinematics: v₂² = v₁² + v₁²",
    explanation: "v₂² = 2v₁² ⇒ v₂ = √2 × v₁"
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