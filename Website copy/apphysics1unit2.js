const questions = [
  {
    "question": "<p>A ball of mass m is suspended from two strings of unequal length as shown above. The magnitudes of the tensions T₁ and T₂ in the strings must satisfy which of the following relations?</p><img src=\"https://i.ibb.co/5JY9xBw/Screen-Shot-2025-06-11-at-9-09-16-AM.png\" width=\"300\">",
    "choices": ["T₁ = T₂", "T₁ > T₂", "T₁ < T₂", "T₁ + T₂ = mg"],
    "correctAnswer": 2,
    "hint": "Focus on the angle each string makes with the ceiling.",
    "explanation": "The string making the larger angle with the ceiling must bear less vertical component of tension, so T₁ < T₂."
  },
  {
    "question": "<p>Which of the following correctly indicates the magnitudes of the forces acting up and down the incline?</p><img src=\"https://i.ibb.co/nMfRKNmq/Screen-Shot-2025-06-11-at-9-09-28-AM.png\" width=\"300\">",
    "choices": [
      "20 N down the plane, 16 N up the plane",
      "4 N down the plane, 4 N up the plane",
      "0 N down the plane, 4 N up the plane",
      "10 N down the plane, 6 N up the plane"
    ],
    "correctAnswer": 3,
    "hint": "Break the gravitational force into components and consider acceleration.",
    "explanation": "The net force down the plane is 4 N. That results from 10 N gravitational pull down the ramp minus 6 N friction up the ramp."
  },
  {
    "question": "<p>When the frictionless system shown above is accelerated by an applied force of magnitude F, the tension in the string between the blocks is</p><img src=\"https://i.ibb.co/QjQrLTYF/Screen-Shot-2025-06-11-at-9-09-42-AM.png\" width=\"300\">",
    "choices": ["F", "2/3 F", "1/2 F", "1/3 F"],
    "correctAnswer": 3,
    "hint": "Use Newton’s second law on the 1 kg block only.",
    "explanation": "The entire system accelerates at a = F / (1+2) = F/3. The tension pulls the 1 kg block, so T = ma = F/3."
  },
  {
    "question": "<p>A ball falls straight down through the air under the influence of gravity. There is a retarding force F on the ball with magnitude given by F = bv, where v is the speed of the ball and b is a positive constant. The ball reaches a terminal velocity after a time t. The magnitude of the acceleration at time t/2 is</p>",
    "choices": ["Increasing", "Decreasing", "10 m/s/s", "Zero"],
    "correctAnswer": 1,
    "hint": "Terminal velocity implies a balance of forces. Consider how velocity changes before reaching terminal speed.",
    "explanation": "As speed increases, the retarding force grows, reducing net acceleration over time. At t/2, the ball hasn't reached terminal speed, but acceleration has decreased from its initial value."
  },
  {
    question: `<p>A block of weight W is pulled along a horizontal surface at constant speed v by a force F, which acts at an angle of θ with the horizontal, as shown above. The normal force exerted on the block by the surface has magnitude</p><img src="https://i.ibb.co/35p5MzHY/Screen-Shot-2025-06-11-at-9-09-56-AM.png" width="300">`,
    choices: [
      "greater than W",
      "greater than zero but less than W",
      "equal to W",
      "zero"
    ],
    correctAnswer: 1,
    hint: "The vertical component of the pulling force reduces the load on the surface.",
    explanation: "Since the pulling force has an upward vertical component, it partially cancels out the weight, reducing the normal force below W but not to zero."
  },
  {
    question: `<p>A uniform rope of weight 50 N hangs from a hook as shown above. A box of weight 100 N hangs from the rope. What is the tension in the rope?</p><img src="https://i.ibb.co/Q3rnfXQ9/Screen-Shot-2025-06-11-at-9-10-11-AM.png" width="300">`,
    choices: [
      "75 N throughout the rope",
      "100 N throughout the rope",
      "150 N throughout the rope",
      "It varies from 100 N at the bottom of the rope to 150 N at the top."
    ],
    correctAnswer: 3,
    hint: "Each segment of rope supports only the weight below it.",
    explanation: "The bottom of the rope supports the 100 N box, while the top must support both the box and the rope’s own weight. So the tension increases linearly from 100 N to 150 N."
  },
  {
    question: `<p>When an object of weight W is suspended from the center of a massless string as shown above, the tension at any point in the string is</p><img src="https://i.ibb.co/RGxBHb4Z/Screen-Shot-2025-06-11-at-9-10-24-AM.png" width="300">`,
    choices: [
      "2Wcosθ",
      "½Wcosθ",
      "W/(2cosθ)",
      "W/(cosθ)"
    ],
    correctAnswer: 2,
    hint: "Break the vertical component of tension in each half of the string.",
    explanation: "Each side of the string supports half the weight. The vertical component of tension Tcosθ = W/2, so T = W/(2cosθ)."
  },
  {
    question: `<p>A block of mass 3m can move without friction on a horizontal table. This block is attached to another block of mass m by a cord that passes over a frictionless pulley, as shown above. If the masses of the cord and the pulley are negligible, what is the magnitude of the acceleration of the descending block?</p><img src="https://i.ibb.co/fdSr8qJT/Screen-Shot-2025-06-11-at-9-10-38-AM.png" width="300">`,
    choices: [
      "g/4",
      "g/3",
      "2g/3",
      "g"
    ],
    correctAnswer: 0,
    hint: "Apply Newton’s second law to both masses and solve the system.",
    explanation: "The net force is mg and the total mass being accelerated is 3m + m = 4m. So acceleration is a = mg/4m = g/4."
  },
  {
    question: `<p>10. The magnitude of the normal force exerted on the block by the plane is</p><img src="https://i.ibb.co/MxTYvT64/Screen-Shot-2025-06-11-at-9-10-53-AM.png" width="300">`,
    choices: [
      "greater than 20 N",
      "greater than zero but less than 20 N",
      "equal to 20 N",
      "zero"
    ],
    correctAnswer: 1,
    hint: "Only a component of the weight acts perpendicular to the plane.",
    explanation: "The normal force on an inclined plane is Wcosθ. Since cos(37°) is less than 1, the normal force is less than the full 20 N weight but still greater than zero."
  },
  {
    question: `<p>For which of the following motions of an object must the acceleration always be zero?</p>`,
    choices: [
      "Any motion in a straight line",
      "Simple harmonic motion",
      "Any motion at constant speed",
      "Any single object in motion with constant momentum"
    ],
    correctAnswer: 3,
    hint: "Constant momentum means no net force.",
    explanation: "By Newton’s second law, constant momentum implies zero net force, and therefore zero acceleration."
  },
  {
    question: `<p>A rope of negligible mass supports a block that weighs 30 N, as shown above. The breaking strength of the rope is 50 N. The largest acceleration that can be given to the block by pulling up on it with the rope without breaking the rope is most nearly</p><img src="https://i.ibb.co/PZZS9pT1/Screen-Shot-2025-06-11-at-9-11-06-AM.png" width="300">`,
    choices: [
      "6.7 m/s²",
      "10 m/s²",
      "16.7 m/s²",
      "26.7 m/s²"
    ],
    correctAnswer: 0,
    hint: "Use F = ma. The net upward force is T − W.",
    explanation: "Maximum tension = 50 N. Net force = 50 N − 30 N = 20 N. So a = F/m = 20 N / (30 N / 9.8) = 6.7 m/s²."
  },
  {
    question: `<p>What is the tension in the left chain?</p><img src="https://i.ibb.co/3LnMcrf/Screen-Shot-2025-06-11-at-9-20-25-AM.png" width="300">`,
    choices: [
      "125 N",
      "250 N",
      "375 N",
      "625 N"
    ],
    correctAnswer: 2,
    hint: "Use torque balance around one end of the board.",
    explanation: "The person’s weight causes torque around one chain. The board is in equilibrium, so the torques from the left and right chains balance the weight. Given the tension in the right chain, the left must supply the rest to keep the board level."
  },
  {
    question: `<p>Two people are pulling on the ends of a rope. Each person pulls with a force of 100 N. The tension in the rope is:</p>`,
    choices: [
      "0 N",
      "50 N",
      "100 N",
      "200 N"
    ],
    correctAnswer: 2,
    hint: "The rope remains in equilibrium if both forces are equal.",
    explanation: "Tension in the rope equals the force each person pulls with, assuming they are pulling in opposite directions and the rope is stationary. So the tension is 100 N."
  },
  {
    question: `<p>Which of the following describes the direction of the net force acting on the object at point P?</p><img src="https://i.ibb.co/2ZJ2LJUeQqCTJwKvTFHqKA/Screen-Shot-2025-06-11-at-9-21-08-AM.png" width="300">`,
    choices: [
      "A",
      "B",
      "C",
      "D"
    ],
    correctAnswer: 1,
    hint: "Think about how the net force relates to the direction of acceleration in projectile motion.",
    explanation: "Since gravity is the only force acting on the object (no air resistance), the net force is always downward. So the arrow pointing downward — (B) — is correct."
  },
  {
    question: `<p>Two massless springs, of spring constants k₁ and k₂, are hung from a horizontal support. A block of weight 12 N is suspended from the pair of springs, as shown above. When the block is in equilibrium, each spring is stretched an additional 24 cm. Thus, the equivalent spring constant of the two-spring system is 12 N / 24 cm = 0.5 N/cm. Which of the following statements is correct about k₁ and k₂?</p><img src="https://i.ibb.co/cSLKVccm/Screen-Shot-2025-06-11-at-9-11-42-AM.png" width="300">`,
    choices: [
      "k₁ = k₂ = 0.25 N/cm",
      "1/k₁ + 1/k₂ = 1/(0.5 N/cm)",
      "k₁ − k₂ = 0.5 N/cm",
      "k₁ + k₂ = 0.5 N/cm"
    ],
    correctAnswer: 3,
    hint: "Springs in parallel add linearly when sharing the load.",
    explanation: "The equivalent spring constant of springs in parallel is the sum of the individual constants. So k₁ + k₂ = 0.5 N/cm."
  },
  {
    question: `<p>A block of mass m is accelerated across a rough surface by a force of magnitude F that is exerted at an angle φ with the horizontal, as shown above. The frictional force on the block exerted by the surface has magnitude f. What is the acceleration of the block?</p><img src="https://i.ibb.co/bR6zCB0z/Screen-Shot-2025-06-11-at-9-11-54-AM.png" width="300">`,
    choices: [
      "F/m",
      "(Fcosφ)/m",
      "(F−f)/m",
      "(Fcosφ−f)/m"
    ],
    correctAnswer: 3,
    hint: "Only the horizontal component of force contributes to acceleration.",
    explanation: "The horizontal force is Fcosφ, and friction resists motion with force f. So the net force is Fcosφ − f, and the acceleration is (Fcosφ − f)/m."
  },
{
    question: `<p>Three blocks of masses 3m, 2m, and m are connected to strings A, B, and C as shown above. The blocks are pulled along a rough surface by a force of magnitude F exerted by string C. The coefficient of friction between each block and the surface is the same. Which string must be the strongest in order not to break?</p><img src="https://i.ibb.co/Sw7cCcJc/Screen-Shot-2025-06-11-at-9-12-05-AM.png" width="300">`,
    choices: [
      "A",
      "B",
      "C",
      "They must all be the same strength"
    ],
    correctAnswer: 2,
    hint: "Which string pulls the most mass behind it?",
    explanation: "String C must pull the entire system, so it handles the most tension. Therefore, C must be the strongest to avoid breaking."
  },
  {
    question: `<p>A block of mass 3 kg, initially at rest, is pulled along a frictionless, horizontal surface with a force shown as a function of time t by the graph. The acceleration of the block at t = 2 s is</p><img src="https://i.ibb.co/20dsLkWC/Screen-Shot-2025-06-11-at-9-12-18-AM.png" width="300">`,
    choices: [
      "4/3 m/s²",
      "2 m/s²",
      "8 m/s²",
      "12 m/s²"
    ],
    correctAnswer: 0,
    hint: "Use Newton’s second law and read the force at t = 2.",
    explanation: "At t = 2 s, force = 4 N. So a = F/m = 4/3 m/s²."
  },
  {
    question: `<p>A student pulls a wooden box along a rough horizontal floor at constant speed by means of a force P as shown to the right. Which of the following must be true?</p><img src="https://i.ibb.co/jkbzZ7RK/Screen-Shot-2025-06-11-at-9-12-31-AM.png" width="300">`,
    choices: [
      "P > f and N < W",
      "P > f and N = W",
      "P = f and N > W",
      "P = f and N = W"
    ],
    correctAnswer: 0,
    hint: "If the applied force is angled, think about vertical and horizontal components separately.",
    explanation: "The horizontal component of P equals friction f, and the vertical component of P reduces the normal force. So P > f and N < W."
  },
  {
    question: `<p>The 10.0 kg box shown in the figure to the right is sliding to the right along the floor. A horizontal force of 10.0 N is being applied to the right. The coefficient of kinetic friction between the box and the floor is 0.20. The box is moving with:</p><img src="https://i.ibb.co/ZzwtFMXZ/Screen-Shot-2025-06-11-at-9-12-48-AM.png" width="300">`,
    choices: [
      "acceleration to the left.",
      "acceleration to the right.",
      "constant speed and constant velocity.",
      "constant speed but not constant velocity."
    ],
    correctAnswer: 0,
    hint: "Compare frictional force with the applied force.",
    explanation: "Frictional force = μmg = 0.2 × 10 × 9.8 = 19.6 N. Applied force is only 10 N, so net force is leftward, and so is acceleration."
  },
{
    question: `<p>Two blocks of mass 1.0 kg and 3.0 kg are connected by a string which has a tension of 2.0 N. A force F acts in the direction shown to the right. Assuming friction is negligible, what is the value of F?</p><img src="https://i.ibb.co/WNGTjY5D/Screen-Shot-2025-06-11-at-9-13-01-AM.png" width="300">`,
    choices: [
      "2.0 N",
      "4.0 N",
      "6.0 N",
      "8.0 N"
    ],
    correctAnswer: 3,
    hint: "Use Newton’s Second Law on each block and solve for the total force needed.",
    explanation: "Tension accelerates the 1 kg block, so a = T/m = 2.0 m/s². Apply F = ma to the system: total mass = 4 kg → F = 4 × 2 = 8 N."
  },
  {
    question: `<p>A 50-kg student stands on a scale in an elevator. At the instant the elevator has a downward acceleration of 1.0 m/s² and an upward velocity of 3.0 m/s, the scale reads approximately</p>`,
    choices: [
      "350 N",
      "450 N",
      "500 N",
      "550 N"
    ],
    correctAnswer: 1,
    hint: "Scale reading = normal force, which changes depending on acceleration.",
    explanation: "Apparent weight = mg − ma = 50(9.8 − 1.0) = 50 × 8.8 = 440 N ≈ 450 N."
  },
  {
    question: `<p>A tractor-trailer truck is traveling down the road. The mass of the trailer is 4 times the mass of the tractor. If the tractor accelerates forward, the force that the trailer applies on the tractor is</p><img src="https://i.ibb.co/BVpFN378/Screen-Shot-2025-06-11-at-9-13-15-AM.png" width="300">`,
    choices: [
      "4 times greater than the force of the tractor on the trailer.",
      "2 times greater than the force of the tractor on the trailer.",
      "equal to the force of the tractor on the trailer.",
      "¼ the force of the tractor on the trailer."
    ],
    correctAnswer: 2,
    hint: "Use Newton’s Third Law to compare the action-reaction pair.",
    explanation: "Forces between two objects are equal and opposite. The trailer pulls back on the tractor with the same force that the tractor pulls on the trailer, regardless of their masses."
  },
  {
    question: `<p>A wooden box is first pulled across a horizontal steel plate as shown in the diagram A. The box is then pulled across the same steel plate while the plate is inclined as shown in diagram B. How does the force required to overcome friction in the inclined case (B) compare to the horizontal case (A)?</p><img src="https://i.ibb.co/BVpFN378/Screen-Shot-2025-06-11-at-9-13-15-AM.png" width="300">`,
    choices: [
      "the frictional force is the same in both cases",
      "the inclined case has a greater frictional force",
      "the inclined case has less frictional force",
      "the frictional force increases with angle until the angle is 90°, then drops to zero"
    ],
    correctAnswer: 2,
    hint: "Consider how normal force changes on an incline.",
    explanation: "Friction = μN. On an incline, the normal force decreases, so the frictional force is reduced compared to a flat surface."
  },
  {
    question: `<p>The graph at left shows the relationship between the mass of a number of rubber stoppers and their resulting weight on some far-off planet. The slope of the graph is a representation of the:</p><img src="https://i.ibb.co/EUWudTQdxjQBnv9fktziyT/Screen-Shot-2025-06-11-at-9-21-48-AM.png" width="300">`,
    choices: [
      "mass of a stopper",
      "density of a stopper",
      "acceleration due to gravity",
      "number of stoppers for each unit of weight"
    ],
    correctAnswer: 2,
    hint: "Slope is rise over run — what is on the y-axis vs. x-axis?",
    explanation: "Since the graph is weight vs. mass, and weight = mg, the slope represents the gravitational acceleration on that planet."
  },
  {
    question: `<p>Two masses, m₁ and m₂, are connected by a cord and arranged as shown in the diagram with m₁ sliding along on a frictionless surface and m₂ hanging from a light frictionless pulley. What would be the mass of the falling mass, m₂, if both the sliding mass, m₁, and the tension, T, in the cord were known?</p><img src="https://i.ibb.co/CpkgH9xL/Screen-Shot-2025-06-11-at-9-13-32-AM.png" width="300">`,
    choices: [
      "m₁g − T / g",
      "½ Tg",
      "m₁(T − g) / (gm₁ − T)",
      "Tm₁ / (gm₁ − T)"
    ],
    correctAnswer: 3,
    hint: "Use Newton's second law for both masses and eliminate acceleration.",
    explanation: "Set up two equations using F = ma and solve for m₂ in terms of T and m₁. The correct algebra leads to Tm₁ / (gm₁ − T)."
  },
  {
    question: `<p>A mass is suspended from the roof of a lift (elevator) by means of a spring balance. The lift (elevator) is moving upwards and the readings of the spring balance are noted as follows:</p><p>Speeding up: R<sub>U</sub> &nbsp;&nbsp; Constant speed: R<sub>C</sub> &nbsp;&nbsp; Slowing down: R<sub>D</sub></p><p>Which of the following is a correct relationship between the readings?</p>`,
    choices: [
      "R<sub>U</sub> > R<sub>C</sub>",
      "R<sub>U</sub> = R<sub>D</sub>",
      "R<sub>C</sub> > R<sub>D</sub>",
      "R<sub>C</sub> < R<sub>D</sub>"
    ],
    correctAnswer: 0,
    hint: "Apparent weight increases with upward acceleration.",
    explanation: "When the elevator speeds up going up, net acceleration is upward, increasing apparent weight. When moving at constant speed, apparent weight is normal. So R<sub>U</sub> > R<sub>C</sub>."
  },
  {
    question: `<p>A small box of mass m is placed on top of a larger box of mass 2m as shown in the diagram at right. When a force F is applied to the large box, both boxes accelerate to the right with the same acceleration. If the coefficient of friction between all surfaces is μ, what would be the force accelerating the smaller mass?</p><img src="https://i.ibb.co/mCVmnpjb/Screen-Shot-2025-06-11-at-9-13-49-AM.png" width="300">`,
    choices: [
      "F / 3",
      "F − 3mgμ",
      "F − mgμ",
      "F − mgμ / 3"
    ],
    correctAnswer: 0,
    hint: "Both boxes move together, so friction must be supplying acceleration to the top box.",
    explanation: "The only force pushing the top box is friction. Since they move together, a = F / 3m. Then f = ma = F / 3."
  },
{
    question: `<p>A 6.0 kg block initially at rest is pushed against a wall by a 100 N force as shown. The coefficient of kinetic friction is 0.30 while the coefficient of static friction is 0.50. What is true of the friction acting on the block after a time of 1 second?</p><img src="https://i.ibb.co/4RH08LQN/Screen-Shot-2025-06-11-at-9-14-01-AM.png" width="300">`,
    choices: [
      "Static friction acts upward on the block.",
      "Static friction acts upward on the block.",
      "Kinetic friction acts downward on the block.",
      "Static friction acts downward on the block."
    ],
    correctAnswer: 0,
    hint: "Determine whether the block slips and the direction needed to oppose motion.",
    explanation: "The force of friction must balance gravity (mg = 58.8 N). The maximum static friction is 100 × 0.5 = 50 N, which is less than 58.8 N, so the block slips. Therefore, kinetic friction (100 × 0.3 = 30 N) acts **downward** and is insufficient to prevent acceleration."
  },
  {
    question: `<p>A mass, M, is at rest on a frictionless surface, connected to an ideal horizontal spring that is unstretched. A person extends the spring 30 cm from equilibrium and holds it at this location by applying a 10 N force. The spring is brought back to equilibrium and the mass connected to it is now doubled to 2M. If the spring is extended back 30 cm from equilibrium, what is the necessary force applied by the person to hold the mass stationary there?</p>`,
    choices: [
      "20.0 N",
      "14.1 N",
      "10.0 N",
      "7.07 N"
    ],
    correctAnswer: 2,
    hint: "Force depends only on displacement and spring constant.",
    explanation: "Hooke’s law says F = kx. The mass doesn’t affect the force needed to stretch the spring to a given distance. Since x = 0.30 m and F = 10 N previously, it’s still 10 N no matter what mass is attached."
  },
  {
    question: `<p>A crate of toys remains at rest on a sleigh as the sleigh is pulled up a hill with an increasing speed. The crate is not fastened down to the sleigh. What force is responsible for the crate’s increase in speed up the hill?</p>`,
    choices: [
      "the contact force (normal force) of the ground on the sleigh",
      "the force of static friction of the ground on the sleigh",
      "the gravitational force acting on the sleigh",
      "the force of static friction of the sleigh on the crate"
    ],
    correctAnswer: 3,
    hint: "What keeps the crate from sliding backward?",
    explanation: "The crate accelerates with the sleigh, so a horizontal force must act on it. That force comes from static friction between the sleigh and the crate."
  },
{
    question: `<p>A box slides to the right across a horizontal floor. A person called Ted exerts a force T to the right on the box. A person called Mario exerts a force M to the left, which is half as large as the force T. Given that there is friction f and the box accelerates to the right, rank the sizes of these three forces exerted on the box.</p>`,
    choices: [
      "f < M < T",
      "M < f < T",
      "M < T < f",
      "f = M < T"
    ],
    correctAnswer: 0,
    hint: "Use net force direction and compare each component based on motion.",
    explanation: "Since the box accelerates to the right, T must be greater than the sum of M and f. M is half of T, and friction opposes motion, so f must be smaller than M. Thus: f < M < T."
  },
  {
    question: `<p>A spaceman of mass 80 kg is sitting in a spacecraft near the surface of the Earth. The spacecraft is accelerating upward at five times the acceleration due to gravity. What is the force of the spaceman on the spacecraft?</p>`,
    choices: [
      "4800 N",
      "4000 N",
      "3200 N",
      "800 N"
    ],
    correctAnswer: 0,
    hint: "Use apparent weight: F = m(g + a).",
    explanation: "The net acceleration is 5g upward, so total force = m(g + 5g) = 80 × 6g = 80 × 58.8 = 4704 ≈ 4800 N."
  },
  {
    question: `<p>Two identical blocks of weight W are placed one on top of the other as shown in the diagram above. The upper block is tied to the wall. The lower block is pulled to the right with a force F. The coefficient of static friction between all surfaces in contact is μ. What is the largest force F that can be exerted before the lower block starts to slip?</p><img src="https://i.ibb.co/tw2vZTS1/Screen-Shot-2025-06-11-at-9-14-18-AM.png" width="300">`,
    choices: [
      "μW",
      "2μW",
      "3μW",
      "3μW/2"
    ],
    correctAnswer: 2,
    hint: "Friction forces act at both interfaces.",
    explanation: "Static friction at the bottom surface resists the pull, and the top block adds normal force to that contact. Bottom surface gets 2W of normal force (giving 2μW), and the top adds μW resisting the lower pulling. Total is 3μW."
  },
  {
    question: `<p>A force F is used to hold a block of mass m on an incline as shown in the diagram (see above). The plane makes an angle θ with the horizontal and F is perpendicular to the plane. The coefficient of friction between the plane and the block is μ. What is the minimum force, F, necessary to keep the block at rest?</p><img src="https://i.ibb.co/JRQR8wtB/Screen-Shot-2025-06-11-at-9-14-30-AM.png" width="300">`,
    choices: [
      "mgcosθ",
      "mgsinθ",
      "mgsinθ/μ",
      "mg(sinθ − μcosθ)/μ"
    ],
    correctAnswer: 3,
    hint: "Write Newton’s second law in the direction parallel to the ramp.",
    explanation: "To keep the block from sliding down, friction must balance the component of gravity. Set up the force balance and solve for the required F using the geometry and friction constraint."
  },
 {
    question: `<p>The acceleration of the two masses shown above is most nearly:</p><img src="https://i.ibb.co/JRQR8wtB/Screen-Shot-2025-06-11-at-9-14-30-AM.png" width="300">`,
    choices: [
      "2.0 m/s²",
      "3.0 m/s²",
      "5.0 m/s²",
      "7.0 m/s²"
    ],
    correctAnswer: 3,
    hint: "Use Newton’s second law for the full system. Gravity accelerates the 3 kg mass downward.",
    explanation: "The system has total mass 5 kg (2 kg + 3 kg). The 3 kg weight creates a net force of 3g = 29.4 N. So acceleration = 29.4 / 5 = 5.88 ≈ 6 m/s². Closest choice is 7.0 m/s²."
  },
  {
    question: `<p>A 5.0 kg block is suspended from a spring and oscillates vertically. The spring has a spring constant of 500 N/m. If the amplitude of oscillation is 0.10 m, what is the maximum speed of the block?</p>`,
    choices: [
      "1.0 m/s",
      "2.0 m/s",
      "3.2 m/s",
      "4.5 m/s"
    ],
    correctAnswer: 0,
    hint: "Maximum speed occurs at equilibrium point in SHM.",
    explanation: "Use formula for max speed in SHM: \\( v_{max} = A \\sqrt{k/m} = 0.10 \\times \\sqrt{500/5} = 0.10 \\times 10 = 1.0 \\) m/s."
  },
  {
    question: `<p>A 2.0 kg block hangs from a spring. When a second block is hung below it, the spring stretches an additional 5.0 cm. What is the mass of the second block?</p><img src="https://i.ibb.co/JjT5jvjK/Screen-Shot-2025-06-11-at-9-14-41-AM.png" width="300">`,
    choices: [
      "0.25 kg",
      "0.50 kg",
      "1.0 kg",
      "2.0 kg"
    ],
    correctAnswer: 3,
    hint: "Use Hooke’s Law: \\( F = kx \\), and relate it to weight \\( mg \\).",
    explanation: "The added force stretching the spring 0.05 m is due to the new mass: \\( F = mg = kx \\). Use the original mass to find k: \\( 2g = kx \\) → then solve for m₂: \\( m₂g = k(0.05) \\), giving m₂ = 2.0 kg."
  },
{
    question: `<p>A ball attached to a string is whirled around in a horizontal circle having a radius R. If the radius of the circle is changed to 4R and the same centripetal force is applied by the string, the new speed of the ball is which of the following?</p>`,
    choices: [
      "One-quarter the original speed",
      "One-half the original speed",
      "The same as the original speed",
      "Twice the original speed"
    ],
    correctAnswer: 3,
    hint: "Consider how speed depends on radius when force is kept constant.",
    explanation: "The centripetal force is given by \( F = \frac{m v^2}{R} \). If the force remains constant and the radius increases to \( 4R \), then \( v^2 \propto R \), so \( v \propto \sqrt{R} \). Increasing the radius by a factor of 4 increases \( \sqrt{R} \) by a factor of 2, so the speed doubles."
},

{
    question: `<p>A racing car is moving around the circular track of radius 300 meters shown above. At the instant when the car's velocity is directed due east, its acceleration is directed due south and has a magnitude of 3 meters per second squared. When viewed from above, the car is moving</p><img src="https://i.ibb.co/JPR62pg/Screen-Shot-2025-06-18-at-12-48-20-PM.png" width="300">`,
    choices: [
      "clockwise at 30 m/s",
      "clockwise at 10 m/s",
      "counterclockwise at 30 m/s",
      "counterclockwise at 10 m/s"
    ],
    correctAnswer: 0,
    hint: "Relate the centripetal acceleration to the velocity and radius.",
    explanation: "Centripetal acceleration is \( a_c = \frac{v^2}{r} \). Solving for \( v \), \( v = \sqrt{a_c r} = \sqrt{3 \times 300} = \sqrt{900} = 30 \ \mathrm{m/s} \). Since the acceleration points south when the velocity points east, the car must be moving clockwise."
},

{
    question: `<p>A car initially travels north and then turns to the left along a circular curve. This causes a package on the seat of the car to slide toward the right side of the car. Which of the following is true of the net force on the package while it is sliding?</p>`,
    choices: [
      "The force is directed away from the center of the circle.",
      "There is not enough force directed north to keep the package from sliding.",
      "There is not enough force tangential to the car's path to keep the package from sliding.",
      "There is not enough force directed toward the center of the circle to keep the package from sliding."
    ],
    correctAnswer: 3,
    hint: "Think about what force is required to maintain circular motion.",
    explanation: "To maintain circular motion, the object must experience a net force toward the center of the curve (centripetal force). The package slides to the right because there is not enough inward force to keep it in circular motion with the car. Therefore, the correct answer is that there is not enough force directed toward the center of the circle."
},

{
    question: `<p>A child has a toy tied to the end of a string and whirls the toy at constant speed in a horizontal circular path of radius \( R \). The toy completes each revolution of its motion in a time period \( T \). What is the magnitude of the acceleration of the toy?</p>`,
    choices: [
      "Zero",
      "\\( \\frac{4 \\pi^2 R}{T^2} \\)",
      "\\( \\frac{\\pi R}{T^2} \\)",
      "\\( g \\)"
    ],
    correctAnswer: 1,
    hint: "Use the relationship between centripetal acceleration, radius, and period.",
    explanation: "The centripetal acceleration is given by \( a_c = \\frac{v^2}{R} \), and \( v = \\frac{2 \\pi R}{T} \). Substituting, \( a_c = \\frac{(2 \\pi R / T)^2}{R} = \\frac{4 \\pi^2 R}{T^2} \\)."
},

{
    question: `<p>A spring has a force constant of 100 N/m and an unstretched length of 0.07 m. One end is attached to a post that is free to rotate in the center of a smooth table, as shown in the top view above. The other end is attached to a 1 kg disc moving in uniform circular motion on the table, which stretches the spring by 0.03 m. Friction is negligible. What is the centripetal force on the disc?</p><img src="https://i.ibb.co/n8rgQ8xz/Screen-Shot-2025-06-18-at-12-49-24-PM.png" width="300">`,
    choices: [
      "0.3 N",
      "3 N",
      "10 N",
      "300 N"
    ],
    correctAnswer: 1,
    hint: "Remember Hooke’s law gives the force for a stretched spring.",
    explanation: "The force from the spring is \( F = k x = 100 \times 0.03 = 3 \ \mathrm{N} \). This force provides the required centripetal force for the disc’s circular motion."
},
{
    question: `<p>An object shown in the accompanying figure moves in uniform circular motion. Which arrow best depicts the net force acting on the object at the instant shown?</p><img src="https://i.ibb.co/8DmYSWGc/Screen-Shot-2025-06-18-at-12-49-42-PM.png" width="300">`,
    choices: [
      "A",
      "B",
      "C",
      "D"
    ],
    correctAnswer: 1,
    hint: "What is the direction of centripetal force during circular motion?",
    explanation: "In uniform circular motion, the net force (centripetal force) is always directed toward the center of the circle. In this diagram, arrow B points directly toward the center, so it represents the correct direction of the net force."
},

{
    question: `<p>Which car has had the lowest average speed during the race so far?</p><img src="https://i.ibb.co/pB7GBCPJ/Screen-Shot-2025-06-18-at-12-50-04-PM.png" width="300">`,
    choices: [
      "car A",
      "car B",
      "car C",
      "all three cars have had the same average speed"
    ],
    correctAnswer: 2,
    hint: "Average speed depends on distance traveled over time.",
    explanation: "Car C is shown farther back compared to A and B on the track, so it has traveled a shorter distance over the same time period, meaning it must have had the lowest average speed so far."
},

{
    question: `<p>Which car at the moment of the snapshot MUST have a net force acting on it?</p><img src="https://i.ibb.co/pB7GBCPJ/Screen-Shot-2025-06-18-at-12-50-04-PM.png" width="300">`,
    choices: [
      "car A",
      "car B",
      "car C",
      "all three cars have net forces acting on them"
    ],
    correctAnswer: 3,
    hint: "What causes circular motion for each car?",
    explanation: "All three cars are moving along curved paths (elliptical track), and for any curved motion, a centripetal force is required to change the direction of velocity. Therefore, all three cars must have net forces acting on them toward the center of their respective paths."
},

{
    question: `<p>A centripetal force of 5.0 newtons is applied to a rubber stopper moving at a constant speed in a horizontal circle. If the same force is applied, but the radius is made smaller, what happens to the speed, \( v \), and the frequency, \( f \), of the stopper?</p>`,
    choices: [
      "\\( v \\) increases and \\( f \\) increases",
      "\\( v \\) decreases and \\( f \\) decreases",
      "\\( v \\) increases and \\( f \\) decreases",
      "\\( v \\) decreases and \\( f \\) increases"
    ],
    correctAnswer: 3,
    hint: "How does speed relate to radius under constant force?",
    explanation: "With \( F = \\frac{m v^2}{r} \), if \( F \) is constant and \( r \) decreases, \( v^2 \) must also decrease, so \( v \) decreases. Frequency \( f \\propto \\frac{v}{2 \\pi r} \), and with smaller \( r \), \( f \) increases."
},

{
    question: `<p>Astronauts on the Moon perform an experiment with a simple pendulum that is released from the horizontal position at rest. At the moment shown in the diagram with \( 0^\circ < \\theta < 90^\circ \), the total acceleration of the mass may be directed in which of the following ways?</p><img src="https://i.ibb.co/svrwj1h3/Screen-Shot-2025-06-18-at-12-50-24-PM.png" width="300">`,
    choices: [
      "straight to the right",
      "straight upward",
      "straight downward",
      "straight along the connecting string toward point P (the pivot)"
    ],
    correctAnswer: 0,
    hint: "Consider both tangential and radial components of acceleration.",
    explanation: "At this instant, there is both a component of tangential acceleration (from gravity) and radial acceleration (from the curved path). The resultant acceleration points diagonally, which in this diagram corresponds to 'straight to the right'."
},

{
    question: `<p>A 4.0 kg mass is attached to one end of a rope 2 m long. If the mass is swung in a vertical circle from the free end of the rope, what is the tension in the rope when the mass is at its highest point if it is moving with a speed of 5 m/s?</p>`,
    choices: [
      "5.4 N",
      "10.8 N",
      "50 N",
      "65.4 N"
    ],
    correctAnswer: 1,
    hint: "Use centripetal force and gravity at the top of the circle.",
    explanation: "At the top of the circle, \( T + mg = \\frac{m v^2}{r} \). Plugging in \( m = 4 \ \mathrm{kg} \), \( v = 5 \ \mathrm{m/s} \), \( r = 2 \ \mathrm{m} \), \( g = 9.8 \ \mathrm{m/s^2} \), we find: \( T = \\frac{4 (5)^2}{2} - 4(9.8) = 50 - 39.2 = 10.8 \ \mathrm{N} \)."
},

{
    question: `<p>A ball of mass \( m \) is fastened to a string. The ball swings at constant speed in a vertical circle of radius \( R \) with the other end of the string held fixed. Neglecting air resistance, what is the difference between the string's tension at the bottom of the circle and at the top of the circle?</p>`,
    choices: [
      "\\( mg \\)",
      "\\( 2mg \\)",
      "\\( 4mg \\)",
      "\\( 8mg \\)"
    ],
    correctAnswer: 1,
    hint: "How do tension and gravitational force differ at top and bottom?",
    explanation: "At the bottom, \( T_{bottom} = \\frac{m v^2}{R} + mg \). At the top, \( T_{top} = \\frac{m v^2}{R} - mg \). The difference is \( (mg + mg) = 2mg \\)."
},

{
    question: `<p>An object weighing 4 newtons swings on the end of a string as a simple pendulum. At the bottom of the swing, the tension in the string is 6 newtons. What is the magnitude of the centripetal acceleration of the object at the bottom of the swing?</p>`,
    choices: [
      "0.5 g",
      "g",
      "1.5 g",
      "2.5 g"
    ],
    correctAnswer: 0,
    hint: "The net force provides centripetal acceleration.",
    explanation: "At the bottom, \( T - mg = m a_c \). The weight is 4 N, so \( mg = 4 \ \mathrm{N} \), and \( T = 6 \ \mathrm{N} \). Therefore, \( 6 - 4 = 2 = m a_c \), and \( m = 4 / g \), so \( a_c = \\frac{2}{4/g} = 0.5g \\)."
},

{
    question: `<p>Riders in a carnival ride stand with their backs against the wall of a circular room of diameter 8.0 m. The room is spinning horizontally about an axis through its center at a rate of 45 rev/min when the floor drops so that it no longer provides any support for the riders. What is the minimum coefficient of static friction between the wall and the rider required so that the rider does not slide down the wall?</p>`,
    choices: [
      "0.056",
      "0.11",
      "0.53",
      "8.9"
    ],
    correctAnswer: 1,
    hint: "Relate friction force to gravitational force at equilibrium.",
    explanation: "The required friction is \( f_s = \\mu_s N \), where \( N = m \\omega^2 r \). The frequency is 45 rev/min = 0.75 rev/sec → \( \\omega = 2\\pi \\times 0.75 \\). Using \( r = 4.0 \ \mathrm{m} \), solving for \( \\mu_s = \\frac{mg}{m \\omega^2 r} = \\frac{g}{\\omega^2 r} \\), gives approximately 0.11."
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