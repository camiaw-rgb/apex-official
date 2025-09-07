const questions = [
  {
    question: `<p>When the frictionless system shown above is accelerated by an applied force of magnitude F, the tension in the string between the blocks is</p><img src="https://i.ibb.co/Mk5hk9fz/Screen-Shot-2025-05-03-at-1-12-27-AM.png" width="400">`,
    choices: ["2F", "F", "½ F", "1/3 F"],
    correctAnswer: 3,
    hint: "Analyze the net force on the 1 kg block using Newton’s second law.",
    explanation: "The system accelerates at F/3 because total mass is 3 kg. The 1 kg block is pulled with tension T, so T = 1*(F/3) = F/3."
  },
  {
    question: `<p>A 100-newton weight is suspended by two cords as shown in the figure above. The tension in the slanted cord is</p><img src="https://i.ibb.co/r9VtRRW/Screen-Shot-2025-05-03-at-1-13-44-AM.png" width="250">`,
    choices: ["50 N", "100 N", "150 N", "200 N"],
    correctAnswer: 3,
    hint: "Break the tension in the angled cord into vertical and horizontal components.",
    explanation: "The slanted cord must support the full weight in the vertical direction: T·sin(30°) = 100 N, so T = 200 N."
  },
  {
    question: `<p>Two blocks are pushed along a horizontal frictionless surface by a force of 20 newtons to the right, as shown above. The force that the 2-kilogram block exerts on the 3-kilogram block is</p><img src="https://i.ibb.co/67Bp1YhP/Screen-Shot-2025-05-03-at-1-14-24-AM.png" width="400">`,
    choices: ["8 newtons to the left", "8 newtons to the right", "10 newtons to the left", "12 newtons to the right"],
    correctAnswer: 0,
    hint: "Find acceleration first, then apply Newton's second law to one block.",
    explanation: "Total mass is 5 kg. So acceleration = 20 N / 5 kg = 4 m/s². For the 3 kg block: F = ma = 12 N. The only way for that to happen is if the 2 kg block pushes it with 8 N to the left."
  },
  {
    question: `<p>Two 0.60-kilogram objects are connected by a thread that passes over a light, frictionless pulley, as shown above. The objects are initially held at rest. If a third object with a mass of 0.30 kilogram is added on top of one of the 0.60-kilogram objects as shown and the objects are released, the magnitude of the acceleration of the 0.30-kilogram object is most nearly</p><img src="https://i.ibb.co/VKdYm1F/Screen-Shot-2025-05-03-at-1-15-08-AM.png" width="300">`,
    choices: ["10.0 m/s²", "6.0 m/s²", "3.0 m/s²", "2.0 m/s²"],
    correctAnswer: 3,
    hint: "Use net force = total mass × acceleration and solve for acceleration.",
    explanation: "Net force = (0.90 − 0.60)g = 0.30 × 9.8 = 2.94 N, total mass = 1.5 kg → a = 2.94 / 1.5 ≈ 2.0 m/s²."
  },
{
    question: `<p>A block of mass 5 kilograms lies on an inclined plane, as shown above. The horizontal and vertical supports for the plane have lengths of 4 meters and 3 meters, respectively. The coefficient of friction between the plane and the block is 0.3. The magnitude of the force F necessary to pull the block up the plane with constant speed is most nearly</p><img src="https://i.ibb.co/F4FvTC1S/Screen-Shot-2025-05-03-at-1-15-57-AM.png" width="350">`,
    choices: ["30 N", "42 N", "49 N", "50 N"],
    correctAnswer: 1,
    hint: "Constant speed means zero acceleration. Account for both friction and component of weight.",
    explanation: "To find the force needed to pull the block up, add the parallel component of weight (mg·sinθ) and friction (μ·N = μ·mg·cosθ). θ = arctan(3/4)."
  },
  {
    question: `<p>The position of a toy locomotive moving on a straight track along the x-axis is given by the equation x = t³ - 6t² + 9t, where x is in meters and t is in seconds. The net force on the locomotive is equal to zero when t is equal to</p>`,
    choices: ["zero", "2 s", "3 s", "4 s"],
    correctAnswer: 1,
    hint: "The net force is proportional to acceleration, which is the second derivative of position.",
    explanation: "x = t³ - 6t² + 9t → a = d²x/dt² = 6t - 12. Set acceleration to zero: 6t - 12 = 0 → t = 2 s."
  },
  {
    question: `<p>What is the acceleration of the block?</p><img src="https://i.ibb.co/KzDVWQ2Z/Screen-Shot-2025-05-03-at-1-17-02-AM.png" width="350">`,
    choices: ["F/m", "(Fcosφ)/m", "(F-f)/m", "(Fcosφ-f)/m"],
    correctAnswer: 3,
    hint: "Decompose the force F into horizontal components and subtract friction.",
    explanation: "The net force is Fcosφ - f. Then use Newton’s second law: a = Fnet / m."
  },
  {
    question: `<p>What is the coefficient of friction between the block and the surface?</p><img src="https://i.ibb.co/KzDVWQ2Z/Screen-Shot-2025-05-03-at-1-17-02-AM.png" width="350">`,
    choices: ["f/mg", "mg/f", "(mg - Fcosφ)/f", "f/(mg - Fsinφ)"],
    correctAnswer: 3,
    hint: "Friction equals coefficient of friction times normal force. Rearrange to solve.",
    explanation: "Normal force is mg - Fsinφ. So μ = f / (mg - Fsinφ)."
  },
{
    question: `<p>Three blocks of masses 3m, 2m, and m are connected to strings A, B, and C as shown above. The blocks are pulled along a rough surface by a force of magnitude F exerted by string C. The coefficient of friction between each block and the surface is the same. Which string must be the strongest in order not to break?</p><img src="https://i.ibb.co/996XN5XQ/Screen-Shot-2025-05-03-at-1-17-15-AM.png" width="400">`,
    choices: ["A", "B", "C", "They must all be the same strength."],
    correctAnswer: 2,
    hint: "The string closest to the force handles the tension for all the blocks.",
    explanation: "String C pulls the entire system, so it must overcome both the total friction and accelerate all the masses. Therefore, it requires the greatest tension."
  },
  {
    question: `<p>The acceleration of the block at t = 2 s is</p><img src="https://i.ibb.co/bjLMbT7K/Screen-Shot-2025-05-03-at-1-17-31-AM.png" width="400">`,
    choices: ["3/4 m/s²", "4/3 m/s²", "2 m/s²", "8 m/s²"],
    correctAnswer: 1,
    hint: "Acceleration is force divided by mass. Use the graph to get the force at t = 2 s.",
    explanation: "At t = 2 s, the force is 4 N. a = F/m = 4 N / 3 kg = 4/3 m/s²."
  },
  {
    question: `<p>The speed of the block at t = 2 s is</p><img src="https://i.ibb.co/bjLMbT7K/Screen-Shot-2025-05-03-at-1-17-31-AM.png" width="400">`,
    choices: ["4/3 m/s", "8/3 m/s", "4 m/s", "8 m/s"],
    correctAnswer: 0,
    hint: "Find area under the force/mass curve from t = 0 to t = 2 to get change in velocity.",
    explanation: "Acceleration changes linearly (since F increases linearly). Average a = (0 + 4/3)/2 = 2/3. Δv = a·t = (2/3)(2) = 4/3 m/s."
  },
  {
    question: `<p>An object weighing 300 N is suspended by means of two cords, as shown above. The tension in the horizontal cord is</p><img src="https://i.ibb.co/WNQzsFn9/Screen-Shot-2025-05-03-at-1-17-47-AM.png" width="300">`,
    choices: ["0 N", "150 N", "210 N", "300 N"],
    correctAnswer: 3,
    hint: "Use trigonometry to resolve vertical and horizontal components of tension.",
    explanation: "Vertical component of slanted cord must equal 300 N → Tsin(45°) = 300 → T = 300/√2. The horizontal cord must balance Tcos(45°) = 300/√2, which is also ≈ 300 N."
  },
{
    question: `<p>Which figure best represents the free-body diagram for the box if it is accelerating up the ramp?</p><img src="https://i.ibb.co/dsZ6kDS8/Screen-Shot-2025-05-03-at-1-18-01-AM.png" width="450">`,
    choices: ["Figure A", "Figure B", "Figure C", "Figure E"],
    correctAnswer: 3,
    hint: "Consider all the forces acting when the box is accelerating upward along the incline.",
    explanation: "Figure E shows friction opposing motion down the ramp, a thrust/push force F_P up the ramp, and proper orientation of weight and normal forces."
  },
  {
    question: `<p>Which figure best represents the free-body diagram for the box if it is at rest on the ramp?</p><img src="https://i.ibb.co/dsZ6kDS8/Screen-Shot-2025-05-03-at-1-18-01-AM.png" width="450">`,
    choices: ["Figure A", "Figure B", "Figure C", "Figure E"],
    correctAnswer: 2,
    hint: "At rest means forces are balanced in both directions.",
    explanation: "Figure C shows balanced components of gravitational, normal, and frictional forces when there is no motion."
  },
  {
    question: `<p>Which figure best represents the free-body diagram for the box if it is sliding down the ramp at constant speed?</p><img src="https://i.ibb.co/dsZ6kDS8/Screen-Shot-2025-05-03-at-1-18-01-AM.png" width="450">`,
    choices: ["Figure A", "Figure B", "Figure C", "Figure D"],
    correctAnswer: 2,
    hint: "Constant speed implies net force is zero. Friction opposes motion.",
    explanation: "Figure C is correct because it shows friction acting up the ramp, balancing the component of gravitational force down the ramp, and normal force perpendicular."
  },
{
    question: `<p>A horizontal force F pushes a block of mass m against a vertical wall. The coefficient of friction between the block and the wall is μ. What value of F is necessary to keep the block from slipping down the wall?</p><img src="https://i.ibb.co/k2hH2Mnn/Screen-Shot-2025-05-03-at-1-18-30-AM.png" width="300">`,
    choices: ["μ mg", "μ μ mg", "mg/μ", "mg(1 + μ)"],
    correctAnswer: 2,
    hint: "Use Newton's 2nd Law vertically, balancing friction and weight.",
    explanation: "Frictional force must balance weight: f = mg, and f = μN = μF → mg = μF → F = mg/μ."
  },
  {
    question: `<p>The velocity v of an elevator moving upward between adjacent floors is shown as a function of time t in the graph above. At which of the following times is the force exerted by the elevator floor on a passenger the least?</p><img src=" https://i.ibb.co/R4P97nBY/Screen-Shot-2025-05-03-at-1-18-45-AM.png" width="400">`,
    choices: ["1 s", "3 s", "4 s", "6 s"],
    correctAnswer: 3,
    hint: "Force depends on acceleration, which is the slope of the velocity-time graph.",
    explanation: "At t = 6 s, the elevator is decelerating the fastest (steepest negative slope), meaning the normal force is least."
  },
  {
    question: `<p>An object of mass m moves with acceleration a down a frictionless incline that makes an angle θ with the horizontal, as shown above. If N is the normal force exerted by the plane on the block, which of the following is correct?</p><img src="https://i.ibb.co/twmzmh24/Screen-Shot-2025-05-03-at-1-19-00-AM.png " width="350">`,
    choices: ["N = mg", "N = ma", "a = mg sin θ", "a = g sin θ"],
    correctAnswer: 3,
    hint: "Frictionless incline means acceleration is due to the component of weight.",
    explanation: "The component of gravity down the ramp is mg·sinθ, so a = g·sinθ."
  },
  {
    question: `<p>A skier slides at constant speed down a slope inclined at an angle φ to the horizontal, as shown above. If air resistance is negligible, the coefficient of friction μ between the skis and the snow is equal to</p><img src="https://i.ibb.co/BH3tQ98f/Screen-Shot-2025-05-03-at-1-19-17-AM.png" width="350">`,
    choices: ["1 / tan φ", "1 / cos φ", "cos φ", "tan φ"],
    correctAnswer: 3,
    hint: "Constant speed implies forces are balanced: friction = component of gravity.",
    explanation: "On an incline, μ = tan φ when the object moves at constant velocity (friction balances mg sin φ)."
  },
  {
    question: `<p>The object of mass m shown above is dropped from rest near Earth’s surface and experiences a resistive force of magnitude kv, where v is the speed of the object and k is a constant. Which of the following expressions can be used to find v as a function of time t? (Assume that the direction of the gravitational force is positive.)</p>`,
    choices: [
      "∫₀ᵛ (dv / (mg - kv)) = ∫₀ᵗ (dt / m)",
      "∫₀ᵛ (dv / (mg - kv)) = ∫₀ᵗ (dt / m)",
      "∫₀ᵛ (dv / kv) = ∫₀ᵗ (dt / m)",
      "∫₀ᵛ (mg - kv) dv = ∫₀ᵗ m dt"
    ],
    correctAnswer: 0,
    hint: "Separate variables and integrate both sides using Newton's Second Law.",
    explanation: "Set up m dv/dt = mg - kv → dv / (mg - kv) = dt / m. Integrate both sides accordingly."
  },
  {
    question: `<p>A 5 kg object is propelled from rest at time t = 0 by a net force F that always acts in the same direction. The magnitude of F in newtons is given as a function of t in seconds by F = 0.5t. What is the speed of the object at t = 4 s?</p>`,
    choices: ["0.5 m/s", "0.8 m/s", "2.0 m/s", "4.0 m/s"],
    correctAnswer: 1,
    hint: "Use Newton’s Second Law and integrate acceleration to get velocity.",
    explanation: "F = 0.5t → a = F/m = 0.1t. Integrate: v = ∫ a dt = ∫ 0.1t dt = 0.05t². At t = 4, v = 0.05(16) = 0.8 m/s."
  },
{
    question: `<p>A ball of mass m is attached to the end of a string of length Q as shown above. The ball is released from rest from position P, where the string is horizontal. It swings through position Q, where the string is vertical, and then to position R, where the string is again horizontal. What are the directions of the acceleration vectors of the ball at positions Q and R?</p><img src="https://i.ibb.co/1WWjnBj/Screen-Shot-2025-05-03-at-1-27-35-AM.png" width="450">`,
    choices: [
      "Downward, Downward",
      "Downward, To the right",
      "Upward, Downward",
      "Upward, To the left"
    ],
    correctAnswer: 2,
    hint: "Think about the direction of the net force acting at the lowest point and at the far end of a swing.",
    explanation: "At position Q, the tension must provide the centripetal force, which points upward. At position R, the ball changes direction, requiring a downward acceleration due to centripetal force."
  },
  {
    question: `<p>A spring has a force constant of 100 N/m and an unstretched length of 0.07 m. One end is attached to a post that is free to rotate in the center of a smooth table, as shown in the top view above. The other end is attached to a 1 kg disc moving in uniform circular motion on the table, which stretches the spring by 0.03 m. Friction is negligible. What is the centripetal force on the disc?</p><img src="https://i.ibb.co/gLKZ5w1N/Screen-Shot-2025-05-03-at-1-27-47-AM.png" width="400">`,
    choices: [
      "0.3 N",
      "3 N",
      "10 N",
      "300 N"
    ],
    correctAnswer: 1,
    hint: "Use Hooke’s law for the spring force: F = kx.",
    explanation: "The spring provides the centripetal force. Using F = kx = (100 N/m)(0.03 m) = 3 N."
  },
  {
    question: `<p>One end of a string is fixed. An object attached to the other end moves on a horizontal plane with uniform circular motion of radius R and frequency f. The tension in the string is Fₛ. If both the radius and frequency are doubled, the tension is</p>`,
    choices: [
      "Fₛ",
      "½ Fₛ",
      "2Fₛ",
      "4Fₛ",
      "8Fₛ"
    ],
    correctAnswer: 4,
    hint: "Tension is proportional to radius × frequency²: T ∝ Rf².",
    explanation: "Doubling radius and frequency means T ∝ (2R)(2f)² = 2 × 4 = 8. So tension becomes 8Fₛ."
  },
{
    question: `<p>A 1.6 kg ball is attached to a 1.8 m string and is swinging in circular motion horizontally at the string's full length. If the string can withstand a tension force of 87 N, what is the maximum speed the ball can travel without the string breaking?</p>`,
    choices: [
      "8.2 m/s",
      "14.3 m/s",
      "4.5 m/s",
      "9.9 m/s"
    ],
    correctAnswer: 3,
    hint: "Use the centripetal force formula and solve for velocity.",
    explanation: "The maximum tension equals the centripetal force: F = mv²/r. Solving 87 = (1.6)(v²)/1.8 gives v ≈ 9.9 m/s."
  },
  {
    question: `<p>In uniform circular motion, the net force is always directed _________.</p>`,
    choices: [
      "in the same direction as the tangential velocity",
      "away from the center of the circle",
      "nowhere; the net force will be zero",
      "toward the center of the circle"
    ],
    correctAnswer: 3,
    hint: "Think about where centripetal acceleration always points.",
    explanation: `The correct answer is "toward the center of the circle." Newton's second law tells us that the direction of the net force will be the same as the direction of the acceleration of the object.
    
    F = ma

    In uniform circular motion, the object accelerates toward the center of the circle (centripetal acceleration); the net force acts in the same direction.`
  },
  {
    question: `<p>A car moves around a circular path of radius 100 m at a velocity of 20 m/s. What is the coefficient of friction between the car and the road?</p>`,
    choices: [
      "0.4",
      "0.3",
      "0.55",
      "0.25"
    ],
    correctAnswer: 0,
    hint: "Friction provides the centripetal force required for circular motion.",
    explanation: `The force of friction is what keeps the car in circular motion, preventing it from flying off the track. In other words, the frictional force will be equal to the centripetal force.

    F<sub>c</sub> = mv²/r  
    F<sub>f</sub> = μF<sub>N</sub> = μmg  
    F<sub>c</sub> = F<sub>f</sub> → mv²/r = mgμ  
    μ = v²/(rg) = (20²)/(100×9.8) = 400/980 ≈ 0.4`
  },
{
    question: `<p>The center of mass of a uniform wire, bent in the shape shown above, is located closest to point</p>
    <img src="https://i.ibb.co/v6DPy5fx/Screen-Shot-2025-05-03-at-2-28-46-AM.png" width="400"/>`,
    choices: [
      "A",
      "B",
      "C",
      "D"
    ],
    correctAnswer: 1,
    hint: "Break the wire into straight segments and analyze the average position.",
    explanation: "The wire consists of three straight segments, and the center of mass lies closer to the longer vertical segment on the left. By computing the weighted average of segment locations, the center is closest to point B."
  },
  {
    question: `<p>Mass M₁ is moving with speed v toward stationary mass M₂. The speed of the center of mass of the system is</p>`,
    choices: [
      "(M₁ / M₂)v",
      "(1 + M₁ / M₂)v",
      "(1 + M₂ / M₁)v",
      "(M₁ / (M₁ + M₂))v"
    ],
    correctAnswer: 3,
    hint: "Use the center of mass velocity formula: v_cm = (M₁v₁ + M₂v₂) / (M₁ + M₂).",
    explanation: "M₁ is moving and M₂ is at rest, so v_cm = (M₁v)/(M₁ + M₂)."
  },
  {
    question: `<p>A piece of wire of uniform cross section is bent in the shape shown above. What are the coordinates (x̄, ȳ) of the center of mass?</p>
    <img src="https://i.ibb.co/0ywJZpxB/Screen-Shot-2025-05-03-at-2-29-23-AM.png" width="400"/>`,
    choices: [
      "(15/14, 6/7)",
      "(6/7, 6/7)",
      "(15/14, 8/7)",
      "(1,1)"
    ],
    correctAnswer: 0,
    hint: "Treat the wire as a combination of uniform rods and compute weighted averages for x and y.",
    explanation: "Each segment’s length and midpoint contribute to the average. When summed and divided by total length, it gives x̄ = 15/14, ȳ = 6/7."
  },
  {
    question: `<p>A 5-kilogram sphere is connected to a 10-kilogram sphere by a rigid rod of negligible mass, as shown above. Which of the five lettered points represents the center of mass of the sphere-rod combination?</p>
    <img src="https://i.ibb.co/RTPgkWNG/Screen-Shot-2025-05-03-at-2-30-45-AM.png" width="400"/>`,
    choices: [
      "A",
      "B",
      "C",
      "D"
    ],
    correctAnswer: 1,
    hint: "Use the center of mass formula based on masses and their distances from a reference point.",
    explanation: "The center of mass lies closer to the heavier 10 kg sphere. It's located at a distance (10×0 + 5×4)/15 = 1.33 units from point A, which is closest to point B."
  },
  {
    question: `<p>Two people are initially standing still on frictionless ice. They push on each other so that one person, of mass 120 kg, moves to the left at 2 m/s, while the other person, of mass 80 kg, moves to the right at 3 m/s. What is the velocity of their center of mass?</p>`,
    choices: [
      "Zero",
      "0.5 m/s to the left",
      "1 m/s to the right",
      "2.4 m/s to the left"
    ],
    correctAnswer: 0,
    hint: "Use conservation of momentum to evaluate the center of mass velocity.",
    explanation: "Total momentum is zero (initial velocity is zero and system is isolated), so velocity of center of mass remains zero."
  },
{
    question: `<p>The mass of Planet X is one-tenth that of the Earth, and its diameter is one-half that of the Earth. The acceleration due to gravity at the surface of Planet X is most nearly</p>`,
    choices: [
      "2 m/s²",
      "4 m/s²",
      "5 m/s²",
      "7 m/s²"
    ],
    correctAnswer: 1,
    hint: "Gravitational acceleration depends on both mass and the square of the radius.",
    explanation: "Gravitational acceleration is given by g = GM/R². Since mass is one-tenth and radius is half, g = (1/10)GM / (1/4)R² = (1/10)/(1/4) = 2.5g_earth. 2.5 × 9.8 ≈ 4 m/s²."
  },
  {
    question: `<p>A satellite travels around the Sun in an elliptical orbit as shown above. As the satellite travels from point X to point Y, which of the following is true about its speed and angular momentum?</p>`,
    choices: [
      "Increases, Remains constant",
      "Remains constant, Remains constant",
      "Decreases, Decreases",
      "Increases, Increases"
    ],
    correctAnswer: 0,
    image: "https://i.ibb.co/jkP4KF9s/Screen-Shot-2025-05-03-at-2-38-36-AM.png",
    hint: "Consider what happens to a satellite’s speed as it moves farther from the focus of the ellipse.",
    explanation: "As the satellite moves from perihelion (closest) to aphelion (farthest), speed decreases. Angular momentum remains constant in orbit due to conservation laws."
  },
  {
    question: `<p>A newly discovered planet, "Cosmo," has a mass that is 4 times the mass of the Earth. The radius of the Earth is Rₑ. The gravitational field strength at the surface of Cosmo is equal to that at the surface of the Earth if the radius of Cosmo is equal to</p>`,
    choices: [
      "½Rₑ",
      "Rₑ",
      "2Rₑ",
      "√Rₑ"
    ],
    correctAnswer: 2,
    hint: "Set g = GM/R² equal for both Earth and Cosmo, then solve for R.",
    explanation: "If g = GM/R², and we want Earth and Cosmo to have the same g, then 4M/R² = M/Rₑ² implies R = 2Rₑ."
  },
  {
    question: `<p>Two artificial satellites, 1 and 2, orbit the Earth in circular orbits having radii R₁ and R₂, respectively, as shown above. If R₂ = 2R₁, the accelerations a₂ and a₁ of the two satellites are related by which of the following?</p>`,
    choices: [
      "a₂ = ¼a₁",
      "a₂ = a₁",
      "a₂ = ½a₁",
      "a₂ = a₁/2"
    ],
    correctAnswer: 0,
    image: "https://i.ibb.co/9m9kjQ6S/Screen-Shot-2025-05-03-at-2-38-49-AM.png",
    hint: "Centripetal acceleration in circular orbit is inversely proportional to the square of the radius.",
    explanation: "Acceleration a = GM/R². If R₂ = 2R₁, then a₂ = GM/(2R₁)² = GM/4R₁² = ¼a₁."
  },
  {
    question: `<p>The radius of the Earth is approximately 6,000 kilometers. The acceleration of an astronaut in a perfectly circular orbit 300 kilometers above the Earth would be most nearly</p>`,
    choices: [
      "0.05 m/s²",
      "5 m/s²",
      "9 m/s²",
      "11 m/s²"
    ],
    correctAnswer: 2,
    hint: "Use g = GM/(R+h)² and compare it with 9.8 m/s² at Earth's surface.",
    explanation: "At 6,300 km from Earth’s center, the gravitational acceleration is (6000/6300)² × 9.8 ≈ 9 m/s²."
  },
{
    question: `<p>A satellite moves in a stable circular orbit with speed v₀ at a distance R from the center of a planet. For this satellite to move in a stable circular orbit a distance 2R from the center of the planet, the speed of the satellite must be</p>`,
    choices: [
      "v₀/2",
      "v₀/√2",
      "√2v₀",
      "2v₀"
    ],
    correctAnswer: 1,
    hint: "The orbital speed is inversely proportional to the square root of the radius.",
    explanation: "Orbital speed v = √(GM/R). If the radius doubles, then v = √(GM/2R) = v₀/√2."
  },
  {
    question: `<p>A newly discovered planet has twice the mass of the Earth, but the acceleration due to gravity on the new planet's surface is exactly the same as the acceleration due to gravity on the Earth's surface. The radius of the new planet in terms of the radius R of Earth is</p>`,
    choices: [
      "½R",
      "√2 R",
      "2R",
      "4R"
    ],
    correctAnswer: 1,
    hint: "Use the formula for gravitational acceleration and solve for R.",
    explanation: "Set GM/R² equal for both planets. If mass is 2M, then 2GM/R² = GM/Rₑ² ⇒ R² = 2Rₑ² ⇒ R = √2 Rₑ."
  },
  {
    question: `<p>A satellite S is in an elliptical orbit around a planet P, as shown above, with r₁ and r₂ being its closest and farthest distances, respectively, from the center of the planet. If the satellite has a speed v₁ at its closest distance, what is its speed at its farthest distance?</p>`,
    choices: [
      "(r₁/r₂)v₁",
      "(r₂/r₁)v₁",
      "(r₁ + r₂)/2 × v₁",
      "(r₂ − r₁)/(r₁ + r₂) × v₁"
    ],
    correctAnswer: 0,
    image: "https://i.ibb.co/sJkRTmfM/Screen-Shot-2025-05-03-at-2-39-05-AM.png",
    hint: "Apply conservation of angular momentum between periapsis and apoapsis.",
    explanation: "Angular momentum is conserved: mvr = constant. So, r₁v₁ = r₂v₂ ⇒ v₂ = (r₁/r₂)v₁."
  },
  {
    question: `<p>What forces, if any, act on the ball while it is on the way up?</p>`,
    choices: [
      "Only a decreasing gravitational force that acts downward",
      "Only an increasing gravitational force that acts downward",
      "Only a constant gravitational force that acts downward",
      "No forces act on the ball."
    ],
    correctAnswer: 0,
    hint: "Think about how gravitational force changes with distance from the asteroid.",
    explanation: "The gravitational force decreases with distance, so as the ball rises, the downward force becomes weaker."
  },
  {
    question: `<p>The acceleration of the ball at the top of its path is</p>`,
    choices: [
      "equal to the acceleration at the surface of the asteroid",
      "equal to one-half the acceleration at the surface of the asteroid",
      "equal to one-fourth the acceleration at the surface of the asteroid",
      "zero"
    ],
    correctAnswer: 2,
    hint: "Gravitational acceleration is inversely proportional to the square of the distance from the center.",
    explanation: "At the top, the distance is 2R, so g = GM/(2R)² = GM/4R², which is ¼ of the surface gravity."
  },
{
    question: `<p>The acceleration of the ball at the top of its path is</p>`,
    choices: [
      "at its maximum value for the ball's flight",
      "equal to the acceleration at the surface of the asteroid",
      "equal to one-half the acceleration at the surface of the asteroid",
      "equal to one-fourth the acceleration at the surface of the asteroid"
    ],
    correctAnswer: 3,
    hint: "Gravitational force continues to act even at the peak of motion, and it weakens with distance.",
    explanation: "Gravitational acceleration varies with the square of the distance. At the top, the ball is twice as far from the center, so acceleration is (1/2)^2 = 1/4 as strong."
  },
  {
    question: `<p>A satellite of mass M moves in a circular orbit of radius R with constant speed v.<br>True statements about this satellite include which of the following?</p><p>I. Its angular speed is v/R.<br>II. Its tangential acceleration is zero.<br>III. The magnitude of its centripetal acceleration is constant.</p>`,
    choices: [
      "I only",
      "II only",
      "I and III only",
      "I, II, and III"
    ],
    correctAnswer: 3,
    hint: "In circular motion at constant speed, direction changes but speed does not.",
    explanation: "All three statements are correct: angular speed is v/R, tangential acceleration is zero since speed is constant, and centripetal acceleration has constant magnitude."
  },
  {
    question: `<p><img src="https://i.ibb.co/zHrJfLDn/Screen-Shot-2025-05-03-at-2-39-22-AM.png"><br>Two identical stars, a fixed distance D apart, revolve in a circle about their mutual center of mass. Each star has mass M and speed v. G is the gravitational constant. Which of the following is a correct relationship among these quantities?</p>`,
    choices: [
      "v² = GM/D",
      "v² = GM/2D",
      "v² = GM/D²",
      "v² = MGD"
    ],
    correctAnswer: 1,
    hint: "Each star experiences a force from the other, and moves in a circle of radius D/2.",
    explanation: "Centripetal force is Mv²/(D/2), and gravitational force is GM²/D². Equating and solving gives v² = GM/2D."
  },
  {
    question: `<p><img src="https://i.ibb.co/BV1DhCfj/Screen-Shot-2025-05-03-at-2-39-44-AM.png"><br>The graph above shows the force of gravity on a small mass as a function of its distance R from the center of the Earth of radius R<sub>e</sub>. The work done by the force of gravity when the small mass approaches Earth from far away and is placed into a circular orbit of radius R<sub>2</sub> is best represented by the area under the curve between</p>`,
    choices: [
      "R = 0 and R = R<sub>e</sub>",
      "R = 0 and R = R<sub>2</sub>",
      "R = R<sub>e</sub> and R = R<sub>2</sub>",
      "R = R<sub>2</sub> and R = ∞"
    ],
    correctAnswer: 3,
    hint: "Gravitational work is equivalent to negative change in potential energy from infinity to orbit.",
    explanation: "The total work done to bring an object from infinity to R₂ is given by the area under the curve between R₂ and ∞."
  },
  {
    question: `<p>The escape speed for a rocket at Earth's surface is v<sub>e</sub>. What would be the rocket's escape speed from the surface of a planet with twice Earth's mass and the same radius as Earth?</p>`,
    choices: [
      "2v<sub>e</sub>",
      "√2v<sub>e</sub>",
      "v<sub>e</sub>",
      "v<sub>e</sub>/√2"
    ],
    correctAnswer: 1,
    hint: "Escape speed depends on the square root of the planet’s mass over its radius.",
    explanation: "Escape speed formula: √(2GM/R). If mass doubles and radius stays constant, escape speed becomes √2 times larger."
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