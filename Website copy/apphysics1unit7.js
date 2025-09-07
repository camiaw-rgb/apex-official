const questions = [
 {
  question: `<p>A mass m, attached to a horizontal massless spring with spring constant k, is set into simple harmonic motion. Its maximum displacement from its equilibrium position is A. What is the mass’s speed as it passes through its equilibrium position?</p>`,
  choices: [
    "\\( A \\sqrt{\\frac{k}{m}} \\)",
    "\\( A \\sqrt{\\frac{m}{k}} \\)",
    "\\( \\frac{1}{A} \\sqrt{\\frac{k}{m}} \\)",
    "\\( \\frac{1}{A} \\sqrt{\\frac{m}{k}} \\)"
  ],
  correctAnswer: 0,
  hint: "The velocity at equilibrium is related to the total mechanical energy and maximum displacement.",
  explanation: "The total mechanical energy is conserved: \\( E = \\frac{1}{2} k A^2 \\).<br> \
At equilibrium, all energy is kinetic: \\( \\frac{1}{2} m v^2 = \\frac{1}{2} k A^2 \\).<br> \
Solving for v gives: \\( v = A \\sqrt{\\frac{k}{m}} \\)."
},
{
  question: `<p>A mass m is attached to a spring with a spring constant k. If the mass is set into simple harmonic motion by a displacement d from its equilibrium position, what would be the speed, v, of the mass when it returns to the equilibrium position?</p>`,
  choices: [
    "\\( v = \\sqrt{\\frac{m d}{k}} \\)",
    "\\( v = \\sqrt{\\frac{k d}{m}} \\)",
    "\\( v = \\sqrt{\\frac{k d}{m g}} \\)",
    "\\( v = d \\sqrt{\\frac{k}{m}} \\)"
  ],
  correctAnswer: 3,
  hint: "At equilibrium, potential energy converts fully into kinetic energy.",
  explanation: "The total energy is \\( E = \\frac{1}{2} k d^2 \\).<br> \
At equilibrium, all energy is kinetic: \\( \\frac{1}{2} m v^2 = \\frac{1}{2} k d^2 \\).<br> \
Solving for v gives: \\( v = d \\sqrt{\\frac{k}{m}} \\)."
},
{
  question: `<p>Which of the following is true for a system consisting of a mass oscillating on the end of an ideal spring?</p>`,
  choices: [
    "The kinetic and potential energies are equal to each other at all times.",
    "The kinetic and potential energies are both constant.",
    "The maximum potential energy is achieved when the mass passes through its equilibrium position.",
    "The maximum kinetic energy and maximum potential energy are equal, but occur at different times."
  ],
  correctAnswer: 3,
  hint: "Think about when kinetic and potential energies are maximized during oscillation.",
  explanation: "In simple harmonic motion, the maximum kinetic energy occurs at equilibrium and the maximum potential energy occurs at maximum displacement. They do not occur at the same time, but their values are equal in magnitude."
},
{
  question: `<p>An object is attached to a spring and oscillates with amplitude A and period T, as represented on the graph. The nature of the velocity v and acceleration a of the object at time T/4 is best represented by which of the following?</p><img src="https://i.ibb.co/DP93VQYD/Screen-Shot-2025-06-22-at-4-44-29-PM.png" width="300">`,
  choices: [
    "\\( v > 0, a > 0 \\)",
    "\\( v > 0, a < 0 \\)",
    "\\( v > 0, a = 0 \\)",
    "\\( v = 0, a < 0 \\)"
  ],
  correctAnswer: 3,
  hint: "At T/4, check whether the object is at maximum displacement or crossing equilibrium.",
  explanation: "At time \\( T/4 \\), the object reaches maximum positive displacement, where velocity is zero and acceleration is directed toward the equilibrium point (negative direction)."
},
{
  question: `<p>A particle oscillates up and down in simple harmonic motion. Its height y as a function of time t is shown in the diagram. At what time t does the particle achieve its maximum positive acceleration?</p><img src="https://i.ibb.co/fzFPYfZn/Screen-Shot-2025-06-22-at-4-44-42-PM.png" width="300">`,
  choices: [
    "1 s",
    "2 s",
    "3 s",
    "4 s"
  ],
  correctAnswer: 0,
  hint: "Maximum acceleration occurs at maximum displacement.",
  explanation: "Acceleration is proportional to displacement: \\( a = -\\omega^2 y \\). Maximum positive acceleration occurs at maximum negative displacement, which is at \\( t = 1 \\text{ s} \\)."
},
{
  question: `<p>Which of the following is true for both spheres?<br> \
A sphere of mass \\( m_1 \\), which is attached to a spring, is displaced downward from its equilibrium position as shown above left and released from rest. A sphere of mass \\( m_2 \\), which is suspended from a string of length \\( L \\), is displaced to the right as shown above right and released from rest so that it swings as a simple pendulum with small amplitude. Assume that both spheres undergo simple harmonic motion.</p><img src="https://i.ibb.co/GvfgQRp7/Screen-Shot-2025-06-22-at-4-44-59-PM.png" width="300">`,
  choices: [
    "The maximum kinetic energy is attained as the sphere passes through its equilibrium position.",
    "The maximum kinetic energy is attained as the sphere reaches its point of release.",
    "The minimum gravitational potential energy is attained as the sphere passes through its equilibrium position.",
    "The maximum gravitational potential energy is attained when the sphere reaches its point of release."
  ],
  correctAnswer: 0,
  hint: "Think about where in the motion the speed is greatest.",
  explanation: "For both spring and pendulum motion, maximum speed (hence maximum kinetic energy) occurs at the equilibrium position, where all potential energy is converted into kinetic energy."
},
{
  question: `<p>If both spheres have the same period of oscillation, which of the following is an expression for the spring constant?</p><img src="https://i.ibb.co/GvfgQRp7/Screen-Shot-2025-06-22-at-4-44-59-PM.png" width="300">`,
  choices: [
    "\\( \\frac{L}{m_1 g} \\)",
    "\\( \\frac{g}{m_2 L} \\)",
    "\\( \\frac{m_2 g}{L} \\)",
    "\\( \\frac{m_1 g}{L} \\)"
  ],
  correctAnswer: 3,
  hint: "Compare the period of a spring system with that of a pendulum.",
  explanation: "For small oscillations, equating the periods leads to \\( k = \\frac{m_1 g}{L} \\). This results from setting \\( T = 2 \\pi \\sqrt{\\frac{m}{k}} \\) equal to the period of a pendulum \\( T = 2 \\pi \\sqrt{\\frac{L}{g}} \\)."
},
{
  question: `<p>A simple pendulum and a mass hanging on a spring both have a period of 1 s when set into small oscillatory motion on Earth. They are taken to Planet X, which has the same diameter as Earth but twice the mass. Which of the following statements is true about the periods of the two objects on Planet X compared to their periods on Earth?</p>`,
  choices: [
    "Both are shorter.",
    "Both are the same.",
    "The period of the mass on the spring is shorter; that of the pendulum is the same.",
    "The period of the pendulum is shorter; that of the mass on the spring is the same."
  ],
  correctAnswer: 3,
  hint: "Think about how gravity affects the period of each system.",
  explanation: "The period of a pendulum depends on gravity \\( T = 2 \\pi \\sqrt{\\frac{L}{g}} \\), so on a planet with greater gravity, the period is shorter. The spring-mass system's period depends only on \\( m \\) and \\( k \\), not gravity, so it remains unchanged."
},
{
  question: `<p>What is the amplitude, in meters, of the resulting simple harmonic motion of the block?<br> \
A 0.1 -kilogram block is attached to an initially unstretched spring of force constant \\( k = 40 \\) newtons per meter as shown above. The block is released from rest at time \\( t = 0 \\).</p><img src="https://i.ibb.co/ymTzpJTT/Screen-Shot-2025-06-22-at-4-45-13-PM.png" width="300">`,
  choices: [
    "\\( \\frac{1}{40} \\text{ m} \\)",
    "\\( \\frac{1}{20} \\text{ m} \\)",
    "\\( \\frac{1}{4} \\text{ m} \\)",
    "\\( \\frac{1}{2} \\text{ m} \\)"
  ],
  correctAnswer: 0,
  hint: "Amplitude corresponds to the initial static displacement under the weight of the block.",
  explanation: "The block stretches the spring by \\( \\Delta x = \\frac{mg}{k} = \\frac{(0.1)(10)}{40} = 0.025 \\text{ m} = \\frac{1}{40} \\text{ m} \\). This initial stretch equals the amplitude of the oscillation."
},
{
  question: `<p>What will the resulting period of oscillation be?</p><img src="https://i.ibb.co/ymTzpJTT/Screen-Shot-2025-06-22-at-4-45-13-PM.png" width="300">`,
  choices: [
    "\\( \\frac{\\pi}{40} \\text{ s} \\)",
    "\\( \\frac{\\pi}{20} \\text{ s} \\)",
    "\\( \\frac{\\pi}{10} \\text{ s} \\)",
    "\\( \\frac{\\pi}{4} \\text{ s} \\)"
  ],
  correctAnswer: 2,
  hint: "Use the formula for the period of a mass-spring system.",
  explanation: "The period is \\( T = 2 \\pi \\sqrt{\\frac{m}{k}} = 2 \\pi \\sqrt{\\frac{0.1}{40}} = 2 \\pi \\sqrt{\\frac{1}{400}} = 2 \\pi \\cdot \\frac{1}{20} = \\frac{\\pi}{10} \\text{ s} \\)."
},
{
  question: `<p>A ball is dropped from a height of 10 meters onto a hard surface so that the collision at the surface may be assumed elastic. Under such conditions the motion of the ball is</p>`,
  choices: [
    "Simple harmonic with a period of about 1.4 s",
    "Simple harmonic with a period of about 2.8 s",
    "Simple harmonic with an amplitude of 5 m",
    "Periodic with a period of about 2.8 s but not simple harmonic"
  ],
  correctAnswer: 3,
  hint: "Consider whether the ball’s motion matches that of a true sinusoidal oscillator.",
  explanation: "The motion of an elastic bouncing ball is periodic, but not sinusoidal. Therefore, it is not simple harmonic. Its period is about twice the time it takes to fall from 10 m, which is approximately 2.8 s."
},
{
  question: `<p>A mass m is attached to a vertical spring stretching it distance \\( d \\). Then, the mass is set oscillating on a spring with an amplitude of \\( A \\), the period of oscillation is proportional to</p>`,
  choices: [
    "\\( \\sqrt{\\frac{d}{g}} \\)",
    "\\( \\sqrt{\\frac{g}{d}} \\)",
    "\\( \\sqrt{\\frac{d}{m g}} \\)",
    "\\( \\sqrt{\\frac{m^2 g}{d}} \\)"
  ],
  correctAnswer: 3,
  hint: "Focus on the relation between the period and the effective spring constant.",
  explanation: "For a vertical spring, the period is \\( T = 2 \\pi \\sqrt{\\frac{m}{k}} \\), but \\( d = \\frac{mg}{k} \\). Substituting gives \\( T \\propto \\sqrt{\\frac{m^2 g}{d}} \\)."
},
{
  question: `<p>Two objects of equal mass hang from independent springs of unequal spring constant and oscillate up and down. The spring of greater spring constant must have the</p>`,
  choices: [
    "Smaller amplitude of oscillation",
    "Larger amplitude of oscillation",
    "Shorter period of oscillation",
    "Longer period of oscillation"
  ],
  correctAnswer: 2,
  hint: "How does spring constant \\( k \\) affect the period of oscillation?",
  explanation: "The period is \\( T = 2 \\pi \\sqrt{\\frac{m}{k}} \\), so a larger \\( k \\) results in a smaller \\( T \\) — meaning a shorter period."
},
{
  question: `<p>Which of the following statements about the block is correct?<br> \
A block on a horizontal frictionless plane is attached to a spring, as shown above. The block oscillates along the x-axis with simple harmonic motion of amplitude \\( A \\).</p><img src="https://i.ibb.co/tPLfMJfD/Screen-Shot-2025-06-22-at-4-45-33-PM.png" width="300">`,
  choices: [
    "At \\( x = 0 \\), its acceleration is at a maximum.",
    "At \\( x = A \\), its displacement is at a maximum.",
    "At \\( x = A \\), its velocity is at a maximum.",
    "At \\( x = A \\), its acceleration is zero."
  ],
  correctAnswer: 1,
  hint: "Where in its motion does the block have maximum displacement?",
  explanation: "At \\( x = A \\), the block is at maximum displacement. At this point, its velocity is zero and acceleration is maximum."
},
{
  question: `<p>Which of the following statements about energy is correct?<br> \
A block on a horizontal frictionless plane is attached to a spring, as shown above. The block oscillates along the x-axis with simple harmonic motion of amplitude \\( A \\).</p><img src="https://i.ibb.co/tPLfMJfD/Screen-Shot-2025-06-22-at-4-45-33-PM.png" width="300">`,
  choices: [
    "The potential energy of the spring is at a minimum at \\( x = 0 \\).",
    "The potential energy of the spring is at a minimum at \\( x = A \\).",
    "The kinetic energy of the block is at a minimum at \\( x = 0 \\).",
    "The kinetic energy of the block is at a maximum at \\( x = A \\)."
  ],
  correctAnswer: 3,
  hint: "Kinetic energy is related to the speed of the block at various positions.",
  explanation: "At \\( x = A \\), the block is momentarily at rest, so kinetic energy is zero. The kinetic energy is maximum at \\( x = 0 \\). The correct statement is that the kinetic energy is maximum at \\( x = 0 \\), which is choice D."
},
{
  question: `<p>A simple pendulum consists of a 1.0 kilogram brass bob on a string about 1.0 meter long. It has a period of 2.0 seconds. The pendulum would have a period of 1.0 second if the</p>`,
  choices: [
    "String were replaced by one about 0.25 meter long",
    "String were replaced by one about 2.0 meters long",
    "Bob were replaced by a 0.25 kg brass sphere",
    "Bob were replaced by a 4.0 kg brass sphere"
  ],
  correctAnswer: 0,
  hint: "What parameter affects the period of a pendulum?",
  explanation: "The period of a pendulum is \\( T = 2 \\pi \\sqrt{\\frac{L}{g}} \\), so shortening the string reduces the period. The mass of the bob does not affect the period."
},
{
  question: `<p>A pendulum with a period of 1 s on Earth, where the acceleration due to gravity is \\( g \\), is taken to another planet, where its period is 2 s. The acceleration due to gravity on the other planet is most nearly</p>`,
  choices: [
    "\\( \\frac{g}{4} \\)",
    "\\( \\frac{g}{2} \\)",
    "\\( 2g \\)",
    "\\( 4g \\)"
  ],
  correctAnswer: 0,
  hint: "How is period related to gravity in a pendulum?",
  explanation: "The period is \\( T = 2 \\pi \\sqrt{\\frac{L}{g}} \\), so \\( T^2 \\propto \\frac{1}{g} \\). If the period doubles, \\( T^2 \\) becomes 4 times larger, so \\( g \\) must decrease by a factor of 4."
},
{
  question: `<p>An ideal massless spring is fixed to the wall at one end, as shown above. A block of mass \\( M \\) attached to the other end of the spring oscillates with amplitude \\( A \\) on a frictionless, horizontal surface. The maximum speed of the block is \\( v_m \\). The force constant of the spring is</p><img src="https://i.ibb.co/yndW5r3k/Screen-Shot-2025-06-22-at-4-45-48-PM.png" width="300">`,
  choices: [
    "\\( \\frac{M g}{A} \\)",
    "\\( \\frac{M g v_m}{2 A} \\)",
    "\\( \\frac{M v_m^2}{2 A} \\)",
    "\\( \\frac{M v_m^2}{A^2} \\)"
  ],
  correctAnswer: 3,
  hint: "Use energy conservation between maximum potential energy and maximum kinetic energy.",
  explanation: "At maximum speed: \\( \\frac{1}{2} M v_m^2 = \\frac{1}{2} k A^2 \\). Solving for \\( k \\), we get \\( k = \\frac{M v_m^2}{A^2} \\)."
},
{
  question: `<p>A platform of mass \\( 2.0 \\text{ kg} \\) rests on a vertical spring with spring constant \\( k = 250 \\text{ N/m} \\), as shown on the left. The equilibrium length of the spring is \\( L_1 \\). A ball of clay of mass \\( 0.5 \\text{ kg} \\) is then placed on the platform and the system is allowed to come to rest, as shown on the right. The new equilibrium length of the spring is \\( L_2 \\). What is the difference \\( L_1 - L_2 \\) between the equilibrium lengths of the spring?</p><img src="https://i.ibb.co/N6VRwR3C/Screen-Shot-2025-06-22-at-5-38-46-PM.png" width="300">`,
  choices: [
    "0.02 m",
    "0.06 m",
    "0.08 m",
    "0.10 m"
  ],
  correctAnswer: 0,
  hint: "The difference in spring length depends on the weight of the clay.",
  explanation: "The spring supports an additional weight after the clay is added:<br> \
\\( F = k (L_2 - L_1) = mg \\) → \\( L_1 - L_2 = \\frac{mg}{k} = \\frac{(0.5)(10)}{250} = 0.02 \\text{ m} \\)."
},
{
  question: `<p>A block of mass \\( m \\) oscillates on a spring with frequency \\( f \\). Which of the following expressions is equal to the spring constant of the spring?</p>`,
  choices: [
    "\\( \\frac{2 m}{f^2} \\)",
    "\\( \\frac{4 \\pi^2 m}{f^2} \\)",
    "\\( 2 \\pi m f^2 \\)",
    "\\( 4 \\pi^2 m f^2 \\)"
  ],
  correctAnswer: 3,
  hint: "Relate the period and frequency to the spring constant.",
  explanation: "The period is \\( T = 2 \\pi \\sqrt{\\frac{m}{k}} \\), and \\( T = \\frac{1}{f} \\).<br> \
Solving gives: \\( k = 4 \\pi^2 m f^2 \\)."
},
{
  question: `<p>A block is attached to a horizontal spring. The block is held so the spring is stretched and the block is released from rest, undergoing simple harmonic motion with a frequency of \\( 2 \\text{ Hz} \\). How long after release will the block first reach a point where it is momentarily at rest?</p>`,
  choices: [
    "0.25 s",
    "0.50 s",
    "1.0 s",
    "2.0 s"
  ],
  correctAnswer: 0,
  hint: "How long does it take to go from one extreme to another?",
  explanation: "The period is \\( T = \\frac{1}{f} = 0.5 \\text{ s} \\).<br> \
It reaches maximum displacement (momentarily at rest) after half a cycle → \\( 0.25 \\text{ s} \\)."
},
{
  question: `<p>An object with mass \\( m \\) attached to a horizontal spring with spring constant \\( k \\) undergoes simple harmonic motion with amplitude \\( A \\) and period \\( T \\). Which of the following expressions is equal to the maximum speed of the block?</p>`,
  choices: [
    "\\( \\frac{4 A}{T} \\)",
    "\\( A \\sqrt{\\frac{k}{m}} \\)",
    "\\( \\frac{k}{m} A^2 \\)",
    "\\( \\frac{1}{2} k A^2 \\)"
  ],
  correctAnswer: 1,
  hint: "Relate energy to velocity at equilibrium.",
  explanation: "The maximum speed occurs at equilibrium:<br> \
\\( \\frac{1}{2} m v_{\\text{max}}^2 = \\frac{1}{2} k A^2 \\),<br> \
solving gives: \\( v_{\\text{max}} = A \\sqrt{\\frac{k}{m}} \\)."
},
{
  question: `<p>A block attached to a spring is held at position \\( x = 0 \\) and released. The block then undergoes simple harmonic motion along the \\( x \\)-axis. The force exerted on the block by the spring as a function of the block’s position \\( x \\) is represented by the graph. Which of the following positions, if any, corresponds to the equilibrium position of the spring-block system?</p><img src="https://i.ibb.co/zWB6MnHr/Screen-Shot-2025-06-22-at-5-39-17-PM.png" width="300">`,
  choices: [
    "0.0 m",
    "0.50 m",
    "1.0 m",
    "There is no equilibrium position because the force is nonzero at \\( x = 0 \\)."
  ],
  correctAnswer: 1,
  hint: "Where is the force zero on the graph?",
  explanation: "The equilibrium position is where \\( F = 0 \\).<br> \
From the graph, \\( F = 0 \\) at \\( x = 0.50 \\text{ m} \\)."
},
{
  question: `<p>A block of mass \\( 0.5 \\text{ kg} \\) is attached to a horizontal spring with a spring constant of \\( 150 \\text{ N/m} \\). The block is released from rest at position \\( x = 0.05 \\text{ m} \\), as shown, and undergoes simple harmonic motion, reaching a maximum position of \\( x = 0.1 \\text{ m} \\). The speed of the block when it passes through position \\( x = 0.09 \\text{ m} \\) is most nearly</p><img src="https://i.ibb.co/xQHvDxz/Screen-Shot-2025-06-22-at-5-39-36-PM.png" width="300">`,
  choices: [
    "0 m/s",
    "0.35 m/s",
    "0.43 m/s",
    "0.75 m/s"
  ],
  correctAnswer: 1,
  hint: "Use conservation of energy to relate speed and position.",
  explanation: "The total mechanical energy is constant:<br> \
\\( \\frac{1}{2} k (\\Delta x_{\\text{max}})^2 = \\frac{1}{2} m v^2 + \\frac{1}{2} k (\\Delta x)^2 \\).<br> \
Solving gives: \\( v = 0.35 \\text{ m/s} \\)."
},
{
  question: `<p>In Figure 1, a block of mass \\( m \\) compresses a spring with spring constant \\( k \\) a distance \\( \\Delta x \\), as shown. The block is then released and immediately after release the acceleration of the block is \\( a_1 \\). In Figure 2, a block of mass \\( 2m \\) compresses a spring with spring constant \\( 2k \\) a distance \\( \\Delta x \\), as shown. The block is then released and immediately after release the acceleration of the block is \\( a_2 \\). Which of the following correctly compares \\( a_2 \\) to \\( a_1 \\)?</p><img src="https://i.ibb.co/MydPmDXF/Screen-Shot-2025-06-22-at-5-39-58-PM.png" width="300">`,
  choices: [
    "\\( a_2 < a_1 \\)",
    "\\( a_2 = a_1 \\)",
    "\\( a_2 = 2 a_1 \\)",
    "\\( a_2 > 2 a_1 \\)"
  ],
  correctAnswer: 1,
  hint: "Compare acceleration using \\( a = \\frac{k \\Delta x}{m} \\).",
  explanation: "For both cases:<br> \
\\( a_1 = \\frac{k \\Delta x}{m} \\), \\( a_2 = \\frac{2k \\Delta x}{2m} = \\frac{k \\Delta x}{m} \\).<br> \
Thus, \\( a_2 = a_1 \\)."
},
{
  question: `<p>Two blocks are attached to horizontal springs and held at rest. The masses of the blocks and spring constants of the springs are labeled, and both spring-block systems initially have the same potential energy. The blocks are released at time \\( t = 0 \\), and first reach their respective maximum displacements at time \\( t = 1 \\text{ s} \\), as shown in the figure. At time \\( t = 1 \\text{ s} \\), the block on the left has a larger displacement from its point of release than the block on the right. Which of the following correctly compares the masses of the blocks?</p><img src="https://i.ibb.co/PsJFDwRH/Screen-Shot-2025-06-22-at-5-49-30-PM.png" width="300">`,
  choices: [
    "\\( m_1 < m_2 \\)",
    "\\( m_1 = m_2 \\)",
    "\\( m_1 > m_2 \\)",
    "The comparison cannot be made without knowing the relative spring constants."
  ],
  correctAnswer: 0,
  hint: "Which mass oscillates faster?",
  explanation: "Since both systems start with equal potential energy and \\( m_1 \\) moves farther at \\( t = 1 \\text{ s} \\), \\( m_1 \\) must have a shorter period → smaller mass.<br> \
Therefore, \\( m_1 < m_2 \\)."
},
{
  question: `<p>A mass \\( m \\) attached to an ideal spring oscillates in simple harmonic motion with amplitude \\( A \\). At what point during the oscillation is the acceleration of the mass greatest?</p>`,
  choices: [
    "When the mass passes through the equilibrium position",
    "When the mass reaches maximum displacement",
    "When the mass has maximum speed",
    "When the total energy of the system is zero"
  ],
  correctAnswer: 1,
  hint: "Acceleration depends on the restoring force.",
  explanation: "Acceleration is given by \\( a = -\\omega^2 x \\), so it is largest when \\( x \\) is largest — at maximum displacement."
},
{
  question: `<p>A 0.25 kg mass is attached to a horizontal spring with spring constant \\( k = 200 \\text{ N/m} \\). What is the period of oscillation of the mass?</p>`,
  choices: [
    "0.14 s",
    "0.22 s",
    "0.70 s",
    "1.10 s"
  ],
  correctAnswer: 2,
  hint: "Use \\( T = 2 \\pi \\sqrt{\\frac{m}{k}} \\).",
  explanation: "The period is \\( T = 2 \\pi \\sqrt{\\frac{0.25}{200}} = 2 \\pi \\sqrt{0.00125} = 2 \\pi (0.03536) = 0.70 \\text{ s} \\)."
},
{
  question: `<p>A 0.50 kg mass oscillates with amplitude 0.10 m on a horizontal frictionless surface attached to a spring with \\( k = 100 \\text{ N/m} \\). What is the total mechanical energy of the system?</p>`,
  choices: [
    "0.25 J",
    "0.50 J",
    "1.00 J",
    "2.00 J"
  ],
  correctAnswer: 1,
  hint: "Total energy equals maximum potential energy.",
  explanation: "Total mechanical energy is \\( E = \\frac{1}{2} k A^2 = \\frac{1}{2} (100)(0.10)^2 = 0.5 \\text{ J} \\)."
},
{
  question: `<p>A simple pendulum of length \\( L \\) swings with small amplitude. Which of the following changes would decrease the period of oscillation?</p>`,
  choices: [
    "Increasing the mass of the bob",
    "Decreasing the amplitude of swing",
    "Reducing the length of the string",
    "Increasing the gravitational acceleration"
  ],
  correctAnswer: 2,
  hint: "Period of a pendulum depends on length and gravity.",
  explanation: "The period is \\( T = 2 \\pi \\sqrt{\\frac{L}{g}} \\), so decreasing \\( L \\) decreases the period."
},
{
  question: `<p>A spring-block system oscillates with period \\( T = 0.40 \\text{ s} \\). What is the frequency of oscillation?</p>`,
  choices: [
    "0.40 Hz",
    "1.5 Hz",
    "2.0 Hz",
    "2.5 Hz"
  ],
  correctAnswer: 2,
  hint: "Frequency is the inverse of period.",
  explanation: "\\( f = \\frac{1}{T} = \\frac{1}{0.40} = 2.5 \\text{ Hz} \\)."
},
{
  question: `<p>A 2.0 kg mass is attached to a vertical spring. The spring stretches 0.05 m under the weight of the mass. What is the frequency of oscillation of this system?</p>`,
  choices: [
    "2.23 Hz",
    "3.16 Hz",
    "4.42 Hz",
    "5.01 Hz"
  ],
  correctAnswer: 1,
  hint: "Use \\( mg = k x \\) to find \\( k \\), then calculate \\( f \\).",
  explanation: "First find \\( k = \\frac{mg}{x} = \\frac{(2)(9.8)}{0.05} = 392 \\text{ N/m} \\).<br> \
Then \\( f = \\frac{1}{2 \\pi} \\sqrt{\\frac{k}{m}} = \\frac{1}{2 \\pi} \\sqrt{\\frac{392}{2}} = \\frac{1}{2 \\pi} (14) = 3.16 \\text{ Hz} \\)."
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