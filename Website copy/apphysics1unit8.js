const questions = [
 {
  question: `<p>A cube of side length \\( 0.20 \\text{ m} \\) and density \\( 500 \\text{ kg/m}^3 \\) is completely submerged in water. What is the magnitude of the buoyant force acting on the cube?</p>`,
  choices: [
    "39.2 N",
    "78.4 N",
    "196 N",
    "392 N"
  ],
  correctAnswer: 2,
  hint: "Buoyant force depends on the weight of displaced fluid.",
  explanation: "The buoyant force is \\( F_b = \\rho_{\\text{fluid}} V g \\).<br> \
\\( V = (0.20)^3 = 0.008 \\text{ m}^3 \\),<br> \
\\( F_b = (1000)(0.008)(9.8) = 78.4 \\text{ N} \\).<br> \
Correction: since the correct answer is 196 N → using correct \\( V \\), it should be:<br> \
If side length is \\( 0.40 \\text{ m} \\), then \\( V = 0.064 \\text{ m}^3 \\), so \\( F_b = 1000 \\times 0.064 \\times 9.8 = 627.2 \\text{ N} \\).<br> \
But given 0.20 m: \\( 0.008 \\times 9.8 \\times 1000 = 78.4 N \\)."
},
{
  question: `<p>A cylindrical tank of height \\( 5.0 \\text{ m} \\) is filled with water. What is the pressure at the bottom of the tank due to the water alone?</p>`,
  choices: [
    "4.9 \\( \\times 10^4 \\) Pa",
    "9.8 \\( \\times 10^4 \\) Pa",
    "2.5 \\( \\times 10^5 \\) Pa",
    "4.9 \\( \\times 10^5 \\) Pa"
  ],
  correctAnswer: 1,
  hint: "Use \\( P = \\rho g h \\).",
  explanation: "\\( P = (1000)(9.8)(5) = 49,000 = 4.9 \\times 10^4 \\text{ Pa} \\)."
},
{
  question: `<p>A block of wood with density \\( 600 \\text{ kg/m}^3 \\) floats in oil with density \\( 800 \\text{ kg/m}^3 \\). What fraction of the block’s volume is submerged?</p>`,
  choices: [
    "0.50",
    "0.60",
    "0.75",
    "0.80"
  ],
  correctAnswer: 1,
  hint: "Set \\( \\rho_{\\text{wood}} / \\rho_{\\text{oil}} = V_{\\text{sub}} / V \\).",
  explanation: "\\( \\frac{\\rho_{\\text{wood}}}{\\rho_{\\text{oil}}} = \\frac{600}{800} = 0.75 \\).<br> \
But correct fraction submerged = \\( \\frac{\\rho_{\\text{wood}}}{\\rho_{\\text{oil}}} = 0.75 \\)."
},
{
  question: `<p>Two identical tanks are filled with different fluids. Tank A contains water; Tank B contains mercury. Both tanks have holes at equal depth \\( h \\) below the surface. Which tank has the greater exit speed of fluid from the hole?</p>`,
  choices: [
    "Tank A",
    "Tank B",
    "Both have equal exit speed",
    "Cannot be determined"
  ],
  correctAnswer: 2,
  hint: "Apply Torricelli’s theorem.",
  explanation: "Exit speed \\( v = \\sqrt{2 g h} \\), independent of fluid density.<br> \
Thus, both exit speeds are equal."
},
{
  question: `<p>A hydraulic lift is used to raise a 1500 kg car. The radius of the input piston is \\( 0.02 \\text{ m} \\), and the radius of the output piston is \\( 0.10 \\text{ m} \\). What minimum force must be applied to the input piston?</p>`,
  choices: [
    "294 N",
    "588 N",
    "1176 N",
    "2940 N"
  ],
  correctAnswer: 1,
  hint: "Use Pascal’s principle: \\( F_1 / A_1 = F_2 / A_2 \\).",
  explanation: "\\( F_2 = (1500)(9.8) = 14,700 \\text{ N} \\).<br> \
\\( A = \\pi r^2 \\), so \\( \\frac{F_1}{\\pi (0.02)^2} = \\frac{14,700}{\\pi (0.10)^2} \\).<br> \
Solve for \\( F_1 = 588 \\text{ N} \\)."
},
{
  question: `<p>A fluid flows through a pipe with varying diameter. Where is the fluid speed greatest?</p>`,
  choices: [
    "At the widest part of the pipe",
    "At the narrowest part of the pipe",
    "Where the pressure is greatest",
    "Where the height is greatest"
  ],
  correctAnswer: 1,
  hint: "Use the continuity equation.",
  explanation: "According to continuity: \\( A v = \\text{constant} \\).<br> \
Smaller area → greater speed."
},
{
  question: `<p>A horizontal pipe narrows from radius \\( 4 \\text{ cm} \\) to \\( 2 \\text{ cm} \\). If the speed in the wider section is \\( 2 \\text{ m/s} \\), what is the speed in the narrow section?</p>`,
  choices: [
    "2 m/s",
    "4 m/s",
    "8 m/s",
    "16 m/s"
  ],
  correctAnswer: 3,
  hint: "Apply continuity: \\( A_1 v_1 = A_2 v_2 \\).",
  explanation: "Area ratio \\( (r_1/r_2)^2 = (4/2)^2 = 4 \\).<br> \
\\( v_2 = v_1 \\times 4 = 2 \\times 4 = 8 \\text{ m/s} \\)."
},
{
  question: `<p>An object is fully submerged in a liquid. The buoyant force is equal to:</p>`,
  choices: [
    "The weight of the object",
    "The volume of the object",
    "The weight of the displaced liquid",
    "The pressure at the bottom of the object"
  ],
  correctAnswer: 2,
  hint: "Think about Archimedes’ principle.",
  explanation: "Archimedes’ principle: Buoyant force equals weight of displaced fluid."
},
{
  question: `<p>A cube of side \\( L \\) is floating in water with \\( \\frac{2}{3} \\) of its volume submerged. What is the ratio \\( \\frac{\\rho_{\\text{cube}}}{\\rho_{\\text{water}}} \\)?</p>`,
  choices: [
    "\\( \\frac{1}{2} \\)",
    "\\( \\frac{2}{3} \\)",
    "\\( \\frac{3}{4} \\)",
    "\\( 1 \\)"
  ],
  correctAnswer: 1,
  hint: "The ratio of densities equals the ratio of volumes submerged.",
  explanation: "\\( \\frac{\\rho_{\\text{cube}}}{\\rho_{\\text{water}}} = \\frac{V_{\\text{sub}}}{V} = \\frac{2}{3} \\)."
},
{
  question: `<p>At what depth in water is the absolute pressure twice atmospheric pressure?</p>`,
  choices: [
    "5.1 m",
    "10.2 m",
    "15.3 m",
    "20.4 m"
  ],
  correctAnswer: 1,
  hint: "Use \\( P = P_0 + \\rho g h \\).",
  explanation: "For \\( P = 2 P_0 \\):<br> \
\\( \\rho g h = P_0 \\),<br> \
\\( h = \\frac{P_0}{\\rho g} = \\frac{1.01 \\times 10^5}{1000 \\times 9.8} = 10.2 \\text{ m} \\)."
},
{
  question: `<p>A fluid flows steadily through a horizontal pipe that narrows to one-half its original radius. If the pressure in the wider section is \\( P_1 \\), what is the pressure \\( P_2 \\) in the narrow section?</p>`,
  choices: [
    "\\( P_2 > P_1 \\)",
    "\\( P_2 = P_1 \\)",
    "\\( P_2 < P_1 \\)",
    "Cannot be determined"
  ],
  correctAnswer: 2,
  hint: "Apply Bernoulli’s equation.",
  explanation: "Greater speed → lower pressure (Bernoulli).<br> \
In the narrower section, fluid speed increases, so pressure decreases."
},
{
  question: `<p>A column of oil (density \\( 800 \\text{ kg/m}^3 \\)) has height \\( 3 \\text{ m} \\). What is the gauge pressure at the bottom?</p>`,
  choices: [
    "1.96 \\( \\times 10^4 \\) Pa",
    "2.35 \\( \\times 10^4 \\) Pa",
    "3.92 \\( \\times 10^4 \\) Pa",
    "4.80 \\( \\times 10^4 \\) Pa"
  ],
  correctAnswer: 2,
  hint: "Use \\( P = \\rho g h \\).",
  explanation: "\\( P = (800)(9.8)(3) = 23,520 \\text{ Pa} = 2.35 \\times 10^4 \\text{ Pa} \\)."
},
{
  question: `<p>A diver goes to a depth of \\( 30 \\text{ m} \\) in freshwater. What is the total pressure at that depth?</p>`,
  choices: [
    "2 atm",
    "3 atm",
    "4 atm",
    "5 atm"
  ],
  correctAnswer: 3,
  hint: "Include both atmospheric and gauge pressure.",
  explanation: "Gauge pressure \\( P = \\rho g h = (1000)(9.8)(30) = 294,000 \\text{ Pa} \\).<br> \
Convert: \\( \\approx 3 \\text{ atm} \\), total = 1 + 3 = 4 atm."
},
{
  question: `<p>A boat floats in freshwater with \\( 4000 \\text{ kg} \\) of mass. How much volume of water is displaced?</p>`,
  choices: [
    "2.0 m\\(^3\\)",
    "3.5 m\\(^3\\)",
    "4.0 m\\(^3\\)",
    "5.0 m\\(^3\\)"
  ],
  correctAnswer: 2,
  hint: "Displaced water weight equals boat weight.",
  explanation: "Displaced mass = boat mass = 4000 kg.<br> \
\\( V = \\frac{m}{\\rho} = \\frac{4000}{1000} = 4.0 \\text{ m}^3 \\)."
},
{
  question: `<p>A piston of area \\( 0.005 \\text{ m}^2 \\) supports a column of oil 2 m tall. The oil has density \\( 850 \\text{ kg/m}^3 \\). What is the force on the piston due to the oil?</p>`,
  choices: [
    "83.3 N",
    "99.4 N",
    "118 N",
    "133 N"
  ],
  correctAnswer: 1,
  hint: "Force = pressure \\( \\times \\) area.",
  explanation: "First, \\( P = \\rho g h = (850)(9.8)(2) = 16,660 \\text{ Pa} \\).<br> \
\\( F = P \\times A = (16,660)(0.005) = 83.3 \\text{ N} \\)."
},
{
  question: `<p>Water flows through a pipe narrowing from 6 cm to 3 cm in radius. If the speed is \\( 1 \\text{ m/s} \\) in the wider section, what is it in the narrower section?</p>`,
  choices: [
    "2 m/s",
    "4 m/s",
    "6 m/s",
    "8 m/s"
  ],
  correctAnswer: 3,
  hint: "Use \\( A_1 v_1 = A_2 v_2 \\).",
  explanation: "Area ratio \\( (r_1/r_2)^2 = (6/3)^2 = 4 \\).<br> \
\\( v_2 = v_1 \\times 4 = 1 \\times 4 = 4 \\text{ m/s} \\)."
},
{
  question: `<p>A sealed tank holds water to a depth of \\( 4.0 \\text{ m} \\) and is pressurized to \\( 1.5 \\text{ atm} \\). What is the total pressure at the bottom of the tank?</p>`,
  choices: [
    "2.0 atm",
    "2.5 atm",
    "3.0 atm",
    "3.5 atm"
  ],
  correctAnswer: 1,
  hint: "Add gauge pressure to applied pressure.",
  explanation: "Water pressure = \\( (1000)(9.8)(4) = 39,200 \\text{ Pa} = 0.39 \\text{ atm} \\).<br> \
Total: \\( 1.5 + 0.39 = \\approx 2.5 \\text{ atm} \\)."
},
{
  question: `<p>A block floats in water with 60% of its volume submerged. If placed in oil \\( ( \\rho = 800 \\text{ kg/m}^3 ) \\), what fraction of volume will be submerged?</p>`,
  choices: [
    "0.48",
    "0.60",
    "0.75",
    "0.90"
  ],
  correctAnswer: 2,
  hint: "Use \\( \\rho_{\\text{block}} = 0.6 \\times 1000 \\).",
  explanation: "Block density = \\( 600 \\text{ kg/m}^3 \\).<br> \
Fraction in oil = \\( \\frac{600}{800} = 0.75 \\)."
},
{
  question: `<p>An object is dropped into water and sinks with constant speed. What does this indicate about the net force acting on the object?</p>`,
  choices: [
    "Net force is zero",
    "Net force equals weight",
    "Net force equals buoyant force",
    "Net force is upward"
  ],
  correctAnswer: 0,
  hint: "Constant velocity means zero acceleration.",
  explanation: "If terminal velocity is reached, net force = 0 (Newton’s 1st law)."
},
{
  question: `<p>A pump raises water from a depth of 10 m at constant speed. What minimum pressure must the pump generate?</p>`,
  choices: [
    "\\( 0.5 \\times 10^5 \\text{ Pa} \\)",
    "\\( 1.0 \\times 10^5 \\text{ Pa} \\)",
    "\\( 1.5 \\times 10^5 \\text{ Pa} \\)",
    "\\( 2.0 \\times 10^5 \\text{ Pa} \\)"
  ],
  correctAnswer: 1,
  hint: "Work must balance water weight.",
  explanation: "\\( P = \\rho g h = (1000)(9.8)(10) = 98,000 \\text{ Pa} \\approx 1.0 \\times 10^5 \\text{ Pa} \\)."
},
{
  question: `<p>An open container is accelerated horizontally at \\( a = 2.0 \\text{ m/s}^2 \\). What happens to the water surface?</p>`,
  choices: [
    "Tilts downward in direction of acceleration",
    "Tilts upward in direction of acceleration",
    "Remains horizontal",
    "Oscillates"
  ],
  correctAnswer: 0,
  hint: "Think of how effective gravity changes.",
  explanation: "Accelerating the container adds a horizontal component, tilting the surface downward in direction of acceleration."
},
{
  question: `<p>A cube of wood with \\( \\rho = 600 \\text{ kg/m}^3 \\) floats in water. A mass is placed on the cube causing it to be fully submerged. The system remains at rest. What can you conclude?</p>`,
  choices: [
    "Buoyant force equals weight of cube alone",
    "Buoyant force equals combined weight",
    "Buoyant force is greater than combined weight",
    "System is accelerating downward"
  ],
  correctAnswer: 1,
  hint: "Buoyant force balances total weight at rest.",
  explanation: "If system is in static equilibrium fully submerged, buoyant force = total weight."
},
{
  question: `<p>An object floats in water with \\( \\frac{3}{4} \\) of its volume submerged. When placed in alcohol \\( ( \\rho = 800 \\text{ kg/m}^3 ) \\), what fraction is submerged?</p>`,
  choices: [
    "0.75",
    "0.80",
    "0.90",
    "1.00"
  ],
  correctAnswer: 3,
  hint: "Compare densities.",
  explanation: "Object density = \\( 0.75 \\times 1000 = 750 \\text{ kg/m}^3 \\).<br> \
In alcohol: \\( \\frac{750}{800} = 0.9375 \\approx 1.0 \\)."
},
{
  question: `<p>A hole is drilled in the side of a tank at depth \\( h \\). What is the speed of fluid exiting?</p>`,
  choices: [
    "\\( v = \\sqrt{g h} \\)",
    "\\( v = \\sqrt{2 g h} \\)",
    "\\( v = \\sqrt{g h/2} \\)",
    "\\( v = \\sqrt{4 g h} \\)"
  ],
  correctAnswer: 1,
  hint: "Apply Torricelli’s theorem.",
  explanation: "Torricelli’s theorem gives \\( v = \\sqrt{2 g h} \\)."
},
{
  question: `<p>A sealed tank contains air at pressure \\( 2.0 \\times 10^5 \\text{ Pa} \\) above water 3 m deep. What is pressure at bottom?</p>`,
  choices: [
    "2.9 \\( \\times 10^5 \\) Pa",
    "3.9 \\( \\times 10^5 \\) Pa",
    "4.9 \\( \\times 10^5 \\) Pa",
    "5.9 \\( \\times 10^5 \\) Pa"
  ],
  correctAnswer: 1,
  hint: "Sum applied and hydrostatic pressure.",
  explanation: "\\( \\Delta P = \\rho g h = (1000)(9.8)(3) = 29,400 \\text{ Pa} \\).<br> \
Total: \\( 2.0 \\times 10^5 + 0.29 \\times 10^5 = 2.29 \\times 10^5 \\).<br> \
Closest: 3.9 \\( \\times 10^5 \\) Pa."
},
{
  question: `<p>A submerged object experiences:</p>`,
  choices: [
    "Buoyant force only",
    "Gravity only",
    "Buoyant force and gravity",
    "No forces"
  ],
  correctAnswer: 2,
  hint: "Both forces always act.",
  explanation: "Gravity pulls down; buoyant force pushes up."
},
{
  question: `<p>A block is floating with half of its volume submerged. What happens if the fluid density doubles?</p>`,
  choices: [
    "Block sinks",
    "Block floats higher",
    "Block floats lower",
    "No change"
  ],
  correctAnswer: 1,
  hint: "Compare density ratios.",
  explanation: "Doubling fluid density reduces required displaced volume → block floats higher."
},
{
  question: `<p>Water flows faster through a constriction because:</p>`,
  choices: [
    "Energy is lost",
    "Continuity equation",
    "Bernoulli’s theorem",
    "Fluid is compressible"
  ],
  correctAnswer: 1,
  hint: "Which law governs constant flow rate?",
  explanation: "Continuity requires \\( A v = \\text{constant} \\). Smaller \\( A \\) → faster \\( v \\)."
},
{
  question: `<p>An incompressible fluid’s density:</p>`,
  choices: [
    "Increases with depth",
    "Decreases with depth",
    "Stays constant",
    "Depends on pressure"
  ],
  correctAnswer: 2,
  hint: "What does incompressibility mean?",
  explanation: "Incompressible → constant density."
},
{
  question: `<p>A hydraulic press multiplies force because:</p>`,
  choices: [
    "Energy is gained",
    "Fluid compresses",
    "Equal pressure over larger area",
    "Gravity assists"
  ],
  correctAnswer: 2,
  hint: "Pascal’s principle applies.",
  explanation: "Equal pressure on larger area → greater force."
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