const questions = [
  {
  question: `<p>A car of mass m, traveling at speed v, stops in time t when maximum braking force is applied. Assuming the braking force is independent of mass, what time would be required to stop a car of mass 2m traveling at speed v?</p>`,
  choices: ["\\( \\frac{1}{2} t \\)", "\\( t \\)", "\\( \\sqrt{2} t \\)", "2t"],
  correctAnswer: 3,
  hint: "Think about how mass cancels in Newton’s second law.",
  explanation: "Since braking force is independent of mass, the stopping time depends only on velocity and acceleration. Doubling the mass does not affect the acceleration, so the stopping time remains proportional to the velocity. Since the velocity remains v, the stopping time is 2t."
},
{
  question: `<p>A block of mass M is initially at rest on a frictionless floor. The block, attached to a massless spring with spring constant k, is initially at its equilibrium position. An arrow with mass m and velocity v is shot into the block.</p><p>The arrow sticks in the block. What is the maximum compression of the spring?</p>`,
  choices: [
    "\\( v \\sqrt{ \\frac{m}{k} } \\)",
    "\\( v \\sqrt{ \\frac{m+M}{k} } \\)",
    "\\( \\frac{(m+M)v}{\\sqrt{mk}} \\)",
    "\\( \\frac{mv}{\\sqrt{(m+M)k}} \\)"
  ],
  correctAnswer: 3,
  hint: "Think about conservation of momentum first, then energy conservation to find spring compression.",
  explanation: "The arrow embeds in the block, so use conservation of momentum to find final speed. Then apply energy conservation: all kinetic energy is converted into spring potential energy at maximum compression. Solving gives \\( x = \\frac{mv}{\\sqrt{(m+M)k}} \\)."
},
{
  question: `<p>Two objects, P and Q, have the same momentum. Q can have more kinetic energy than P if it has:</p>`,
  choices: [
    "More mass than P",
    "The same mass as P",
    "More speed than P",
    "The same speed as P"
  ],
  correctAnswer: 2,
  hint: "Recall that kinetic energy depends on both mass and velocity.",
  explanation: "If both objects have the same momentum \\( p = mv \\), the object with smaller mass must have higher velocity. Since kinetic energy is proportional to \( v^2 \), object Q will have greater kinetic energy if it moves faster."
},
{
  question: `<p>A spring is compressed between two objects with unequal masses, m and M, and held together. The objects are initially at rest on a horizontal frictionless surface. When released, which of the following is true?</p>`,
  choices: [
    "The total final kinetic energy is zero.",
    "The two objects have equal kinetic energy.",
    "The speed of one object is equal to the speed of the other.",
    "The total final momentum of the two objects is zero."
  ],
  correctAnswer: 3,
  hint: "Consider conservation of momentum for the system.",
  explanation: "The initial momentum is zero, so total momentum after release must also be zero. The two objects will move in opposite directions with equal and opposite momenta."
},
{
  question: `<p>Two football players with mass 75 kg and 100 kg run directly toward each other with speeds of 6 m/s and 8 m/s respectively. If they grab each other as they collide, the combined speed of the two players just after the collision would be:</p>`,
  choices: ["2 m/s", "3.4 m/s", "4.6 m/s", "7.1 m/s"],
  correctAnswer: 0,
  hint: "Use conservation of momentum to compute final speed.",
  explanation: "Using \\( m_1 v_1 + m_2 (-v_2) = (m_1 + m_2)v_f \\), solving for \\( v_f \\) gives approximately 2 m/s."
},
{
  question: `<p>A 5000 kg freight car moving at 4 km/hr collides and couples with an 8000 kg freight car which is initially at rest. The approximate common final speed of these two cars is:</p>`,
  choices: ["1 km/h", "1.3 km/h", "1.5 km/h", "2.5 km/h"],
  correctAnswer: 2,
  hint: "Apply conservation of momentum to this inelastic collision.",
  explanation: "Using \\( m_1 v_1 + m_2 v_2 = (m_1 + m_2) v_f \\), solving gives approximately 1.5 km/h."
},
{
  question: `<p>Two carts are held together. Cart 1 is more massive than Cart 2. As they are forced apart by a compressed spring between them, which of the following will have the same magnitude for both carts?</p>`,
  choices: ["change of velocity", "force", "speed", "velocity"],
  correctAnswer: 0,
  hint: "Focus on what the spring applies equally to both objects.",
  explanation: "The force applied by the spring is the same on both carts by Newton’s third law. The change in momentum is equal and opposite, so the change in velocity is the same in magnitude."
},
{
  question: `<p>A ball with a mass of 0.50 kg and a speed of 6 m/s collides perpendicularly with a wall and bounces off with a speed of 4 m/s in the opposite direction. What is the magnitude of the impulse acting on the ball?</p>`,
  choices: ["1 Ns", "5 Ns", "2 m/s", "10 m/s"],
  correctAnswer: 1,
  hint: "Impulse is change in momentum.",
  explanation: "Initial momentum: \( (0.50)(6) = 3 \text{ kg·m/s} \), final momentum: \( (0.50)(-4) = -2 \text{ kg·m/s} \). Change in momentum = \( 3 - (-2) = 5 \text{ Ns} \)."
},
{
  question: `<p>A cart with mass 2m has a velocity v before it strikes another cart of mass 3m at rest. The two carts couple and move off together with a velocity of:</p>`,
  choices: [
    "\\( \\frac{v}{5} \\)",
    "\\( \\frac{2v}{5} \\)",
    "\\( \\frac{2v}{3} \\)",
    "\\( \\frac{2}{5}^{1/2} v \\)"
  ],
  correctAnswer: 1,
  hint: "Use conservation of momentum: total initial momentum = total final momentum.",
  explanation: "Initial momentum = 2m(v), final momentum = \( (2m + 3m)v_f \). Solving gives \( v_f = \\frac{2v}{5} \\)."
},
{
  question: `<p>A 50 kg skater at rest on a frictionless rink throws a 2 kg ball, giving the ball a velocity of 10 m/s. Which statement describes the skater’s subsequent motion?</p>`,
  choices: [
    "0.4 m/s in the same direction as the ball's motion.",
    "0.4 m/s in the opposite direction of the ball's motion.",
    "2 m/s in the same direction as the ball's motion.",
    "2 m/s in the opposite direction of the ball's motion."
  ],
  correctAnswer: 1,
  hint: "Consider momentum conservation between the ball and skater.",
  explanation: "Initial momentum is zero. Final total momentum is zero. The skater must move in the opposite direction. Using \( m_1 v_1 = m_2 v_2 \), solving gives 0.4 m/s opposite."
},
{
  question: `<p>A student initially at rest on a frictionless frozen pond throws a 1 kg hammer in one direction. After the throw, the hammer moves off in one direction while the student moves off in the other direction. Which of the following correctly describes the above situation?</p>`,
  choices: [
    "The hammer will have the momentum with the greater magnitude.",
    "The student will have the momentum with the greater magnitude.",
    "The hammer will have the greater kinetic energy.",
    "The student will have the greater kinetic energy."
  ],
  correctAnswer: 2,
  hint: "Momentum is equal in magnitude but kinetic energy depends on mass.",
  explanation: "Both objects have equal and opposite momentum. Since the student is more massive and moves slower, the lighter hammer has higher kinetic energy (due to the \( v^2 \) factor in kinetic energy)."
},
{
  question: `<p>Two toy cars with different masses originally at rest are pushed apart by a spring between them. Which TWO of the following statements would be true?</p>`,
  choices: [
    "both toy cars will acquire equal but opposite momenta",
    "both toy cars will acquire equal kinetic energies",
    "the more massive toy car will acquire the least speed",
    "the smaller toy car will experience an acceleration of the greatest magnitude"
  ],
  correctAnswer: 1,
  hint: "Compare momentum and kinetic energy for each mass.",
  explanation: "Both cars must have equal and opposite momentum (conservation). But because the more massive car has less speed, kinetic energies are not equal."
},
{
  question: `<p>Two pucks are firmly attached by a stretched spring and are initially held at rest on a frictionless surface, as shown above. The pucks are then released simultaneously. If puck I has three times the mass of puck II, which of the following quantities is the same for both pucks as the spring pulls the two pucks toward each other?</p><img src="https://i.ibb.co/d4crZvgF/Screen-Shot-2025-06-18-at-2-26-37-PM.png" width="300">`,
  choices: ["Speed", "Magnitude of acceleration", "Kinetic energy", "Magnitude of momentum"],
  correctAnswer: 3,
  hint: "Remember that momentum is conserved in an internal force situation.",
  explanation: "Because the pucks are pulled by an internal force (spring), they will have equal and opposite momenta — so their momentum magnitudes are equal."
},
{
  question: `<p>Which of the following is true when an object of mass m moving on a horizontal frictionless surface hits and sticks to an object of mass M > m, which is initially at rest on the surface?</p>`,
  choices: [
    "The collision is elastic.",
    "The momentum of the objects that are stuck together has a smaller magnitude than the initial momentum of the less-massive object.",
    "The speed of the objects that are stuck together will be less than the initial speed of the less massive object.",
    "The direction of motion of the objects that are stuck together depends on whether the hit is a head-on collision."
  ],
  correctAnswer: 2,
  hint: "Think about what happens to speed after an inelastic collision.",
  explanation: "When two objects stick together, the combined mass is greater than the smaller object alone, so the final speed must be less than the initial speed of the lighter object."
},
{
  question: `<p>Two objects having the same mass travel toward each other on a flat surface each with a speed of 1.0 meter per second relative to the surface. The objects collide head-on and are reported to rebound after the collision, each with a speed of 2.0 meters per second relative to the surface. Which of the following assessments of this report is most accurate?</p>`,
  choices: [
    "Momentum was not conserved therefore the report is false.",
    "If potential energy was released to the objects during the collision the report could be true.",
    "If the objects had different masses the report could be true.",
    "If the surface was inclined the report could be true."
  ],
  correctAnswer: 1,
  hint: "How could the speeds after the collision increase?",
  explanation: "Since speeds increased, there must have been some external energy added to the system — for example, potential energy stored in a spring being released."
},
{
  question: `<p>A solid metal ball and a hollow plastic ball of the same external radius are released from rest in a large vacuum chamber. When each has fallen 1 meter, they both have the same:</p>`,
  choices: ["inertia", "speed", "momentum", "change in potential energy"],
  correctAnswer: 1,
  hint: "In a vacuum, what happens to falling objects of different masses?",
  explanation: "In a vacuum, objects fall at the same rate regardless of mass or shape. After falling the same distance, they have the same speed."
},
{
  question: `<p>A railroad car of mass m is moving at speed v when it collides with a second railroad car of mass M which is at rest. The two cars lock together instantaneously and move along the track. What is the kinetic energy of the cars immediately after the collision?</p>`,
  choices: [
    "\\( \\frac{1}{2} m v^2 \\)",
    "\\( \\frac{1}{2} (M + m)(mv / M)^2 \\)",
    "\\( \\frac{1}{2} (M + m)(M v / m)^2 \\)",
    "\\( \\frac{1}{2} (M + m)(mv / (m + M))^2 \\)"
  ],
  correctAnswer: 3,
  hint: "Use conservation of momentum first, then calculate new kinetic energy.",
  explanation: "After locking together, total momentum is conserved. Solve for new velocity, then use that velocity to compute kinetic energy."
},
{
  question: `<p>An open cart on a level surface is rolling without frictional loss through a vertical downpour of rain, as shown above. As the cart rolls, an appreciable amount of rainwater accumulates in the cart. The speed of the cart will:</p><img src="https://i.ibb.co/MkYP65x9/Screen-Shot-2025-06-18-at-2-26-50-PM.png" width="300">`,
  choices: [
    "increase because of conservation of mechanical energy",
    "decrease because of conservation of momentum",
    "decrease because of conservation of mechanical energy",
    "remain the same because the raindrops are falling perpendicular to the direction of the cart's motion"
  ],
  correctAnswer: 1,
  hint: "Momentum, not energy, governs the speed of the cart here.",
  explanation: "As mass accumulates in the cart from the rain, total momentum remains constant. But with increasing mass, speed must decrease."
},
{
  question: `<p>The magnitude of the momentum of the object is increasing in which of the cases?</p><img src="https://i.ibb.co/y7jCLMW/Screen-Shot-2025-06-18-at-2-27-05-PM.png" width="300">`,
  choices: ["II only", "III only", "I and II only", "I and III only"],
  correctAnswer: 1,
  hint: "Think about whether velocity is increasing.",
  explanation: "Momentum increases when velocity increases. In case III, the graph shows increasing slope, meaning increasing velocity and increasing momentum."
},
{
  question: `<p>The sum of the forces on the object is zero in which of the cases?</p><img src="https://i.ibb.co/y7jCLMW/Screen-Shot-2025-06-18-at-2-27-05-PM.png" width="300">`,
  choices: ["II only", "III only", "I and II only", "I and III only"],
  correctAnswer: 2,
  hint: "If net force is zero, velocity is constant.",
  explanation: "In cases I and II, the velocity is constant (either constant slope or flat), which means net force is zero."
},
{
  question: `<p>An empty sled of mass M moves without friction across a frozen pond at speed \\( v_0 \\). Two objects are dropped vertically into the sled one at a time: first an object of mass m and then an object of mass 2m. Afterward the sled moves with speed \\( v_f \\). What would be the final speed of the sled if the objects were dropped into it in reverse order?</p>`,
  choices: ["\\( \\frac{v_f}{3} \\)", "\\( \\frac{v_f}{2} \\)", "\\( v_f \\)", "\\( 2v_f \\)"],
  correctAnswer: 2,
  hint: "Does the order of adding mass affect total momentum?",
  explanation: "Since the objects are dropped vertically, no external horizontal forces act, so horizontal momentum is conserved regardless of order — final speed remains \\( v_f \\)."
},
{
  question: `<p>A student obtains data on the magnitude of force applied to an object as a function of time and displays the data on the graph shown. The increase in the momentum of the object between \\( t = 0 \\) s and \\( t = 4 \\) s is most nearly:</p><img src="https://i.ibb.co/d0T3WG4T/Screen-Shot-2025-06-18-at-2-27-25-PM.png" width="300">`,
  choices: ["40 N·s", "50 N·s", "60 N·s", "80 N·s"],
  correctAnswer: 2,
  hint: "Impulse equals the area under the force vs. time graph.",
  explanation: "Impulse \\( = F \\times t = \\text{area under graph} \\). Add areas of the rectangular and triangular regions — result is 60 N·s."
},
{
  question: `<p>How does an air mattress protect a stunt person landing on the ground after a stunt?</p>`,
  choices: [
    "It reduces the kinetic energy loss of the stunt person.",
    "It reduces the momentum change of the stunt person.",
    "It shortens the stopping time of the stunt person and increases the force applied during the landing.",
    "It lengthens the stopping time of the stunt person and reduces the force applied during the landing."
  ],
  correctAnswer: 3,
  hint: "Think about impulse and stopping time.",
  explanation: "The air mattress increases stopping time, which reduces the average force (since impulse = force × time = momentum change)."
},
{
  question: `<p>Two objects, A and B, initially at rest, are "exploded" apart by the release of a coiled spring that was compressed between them. As they move apart, the velocity of object A is 5 m/s and the velocity of object B is -2 m/s. The ratio of the mass of object A to the mass of object B, \\( \\frac{m_A}{m_B} \\), is:</p>`,
  choices: ["\\( \\frac{4}{25} \\)", "\\( \\frac{2}{5} \\)", "\\( \\frac{5}{2} \\)", "\\( \\frac{25}{4} \\)"],
  correctAnswer: 1,
  hint: "Use conservation of momentum to relate masses and velocities.",
  explanation: "Since initial momentum is zero, final momentum is also zero. Set up equation: \\( m_A (5) = m_B (2) \\), solving gives \\( \\frac{m_A}{m_B} = \\frac{2}{5} \\)."
},
{
  question: `<p>The two blocks of masses \\( M \\) and \\( 2M \\) shown above initially travel at the same speed \\( v \\) but in opposite directions. They collide and stick together. How much mechanical energy is lost to other forms of energy during the collision?</p><img src="https://i.ibb.co/3Ydwyczw/Screen-Shot-2025-06-18-at-2-27-39-PM.png" width="300">`,
  choices: [
    "\\( \\frac{1}{2} M v^2 \\)",
    "\\( \\frac{3}{4} M v^2 \\)",
    "\\( \\frac{4}{3} M v^2 \\)",
    "\\( \\frac{3}{2} M v^2 \\)"
  ],
  correctAnswer: 2,
  hint: "Compare initial and final kinetic energy.",
  explanation: "Compute initial kinetic energy for both blocks. After collision, compute final kinetic energy. The difference is the energy lost."
},
{
  question: `<p>Two particles of equal mass \\( m_0 \\), moving with equal speeds \\( v_0 \\) along paths inclined at 60° to the x-axis as shown, collide and stick together. Their velocity after the collision has magnitude:</p><img src="https://i.ibb.co/tMZG1NX8/Screen-Shot-2025-06-18-at-2-27-53-PM.png" width="300">`,
  choices: [
    "\\( \\frac{v_0}{4} \\)",
    "\\( \\frac{v_0}{2} \\)",
    "\\( \\frac{\\sqrt{3} v_0}{2} \\)",
    "\\( v_0 \\)"
  ],
  correctAnswer: 1,
  hint: "Break vectors into components and sum them.",
  explanation: "Combine momentum components along x and y, then use Pythagorean theorem to find the magnitude of resulting velocity."
},
{
  question: `<p>The graph shows the force on an object of mass \\( M \\) as a function of time. For the time interval 0 to 4 s, the total change in the momentum of the object is:</p><img src="https://i.ibb.co/VWRz6f0N/Screen-Shot-2025-06-18-at-2-28-08-PM.png" width="300">`,
  choices: ["40 kg·m/s", "20 kg·m/s", "0 kg·m/s", "-20 kg·m/s"],
  correctAnswer: 2,
  hint: "Total impulse is area under curve — watch for positive and negative areas.",
  explanation: "Positive and negative areas cancel exactly, giving zero net impulse — so no change in momentum."
},
{
  question: `<p>As shown in the top view, a disc of mass \\( m \\) is moving horizontally to the right with speed \\( v \\) on a table with negligible friction when it collides with a second disc of mass \\( 2m \\). The second disc is moving horizontally to the right with speed \\( \\frac{v}{2} \\) at the moment before impact. The two discs stick together upon impact. The kinetic energy of the composite body immediately after the collision is:</p><img src="https://i.ibb.co/0RGmg22W/Screen-Shot-2025-06-18-at-2-28-20-PM.png" width="300">`,
  choices: [
    "\\( \\frac{1}{6} m v^2 \\)",
    "\\( \\frac{1}{2} m v^2 \\)",
    "\\( \\frac{2}{3} m v^2 \\)",
    "\\( \\frac{9}{8} m v^2 \\)"
  ],
  correctAnswer: 2,
  hint: "Use conservation of momentum to find velocity after collision, then compute kinetic energy.",
  explanation: "Compute total initial momentum, solve for final velocity, then plug into \\( \\frac{1}{2} M v^2 \\) for the composite system."
},
{
  question: `<p>A moving glider on a frictionless air track collides with a second glider that is initially at rest. Which of the following is always the same before and after the collision?</p>`,
  choices: ["the total kinetic energy of the gliders", "the total momentum of the gliders", "the kinetic energy of each glider", "the speed of each glider"],
  correctAnswer: 3,
  hint: "Consider what is conserved in all types of collisions.",
  explanation: "Momentum is always conserved in all collisions. Kinetic energy may not be conserved unless the collision is elastic."
},
{
  question: `<p>A ball bounces elastically off a smooth, frictionless surface with an initial angle \\( \\theta \\) to the horizontal. Compared to its initial velocity, the horizontal component of the ball’s velocity after the bounce is:</p>`,
  choices: [
    "reversed and smaller",
    "reversed and the same",
    "the same",
    "zero"
  ],
  correctAnswer: 0,
  hint: "What happens to the horizontal velocity in an elastic, frictionless bounce?",
  explanation: "Because there is no friction, horizontal velocity is unchanged in magnitude but reversed in direction."
},
{
  question: `<p>Two blocks of masses \\( m \\) and \\( 2m \\) are placed on a frictionless surface, with a compressed spring of negligible mass between them. The spring is released and the blocks are pushed apart. Which of the following is true about the forces acting on the blocks while the spring is pushing them apart?</p><img src="https://i.ibb.co/jsxhK7n/Screen-Shot-2025-06-18-at-2-28-46-PM.png" width="300">`,
  choices: [
    "Each block feels a force of different magnitude.",
    "Each block feels a force of the same magnitude.",
    "The lighter block feels a greater force.",
    "The heavier block feels a greater force."
  ],
  correctAnswer: 1,
  hint: "Newton’s third law applies between the spring and the blocks.",
  explanation: "According to Newton’s third law, the forces between the spring and the blocks are equal in magnitude and opposite in direction."
},
{
  question: `<p>A system of two particles has no net external force acting on it. Which of the following statements about the system must be true?</p><img src="https://i.ibb.co/5WjL16rM/Screen-Shot-2025-06-18-at-2-28-59-PM.png" width="300">`,
  choices: [
    "The particles cannot be accelerating.",
    "The momentum of the system is constant.",
    "The kinetic energy of the system is constant.",
    "The particles must move in opposite directions."
  ],
  correctAnswer: 3,
  hint: "What happens to momentum when no external force acts?",
  explanation: "When no external force acts on a system, its total momentum is conserved — constant in both magnitude and direction."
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