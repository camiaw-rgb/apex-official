const questions = [
 {
    question: `<p>A mass m attached to a horizontal massless spring with spring constant k, is set into simple harmonic motion. Its maximum displacement from its equilibrium position is A. What is the mass’s speed as it passes through its equilibrium position?</p><img src="https://i.ibb.co/6Mbtptv/Screen-Shot-2025-06-18-at-1-17-49-PM.png" width="300">`,
    choices: [
      "\\( 0 \\)",
      "\\( A \\sqrt{ \\frac{k}{m} } \\)",
      "\\( A \\sqrt{ \\frac{m}{k} } \\)",
      "\\( \\frac{1}{A} \\sqrt{ \\frac{k}{m} } \\)"
    ],
    correctAnswer: 1,
    hint: "The total mechanical energy is conserved and is purely kinetic at equilibrium.",
    explanation: "At equilibrium, all the mechanical energy is kinetic. The total energy is \( \\frac{1}{2} k A^2 \). Setting this equal to \( \\frac{1}{2} m v^2 \), solving for \( v \), we get \( v = A \\sqrt{ \\frac{k}{m} } \\)."
},

{
    question: `<p>A force F at an angle \\( \\theta \\) above the horizontal is used to pull a heavy suitcase of weight \\( mg \\) a distance \\( d \\) along a level floor at constant velocity. The coefficient of friction between the floor and the suitcase is \\( \\mu \\). The work done by the frictional force is:</p>`,
    choices: [
      "\\( -F d \\cos \\theta \\)",
      "\\( -\\mu F d \\cos \\theta \\)",
      "\\( -\\mu m g d \\)",
      "\\( -\\mu m g d \\cos \\theta \\)"
    ],
    correctAnswer: 0,
    hint: "Work is force times displacement, and friction opposes motion.",
    explanation: "The friction force is \\( \\mu m g \\), acting opposite to the direction of motion. The work done by friction is \\( - (\\mu m g) d = -F d \\cos \\theta \\) since the suitcase moves horizontally at constant velocity."
},

{
    question: `<p>A 2 kg ball is attached to a 0.80 m string and whirled in a horizontal circle at a constant speed of 6 m/s. The work done on the ball during each revolution is:</p>`,
    choices: [
      "90 J",
      "72 J",
      "16 J",
      "zero"
    ],
    correctAnswer: 3,
    hint: "Work is related to force and displacement along the direction of the force.",
    explanation: "The tension force is always perpendicular to the velocity of the ball. Since no component of force acts along the direction of motion, the work done per revolution is zero."
},

{
    question: `<p>A softball player catches a ball of mass \\( m \\), which is moving towards her with horizontal speed \\( V \\). While bringing the ball to rest, her hand moved back a distance \\( d \\). Assuming constant deceleration, the horizontal force exerted on the ball by the hand is:</p>`,
    choices: [
      "\\( \\frac{m V^2}{2 d} \\)",
      "\\( \\frac{m V^2}{d} \\)",
      "\\( \\frac{2 m V}{d} \\)",
      "\\( \\frac{m V}{d} \\)"
    ],
    correctAnswer: 0,
    hint: "Use work-energy principle: work equals change in kinetic energy.",
    explanation: "Initial kinetic energy is \\( \\frac{1}{2} m V^2 \\). Work done by force \\( F \\) over distance \\( d \\) is \\( F d = \\frac{1}{2} m V^2 \\), so \\( F = \\frac{m V^2}{2 d} \\)."
},

{
    question: `<p>A car of mass \\( m \\) slides across a patch of ice at a speed \\( v \\) with its brakes locked. It then hits dry pavement and skids to a stop in a distance \\( d \\). The coefficient of kinetic friction between the tires and the dry road is \\( \\mu \\).</p><p>If the car has a mass of \\( 2 m \\), it would have skidded a distance of:</p>`,
    choices: [
      "0.5 d",
      "d",
      "1.41 d",
      "2 d"
    ],
    correctAnswer: 1,
    hint: "How does mass affect friction and stopping distance?",
    explanation: "Friction force is proportional to \\( m \\), but so is kinetic energy. Since \\( F d = \\Delta KE \\), the mass cancels out, so the stopping distance is independent of mass — it remains \\( d \\)."
},

{
    question: `<p>If the car has a speed of \\( 2 v \\), it would have skidded a distance of:</p>`,
    choices: [
      "d",
      "1.41 d",
      "2 d",
      "4 d"
    ],
    correctAnswer: 3,
    hint: "Kinetic energy depends on the square of velocity.",
    explanation: "Kinetic energy is \\( \\frac{1}{2} m (2v)^2 = 4 \\times \\frac{1}{2} m v^2 \\), so energy is 4 times greater. Since \\( F d = \\Delta KE \\), the stopping distance must also increase by a factor of 4."
},

{
    question: `<p>A ball is thrown vertically upwards with a velocity \\( v \\) and an initial kinetic energy \\( E_k \\). When halfway to the top of its flight, it has a velocity and kinetic energy respectively of:</p>`,
    choices: [
      "\\( \\frac{v}{2}, \\frac{E_k}{2} \\)",
      "\\( \\frac{v}{\\sqrt{2}}, \\frac{E_k}{2} \\)",
      "\\( \\frac{v}{4}, \\frac{E_k}{2} \\)",
      "\\( \\frac{v}{2}, \\frac{E_k}{\\sqrt{2}} \\)"
    ],
    correctAnswer: 1,
    hint: "Consider energy conservation: KE decreases linearly with height.",
    explanation: "At halfway up, half of the kinetic energy is converted to potential energy. Since \\( KE = \\frac{1}{2} m v^2 \\), if \\( KE \\) is halved, velocity is reduced by \\( \\frac{1}{\\sqrt{2}} \\)."
},

{
    question: `<p>A football is kicked off the ground a distance of 50 yards downfield. Neglecting air resistance, which of the following statements would be INCORRECT when the football reaches the highest point?</p>`,
    choices: [
      "All of the ball’s original kinetic energy has been changed into potential energy.",
      "The ball’s horizontal velocity is the same as when it left the kicker’s foot.",
      "The ball will have been in the air one-half of its total flight time.",
      "The vertical component of the velocity is equal to zero."
    ],
    correctAnswer: 0,
    hint: "Does the football retain any kinetic energy at the top?",
    explanation: "At the top, vertical velocity is zero but horizontal velocity remains unchanged. Therefore, there is still horizontal kinetic energy — so statement A is incorrect."
},
{
    question: `<p>A mass \\( m \\) is attached to a spring with a spring constant \\( k \\). If the mass is set into motion by a displacement \\( d \\) from its equilibrium position, what would be the speed, \\( v \\), of the mass when it returns to equilibrium position?</p>`,
    choices: [
      "\\( \\sqrt{ \\frac{k d}{m} } \\)",
      "\\( d \\sqrt{ \\frac{k}{m} } \\)",
      "\\( \\frac{k d}{m g} \\)",
      "\\( \\sqrt{ \\frac{m g d}{k} } \\)"
    ],
    correctAnswer: 1,
    hint: "Use energy conservation between potential and kinetic energy.",
    explanation: "Total energy is conserved: \\( \\frac{1}{2} k d^2 = \\frac{1}{2} m v^2 \\). Solving for \\( v \\), we get \\( v = d \\sqrt{ \\frac{k}{m} } \\)."
},

{
    question: `<p>A fan blows the air and gives it kinetic energy. An hour after the fan has been turned off, what has happened to the kinetic energy of the air?</p>`,
    choices: [
      "It disappears",
      "It turns into potential energy",
      "It turns into thermal energy",
      "It turns into sound energy"
    ],
    correctAnswer: 2,
    hint: "Think about how air resistance and viscosity dissipate motion.",
    explanation: "The kinetic energy of the moving air is converted into thermal energy due to viscous forces and air resistance. The energy doesn’t disappear — it transforms into heat."
},

{
    question: `<p>A rock is dropped from the top of a tall tower. Half a second later another rock, twice as massive as the first, is dropped. Ignoring air resistance:</p>`,
    choices: [
      "The distance between the rocks increases while both are falling.",
      "The acceleration is greater for the more massive rock.",
      "They strike the ground more than half a second apart.",
      "They strike the ground with the same kinetic energy."
    ],
    correctAnswer: 0,
    hint: "How does gravity affect objects of different masses?",
    explanation: "Both rocks experience the same acceleration \\( g \\), but the first rock is falling for longer. The separation between the rocks increases because the first rock gains speed earlier."
},

{
    question: `<p>Which of the following is true for a system consisting of a mass oscillating on the end of an ideal spring?</p>`,
    choices: [
      "The kinetic and potential energies are equal to each other at all times.",
      "The maximum potential energy is achieved when the mass passes through its equilibrium position.",
      "The maximum kinetic energy and maximum potential energy are equal, but occur at different times.",
      "The maximum kinetic energy occurs at maximum displacement of the mass from its equilibrium position."
    ],
    correctAnswer: 2,
    hint: "When does each form of energy reach its maximum?",
    explanation: "Maximum potential energy occurs at maximum displacement; maximum kinetic energy occurs at equilibrium. Though these occur at different times, their maximum values are equal since total energy is conserved."
},

{
    question: `<p>If the potential energy is zero at point II, where will the kinetic and potential energies of the ball be equal?</p><img src="https://i.ibb.co/fVyKmKds/Screen-Shot-2025-06-18-at-1-18-24-PM.png" width="300">`,
    choices: [
      "At point II",
      "At some point between II and III",
      "At point III",
      "At some point between III and IV"
    ],
    correctAnswer: 2,
    hint: "Where would potential energy equal half the total energy?",
    explanation: "At point III (0.5 m above point II), half of the mechanical energy is potential, and half is kinetic. This is the point where energies are equal."
},

{
    question: `<p>The speed of the ball at point II is most nearly:</p><img src="https://i.ibb.co/fVyKmKds/Screen-Shot-2025-06-18-at-1-18-24-PM.png" width="300">`,
    choices: [
      "3.0 m/s",
      "4.5 m/s",
      "9.8 m/s",
      "14 m/s"
    ],
    correctAnswer: 1,
    hint: "Use conservation of energy from highest to lowest point.",
    explanation: "Using \\( mgh = \\frac{1}{2} m v^2 \\), solving for \\( v \\), with \\( h = 1 \\text{ m} \\), gives \\( v = \\sqrt{2 g h} = \\sqrt{2 (9.8)(1)} \\approx 4.4 \\text{ m/s} \\), close to 4.5 m/s."
},

{
    question: `<p>A child pushes horizontally on a box of mass \\( m \\) which moves with constant speed \\( v \\) across a horizontal floor. The coefficient of friction between the box and the floor is \\( \\mu \\). At what rate does the child do work on the box?</p>`,
    choices: [
      "\\( \\mu m g v \\)",
      "\\( m g v \\)",
      "\\( \\mu m g / v \\)",
      "\\( \\mu m g / v \\)"
    ],
    correctAnswer: 0,
    hint: "Power is force times velocity.",
    explanation: "The force needed to balance friction is \\( \\mu m g \\). The rate of doing work (power) is \\( F v = \\mu m g v \\)."
},

{
    question: `<p>A block of mass 3.0 kg is hung from a spring, causing it to stretch 12 cm at equilibrium, as shown. The 3.0 kg block is then replaced by a 4.0 kg block, and the new block is released from the position shown, at which the spring is unstretched. How far will the 4.0 kg block fall before its direction is reversed?</p><img src="https://i.ibb.co/3HtbqJw/Screen-Shot-2025-06-18-at-1-18-47-PM.png" width="300">`,
    choices: [
      "18 cm",
      "24 cm",
      "32 cm",
      "48 cm"
    ],
    correctAnswer: 2,
    hint: "Use energy conservation: gravitational PE to spring PE.",
    explanation: "Energy conservation: \\( m g x = \\frac{1}{2} k x^2 \\). Using the equilibrium stretch to find \\( k \\), then solving for the 4.0 kg case, gives \\( x = 32 \\text{ cm} \\)."
},
{
    question: `<p>A mass \\( m \\) is attached to a spring with a spring constant \\( k \\). If the mass is set into motion by a displacement \\( d \\) from its equilibrium position, what would be the speed, \\( v \\), of the mass when it returns to equilibrium position?</p>`,
    choices: [
      "\\( \\sqrt{ \\frac{k d}{m} } \\)",
      "\\( d \\sqrt{ \\frac{k}{m} } \\)",
      "\\( \\frac{k d}{m g} \\)",
      "\\( \\sqrt{ \\frac{m g d}{k} } \\)"
    ],
    correctAnswer: 1,
    hint: "Use energy conservation between potential and kinetic energy.",
    explanation: "Total energy is conserved: \\( \\frac{1}{2} k d^2 = \\frac{1}{2} m v^2 \\). Solving for \\( v \\), we get \\( v = d \\sqrt{ \\frac{k}{m} } \\)."
},

{
    question: `<p>A fan blows the air and gives it kinetic energy. An hour after the fan has been turned off, what has happened to the kinetic energy of the air?</p>`,
    choices: [
      "It disappears",
      "It turns into potential energy",
      "It turns into thermal energy",
      "It turns into sound energy"
    ],
    correctAnswer: 2,
    hint: "Think about how air resistance and viscosity dissipate motion.",
    explanation: "The kinetic energy of the moving air is converted into thermal energy due to viscous forces and air resistance. The energy doesn’t disappear — it transforms into heat."
},

{
    question: `<p>A rock is dropped from the top of a tall tower. Half a second later another rock, twice as massive as the first, is dropped. Ignoring air resistance:</p>`,
    choices: [
      "The distance between the rocks increases while both are falling.",
      "The acceleration is greater for the more massive rock.",
      "They strike the ground more than half a second apart.",
      "They strike the ground with the same kinetic energy."
    ],
    correctAnswer: 0,
    hint: "How does gravity affect objects of different masses?",
    explanation: "Both rocks experience the same acceleration \\( g \\), but the first rock is falling for longer. The separation between the rocks increases because the first rock gains speed earlier."
},

{
    question: `<p>Which of the following is true for a system consisting of a mass oscillating on the end of an ideal spring?</p>`,
    choices: [
      "The kinetic and potential energies are equal to each other at all times.",
      "The maximum potential energy is achieved when the mass passes through its equilibrium position.",
      "The maximum kinetic energy and maximum potential energy are equal, but occur at different times.",
      "The maximum kinetic energy occurs at maximum displacement of the mass from its equilibrium position."
    ],
    correctAnswer: 2,
    hint: "When does each form of energy reach its maximum?",
    explanation: "Maximum potential energy occurs at maximum displacement; maximum kinetic energy occurs at equilibrium. Though these occur at different times, their maximum values are equal since total energy is conserved."
},

{
    question: `<p>If the potential energy is zero at point II, where will the kinetic and potential energies of the ball be equal?</p><img src="https://i.ibb.co/fVyKmKds/Screen-Shot-2025-06-18-at-1-18-24-PM.png" width="300">`,
    choices: [
      "At point II",
      "At some point between II and III",
      "At point III",
      "At some point between III and IV"
    ],
    correctAnswer: 2,
    hint: "Where would potential energy equal half the total energy?",
    explanation: "At point III (0.5 m above point II), half of the mechanical energy is potential, and half is kinetic. This is the point where energies are equal."
},

{
    question: `<p>The speed of the ball at point II is most nearly:</p><img src="https://i.ibb.co/fVyKmKds/Screen-Shot-2025-06-18-at-1-18-24-PM.png" width="300">`,
    choices: [
      "3.0 m/s",
      "4.5 m/s",
      "9.8 m/s",
      "14 m/s"
    ],
    correctAnswer: 1,
    hint: "Use conservation of energy from highest to lowest point.",
    explanation: "Using \\( mgh = \\frac{1}{2} m v^2 \\), solving for \\( v \\), with \\( h = 1 \\text{ m} \\), gives \\( v = \\sqrt{2 g h} = \\sqrt{2 (9.8)(1)} \\approx 4.4 \\text{ m/s} \\), close to 4.5 m/s."
},

{
    question: `<p>A child pushes horizontally on a box of mass \\( m \\) which moves with constant speed \\( v \\) across a horizontal floor. The coefficient of friction between the box and the floor is \\( \\mu \\). At what rate does the child do work on the box?</p>`,
    choices: [
      "\\( \\mu m g v \\)",
      "\\( m g v \\)",
      "\\( \\mu m g / v \\)",
      "\\( \\mu m g / v \\)"
    ],
    correctAnswer: 0,
    hint: "Power is force times velocity.",
    explanation: "The force needed to balance friction is \\( \\mu m g \\). The rate of doing work (power) is \\( F v = \\mu m g v \\)."
},

{
    question: `<p>A block of mass 3.0 kg is hung from a spring, causing it to stretch 12 cm at equilibrium, as shown. The 3.0 kg block is then replaced by a 4.0 kg block, and the new block is released from the position shown, at which the spring is unstretched. How far will the 4.0 kg block fall before its direction is reversed?</p><img src="https://i.ibb.co/3HtbqJw/Screen-Shot-2025-06-18-at-1-18-47-PM.png" width="300">`,
    choices: [
      "18 cm",
      "24 cm",
      "32 cm",
      "48 cm"
    ],
    correctAnswer: 2,
    hint: "Use energy conservation: gravitational PE to spring PE.",
    explanation: "Energy conservation: \\( m g x = \\frac{1}{2} k x^2 \\). Using the equilibrium stretch to find \\( k \\), then solving for the 4.0 kg case, gives \\( x = 32 \\text{ cm} \\)."
},
{
    question: `<p>A rock of mass \\( m \\) is thrown horizontally off a building from a height \\( h \\), as shown above. The speed of the rock as it leaves the thrower’s hand at the edge of the building is \\( v_0 \\). What is the kinetic energy of the rock just before it hits the ground?</p><img src="https://i.ibb.co/zTLW29wx/Screen-Shot-2025-06-18-at-1-19-03-PM.png" width="300">`,
    choices: [
      "\\( m g h \\)",
      "\\( \\frac{1}{2} m v_0^2 \\)",
      "\\( \\frac{1}{2} m v_0^2 - m g h \\)",
      "\\( \\frac{1}{2} m v_0^2 + m g h \\)"
    ],
    correctAnswer: 3,
    hint: "Use conservation of energy: initial KE + PE = final KE.",
    explanation: "The rock gains kinetic energy as it falls. Total KE at impact = initial KE \\( + m g h \\), so \\( \\frac{1}{2} m v_0^2 + m g h \\)."
},

{
    question: `<p>A sphere of mass \\( m_1 \\), which is attached to a spring, is displaced downward from its equilibrium position as shown above left and released from rest. A sphere of mass \\( m_2 \\), which is suspended from a string of length \\( L \\), is displaced to the right as shown above right and released from rest so that it swings as a simple pendulum with small amplitude. Assume that both spheres undergo simple harmonic motion. Which of the following is true for both spheres?</p><img src="https://i.ibb.co/mrRFjG1h/Screen-Shot-2025-06-18-at-1-19-25-PM.png" width="300">`,
    choices: [
      "The maximum kinetic energy is attained as the sphere passes through its equilibrium position.",
      "The minimum gravitational potential energy is attained as the sphere passes through its equilibrium position.",
      "The maximum gravitational potential energy is attained when the sphere reaches its point of release.",
      "The maximum total energy is attained only as the sphere passes through its equilibrium position."
    ],
    correctAnswer: 0,
    hint: "Where in SHM is velocity (and KE) largest?",
    explanation: "In SHM, velocity (and thus kinetic energy) is maximal at equilibrium, because all potential energy has been converted to kinetic energy at that point."
},

{
    question: `<p>A pendulum consists of a ball of mass \\( m \\) suspended at the end of a massless cord of length \\( L \\) as shown. The pendulum is drawn aside through an angle of \\( 60^\circ \\) with the vertical and released. At the low point of its swing, the speed of the pendulum ball is:</p><img src="https://i.ibb.co/b5VzqFNN/Screen-Shot-2025-06-18-at-1-19-50-PM.png" width="300">`,
    choices: [
      "\\( \\sqrt{ g L } \\)",
      "\\( \\sqrt{ 2 g L } \\)",
      "\\( \\frac{1}{2} g L \\)",
      "\\( g L \\)"
    ],
    correctAnswer: 0,
    hint: "Use energy conservation between highest and lowest points.",
    explanation: "Potential energy lost equals kinetic energy gained: \\( m g h = \\frac{1}{2} m v^2 \\). Solving for \\( v \\), with \\( h = L (1 - \\cos 60^\circ) \\), yields \\( v = \\sqrt{ g L (1 - 0.5) } = \\sqrt{ 0.5 g L } \\), closest to \\( \\sqrt{ g L } \\)."
},

{
    question: `<p>A rock is lifted for a certain time by a force \\( F \\) that is greater in magnitude than the rock’s weight \\( W \\). The change in kinetic energy of the rock during this time is equal to the:</p>`,
    choices: [
      "work done by the net force \\( (F - W) \\)",
      "work done by \\( F \\) alone",
      "work done by \\( W \\) alone",
      "difference in the potential energy of the rock before and after this time"
    ],
    correctAnswer: 0,
    hint: "Think about what causes the change in velocity.",
    explanation: "Only the net force \\( (F - W) \\) contributes to a change in velocity (and thus KE). The weight opposes the motion, so only the net work adds kinetic energy."
},

{
    question: `<p>A block on a horizontal frictionless plane is attached to a spring, as shown. The block oscillates along the x-axis with amplitude \\( A \\). Which of the following statements about energy is correct?</p><img src="https://i.ibb.co/99zv6YZq/Screen-Shot-2025-06-18-at-1-20-32-PM.png" width="300">`,
    choices: [
      "The potential energy of the spring is at a minimum at \\( x = 0 \\).",
      "The potential energy of the spring is at a minimum at \\( x = A \\).",
      "The kinetic energy of the block is at a minimum at \\( x = 0 \\).",
      "The kinetic energy of the block is at a maximum at \\( x = A \\)."
    ],
    correctAnswer: 0,
    hint: "Where is the spring unstretched?",
    explanation: "At \\( x = 0 \\), the spring is unstretched, so its potential energy is zero (minimum). At this point, kinetic energy is maximal."
},

{
    question: `<p>An object is dropped from rest from a certain height. Air resistance is negligible. After falling a distance \\( d \\), the object’s kinetic energy is proportional to which of the following?</p>`,
    choices: [
      "\\( 1 / d^2 \\)",
      "\\( 1 / d \\)",
      "\\( \\sqrt{ d } \\)",
      "\\( d \\)"
    ],
    correctAnswer: 3,
    hint: "Relate gravitational potential energy to distance fallen.",
    explanation: "Gravitational potential energy lost = \\( m g d \\), which is converted into kinetic energy. Therefore, KE is directly proportional to \\( d \\)."
},

{
    question: `<p>An object is projected vertically upward from ground level. It rises to a maximum height \\( H \\). If air resistance is negligible, which of the following must be true for the object when it is at a height \\( H / 2 \\)?</p>`,
    choices: [
      "Its speed is half of its initial speed.",
      "Its kinetic energy is half of its initial kinetic energy.",
      "Its potential energy is half of its initial potential energy.",
      "Its total mechanical energy is half of its initial value."
    ],
    correctAnswer: 1,
    hint: "How is kinetic energy related to height?",
    explanation: "At \\( H/2 \\), half of the initial potential energy has been gained. By conservation of energy, the remaining energy is kinetic — exactly half of the initial KE."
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