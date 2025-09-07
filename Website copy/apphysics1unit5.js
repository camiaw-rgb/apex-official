const questions = [
  {
  question: `<p>A uniform meterstick of mass \\( 0.20 \\ \\text{kg} \\) is pivoted at the \\( 40 \\ \\text{cm} \\) mark. Where should one hang a mass of \\( 0.50 \\ \\text{kg} \\) to balance the stick?</p>`,
  choices: ["16 cm", "36 cm", "44 cm", "46 cm"],
  correctAnswer: 1,
  hint: "Use the condition for rotational equilibrium: net torque about the pivot point is zero.",
  explanation: "We choose the pivot at \\( 40 \\ \\text{cm} \\), so the torque of the meterstick’s own weight and the torque of the \\( 0.50 \\ \\text{kg} \\) mass must balance. The center of mass of the stick is at \\( 50 \\ \\text{cm} \\), so its torque is \\( (50 - 40) \\times (0.20 \\times g) \\). The torque of the hanging mass is \\( (x - 40) \\times (0.50 \\times g) \\). Setting net torque to zero and solving for \\( x \\), we find \\( x = 36 \\ \\text{cm} \\)."
  },
{
  question: `<p>A thin stick of length \\( 30 \\ \\text{cm} \\) is made to rotate either about point \\( X \\) or \\( Y \\). The forces acting on the stick are as follows:</p><img src="https://i.ibb.co/Z1VMfFNb/Screen-Shot-2025-06-20-at-6-32-44-PM.png" width="300"><p>What is the net torque acting on the stick about an axis passing through \\( X \\)?</p>`,
  choices: ["\\( 4.37 \\ \\text{N} \\cdot \\text{m} \\)", "\\( 2.43 \\ \\text{N} \\cdot \\text{m} \\)", "\\( 6.18 \\ \\text{N} \\cdot \\text{m} \\)", "\\( 3.13 \\ \\text{N} \\cdot \\text{m} \\)"],
  correctAnswer: 1,
  hint: "Use \\( \\tau = r F \\sin \\theta \\) for each force about point \\( X \\), and sum the torques. Be mindful of the torque sign convention.",
  explanation: "Clockwise torques are considered positive and counterclockwise torques are negative.<br><br>Total torque about \\( X \\):<br> \\[ \\tau = 20 \\times 0 - 36 \\times \\frac{12}{100} + \\frac{30}{100} \\times 45 \\times \\sin 150^{\\circ} \\] <br> \\[ = 0 - 36 \\times 0.12 + 0.30 \\times 45 \\times \\sin 30^{\\circ} \\] <br> \\[ = 2.43 \\ \\text{N} \\cdot \\text{m} \\] "
},
{
  question: `<p>A uniform meterstick is balanced at its midpoint with several forces applied as shown below. If the stick is in equilibrium, the magnitude of the force \\( X \\) in newtons \\( \\text{(N)} \\) is</p>`,
  choices: ["50 N", "100 N", "200 N", "300 N"],
  correctAnswer: 0,
  hint: "Use rotational equilibrium: net torque about the pivot must equal zero.",
  explanation: "You must sum the torques from all forces about the pivot point. Setting \\( \\sum \\tau = 0 \\), you can solve for \\( X \\). The correct value is \\( 50 \\ \\text{N} \\)."
},
{
  question: `<p>A meterstick is supported at each side by a spring scale. A heavy mass is then hung on the meterstick so that the spring scale on the left-hand side reads four times the value of the spring scale on the right-hand side. If the mass of the meterstick is negligible compared to the hanging mass, how far from the right-hand side is the large mass hanging?</p>`,
  choices: ["25 cm", "67 cm", "75 cm", "80 cm"],
  correctAnswer: 3,
  hint: "Use torque balance about one support to relate the forces and distances.",
  explanation: "Let \\( T_{L} = 4 T_{R} \\). Using torque equilibrium about one end, solve for the distance \\( x \\) from the right-hand side that satisfies this ratio of forces. The correct result is \\( 80 \\ \\text{cm} \\)."
},
{
  question: `<p>A uniform meter stick has a \\( 45.0 \\ \\text{g} \\) mass placed at the \\( 20 \\ \\text{cm} \\) mark as shown in the figure. If a pivot is placed at the \\( 42.5 \\ \\text{cm} \\) mark and the meter stick remains horizontal in static equilibrium, what is the mass of the meter stick?</p><img src="https://i.ibb.co/m5hjPbRR/Screen-Shot-2025-06-20-at-4-57-45-PM.png" width="300">`,
  choices: ["45.0 g", "72.0 g", "120.0 g", "135.0 g"],
  correctAnswer: 3,
  hint: "Set the sum of torques about the pivot to zero.",
  explanation: "Let \\( M \\) be the mass of the stick. The \\( 45.0 \\ \\text{g} \\) mass produces a torque about the pivot at \\( 42.5 \\ \\text{cm} \\). The center of mass of the stick is at \\( 50 \\ \\text{cm} \\), so its torque is \\( (50 - 42.5) \\times (M g) \\). Setting \\( \\sum \\tau = 0 \\), solve for \\( M \\). The correct answer is \\( 135.0 \\ \\text{g} \\)."
},
{
  question: `<p>A massless rigid rod of length \\( 3d \\) is pivoted at a fixed point \\( W \\), and two forces each of magnitude \\( F \\) are applied vertically upward as shown. A third vertical force of magnitude \\( F \\) may be applied, either upward or downward, at one of the labeled points. With the proper choice of direction at each point, the rod can be in equilibrium if the third force of magnitude \\( F \\) is applied at point</p><img src="https://i.ibb.co/jPjr4xNN/Screen-Shot-2025-06-20-at-4-58-03-PM.png" width="300">`,
  choices: ["\\( V \\) only", "\\( V \\text{ or } X \\) only", "\\( V \\text{ or } Y \\) only", "\\( V, W, \\text{ or } X \\)"],
  correctAnswer: 1,
  hint: "Use torque equilibrium about the pivot and consider possible directions of the third force.",
  explanation: "Balancing torques requires choosing locations where the force can counteract the other torques. Only points \\( V \\) or \\( X \\), with appropriate directions, can satisfy equilibrium."
},
{
  question: `<p>A \\( 5 \\ \\text{meter} \\) uniform plank of mass \\( 100 \\ \\text{kg} \\) rests on the top of a building with \\( 2 \\ \\text{meters} \\) extended over the edge as shown. How far can a \\( 50 \\ \\text{kg} \\) person venture past the edge of the building before the plank just begins to tip?</p><img src="https://i.ibb.co/YFwyz4yx/Screen-Shot-2025-06-20-at-4-58-18-PM.png" width="300">`,
  choices: ["0.5 m", "1 m", "1.5 m", "2 m"],
  correctAnswer: 1,
  hint: "Use torque about the tipping point at the edge of the building.",
  explanation: "Set the pivot point at the building edge. The torques of the plank’s center of mass and the person must balance. Solving gives \\( 1 \\ \\text{m} \\) as the maximum distance."
},
{
  question: `<p>To weigh a fish, a person hangs a tackle box of mass \\( 3.5 \\ \\text{kg} \\) and a cooler of mass \\( 5 \\ \\text{kg} \\) from the ends of a uniform rigid pole that is suspended by a rope attached to its center. The system balances when the fish hangs at a point \\( \\frac{1}{4} \\) of the rod’s length from the tackle box. What is the mass of the fish?</p><img src="https://i.ibb.co/vvk2sVRf/Screen-Shot-2025-06-20-at-4-59-10-PM.png" width="300">`,
  choices: ["1.5 kg", "2 kg", "3 kg", "6 kg"],
  correctAnswer: 2,
  hint: "Use torque equilibrium about the center point.",
  explanation: "Write torques for each mass about the pivot point. Solve for the fish’s mass \\( m \\) so that the net torque is zero. The correct answer is \\( 3 \\ \\text{kg} \\)."
},
{
  question: `<p>Three objects of masses \\( 2 \\ \\text{kg} \\), \\( 3 \\ \\text{kg} \\), and \\( 1.5 \\ \\text{kg} \\) are in a 2D coordinate system having coordinates \\( (1, 1) \\), \\( (0, -2) \\), and \\( (3, 4) \\). What is the moment of inertia of the system consisting of these three particles for an axis passing through the origin?</p><p>(Assume the coordinates are in meters)</p>`,
  choices: ["\\( 53.5 \\ \\text{kg} \\cdot \\text{m}^{2} \\)", "\\( 60.0 \\ \\text{kg} \\cdot \\text{m}^{2} \\)", "\\( 47.0 \\ \\text{kg} \\cdot \\text{m}^{2} \\)", "\\( 49.5 \\ \\text{kg} \\cdot \\text{m}^{2} \\)"],
  correctAnswer: 0,
  hint: "Use \\( I = \\sum m r^{2} \\), where \\( r = \\sqrt{x^{2} + y^{2}} \\) for each mass.",
  explanation: "We compute \\( r = \\sqrt{x^{2} + y^{2}} \\) for each mass:<br><br>For object A at \\( (1,1) \\):<br> \\[ r_{A} = \\sqrt{1^{2} + 1^{2}} = \\sqrt{2} \\] \\[ I_{A} = 2 \\times 2 = 4 \\ \\text{kg} \\cdot \\text{m}^{2} \\] <br><br>For object B at \\( (0,-2) \\):<br> \\[ r_{B} = \\sqrt{0^{2} + (-2)^{2}} = 2 \\] \\[ I_{B} = 3 \\times 2^{2} = 12 \\ \\text{kg} \\cdot \\text{m}^{2} \\] <br><br>For object C at \\( (3,4) \\):<br> \\[ r_{C} = \\sqrt{3^{2} + 4^{2}} = 5 \\] \\[ I_{C} = 1.5 \\times 5^{2} = 37.5 \\ \\text{kg} \\cdot \\text{m}^{2} \\] <br><br>Total moment of inertia: \\[ I = 4 + 12 + 37.5 = 53.5 \\ \\text{kg} \\cdot \\text{m}^{2} \\] "
},
{
  question: `<p>Two objects, of masses \\( 6 \\ \\text{kg} \\) and \\( 8 \\ \\text{kg} \\), are hung from the ends of a stick that is \\( 70 \\ \\text{cm} \\) long and has marks every \\( 10 \\ \\text{cm} \\), as shown. If the mass of the stick is negligible, at which of the points indicated should a cord be attached if the stick is to remain horizontal when suspended from the cord?</p><img src="https://i.ibb.co/gLD8pCzk/Screen-Shot-2025-06-20-at-4-59-24-PM.png" width="300">`,
  choices: ["A", "B", "C", "D"],
  correctAnswer: 3,
  hint: "Balance torques about the suspension point.",
  explanation: "Let the pivot be at position \\( x \\). Set up torque balance for the two masses about that point. Solving gives that the correct point is \\( D \\)."
},
{
  question: `<p>A wheel of radius \\( R \\) and negligible mass is mounted on a horizontal frictionless axle so that the wheel is in a vertical plane. Three small objects having masses \\( m \\), \\( M \\), and \\( 2M \\), respectively, are mounted on the rim of the wheel, as shown. If the system is in static equilibrium, what is the value of \\( m \\) in terms of \\( M \\)?</p><img src="https://i.ibb.co/TBJQJgmK/Screen-Shot-2025-06-20-at-4-59-37-PM.png" width="300">`,
  choices: ["\\( \\frac{M}{2} \\)", "\\( M \\)", "\\( \\frac{3M}{2} \\)", "\\( \\frac{5M}{2} \\)"],
  correctAnswer: 2,
  hint: "Balance torques about the axle. Use lever arms for each mass.",
  explanation: "Each mass exerts a torque \\( \\tau = r F = R m g \\) at its position. Write out the total torque sum and set \\( \\sum \\tau = 0 \\). Solving gives \\( m = \\frac{3M}{2} \\)."
},
{
  question: `<p>A rod on a horizontal tabletop is pivoted at one end and is free to rotate without friction about a vertical axis, as shown. A force \\( F \\) is applied at the other end, at an angle \\( \\theta \\) to the rod. If \\( F \\) were to be applied perpendicular to the rod, at what distance from the axis should it be applied in order to produce the same torque?</p><img src="https://i.ibb.co/LXFhtPkF/Screen-Shot-2025-06-20-at-4-59-52-PM.png" width="300">`,
  choices: ["\\( L \\sin \\theta \\)", "\\( L \\cos \\theta \\)", "\\( L \\)", "\\( L \\tan \\theta \\)"],
  correctAnswer: 0,
  hint: "Torque depends on \\( r F \\sin \\theta \\).",
  explanation: "Torque is \\( \\tau = r F \\sin \\theta \\). If \\( F \\) is applied perpendicular, \\( \\theta = 90^{\\circ} \\), so \\( r' F = L F \\sin \\theta \\), giving \\( r' = L \\sin \\theta \\)."
},
{
  question: `<p>A rod of length \\( L \\) and negligible mass is pivoted at a point that is off-center with lengths shown in the figure below. The figures show two cases in which masses are suspended from the ends of the rod. In each case the unknown mass \\( m \\) is balanced by a known mass \\( M_{1} \\) or \\( M_{2} \\), so that the rod remains horizontal. What is the value of \\( m \\) in terms of the known masses?</p><img src="https://i.ibb.co/k22HyDRQ/Screen-Shot-2025-06-20-at-5-00-15-PM.png" width="300">`,
  choices: ["\\( \\sqrt{ M_{1} M_{2} } \\)", "\\( \\frac{1}{2} ( M_{1} + M_{2} ) \\)", "\\( M_{1} M_{2} \\)", "\\( \\frac{1}{2} M_{1} M_{2} \\)"],
  correctAnswer: 0,
  hint: "Use torque balance for each case and solve for \\( m \\).",
  explanation: "In each configuration, \\( m \\) balances with either \\( M_{1} \\) or \\( M_{2} \\). By writing the torque equations for both and solving, you find \\( m = \\sqrt{ M_{1} M_{2} } \\)."
},
{
  question: `<p>A system of two wheels fixed to each other is free to rotate about a frictionless axis through the common center of the wheels and perpendicular to the page. Four forces are exerted tangentially to the rims of the wheels, as shown. The magnitude of the net torque on the system about the axis is</p><img src="https://i.ibb.co/Wp7pPZ27/Screen-Shot-2025-06-20-at-5-01-02-PM.png" width="300">`,
  choices: ["zero", "\\( 2FR \\)", "\\( 5FR \\)", "\\( 14FR \\)"],
  correctAnswer: 1,
  hint: "Torque is \\( \\tau = r F \\). Sum the torques from all forces.",
  explanation: "Calculate \\( \\tau = r F \\) for each force, keeping track of signs (CW or CCW). Summing gives net torque \\( 2FR \\)."
},
{
  question: `<p>A meterstick of negligible mass is placed on a fulcrum at the \\( 0.60 \\ \\text{m} \\) mark, with a \\( 2.0 \\ \\text{kg} \\) mass hung at the \\( 0 \\ \\text{m} \\) mark and a \\( 1.0 \\ \\text{kg} \\) mass hung at the \\( 1.0 \\ \\text{m} \\) mark. The meterstick is released from rest in a horizontal position. Immediately after release, the magnitude of the net torque on the meterstick about the fulcrum is most nearly</p>`,
  choices: ["\\( 2.0 \\ \\text{N} \\cdot \\text{m} \\)", "\\( 8.0 \\ \\text{N} \\cdot \\text{m} \\)", "\\( 10 \\ \\text{N} \\cdot \\text{m} \\)", "\\( 16 \\ \\text{N} \\cdot \\text{m} \\)"],
  correctAnswer: 1,
  hint: "Torque is \\( \\tau = r F = r m g \\). Compute for each mass relative to the fulcrum.",
  explanation: "For each mass, \\( \\tau = r m g \\), with \\( r \\) the distance from \\( 0.60 \\ \\text{m} \\). Compute \\( \\tau \\) for both masses and sum. The net torque is \\( 8.0 \\ \\text{N} \\cdot \\text{m} \\)."
},
{
  question: `<p>A rod of negligible mass is pivoted at a point that is off-center, so that length \\( l_1 \\) is different from length \\( l_2 \\). The figures above show two cases in which masses are suspended from the ends of the rod. In each case the unknown mass \\( m \\) is balanced by a known mass, \\( M_1 \\) or \\( M_2 \\), so that the rod remains horizontal. What is the value of \\( m \\) in terms of the known masses?</p><img src="https://i.ibb.co/93hCxRNF/Screen-Shot-2025-06-20-at-5-56-58-PM.png" width="300">`,
  choices: ["\\( M_1 + M_2 \\)", "\\( \\frac{1}{2}( M_1 + M_2 ) \\)", "\\( M_1 M_2 \\)", "\\( \\sqrt{ M_1 M_2 } \\)"],
  correctAnswer: 3,
  hint: "Use torque equilibrium for both cases and then solve for \\( m \\).",
  explanation: "Write torque equations for both cases:<br> \
  First case: \\( m l_1 = M_1 l_2 \\).<br> \
  Second case: \\( m l_2 = M_2 l_1 \\).<br> \
  Multiply equations:<br> \
  \\( m^2 l_1 l_2 = M_1 M_2 l_1 l_2 \\).<br> \
  Cancel \\( l_1 l_2 \\):<br> \
  \\( m^2 = M_1 M_2 \\).<br> \
  Solve: \\( m = \\sqrt{ M_1 M_2 } \\)."
},

{
  question: `<p>A system of two wheels fixed to each other is free to rotate about a frictionless axis through the common center of the wheels and perpendicular to the page. Four forces are exerted tangentially to the rims of the wheels, as shown above. The magnitude of the net torque on the system about the axis is</p><img src="https://i.ibb.co/XrkhNTts/Screen-Shot-2025-06-20-at-5-57-13-PM.png" width="300">`,
  choices: ["\\( FR \\)", "\\( 2FR \\)", "\\( 5FR \\)", "\\( 14FR \\)"],
  correctAnswer: 1,
  hint: "Sum torques from all forces, accounting for direction and radius.",
  explanation: "Torque is \\( \\tau = r F \\).<br> \
  - \\( F \\) at \\( 3R \\): \\( +3FR \\).<br> \
  - \\( 2F \\) at \\( 2R \\): \\( -4FR \\).<br> \
  - \\( F \\) at \\( R \\): \\( +FR \\).<br> \
  - \\( F \\) at \\( 2R \\): \\( +2FR \\).<br> \
  Net torque: \\( 3FR - 4FR + FR + 2FR = 2FR \\)."
},

{
  question: `<p>For the wheel-and-axle system shown above, which of the following expresses the condition required for the system to be in static equilibrium?</p><img src="https://i.ibb.co/pvFpsr32/Screen-Shot-2025-06-20-at-5-57-28-PM.png" width="300">`,
  choices: ["\\( m_1 = m_2 \\)", "\\( a m_1 = b m_2 \\)", "\\( a m_2 = b m_1 \\)", "\\( a^2 m_1 = b^2 m_2 \\)"],
  correctAnswer: 1,
  hint: "Use the fact that torques from both sides must balance.",
  explanation: "For equilibrium:<br> \
  \\( \\tau_1 = \\tau_2 \\).<br> \
  \\( a m_1 g = b m_2 g \\).<br> \
  Cancel \\( g \\):<br> \
  \\( a m_1 = b m_2 \\).<br> \
  This is choice B."
},
{
  question: `<p>A uniform stick has length \\( L \\). The moment of inertia about the center of the stick is \\( I_0 \\). A particle of mass \\( M \\) is attached to one end of the stick. The moment of inertia of the combined system about the center of the stick is</p>`,
  choices: ["\\( I_0 + \\frac{1}{4} M L^2 \\)", "\\( I_0 + \\frac{1}{2} M L^2 \\)", "\\( I_0 + \\frac{3}{4} M L^2 \\)", "\\( I_0 + M L^2 \\)"],
  correctAnswer: 0,
  hint: "Use the parallel axis theorem and account for the mass attached at one end.",
  explanation: "The moment of inertia of the stick about its center is \\( I_0 \\).<br> \
  The particle of mass \\( M \\) is located a distance \\( \\frac{L}{2} \\) from the center of the stick.<br> \
  Using \\( I = m r^2 \\), the particle’s contribution is:<br> \
  \\( M \\left( \\frac{L}{2} \\right)^2 = \\frac{1}{4} M L^2 \\).<br> \
  Total moment of inertia:<br> \
  \\( I = I_0 + \\frac{1}{4} M L^2 \\)."
},

{
  question: `<p>A light rigid rod with masses attached to its ends is pivoted about a horizontal axis as shown above. When released from rest in a horizontal orientation, the rod begins to rotate with an angular acceleration of magnitude</p><img src="https://i.ibb.co/nMt4Ptfj/Screen-Shot-2025-06-20-at-6-18-10-PM.png" width="300">`,
  choices: ["\\( \\frac{g}{7l} \\)", "\\( \\frac{g}{5l} \\)", "\\( \\frac{g}{4l} \\)", "\\( \\frac{5g}{7l} \\)"],
  correctAnswer: 0,
  hint: "Use the relation \\( \\tau = I \\alpha \\) and compute torques about the pivot.",
  explanation: "First calculate torques due to each mass about the pivot:<br> \
  \\( \\tau = r F = r (m g) \\).<br> \
  Then compute total moment of inertia \\( I \\) for the system.<br> \
  Finally use \\( \\tau = I \\alpha \\) to solve for \\( \\alpha = \\frac{\\tau}{I} \\).<br> \
  Working through the algebra gives \\( \\alpha = \\frac{g}{7l} \\)."
},
{
  question: `<p>It will be most difficult for the ant to adhere to the wheel as it revolves past which of the four points?</p><img src="https://i.ibb.co/0pHRPgw4/Screen-Shot-2025-06-20-at-5-57-46-PM.png" width="300">`,
  choices: ["I", "II", "III", "IV"],
  correctAnswer: 2,
  hint: "Think about the direction of the normal force required to counter both weight and centripetal force.",
  explanation: "At point III, the ant is on the underside of the wheel.<br> \
  At this position, the required adhesion force must oppose both gravity (\\( mg \\)) and centripetal force (\\( m \\omega^2 r \\)).<br> \
  This makes it the most difficult point for the ant to adhere to the wheel."
},

{
  question: `<p>What is the magnitude of the minimum adhesion force necessary for the ant to stay on the flywheel at point III?</p><img src="https://i.ibb.co/0pHRPgw4/Screen-Shot-2025-06-20-at-5-57-46-PM.png" width="300">`,
  choices: ["\\( mg \\)", "\\( m \\omega^2 r \\)", "\\( m \\omega^2 r - mg \\)", "\\( m \\omega^2 r + mg \\)"],
  correctAnswer: 3,
  hint: "The adhesion force must balance both the centripetal force and the weight of the ant.",
  explanation: "At point III, the ant is underneath the wheel.<br> \
  The required adhesion force must support both:<br> \
  - Centripetal force: \\( m \\omega^2 r \\),<br> \
  - Gravitational force: \\( mg \\).<br> \
  Therefore:<br> \
  \\( F = m \\omega^2 r + mg \\)."
},

{
  question: `<p>A turntable that is initially at rest is set in motion with a constant angular acceleration \\( \\alpha \\). What is the angular velocity of the turntable after it has made one complete revolution?</p>`,
  choices: ["\\( \\sqrt{2 \\alpha} \\)", "\\( \\sqrt{2 \\pi \\alpha} \\)", "\\( \\sqrt{4 \\pi \\alpha} \\)", "\\( 4 \\pi \\alpha \\)"],
  correctAnswer: 2,
  hint: "Use the rotational kinematic equation relating \\( \\omega_f \\), \\( \\alpha \\), and angular displacement.",
  explanation: "Angular displacement of one revolution is \\( \\theta = 2 \\pi \\, \\text{rad} \\).<br> \
  Using \\( \\omega_f^2 = \\omega_i^2 + 2 \\alpha \\theta \\),<br> \
  and since \\( \\omega_i = 0 \\),<br> \
  \\( \\omega_f^2 = 2 \\alpha (2 \\pi) = 4 \\pi \\alpha \\).<br> \
  Thus:<br> \
  \\( \\omega_f = \\sqrt{4 \\pi \\alpha} \\)."
},
    {
  question: `<p>What is the average net torque on the wheel during this time interval?</p>`,
  choices: ["\\( \\frac{ \\omega_f }{ T } \\)", "\\( \\frac{ I \\omega_f^2 }{ T } \\)", "\\( \\frac{ I \\omega_f }{ T^2 } \\)", "\\( \\frac{ I \\omega_f }{ T } \\)"],
  correctAnswer: 3,
  hint: "Use \\( \\tau_{avg} = I \\alpha \\), and \\( \\alpha = \\frac{ \\omega_f - \\omega_i }{ T } \\).",
  explanation: "Since \\( \\alpha = \\frac{ \\omega_f - 0 }{ T } = \\frac{ \\omega_f }{ T } \\),<br> \
  Then \\( \\tau_{avg} = I \\alpha = I \\left( \\frac{ \\omega_f }{ T } \\right) = \\frac{ I \\omega_f }{ T } \\)."
},

{
  question: `<p>What is the average power input to the wheel during this time interval?</p>`,
  choices: ["\\( \\frac{ I \\omega_f }{ 2 T } \\)", "\\( \\frac{ I \\omega_f^2 }{ 2 T } \\)", "\\( \\frac{ I \\omega_f^2 }{ 2 T^2 } \\)", "\\( \\frac{ I^2 \\omega_f }{ 2 T^2 } \\)"],
  correctAnswer: 1,
  hint: "Average power is work done divided by time, and rotational work is \\( \\frac{1}{2} I \\omega_f^2 \\).",
  explanation: "Work done on the wheel:<br> \
  \\( W = \\frac{1}{2} I \\omega_f^2 \\).<br> \
  Average power:<br> \
  \\( P_{avg} = \\frac{ W }{ T } = \\frac{ 1 }{ 2 } \\frac{ I \\omega_f^2 }{ T } = \\frac{ I \\omega_f^2 }{ 2 T } \\)."
},

{
  question: `<p>Two blocks are joined by a light string that passes over the pulley shown above, which has radius \\( R \\) and moment of inertia \\( I \\) about its center. \\( T_1 \\) and \\( T_2 \\) are the tensions in the string on either side of the pulley and \\( \\alpha \\) is the angular acceleration of the pulley. Which of the following equations best describes the pulley's rotational motion during the time the blocks accelerate?</p><img src="https://i.ibb.co/84gws4k7/Screen-Shot-2025-06-20-at-5-58-02-PM.png" width="300">`,
  choices: ["\\( m_2 g R = I \\alpha \\)", "\\( T_2 R = I \\alpha \\)", "\\( ( T_2 - T_1 ) R = I \\alpha \\)", "\\( ( m_2 - m_1 ) g R = I \\alpha \\)"],
  correctAnswer: 2,
  hint: "Use the rotational analog of Newton’s second law: \\( \\tau = I \\alpha \\).",
  explanation: "Net torque on pulley:<br> \
  \\( \\tau = ( T_2 - T_1 ) R \\).<br> \
  By \\( \\tau = I \\alpha \\):<br> \
  \\( ( T_2 - T_1 ) R = I \\alpha \\)."
},

{
  question: `<p>A solid cylinder of mass \\( m \\) and radius \\( R \\) has a string wound around it. A person holding the string pulls it vertically upward, as shown above, such that the cylinder is suspended in midair for a brief time interval \\( \\Delta t \\) and its center of mass does not move. The tension in the string is \\( T \\), and the rotational inertia of the cylinder about its axis is \\( \\frac{1}{2} M R^2 \\).</p><p>The net force on the cylinder during the time interval \\( \\Delta t \\) is</p><img src="https://i.ibb.co/7d0NH9M3/Screen-Shot-2025-06-20-at-5-58-23-PM.png" width="300">`,
  choices: ["\\( mg \\)", "\\( T - mg R \\)", "\\( mg R - T \\)", "zero"],
  correctAnswer: 3,
  hint: "Since the center of mass does not move, what does this imply about the net force?",
  explanation: "If the center of mass is stationary (no linear acceleration),<br> \
  Newton’s second law gives:<br> \
  \\( F_{net} = m a_{cm} = 0 \\).<br> \
  Therefore, the net force on the cylinder is zero."
},
{
  question: `<p>A bowling ball of mass \\( M \\) and radius \\( R \\), whose moment of inertia about its center is \\( \\frac{2}{5} M R^2 \\), rolls without slipping along a level surface at speed \\( v \\). The maximum vertical height to which it can roll if it ascends an incline is</p>`,
  choices: ["\\( \\frac{v^2}{5g} \\)", "\\( \\frac{2 v^2}{5g} \\)", "\\( \\frac{v^2}{2g} \\)", "\\( \\frac{7 v^2}{10g} \\)"],
  correctAnswer: 3,
  hint: "Use conservation of energy, including both translational and rotational kinetic energy.",
  explanation: "Total kinetic energy at bottom:<br> \
  \\( K = \\frac{1}{2} M v^2 + \\frac{1}{2} I \\omega^2 \\).<br> \
  For rolling without slipping: \\( v = \\omega R \\), \\( I = \\frac{2}{5} M R^2 \\).<br> \
  So:<br> \
  \\( K = \\frac{1}{2} M v^2 + \\frac{1}{2} \\left( \\frac{2}{5} M R^2 \\right) \\left( \\frac{v}{R} \\right)^2 = \\frac{1}{2} M v^2 + \\frac{1}{5} M v^2 = \\frac{7}{10} M v^2 \\).<br> \
  At height \\( h \\), potential energy \\( U = M g h \\).<br> \
  Set \\( K = U \\):<br> \
  \\( \\frac{7}{10} M v^2 = M g h \\).<br> \
  Solve:<br> \
  \\( h = \\frac{7 v^2}{10g} \\)."
},

{
  question: `<p>If the plane is frictionless, what is the speed \\( v_{cm} \\) of the center of mass of the sphere at the bottom of the incline?</p><img src="https://i.ibb.co/zhN2zJfj/Screen-Shot-2025-06-20-at-5-58-42-PM.png" width="300">`,
  choices: ["\\( \\sqrt{2 g h} \\)", "\\( \\frac{ 2 M g h r^2 }{ I } \\)", "\\( \\sqrt{ \\frac{ 2 M g h r^2 }{ I } } \\)", "\\( \\sqrt{ \\frac{ 2 M g h r^2 }{ I + M r^2 } } \\)"],
  correctAnswer: 0,
  hint: "For a frictionless incline, only translational kinetic energy is considered.",
  explanation: "All potential energy converts to translational kinetic energy:<br> \
  \\( M g h = \\frac{1}{2} M v_{cm}^2 \\).<br> \
  Solve:<br> \
  \\( v_{cm} = \\sqrt{ 2 g h } \\)."
},

{
  question: `<p>If the plane has friction so that the sphere rolls without slipping, what is the speed \\( v_{cm} \\) of the center of mass at the bottom of the incline?</p><img src="https://i.ibb.co/zhN2zJfj/Screen-Shot-2025-06-20-at-5-58-42-PM.png" width="300">`,
  choices: ["\\( \\sqrt{2 g h} \\)", "\\( \\frac{ 2 M g h r^2 }{ I } \\)", "\\( \\sqrt{ \\frac{ 2 M g h r^2 }{ I } } \\)", "\\( \\sqrt{ \\frac{ 2 M g h r^2 }{ I + M r^2 } } \\)"],
  correctAnswer: 3,
  hint: "Use conservation of energy, with both translational and rotational kinetic energy.",
  explanation: "Total mechanical energy conservation:<br> \
  \\( M g h = \\frac{1}{2} M v_{cm}^2 + \\frac{1}{2} I \\omega^2 \\).<br> \
  For rolling: \\( v_{cm} = \\omega r \\).<br> \
  Substitute:<br> \
  \\( M g h = \\frac{1}{2} M v_{cm}^2 + \\frac{1}{2} I \\left( \\frac{ v_{cm} }{ r } \\right)^2 \\).<br> \
  Solve for \\( v_{cm} \\):<br> \
  \\( v_{cm} = \\sqrt{ \\frac{ 2 M g h r^2 }{ I + M r^2 } } \\)."
},

{
  question: `<p>A car travels forward with constant velocity. It goes over a small stone, which gets stuck in the groove of a tire. The initial acceleration of the stone, as it leaves the surface of the road, is</p><img src="https://i.ibb.co/zhN2zJfj/Screen-Shot-2025-06-20-at-5-58-42-PM.png" width="300">`,
  choices: ["vertically upward", "horizontally forward", "horizontally backward", "upward and forward, at approximately 45° to the horizontal"],
  correctAnswer: 0,
  hint: "At the instant the stone leaves the road, its velocity is that of the bottom of the wheel.",
  explanation: "At the point of contact between tire and road, velocity is zero relative to ground.<br> \
  As the stone sticks, the tire rotates, imparting an acceleration straight upward at that instant.<br> \
  So initial acceleration is vertically upward."
},
{
  question: `<p>A particle of mass \\( m \\) moves with a constant speed \\( v \\) along the dashed line \\( y = a \\). When the \\( x \\)-coordinate of the particle is \\( x_0 \\), the magnitude of the angular momentum of the particle with respect to the origin of the system is</p><img src="https://i.ibb.co/QFbmzGDn/Screen-Shot-2025-06-20-at-6-29-07-PM.png" width="300">`,
  choices: ["zero", "\\( m v a \\)", "\\( m v x_0 \\)", "\\( m v \\sqrt{ x_0^2 + a^2 } \\)"],
  correctAnswer: 1,
  hint: "Angular momentum is \\( L = m v r_{\\perp} \\), where \\( r_{\\perp} \\) is the perpendicular distance to the velocity vector.",
  explanation: "Perpendicular distance from origin to the line \\( y = a \\) is \\( a \\).<br> \
  Angular momentum:<br> \
  \\( L = m v r_{\\perp} = m v a \\)."
},
{
  question: `<p>A thin solid disk (in \\( x \\)-\\( y \\) plane) is rotating with a speed of \\( \\omega = 3 \\ \\text{rad/s} \\) (clockwise as seen in a Cartesian coordinate system). It is moving about an axis passing through its center of mass. The radius of the disk is \\( 3 \\ \\text{cm} \\). A particle of mass \\( m \\) is at a distance of \\( 2 \\ \\text{cm} \\) from the center of the disk. The particle starts moving from point \\( (2, 0) \\). What is the \\( x \\)-component of linear velocity of the particle after \\( t = \\frac{1}{3} \\ \\text{s} \\)?</p>`,
  choices: ["\\( 5.04 \\ \\text{cm/s} \\)", "\\( 4.40 \\ \\text{cm/s} \\)", "\\( 3.24 \\ \\text{cm/s} \\)", "\\( 4.80 \\ \\text{cm/s} \\)"],
  correctAnswer: 0,
  hint: "Use \\( \\theta = \\omega t \\), then compute \\( v = \\omega r \\), and use trig to find the \\( x \\)-component.",
  explanation: "First, angle turned:<br> \\[ \\theta = \\omega t = 3 \\times \\frac{1}{3} = 1 \\ \\text{rad} \\ (< \\frac{\\pi}{2}) \\] <br> New coordinates of the particle will be in the first quadrant.<br><br>Linear velocity of the particle: <br> \\[ v = \\omega r = 3 \\times 2 = 6 \\ \\text{cm/s} \\] <br> The \\( x \\)-component: <br> \\[ v_{x} = v \\cos(90^{\\circ} - \\theta) = v \\sin \\theta \\] <br> \\[ v_{x} = 6 \\times \\sin(1) = 6 \\times 0.84 = 5.04 \\ \\text{cm/s} \\] "
},

{
  question: `<p>The rigid body shown in the diagram above consists of a vertical support post and two horizontal crossbars with spheres attached. The masses of the spheres and the lengths of the crossbars are indicated in the diagram. The body rotates about a vertical axis along the support post with constant angular speed \\( \\omega \\). If the masses of the support post and the crossbars are negligible, what is the ratio of the angular momentum of the two upper spheres to that of the two lower spheres?</p><img src="https://i.ibb.co/1Y2RFfN8/Screen-Shot-2025-06-20-at-5-58-58-PM.png" width="300">`,
  choices: ["\\( 2 / 1 \\)", "\\( 1 / 2 \\)", "\\( 1 / 4 \\)", "\\( 1 / 8 \\)"],
  correctAnswer: 3,
  hint: "Angular momentum for each sphere: \\( L = m \\omega r^2 \\). Compare for upper and lower spheres.",
  explanation: "For each sphere, \\( L = m \\omega r^2 \\).<br> \
  Upper spheres: mass \\( m \\), radius \\( l \\).<br> \
  Lower spheres: mass \\( 2m \\), radius \\( 2l \\).<br> \
  Total for upper spheres:<br> \
  \\( L_{upper} = 2 ( m \\omega l^2 ) = 2 m \\omega l^2 \\).<br> \
  Total for lower spheres:<br> \
  \\( L_{lower} = 2 ( 2m \\omega (2l)^2 ) = 2 ( 2m \\omega 4 l^2 ) = 16 m \\omega l^2 \\).<br> \
  Ratio:<br> \
  \\( \\frac{ L_{upper} }{ L_{lower} } = \\frac{ 2 m \\omega l^2 }{ 16 m \\omega l^2 } = \\frac{1}{8} \\)."
},

{
  question: `<p>A long board is free to slide on a sheet of frictionless ice. As shown in the top view above, a skater skates to the board and hops onto one end, causing the board to slide and rotate. In this situation, which of the following occurs?</p><img src="https://i.ibb.co/4gV7cdXG/Screen-Shot-2025-06-20-at-5-59-14-PM.png" width="300">`,
  choices: [
    "Linear momentum is converted to angular momentum.",
    "Rotational kinetic energy is conserved.",
    "Translational kinetic energy is conserved.",
    "Linear momentum and angular momentum are both conserved."
  ],
  correctAnswer: 3,
  hint: "No external horizontal forces or torques act on the system.",
  explanation: "Because the surface is frictionless, there is no external force or torque.<br> \
  Therefore, both linear momentum and angular momentum of the skater-board system are conserved.<br> \
  Kinetic energy is not necessarily conserved because the collision can be inelastic."
},
{
  question: `<p>A cylindrical object is fixed about a line passing through its axis. It is set into motion by applying a torque. The angular velocity of the cylinder increases to \\( 0.8 \\ \\text{rad/s} \\) in \\( 2 \\ \\text{s} \\). If the moment of inertia of the cylinder is equal to \\( 4 \\ \\text{kg} \\cdot \\text{m}^{2} \\), what is the average torque acting on the cylinder?</p>`,
  choices: ["\\( 2.7 \\ \\text{N} \\cdot \\text{m} \\)", "\\( 4.3 \\ \\text{N} \\cdot \\text{m} \\)", "\\( 3.6 \\ \\text{N} \\cdot \\text{m} \\)", "\\( 1.6 \\ \\text{N} \\cdot \\text{m} \\)"],
  correctAnswer: 3,
  hint: "Use \\( \\tau = I \\alpha \\), and compute \\( \\alpha = \\frac{\\Delta \\omega}{\\Delta t} \\).",
  explanation: "Average angular acceleration: \\[ \\alpha = \\frac{ 0.8 - 0 }{ 2 } = 0.4 \\ \\text{rad/s}^{2} \\] <br> Then average torque: \\[ \\tau = I \\alpha = 4 \\times 0.4 = 1.6 \\ \\text{N} \\cdot \\text{m} \\]"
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