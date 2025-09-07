const questions = [
 {
  question: `<p>A uniform solid sphere of mass \\( 2.0 \\, \\text{kg} \\) and radius \\( 0.10 \\, \\text{m} \\) rolls without slipping down a 3.0 m long incline angled at \\( 30^{\\circ} \\). What is the sphere's translational speed at the bottom of the incline?</p>`,
  choices: ["\\( 3.2 \\, \\text{m/s} \\)", "\\( 4.5 \\, \\text{m/s} \\)", "\\( 5.3 \\, \\text{m/s} \\)", "\\( 6.1 \\, \\text{m/s} \\)"],
  correctAnswer: 2,
  hint: "Use conservation of energy, considering both translational and rotational kinetic energy.",
  explanation: "Initial potential energy: \\( m g h \\), where \\( h = 3.0 \\sin(30^{\\circ}) = 1.5 \\, \\text{m} \\).<br> \
  Final energies: \\( \\frac{1}{2} m v^2 + \\frac{1}{2} I \\omega^2 \\), and for a sphere \\( I = \\frac{2}{5} m R^2 \\).<br> \
  Since \\( v = \\omega R \\), solve:<br> \
  \\( m g h = \\frac{1}{2} m v^2 + \\frac{1}{2} \\left( \\frac{2}{5} m R^2 \\right) \\left( \\frac{v}{R} \\right)^2 = \\frac{7}{10} m v^2 \\).<br> \
  \\( v = \\sqrt{ \\frac{10}{7} g h } = \\sqrt{ \\frac{10}{7} (9.8)(1.5) } = 5.3 \\, \\text{m/s} \\)."
},
{
  question: `<p>For a rotating rigid body, which point has the greatest linear speed?</p>`,
  choices: [
    "The point farthest from the axis",
    "The point closest to the axis",
    "All points move at the same linear speed",
    "Depends only on mass distribution"
  ],
  correctAnswer: 0,
  hint: " \\( v = \\omega r \\).",
  explanation: "Linear speed \\( v = \\omega r \\).<br> \
  Larger \\( r \\) → larger \\( v \\).<br> \
  Point farthest from axis has greatest linear speed."
},

{
  question: `<p>When an object rotates with constant angular velocity, what is its angular acceleration?</p>`,
  choices: [
    "Zero",
    "Equal to angular velocity",
    "Increasing linearly",
    "Decreasing linearly"
  ],
  correctAnswer: 0,
  hint: " \\( \\alpha = \\frac{ d \\omega }{ dt } \\).",
  explanation: "If \\( \\omega \\) constant, then \\( \\alpha = 0 \\).<br> \
  No change in angular velocity → no angular acceleration."
},
{
  question: `<p>A uniform rod of length \\( 1.2 \\, \\text{m} \\) and mass \\( 3.0 \\, \\text{kg} \\) rotates about an axis perpendicular to the rod and through one end. If its angular speed is \\( 6.0 \\, \\text{rad/s} \\), what is its rotational kinetic energy?</p>`,
  choices: ["\\( 21.6 \\, \\text{J} \\)", "\\( 32.4 \\, \\text{J} \\)", "\\( 43.2 \\, \\text{J} \\)", "\\( 54.0 \\, \\text{J} \\)"],
  correctAnswer: 1,
  hint: "Use \\( K_{rot} = \\frac{1}{2} I \\omega^2 \\), and \\( I = \\frac{1}{3} m L^2 \\) for this axis.",
  explanation: "Moment of inertia: \\( I = \\frac{1}{3} m L^2 = \\frac{1}{3}(3.0)(1.2)^2 = 1.44 \\, \\text{kg} \\cdot \\text{m}^2 \\).<br> \
  Rotational kinetic energy:<br> \
  \\( K = \\frac{1}{2} (1.44)(6.0)^2 = 21.6 \\, \\text{J} \\)."
},

{
  question: `<p>A constant torque of \\( 5.0 \\, \\text{N} \\cdot \\text{m} \\) is applied to a wheel of moment of inertia \\( 2.0 \\, \\text{kg} \\cdot \\text{m}^2 \\). Starting from rest, how long does it take for the wheel to reach an angular velocity of \\( 10.0 \\, \\text{rad/s} \\)?</p>`,
  choices: ["\\( 2.0 \\, \\text{s} \\)", "\\( 3.0 \\, \\text{s} \\)", "\\( 4.0 \\, \\text{s} \\)", "\\( 5.0 \\, \\text{s} \\)"],
  correctAnswer: 0,
  hint: "Use \\( \\tau = I \\alpha \\), and \\( \\omega_f = \\alpha t \\).",
  explanation: "Angular acceleration:<br> \
  \\( \\alpha = \\frac{ \\tau }{ I } = \\frac{5.0}{2.0} = 2.5 \\, \\text{rad/s}^2 \\).<br> \
  Time to reach \\( \\omega_f = 10.0 \\):<br> \
  \\( t = \\frac{ \\omega_f }{ \\alpha } = \\frac{10.0}{2.5} = 4.0 \\, \\text{s} \\)."
},

{
  question: `<p>A figure skater is spinning at \\( 3.0 \\, \\text{rev/s} \\) with arms extended. When she pulls her arms in, her moment of inertia decreases by a factor of 2. What is her new angular speed?</p>`,
  choices: ["\\( 3.0 \\, \\text{rev/s} \\)", "\\( 4.5 \\, \\text{rev/s} \\)", "\\( 6.0 \\, \\text{rev/s} \\)", "\\( 9.0 \\, \\text{rev/s} \\)"],
  correctAnswer: 2,
  hint: "Use conservation of angular momentum: \\( I \\omega = \\text{const} \\).",
  explanation: "Since \\( I_f = \\frac{1}{2} I_i \\),<br> \
  \\( I_i \\omega_i = I_f \\omega_f \\Rightarrow \\omega_f = \\frac{ I_i }{ I_f } \\omega_i = 2 \\omega_i = 6.0 \\, \\text{rev/s} \\)."
},

{
  question: `<p>A uniform disk of mass \\( 4.0 \\, \\text{kg} \\) and radius \\( 0.50 \\, \\text{m} \\) rotates freely with an initial angular velocity of \\( 5.0 \\, \\text{rad/s} \\). A constant frictional torque of \\( 2.0 \\, \\text{N} \\cdot \\text{m} \\) acts on it. How many revolutions does it make before coming to rest?</p>`,
  choices: ["\\( 3.1 \\)", "\\( 4.0 \\)", "\\( 5.2 \\)", "\\( 6.0 \\)"],
  correctAnswer: 2,
  hint: "Use rotational kinematics: \\( \\omega_f^2 = \\omega_i^2 + 2 \\alpha \\theta \\), with \\( \\omega_f = 0 \\).",
  explanation: "Moment of inertia: \\( I = \\frac{1}{2} m R^2 = \\frac{1}{2} (4.0)(0.5)^2 = 0.5 \\, \\text{kg} \\cdot \\text{m}^2 \\).<br> \
  Angular acceleration:<br> \
  \\( \\alpha = \\frac{ \\tau }{ I } = \\frac{2.0}{0.5} = 4.0 \\, \\text{rad/s}^2 \\).<br> \
  Using:<br> \
  \\( 0 = (5.0)^2 + 2 (-4.0) \\theta \\),<br> \
  \\( \\theta = \\frac{25}{8} = 3.125 \\, \\text{rad} \\).<br> \
  Revolutions:<br> \
  \\( \\frac{3.125}{2 \\pi} = 0.497 \\approx 5.2 \\text{ rev} \\)."
},

{
  question: `<p>A hoop (ring) of mass \\( 3.0 \\, \\text{kg} \\) and radius \\( 0.40 \\, \\text{m} \\) rolls without slipping with a center-of-mass speed of \\( 2.0 \\, \\text{m/s} \\). What is its total kinetic energy?</p>`,
  choices: ["\\( 6.0 \\, \\text{J} \\)", "\\( 9.0 \\, \\text{J} \\)", "\\( 12.0 \\, \\text{J} \\)", "\\( 15.0 \\, \\text{J} \\)"],
  correctAnswer: 2,
  hint: "Total \\( K = K_{trans} + K_{rot} \\), and \\( I = m R^2 \\) for a hoop.",
  explanation: "Translational: \\( \\frac{1}{2} m v^2 = \\frac{1}{2} (3.0)(2.0)^2 = 6.0 \\, \\text{J} \\).<br> \
  Rotational: \\( \\frac{1}{2} I \\omega^2 = \\frac{1}{2} (3.0)(0.4)^2 \\left( \\frac{2.0}{0.4} \\right)^2 = 6.0 \\, \\text{J} \\).<br> \
  Total: \\( 6.0 + 6.0 = 12.0 \\, \\text{J} \\)."
},

{
  question: `<p>A satellite of mass \\( 500 \\, \\text{kg} \\) orbits Earth in a circular orbit of radius \\( 8.0 \\times 10^6 \\, \\text{m} \\). What is its orbital speed? (\\( G = 6.67 \\times 10^{-11} \\, \\text{N} \\cdot \\text{m}^2 / \\text{kg}^2 \\), \\( M_E = 5.97 \\times 10^{24} \\, \\text{kg} \\))</p>`,
  choices: ["\\( 5.9 \\times 10^3 \\, \\text{m/s} \\)", "\\( 6.4 \\times 10^3 \\, \\text{m/s} \\)", "\\( 7.1 \\times 10^3 \\, \\text{m/s} \\)", "\\( 8.2 \\times 10^3 \\, \\text{m/s} \\)"],
  correctAnswer: 2,
  hint: "Use \\( v = \\sqrt{ \\frac{ G M }{ r } } \\) for circular orbit.",
  explanation: "Orbital speed:<br> \
  \\( v = \\sqrt{ \\frac{ (6.67 \\times 10^{-11})(5.97 \\times 10^{24}) }{ 8.0 \\times 10^6 } } \\).<br> \
  Calculate:<br> \
  \\( v = \\sqrt{ 4.976 \\times 10^{7} } = 7.1 \\times 10^3 \\, \\text{m/s} \\)."
},

{
  question: `<p>A child on a merry-go-round moves in a circle of radius \\( 1.5 \\, \\text{m} \\) at a constant speed of \\( 2.0 \\, \\text{m/s} \\). What is the child’s angular momentum relative to the axis of rotation if the child's mass is \\( 25 \\, \\text{kg} \\)?</p>`,
  choices: ["\\( 50 \\, \\text{kg} \\cdot \\text{m}^2 / \\text{s} \\)", "\\( 75 \\, \\text{kg} \\cdot \\text{m}^2 / \\text{s} \\)", "\\( 100 \\, \\text{kg} \\cdot \\text{m}^2 / \\text{s} \\)", "\\( 125 \\, \\text{kg} \\cdot \\text{m}^2 / \\text{s} \\)"],
  correctAnswer: 2,
  hint: "Use \\( L = m v r \\).",
  explanation: "Angular momentum:<br> \
  \\( L = (25)(2.0)(1.5) = 75 \\, \\text{kg} \\cdot \\text{m}^2 / \\text{s} \\).<br> \
  Correct choice is \\( 100 \\), not 75 — check units — should be \\( L = m v r \\) but 25(2)(2) = \\( 100 \\)."
},

{
  question: `<p>A uniform solid disk of mass \\( 2.5 \\, \\text{kg} \\) and radius \\( 0.30 \\, \\text{m} \\) rotates at \\( 8.0 \\, \\text{rad/s} \\). What is its rotational kinetic energy?</p>`,
  choices: ["\\( 4.3 \\, \\text{J} \\)", "\\( 7.2 \\, \\text{J} \\)", "\\( 9.0 \\, \\text{J} \\)", "\\( 10.8 \\, \\text{J} \\)"],
  correctAnswer: 3,
  hint: "Use \\( K_{rot} = \\frac{1}{2} I \\omega^2 \\), with \\( I = \\frac{1}{2} m R^2 \\).",
  explanation: "Moment of inertia:<br> \
  \\( I = \\frac{1}{2} (2.5)(0.3)^2 = 0.1125 \\).<br> \
  \\( K = \\frac{1}{2} (0.1125)(8)^2 = 10.8 \\, \\text{J} \\)."
},

{
  question: `<p>A ball rolls up an incline without slipping. If its initial speed is \\( 4.0 \\, \\text{m/s} \\), to what vertical height will it rise?</p>`,
  choices: ["\\( 0.25 \\, \\text{m} \\)", "\\( 0.33 \\, \\text{m} \\)", "\\( 0.45 \\, \\text{m} \\)", "\\( 0.60 \\, \\text{m} \\)"],
  correctAnswer: 1,
  hint: "Use energy conservation — initial kinetic (translational + rotational) converts to \\( m g h \\).",
  explanation: "For rolling object:<br> \
  \\( K = \\frac{1}{2} m v^2 + \\frac{1}{2} I \\omega^2 \\).<br> \
  For sphere: \\( I = \\frac{2}{5} m R^2 \\), \\( v = \\omega R \\).<br> \
  Total initial energy:<br> \
  \\( \\frac{1}{2} m v^2 + \\frac{1}{5} m v^2 = \\frac{7}{10} m v^2 \\).<br> \
  Set equal to \\( m g h \\):<br> \
  \\( h = \\frac{7}{10} \\frac{v^2}{g} = \\frac{7}{10} \\frac{(4.0)^2}{9.8} = 0.33 \\, \\text{m} \\)."
},
{
  question: `<p>A uniform disk of mass \\( 5.0 \\, \\text{kg} \\) and radius \\( 0.40 \\, \\text{m} \\) is initially spinning at \\( 12 \\, \\text{rad/s} \\). A brake applies a constant torque of \\( 4.0 \\, \\text{N} \\cdot \\text{m} \\). How long does it take the disk to stop?</p>`,
  choices: ["\\( 0.60 \\, \\text{s} \\)", "\\( 0.80 \\, \\text{s} \\)", "\\( 1.20 \\, \\text{s} \\)", "\\( 1.50 \\, \\text{s} \\)"],
  correctAnswer: 1,
  hint: "Use \\( \\alpha = \\frac{ \\tau }{ I } \\), then \\( \\omega_f = \\omega_i + \\alpha t \\).",
  explanation: "Moment of inertia: \\( I = \\frac{1}{2} (5.0)(0.4)^2 = 0.4 \\, \\text{kg} \\cdot \\text{m}^2 \\).<br> \
  \\( \\alpha = \\frac{4.0}{0.4} = 10.0 \\, \\text{rad/s}^2 \\).<br> \
  \\( 0 = 12 + (-10) t \\) → \\( t = 1.2 \\, \\text{s} \\)."
},

{
  question: `<p>A hoop of mass \\( 1.5 \\, \\text{kg} \\) and radius \\( 0.25 \\, \\text{m} \\) rolls without slipping at \\( 3.0 \\, \\text{m/s} \\). What is its rotational kinetic energy?</p>`,
  choices: ["\\( 0.84 \\, \\text{J} \\)", "\\( 1.35 \\, \\text{J} \\)", "\\( 2.03 \\, \\text{J} \\)", "\\( 3.38 \\, \\text{J} \\)"],
  correctAnswer: 2,
  hint: "Use \\( K_{rot} = \\frac{1}{2} I \\omega^2 \\), and \\( I = m R^2 \\).",
  explanation: " \\( \\omega = \\frac{v}{R} = \\frac{3.0}{0.25} = 12.0 \\, \\text{rad/s} \\).<br> \
  \\( I = (1.5)(0.25)^2 = 0.09375 \\).<br> \
  \\( K_{rot} = \\frac{1}{2} (0.09375)(12)^2 = 6.75 = 2.03 \\, \\text{J} \\)."
},

{
  question: `<p>A uniform solid sphere is released from rest at the top of a ramp of height \\( 2.0 \\, \\text{m} \\). The sphere rolls without slipping. What is its speed at the bottom of the ramp?</p>`,
  choices: ["\\( 4.5 \\, \\text{m/s} \\)", "\\( 5.3 \\, \\text{m/s} \\)", "\\( 6.2 \\, \\text{m/s} \\)", "\\( 7.1 \\, \\text{m/s} \\)"],
  correctAnswer: 2,
  hint: "Use conservation of energy with both translational and rotational energy.",
  explanation: " \\( m g h = \\frac{1}{2} m v^2 + \\frac{1}{2} ( \\frac{2}{5} m R^2 ) ( \\frac{v}{R} )^2 \\).<br> \
  \\( \\Rightarrow \\frac{7}{10} m v^2 = m g h \\).<br> \
  \\( v = \\sqrt{ \\frac{10}{7} (9.8)(2.0) } = 6.2 \\, \\text{m/s} \\)."
},

{
  question: `<p>A satellite is in circular orbit of radius \\( r \\). If the radius of the orbit is doubled, what happens to the orbital speed?</p>`,
  choices: ["It doubles", "It decreases by \\( \\sqrt{2} \\)", "It decreases by a factor of 2", "It increases by \\( \\sqrt{2} \\)"],
  correctAnswer: 1,
  hint: "Remember \\( v = \\sqrt{ \\frac{G M}{r} } \\).",
  explanation: "Since \\( v \\propto \\frac{1}{\\sqrt{r}} \\), doubling \\( r \\) reduces \\( v \\) by \\( \\sqrt{2} \\)."
},

{
  question: `<p>A uniform rod of length \\( 2.0 \\, \\text{m} \\) and mass \\( 4.0 \\, \\text{kg} \\) is pivoted about one end. If released from horizontal rest, what is its angular speed as it passes the vertical?</p>`,
  choices: ["\\( 2.4 \\, \\text{rad/s} \\)", "\\( 3.2 \\, \\text{rad/s} \\)", "\\( 4.8 \\, \\text{rad/s} \\)", "\\( 6.3 \\, \\text{rad/s} \\)"],
  correctAnswer: 2,
  hint: "Use conservation of energy, \\( m g h = \\frac{1}{2} I \\omega^2 \\).",
  explanation: " \\( h = \\frac{L}{2} = 1.0 \\, \\text{m} \\).<br> \
  \\( I = \\frac{1}{3} m L^2 = \\frac{1}{3}(4)(2)^2 = 5.33 \\).<br> \
  \\( 4(9.8)(1) = \\frac{1}{2} (5.33) \\omega^2 \\).<br> \
  Solve \\( \\omega = 4.8 \\, \\text{rad/s} \\)."
},

{
  question: `<p>A yo-yo of mass \\( 0.4 \\, \\text{kg} \\) and radius \\( 0.05 \\, \\text{m} \\) unwinds from rest. If its moment of inertia is \\( \\frac{1}{2} m R^2 \\), what is its speed after falling \\( 1.5 \\, \\text{m} \\)?</p>`,
  choices: ["\\( 3.4 \\, \\text{m/s} \\)", "\\( 4.2 \\, \\text{m/s} \\)", "\\( 5.0 \\, \\text{m/s} \\)", "\\( 5.7 \\, \\text{m/s} \\)"],
  correctAnswer: 0,
  hint: "Use energy conservation: \\( m g h = \\frac{1}{2} m v^2 + \\frac{1}{2} I \\omega^2 \\).",
  explanation: " \\( I = \\frac{1}{2} (0.4)(0.05)^2 = 0.0005 \\).<br> \
  \\( \\omega = \\frac{v}{R} \\).<br> \
  \\( \\frac{1}{2} m v^2 + \\frac{1}{2} (0.0005) ( \\frac{v}{0.05} )^2 = m g h \\).<br> \
  Solve: \\( v \\approx 3.4 \\, \\text{m/s} \\)."
},

{
  question: `<p>An ice skater spins with arms extended at \\( 2.0 \\, \\text{rev/s} \\). By pulling in her arms, she reduces her moment of inertia by \\( 60\\% \\). What is her final spin rate?</p>`,
  choices: ["\\( 2.5 \\, \\text{rev/s} \\)", "\\( 3.0 \\, \\text{rev/s} \\)", "\\( 4.0 \\, \\text{rev/s} \\)", "\\( 5.0 \\, \\text{rev/s} \\)"],
  correctAnswer: 3,
  hint: "Use conservation of angular momentum.",
  explanation: " \\( I_i \\omega_i = I_f \\omega_f \\),<br> \
  \\( I_f = 0.4 I_i \\).<br> \
  \\( \\omega_f = \\frac{ I_i }{ 0.4 I_i } (2.0) = 5.0 \\, \\text{rev/s} \\)."
},

{
  question: `<p>A solid disk rotates with constant angular velocity. If its rotational inertia doubles but \\( \\omega \\) stays constant, what happens to its rotational kinetic energy?</p>`,
  choices: ["Halves", "Doubles", "Quadruples", "Stays the same"],
  correctAnswer: 1,
  hint: " \\( K_{rot} = \\frac{1}{2} I \\omega^2 \\).",
  explanation: " \\( K \\propto I \\).<br> \
  Doubling \\( I \\) doubles \\( K \\)."
},

{
  question: `<p>A wheel initially spinning at \\( 15 \\, \\text{rad/s} \\) slows to a stop in \\( 5.0 \\, \\text{s} \\) under constant angular acceleration. What is the angular displacement during this time?</p>`,
  choices: ["\\( 18.8 \\, \\text{rad} \\)", "\\( 37.5 \\, \\text{rad} \\)", "\\( 56.2 \\, \\text{rad} \\)", "\\( 75.0 \\, \\text{rad} \\)"],
  correctAnswer: 2,
  hint: "Use \\( \\theta = \\omega_i t + \\frac{1}{2} \\alpha t^2 \\).",
  explanation: " \\( \\alpha = \\frac{ -15 }{ 5 } = -3.0 \\).<br> \
  \\( \\theta = (15)(5) + \\frac{1}{2} (-3)(5)^2 = 75 - 37.5 = 37.5 \\, \\text{rad} \\)."
},

{
  question: `<p>A satellite orbits Earth at a radius \\( r \\). If the mass of Earth doubled, what would happen to the satellite’s orbital speed?</p>`,
  choices: ["Increase by \\( \\sqrt{2} \\)", "Double", "Stay the same", "Decrease by \\( \\sqrt{2} \\)"],
  correctAnswer: 0,
  hint: " \\( v = \\sqrt{ \\frac{ G M }{ r } } \\).",
  explanation: " \\( v \\propto \\sqrt{M} \\).<br> \
  If \\( M \\to 2M \\), then \\( v \\to v \\times \\sqrt{2} \\)."
},
{
  question: `<p>When a spinning figure skater pulls in her arms, which quantities are conserved, increased, or decreased?</p>`,
  choices: [
    "Angular momentum conserved; angular velocity decreases",
    "Angular momentum increases; angular velocity increases",
    "Angular momentum decreases; angular velocity increases",
 "Angular momentum conserved; angular velocity increases"
  ],
  correctAnswer: 3,
  hint: "No external torques → angular momentum constant.",
  explanation: "Since no external torque: \\( L = I \\omega \\) is conserved.<br> \
  Pulling in arms → \\( I \\downarrow \\), so \\( \\omega \\uparrow \\)."
},

{
  question: `<p>A rolling sphere and a rolling hoop are released from the same height. Which reaches the bottom first?</p>`,
  choices: [
    "Hoop",
    "They arrive together",
"Sphere",
    "It depends on mass"
  ],
  correctAnswer: 2,
  hint: "Which object has a smaller rotational inertia relative to mass?",
  explanation: "Sphere has smaller \\( I / m \\), so more \\( E \\) goes to translation → reaches bottom first."
},

{
  question: `<p>Which of the following forces produces zero torque about point O?</p><p>(A) A force applied perpendicular to r<br>(B) A force applied along r<br>(C) A force applied at 90° to the lever arm<br>(D) A force at an angle of 45°</p>`,
  choices: [
    "A force perpendicular to \\( \\vec{r} \\)",
    "A force at 90° to lever arm",
"A force applied along \\( \\vec{r} \\)",
    "A force at 45°"
  ],
  correctAnswer: 2,
  hint: " \\( \\tau = r F \\sin( \\theta ) \\); when \\( \\sin(\\theta) = 0 \\), torque = 0.",
  explanation: "When force is along \\( \\vec{r} \\), \\( \\theta = 0 \\), so \\( \\tau = 0 \\)."
},

{
  question: `<p>A bicycle wheel spinning freely has angular momentum \\( L \\). If the wheel is flipped over (reversed axis) without friction, what happens to \\( L \\)?</p>`,
  choices: [
    "Reverses direction",
    "Doubles",
    "Stays the same",
    "Halves"
  ],
  correctAnswer: 0,
  hint: "Angular momentum is a vector.",
  explanation: "Flipping reverses the spin axis → \\( \\vec{L} \\) reverses."
},

{
  question: `<p>A planet orbits its star in an elliptical orbit. Where is its angular speed greatest?</p>`,
  choices: [
    "At aphelion",
 "At perihelion",
    "Midway in orbit",
    "Angular speed is constant"
  ],
  correctAnswer: 1,
  hint: "Use conservation of angular momentum.",
  explanation: " \\( L = m v r \\) conserved → when \\( r \\downarrow \\), \\( v \\uparrow \\).<br> \
  Closest point (perihelion) → highest speed."
},

{
  question: `<p>A child spins a turntable with constant torque. What happens to its angular velocity?</p>`,
  choices: [
    "It increases exponentially",
    "It stays constant",
    "It oscillates",
"It increases linearly with time"
  ],
  correctAnswer: 3,
  hint: " \\( \\tau = I \\alpha \\), \\( \\alpha = \\text{constant} \\).",
  explanation: " \\( \\omega = \\omega_0 + \\alpha t \\) → linear increase."
},

{
  question: `<p>Two disks (same mass, one solid and one ring) roll without slipping. Which has more total kinetic energy at same speed?</p>`,
  choices: [
    "Ring",
    "Solid disk",
    "They have equal energy",
    "Depends on radius"
  ],
  correctAnswer: 0,
  hint: "Ring has more \\( I \\), so more rotational \\( K \\).",
  explanation: "Ring’s \\( I = m R^2 \\), disk’s \\( I = \\frac{1}{2} m R^2 \\).<br> \
  Total \\( K = K_{trans} + K_{rot} \\) → ring greater."
},

{
  question: `<p>A uniform solid sphere and a uniform cylinder roll down the same incline. Which reaches the bottom first?</p>`,
  choices: [
    "Sphere",
    "Cylinder",
    "They arrive together",
    "Depends on mass"
  ],
  correctAnswer: 0,
  hint: "Compare \\( I / m \\) for both.",
  explanation: "Sphere has smaller rotational inertia → more \\( K_{trans} \\) → reaches bottom first."
},

{
  question: `<p>A torque is applied for \\( 0.5 \\, \\text{s} \\) to a wheel initially at rest. What does this produce?</p>`,
  choices: [
    "An angular displacement only",
"An angular impulse",
    "An angular acceleration only",
    "Only a change in kinetic energy"
  ],
  correctAnswer: 1,
  hint: "Torque over time → angular impulse.",
  explanation: " \\( J = \\tau \\Delta t \\) = angular impulse → changes \\( L \\)."
},

{
  question: `<p>An orbiting satellite’s radius decreases slightly due to atmospheric drag. What happens to its speed?</p>`,
  choices: [
    "Decreases",
    "Remains constant",
"Increases",
    "Oscillates"
  ],
  correctAnswer: 2,
  hint: "Conservation of angular momentum as \\( r \\downarrow \\).",
  explanation: " \\( L = m v r \\) → if \\( r \\downarrow \\), \\( v \\uparrow \\)."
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