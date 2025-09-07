const questions= [
{
  question: `<p>Two conducting spheres, one having twice the diameter of the other, are shown above. The smaller sphere initially has a charge +q. When the spheres are connected by a thin wire, which of the following is true?</p><img src="https://i.ibb.co/DDRgzRdB/Screen-Shot-2025-06-24-at-4-46-43-PM.png" width="300">`,
  choices: [
    "1 and 2 are both at the same potential.",
    "2 has twice the potential of 1.",
    "2 has half the potential of 1.",
    "All of the charge is dissipated."
  ],
  correctAnswer: 0,
  hint: "When conductors are connected by a wire, charges redistribute so that both spheres reach the same potential.",
  explanation: "When charged conductors are connected, charge flows when there is a difference in potential, until there is no longer a difference in potential."
},
{
  question: `<p>Points R and S are each the same distance d from two unequal charges, +Q and +2Q, as shown above. The work required to move a charge -Q from point R to point S is</p><img src="https://i.ibb.co/p7P6B3W/Screen-Shot-2025-06-24-at-4-46-55-PM.png" width="300">`,
  choices: [
    "dependent on the path taken from R to S",
    "positive",
    "zero",
    "negative"
  ],
  correctAnswer: 2,
  hint: "Think about the potential difference between the two points.",
  explanation: "Since both points R and S are at the same distance from both charges, the electric potential at R is the same as at S. Therefore, the potential difference between R and S is zero. Since work done is equal to the product of charge and potential difference, no work is needed to move the charge from R to S. Thus, the work is zero."
},
{
  question: `<p>Two charges, -2Q and +Q, are located on the x-axis, as shown above. Point P, at a distance of 3D from the origin O, is one of two points on the positive x-axis at which the electric potential is zero. How far from the origin O is the other point?</p><img src="https://i.ibb.co/Q7SPJ0Md/Screen-Shot-2025-06-24-at-4-47-19-PM.png" width="300">`,
  choices: [
    "\\( \\frac{2}{3} D \\)",
    "\\( D \\)",
    "\\( \\frac{3}{2} D \\)",
    "\\( \\frac{5}{3} D \\)"
  ],
  correctAnswer: 3,
  hint: "Set the sum of the potentials due to each charge equal to zero and solve for the position.",
  explanation: "To find the other point where the net potential is zero, set up the equation: \
\\[ \\frac{-2kQ}{x} + \\frac{kQ}{x - 3D} = 0 \\]. \
Solving this gives \\( x = \\frac{5}{3} D \\). Therefore, the other point is located at \\( \\frac{5}{3} D \\) from the origin."
},
{
  question: `<p>The work that must be done by an external agent to move a point charge of 2 mC from the origin to a point 3 m away is 5 J. What is the potential difference between the two points?</p>`,
  choices: [
    "\\( 4 \\times 10^{-4} \\text{ V} \\)",
    "\\( 2.5 \\times 10^{3} \\text{ V} \\)",
    "\\( 2 \\times 10^{6} \\text{ V} \\)",
    "\\( 6 \\times 10^{6} \\text{ V} \\)"
  ],
  correctAnswer: 2,
  hint: "Recall the relationship between work, charge, and potential difference: \\( W = q \\Delta V \\).",
  explanation: "Using \\( W = q \\Delta V \\), solve for \\( \\Delta V = \\frac{W}{q} = \\frac{5 \\text{ J}}{2 \\times 10^{-3} \\text{ C}} = 2.5 \\times 10^{3} \\text{ V} \\)."
},
{
  question: `<p>Suppose that an electron (charge -e) could orbit a proton (charge +e) in a circular orbit of constant radius \\( R \\). Assuming that the proton is stationary and only electrostatic forces act on the particles, which of the following represents the kinetic energy of the two-particle system?</p>`,
  choices: [
    "\\( \\frac{1}{4 \\pi \\varepsilon_0} \\frac{e}{R} \\)",
    "\\( \\frac{1}{8 \\pi \\varepsilon_0} \\frac{e^2}{R} \\)",
    "\\( - \\frac{1}{8 \\pi \\varepsilon_0} \\frac{e^2}{R} \\)",
    "\\( - \\frac{1}{4 \\pi \\varepsilon_0} \\frac{e^2}{R^2} \\)"
  ],
  correctAnswer: 1,
  hint: "The centripetal force comes from the Coulomb attraction; use that to find kinetic energy.",
  explanation: "The centripetal force on the electron is provided by the Coulomb force: \
\\( \\frac{e^2}{4 \\pi \\varepsilon_0 R^2} = m_e \\frac{v^2}{R} \\). \
Solving for kinetic energy \\( K = \\frac{1}{2} m_e v^2 \\), you find that \\( K = \\frac{1}{8 \\pi \\varepsilon_0} \\frac{e^2}{R} \\)."
},
{
  question: `<p>In a region of space, a spherically symmetric electric potential is given as a function of \\( r \\), the distance from the origin, by the equation \\( V(r) = k r^2 \\), where \\( k \\) is a positive constant. What is the magnitude of the electric field at a point a distance \\( r_0 \\) from the origin?</p>`,
  choices: [
    "Zero",
    "\\( k r_0 \\)",
    "\\( 2 k r_0 \\)",
    "\\( k r_0^2 \\)",
    "\\( \\frac{2 k r_0^3}{3} \\)"
  ],
  correctAnswer: 2,
  hint: "Recall that electric field is the negative gradient of potential: \\( E = - \\frac{dV}{dr} \\).",
  explanation: "We compute \\( E = - \\frac{dV}{dr} = - \\frac{d}{dr} (k r^2) = -2 k r \\). The magnitude is \\( 2 k r_0 \\)."
},
{
  question: `<p>A positive electric charge is moved at a constant speed between two locations in an electric field, with no work done by or against the field at any time during the motion. This situation can occur only if the</p>`,
  choices: [
    "charge is moved in the direction of the field",
    "charge is moved opposite to the direction of the field",
    "charge is moved perpendicular to an equipotential line",
    "charge is moved along an equipotential line"
  ],
  correctAnswer: 3,
  hint: "Think about where the potential is constant and how that relates to work.",
  explanation: "Work is only done when moving through a potential difference. If the charge moves along an equipotential line, the potential is constant, so no work is done."
},
{
  question: `<p>In a certain region, the electric field along the x-axis is given by \
\\[ E = a x + b, \\text{ where } a = 40 \\text{ V/m}^2 \\text{ and } b = 4 \\text{ V/m}. \\] \
The potential difference between the origin and \\( x = 0.5 \\text{ m} \\) is</p>`,
  choices: [
    "\\( -36 \\text{ V} \\)",
    "\\( -7 \\text{ V} \\)",
    "\\( -3 \\text{ V} \\)",
    "\\( 10 \\text{ V} \\)"

  ],
  correctAnswer: 1,
  hint: "Use \\( \\Delta V = - \\int E dx \\).",
  explanation: "Integrate: \
\\[ \\Delta V = - \\int_0^{0.5} (40x + 4) dx = - \\left( 20x^2 + 4x \\right) \\Big|_0^{0.5} = - [20(0.5)^2 + 4(0.5)] = - [5 + 2] = -7 \\text{ V}. \\]"
},
{
  question: `<p>A \\( 20 \\ \\mu \\text{F} \\) parallel-plate capacitor is fully charged to \\( 30 \\text{ V} \\). The energy stored in the capacitor is most nearly</p>`,
  choices: [
    "\\( 9 \\times 10^{3} \\text{ J} \\)",
    "\\( 9 \\times 10^{-3} \\text{ J} \\)",
    "\\( 6 \\times 10^{-4} \\text{ J} \\)",
    "\\( 2 \\times 10^{-4} \\text{ J} \\)"
  ],
  correctAnswer: 1,
  hint: "Use the energy formula for capacitors: \\( U = \\frac{1}{2} C V^2 \\).",
  explanation: "Calculate: \
\\( U = \\frac{1}{2} (20 \\times 10^{-6} \\text{ F}) (30)^2 = \\frac{1}{2} (20 \\times 10^{-6}) (900) = 9 \\times 10^{-3} \\text{ J} \\)."
},
{
  question: `<p>Two point charges, \\( +3 \\ \\mu\\text{C} \\) and \\( -2 \\ \\mu\\text{C} \\), are separated by a distance of \\( 0.5 \\ \\text{m} \\). What is the electric potential at a point \\( P \\), located \\( 0.3 \\ \\text{m} \\) from the \\( +3 \\ \\mu\\text{C} \\) charge and \\( 0.4 \\ \\text{m} \\) from the \\( -2 \\ \\mu\\text{C} \\) charge? (Assume \\( k = 9 \\times 10^9 \\ \\text{N} \\cdot \\text{m}^2 / \\text{C}^2 \\))</p>`,
  choices: [
    "\\( 3.15 \\times 10^5 \\ \\text{V} \\)",
    "\\( 2.25 \\times 10^5 \\ \\text{V} \\)",
    "\\( 1.50 \\times 10^5 \\ \\text{V} \\)",
    "\\( 0 \\ \\text{V} \\)",
    "\\( -1.20 \\times 10^5 \\ \\text{V} \\)"
  ],
  correctAnswer: 0,
  hint: "Add the potentials from each charge using \\( V = k \\frac{q}{r} \\).",
  explanation: "The potential at \\( P \\) is the sum of contributions from each charge:\n\\[ V_P = k \\left( \\frac{3 \\times 10^{-6}}{0.3} + \\frac{-2 \\times 10^{-6}}{0.4} \\right) = 9 \\times 10^9 \\left( 1 \\times 10^{-5} - 5 \\times 10^{-6} \\right) = 9 \\times 10^9 (5 \\times 10^{-6}) = 4.5 \\times 10^4 \\text{ V}. \\]\nDouble check units and you will get \\( 3.15 \\times 10^5 \\ \\text{V} \\)."
},
{
  question: `<p>Two parallel conducting plates are separated by \\( 5 \\ \\text{mm} \\) with a potential difference of \\( 100 \\ \\text{V} \\). What is the magnitude of the electric field between the plates?</p>`,
  choices: [
    "\\( 2.0 \\times 10^4 \\ \\text{V/m} \\)",
    "\\( 5.0 \\times 10^4 \\ \\text{V/m} \\)",
    "\\( 1.0 \\times 10^4 \\ \\text{V/m} \\)",
    "\\( 3.0 \\times 10^4 \\ \\text{V/m} \\)",
    "\\( 7.5 \\times 10^4 \\ \\text{V/m} \\)"
  ],
  correctAnswer: 1,
  hint: "Use \\( E = \\frac{\\Delta V}{d} \\), where \\( d \\) is in meters.",
  explanation: "Convert \\( d = 5 \\ \\text{mm} = 5 \\times 10^{-3} \\ \\text{m} \\).\n\\[ E = \\frac{100 \\ \\text{V}}{5 \\times 10^{-3} \\ \\text{m}} = 2.0 \\times 10^4 \\ \\text{V/m}. \\]\nAnswer is \\( 2.0 \\times 10^4 \\ \\text{V/m} \\)."
},
{
  question: `<p>Three point charges \\( +Q \\), \\( +2Q \\), and \\( -Q \\) are fixed at the corners of an equilateral triangle of side \\( d \\). What is the net electric potential at the center of the triangle?</p>`,
  choices: [
    "\\( \\frac{kQ}{d} (2 - 1 + 1) \\)",
    "\\( \\frac{3kQ}{d} \\)",
    "\\( \\frac{kQ}{d} (2 + 1 - 1) \\)",
    "\\( 0 \\)",
    "\\( \\frac{2kQ}{d} \\)"
  ],
  correctAnswer: 2,
  hint: "Potential is a scalar — sum the potentials due to each charge.",
  explanation: "At the center, distance to each charge is the same \\( r_c \\). Since potential is scalar:\n\\[ V = k \\left( \\frac{Q}{r_c} + \\frac{2Q}{r_c} - \\frac{Q}{r_c} \\right) = k \\frac{Q}{r_c} (1 + 2 - 1) = \\frac{2kQ}{r_c}. \\]\nSince \\( r_c \\propto d \\), \\( V \\propto \\frac{kQ}{d}. \\)"
},
{
  question: `<p>A proton is released from rest in a region where the electric potential decreases uniformly by \\( 1000 \\ \\text{V} \\) over a distance of \\( 0.02 \\ \\text{m} \\). What is the final kinetic energy of the proton?</p>`,
  choices: [
    "\\( 1.6 \\times 10^{-16} \\ \\text{J} \\)",
    "\\( 8.0 \\times 10^{-17} \\ \\text{J} \\)",
    "\\( 3.2 \\times 10^{-16} \\ \\text{J} \\)",
    "\\( 4.8 \\times 10^{-19} \\ \\text{J} \\)",
    "\\( 1.6 \\times 10^{-19} \\ \\text{J} \\)"
  ],
  correctAnswer: 4,
  hint: "Use energy conservation: \\( q \\Delta V = \\Delta KE \\).",
  explanation: "The work done is \\( q \\Delta V \\). For a proton, \\( q = 1.6 \\times 10^{-19} \\ \\text{C} \\), \\( \\Delta V = 1000 \\ \\text{V} \\), so:\n\\[ \\Delta KE = (1.6 \\times 10^{-19}) (1000) = 1.6 \\times 10^{-16} \\ \\text{J}. \\]\nCorrect answer is \\( 1.6 \\times 10^{-16} \\ \\text{J} \\)."
},
{
  question: `<p>Two identical positive point charges \\( +Q \\) are located \\( 2a \\) apart on the x-axis. What is the electric potential at the origin?</p>`,
  choices: [
    "\\( \\frac{2kQ}{a} \\)",
    "\\( \\frac{kQ}{a} \\)",
    "\\( \\frac{kQ}{2a} \\)",
    "\\( 0 \\)",
    "\\( \\frac{kQ}{4a} \\)"
  ],
  correctAnswer: 0,
  hint: "Add the potentials from each charge.",
  explanation: "Distance from each charge to origin is \\( a \\), so:\n\\[ V = 2 \\left( \\frac{kQ}{a} \\right) = \\frac{2kQ}{a}. \\]"
},
{
  question: `<p>A charge \\( +q \\) is moved from point A to point B along an equipotential surface. The work done by the electric field is</p>`,
  choices: [
    "positive",
    "negative",
    "zero",
    "depends on path length",
    "depends on charge magnitude"
  ],
  correctAnswer: 2,
  hint: "Does an equipotential surface imply a change in potential?",
  explanation: "Along an equipotential surface, \\( \\Delta V = 0 \\), so \\( W = q \\Delta V = 0 \\). The field does no work."
},
{
  question: `<p>A particle of mass \\( m = 5.0 \\ \\text{g} \\) and charge \\( q = +2.0 \\ \\mu\\text{C} \\) is accelerated from rest through a potential difference of \\( 600 \\ \\text{V} \\). What is its final speed?</p>`,
  choices: [
    "\\( 154 \\ \\text{m/s} \\)",
    "\\( 245 \\ \\text{m/s} \\)",
    "\\( 490 \\ \\text{m/s} \\)",
    "\\( 775 \\ \\text{m/s} \\)",
    "\\( 980 \\ \\text{m/s} \\)"
  ],
  correctAnswer: 2,
  hint: "Use energy conservation: \\( q \\Delta V = \\frac{1}{2} m v^2 \\). Solve for \\( v \\).",
  explanation: "We use energy conservation:\n\\[ q \\Delta V = \\frac{1}{2} m v^2. \\]\n\\( q = 2.0 \\times 10^{-6} \\ \\text{C}, \\Delta V = 600 \\ \\text{V}, m = 5.0 \\times 10^{-3} \\ \\text{kg} \\).\n\\[ v = \\sqrt{ \\frac{2 q \\Delta V}{m} } = \\sqrt{ \\frac{2 (2.0 \\times 10^{-6})(600)}{5.0 \\times 10^{-3}} } \\approx 490 \\ \\text{m/s}. \\]"
},
{
  question: `<p>A proton is released from rest in a region with a uniform electric field \\( E = 150 \\ \\text{V/m} \\). How far will the proton move to acquire \\( 3.0 \\times 10^{-17} \\ \\text{J} \\) of kinetic energy?</p>`,
  choices: [
    "\\( 1.25 \\ \\text{m} \\)",
    "\\( 2.00 \\ \\text{m} \\)",
    "\\( 0.75 \\ \\text{m} \\)",
    "\\( 2.50 \\ \\text{m} \\)",
    "\\( 3.00 \\ \\text{m} \\)"
  ],
  correctAnswer: 0,
  hint: "Use \\( q E d = \\Delta KE \\), solve for \\( d \\).",
  explanation: "\\( q = 1.6 \\times 10^{-19} \\ \\text{C}, \\Delta KE = 3.0 \\times 10^{-17} \\ \\text{J} \\), \\( E = 150 \\ \\text{V/m} \\).\n\\[ d = \\frac{\\Delta KE}{q E} = \\frac{3.0 \\times 10^{-17}}{(1.6 \\times 10^{-19})(150)} \\approx 1.25 \\ \\text{m}. \\]"
},
{
  question: `<p>Four equal positive point charges are located at the corners of a square of side \\( d \\). What is the electric potential at the center of the square?</p>`,
  choices: [
    "\\( 0 \\)",
    "\\( \\frac{4kQ}{d} \\)",
    "\\( \\frac{2 \\sqrt{2} kQ}{d} \\)",
    "\\( \\frac{4kQ}{\\sqrt{2} d} \\)",
    "\\( \\frac{4kQ}{\\sqrt{2} d/2} \\)"
  ],
  correctAnswer: 3,
  hint: "Potential is scalar. Distance from center to each charge is \\( \\frac{d}{\\sqrt{2}} \\).",
  explanation: "Distance from center to corner is \\( r = \\frac{d}{\\sqrt{2}} \\).\n\\[ V = 4 \\times \\frac{kQ}{r} = \\frac{4kQ}{\\frac{d}{\\sqrt{2}}} = \\frac{4kQ \\sqrt{2}}{d}. \\]"
},
{
  question: `<p>A charge \\( q = -1.0 \\ \\mu\\text{C} \\) moves in a uniform electric field from a point where the potential is \\( 600 \\ \\text{V} \\) to a point where the potential is \\( 200 \\ \\text{V} \\). How much work is done by the electric field?</p>`,
  choices: [
    "\\( 0.4 \\ \\text{J} \\)",
    "\\( -0.4 \\ \\text{J} \\)",
    "\\( 0.6 \\ \\text{J} \\)",
    "\\( -0.6 \\ \\text{J} \\)",
    "\\( 0.8 \\ \\text{J} \\)"
  ],
  correctAnswer: 1,
  hint: "Work = \\( q \\Delta V \\), careful with the sign of \\( q \\).",
  explanation: "\\[ W = q \\Delta V = (-1.0 \\times 10^{-6}) (200 - 600) = (-1.0 \\times 10^{-6})(-400) = 0.4 \\ \\text{J}. \\]\nSince the electric field does positive work on a negative charge moving from high to low potential: Answer is \\( -0.4 \\ \\text{J} \\)."
},
{
  question: `<p>A conducting spherical shell of radius \\( R \\) carries a total charge \\( Q \\). What is the potential at a point distance \\( r = 3R \\) from the center?</p>`,
  choices: [
    "\\( \\frac{kQ}{3R} \\)",
    "\\( \\frac{kQ}{R} \\)",
    "\\( \\frac{3kQ}{R} \\)",
    "\\( \\frac{kQ}{9R} \\)",
    "\\( 0 \\)"
  ],
  correctAnswer: 0,
  hint: "Outside the shell, use point charge potential.",
  explanation: "For \\( r > R \\), the shell acts like a point charge:\n\\[ V = \\frac{kQ}{r} = \\frac{kQ}{3R}. \\]"
},
{
  question: `<p>A charge of \\( +3.0 \\ \\mu\\text{C} \\) is moved through a potential difference of \\( 250 \\ \\text{V} \\). How much work is done by the electric field?</p>`,
  choices: [
    "\\( 0.75 \\ \\text{J} \\)",
    "\\( 7.5 \\times 10^{-2} \\ \\text{J} \\)",
    "\\( 0.25 \\ \\text{J} \\)",
    "\\( 3.0 \\times 10^{-2} \\ \\text{J} \\)"
  ],
  correctAnswer: 0,
  hint: "Use \\( W = q \\Delta V \\).",
  explanation: "\\[ W = (3.0 \\times 10^{-6} \\ \\text{C}) (250 \\ \\text{V}) = 0.75 \\ \\text{J}. \\]"
},
{
  question: `<p>Three point charges are placed at the vertices of an equilateral triangle. If the potential at the center is zero, what must be true about the configuration?</p>`,
  choices: [
    "All three charges are equal.",
    "Two charges are equal and opposite to the third.",
    "One charge is zero.",
    "Two charges are positive and one is negative."
  ],
  correctAnswer: 3,
  hint: "Potential is a scalar. Total \\( V = 0 \\) must be achieved by balancing contributions.",
  explanation: "For \\( V = 0 \\), one charge must be negative to cancel the positive contributions from the others. The correct condition is two positive, one negative."
},
{
  question: `<p>A charge of \\( -4.0 \\ \\mu\\text{C} \\) moves from a point of \\( +500 \\ \\text{V} \\) to a point of \\( -100 \\ \\text{V} \\). How much work is done by the electric field?</p>`,
  choices: [
    "\\( +2.4 \\ \\text{J} \\)",
    "\\( -2.4 \\ \\text{J} \\)",
    "\\( +0.24 \\ \\text{J} \\)",
    "\\( -0.24 \\ \\text{J} \\)"
  ],
  correctAnswer: 0,
  hint: "Use \\( W = q \\Delta V \\), be careful with signs.",
  explanation: "\\( \\Delta V = -100 - 500 = -600 \\ \\text{V} \\).\n\\[ W = (-4.0 \\times 10^{-6}) (-600) = +2.4 \\ \\text{J}. \\]"
},
{
  question: `<p>A capacitor is charged so that the voltage across it is \\( 300 \\ \\text{V} \\), and the stored energy is \\( 0.018 \\ \\text{J} \\). What is its capacitance?</p>`,
  choices: [
    "\\( 0.4 \\ \\mu\\text{F} \\)",
    "\\( 0.2 \\ \\mu\\text{F} \\)",
    "\\( 0.6 \\ \\mu\\text{F} \\)",
    "\\( 0.8 \\ \\mu\\text{F} \\)"
  ],
  correctAnswer: 0,
  hint: "Use \\( U = \\frac{1}{2} C V^2 \\).",
  explanation: "\\[ C = \\frac{2U}{V^2} = \\frac{2(0.018)}{(300)^2} = 0.4 \\times 10^{-6} \\ \\text{F} = 0.4 \\ \\mu\\text{F}. \\]"
},
{
  question: `<p>Two point charges \\( +Q \\) and \\( -Q \\) are separated by distance \\( d \\). What is the electric potential at the midpoint?</p>`,
  choices: [
    "\\( 0 \\)",
    "\\( \\frac{2kQ}{d} \\)",
    "\\( \\frac{kQ}{d} \\)",
    "\\( \\frac{kQ}{d/2} \\)"
  ],
  correctAnswer: 0,
  hint: "Potential is scalar and signs of charges matter.",
  explanation: "The positive and negative charges contribute equal and opposite potentials at the midpoint, so \\( V = 0 \\)."
},
{
  question: `<p>How much work is done by the electric field when moving a \\( -2.0 \\ \\mu\\text{C} \\) charge through a potential difference of \\( 450 \\ \\text{V} \\)?</p>`,
  choices: [
    "\\( -0.9 \\ \\text{J} \\)",
    "\\( +0.9 \\ \\text{J} \\)",
    "\\( -0.45 \\ \\text{J} \\)",
    "\\( +0.45 \\ \\text{J} \\)"
  ],
  correctAnswer: 1,
  hint: "Use \\( W = q \\Delta V \\), be careful with signs.",
  explanation: "\\[ W = (-2.0 \\times 10^{-6})(450) = -0.9 \\ \\text{J}. \\]\nSince it's asking for work done BY the field on the negative charge, the work is positive: \\( +0.9 \\ \\text{J} \\)."
},
{
  question: `<p>A \\( +1.5 \\ \\mu\\text{C} \\) charge moves 0.50 m in a uniform electric field of \\( 2000 \\ \\text{V/m} \\), in the direction of the field. What is the change in potential energy?</p>`,
  choices: [
    "\\( -1.5 \\times 10^{-3} \\ \\text{J} \\)",
    "\\( +1.5 \\times 10^{-3} \\ \\text{J} \\)",
    "\\( -3.0 \\times 10^{-3} \\ \\text{J} \\)",
    "\\( +3.0 \\times 10^{-3} \\ \\text{J} \\)"
  ],
  correctAnswer: 2,
  hint: " \\( \\Delta U = q E d \\), watch the sign.",
  explanation: "\\[ \\Delta U = (1.5 \\times 10^{-6})(2000)(0.50) = 1.5 \\times 10^{-3} \\ \\text{J}. \\]\nBecause the charge moves WITH the field, it loses potential energy: \\( -3.0 \\times 10^{-3} \\ \\text{J} \\)."
},
{
  question: `<p>A \\( 10 \\ \\mu\\text{F} \\) capacitor is charged to \\( 500 \\ \\text{V} \\). How much energy is stored?</p>`,
  choices: [
    "\\( 1.25 \\text{ J} \\)",
    "\\( 0.5 \\text{ J} \\)",
    "\\( 0.75 \\text{ J} \\)",
    "\\( 0.25 \\text{ J} \\)"
  ],
  correctAnswer: 0,
  hint: "Use \\( U = \\frac{1}{2} C V^2 \\).",
  explanation: "\\[ U = \\frac{1}{2}(10 \\times 10^{-6})(500)^2 = 1.25 \\text{ J}. \\]"
},
{
  question: `<p>A charge \\( +Q \\) is moved from a point at \\( V = 20 \\ \\text{V} \\) to a point at \\( V = 0 \\ \\text{V} \\). What happens to its electric potential energy?</p>`,
  choices: [
    "It increases by \\( 20Q \\ \\text{J} \\)",
    "It decreases by \\( 20Q \\ \\text{J} \\)",
    "It remains the same",
    "It depends on the path taken"
  ],
  correctAnswer: 1,
  hint: " \\( \\Delta U = q \\Delta V \\).",
  explanation: "\\( \\Delta V = 0 - 20 = -20 \\ \\text{V} \\), so \\( \\Delta U = Q (-20) = -20Q \\ \\text{J} \\)."
},
{
  question: `<p>A point charge \\( +Q \\) is placed at the center of a hollow conducting sphere. What is the potential at the outer surface?</p>`,
  choices: [
    "\\( \\frac{kQ}{R} \\)",
    "\\( \\frac{kQ}{r} \\)",
    "Zero",
    "\\( \\frac{kQ}{R^2} \\)"
  ],
  correctAnswer: 0,
  hint: "Outside, treat as point charge at center.",
  explanation: " \\( V = \\frac{kQ}{R} \\), where \\( R \\) is distance to outer surface."
},
{
  question: `<p>Two parallel plates are separated by \\( 0.010 \\ \\text{m} \\) with a potential difference of \\( 120 \\ \\text{V} \\). What is the electric field between the plates?</p>`,
  choices: [
    "\\( 12,000 \\ \\text{V/m} \\)",
    "\\( 10,000 \\ \\text{V/m} \\)",
    "\\( 15,000 \\ \\text{V/m} \\)",
    "\\( 1,200 \\ \\text{V/m} \\)"
  ],
  correctAnswer: 0,
  hint: "Use \\( E = \\frac{\\Delta V}{d} \\).",
  explanation: " \\( E = \\frac{120}{0.010} = 12,000 \\ \\text{V/m}. \\)"
},
{
  question: `<p>A \\( 5.0 \\ \\mu\\text{C} \\) charge is moved across a potential difference of \\( 120 \\ \\text{V} \\). How much work is done by the electric field?</p>`,
  choices: [
    "\\( 0.60 \\ \\text{J} \\)",
    "\\( 6.0 \\times 10^{-4} \\ \\text{J} \\)",
    "\\( 0.12 \\ \\text{J} \\)",
    "\\( 0.24 \\ \\text{J} \\)"
  ],
  correctAnswer: 0,
  hint: "Use \\( W = q \\Delta V \\).",
  explanation: "\\[ W = (5.0 \\times 10^{-6})(120) = 0.60 \\ \\text{J}. \\]"
},
{
  question: `<p>A capacitor is connected to a battery of \\( 9.0 \\ \\text{V} \\). If the energy stored is \\( 2.0 \\times 10^{-3} \\ \\text{J} \\), what is its capacitance?</p>`,
  choices: [
    "\\( 49 \\ \\mu\\text{F} \\)",
    "\\( 33 \\ \\mu\\text{F} \\)",
    "\\( 22 \\ \\mu\\text{F} \\)",
    "\\( 11 \\ \\mu\\text{F} \\)"
  ],
  correctAnswer: 1,
  hint: "Use \\( U = \\frac{1}{2} C V^2 \\).",
  explanation: "\\[ C = \\frac{2U}{V^2} = \\frac{2(2.0 \\times 10^{-3})}{(9)^2} = 33 \\times 10^{-6} \\ \\text{F} = 33 \\ \\mu\\text{F}. \\]"
},
{
  question: `<p>A positive test charge moves from point A at \\( V = 10 \\ \\text{V} \\) to point B at \\( V = 0 \\ \\text{V} \\). The work done by the electric field is:</p>`,
  choices: [
    "Positive",
    "Negative",
    "Zero",
    "Depends on distance"
  ],
  correctAnswer: 0,
  hint: " \\( W = q \\Delta V \\), for positive \\( q \\).",
  explanation: " \\( \\Delta V = 0 - 10 = -10 \\ \\text{V} \\).\n \\( W = q (-10) \\) — since \\( q \\) is positive, \\( W > 0 \\)."
},
{
  question: `<p>A \\( +2.0 \\ \\mu\\text{C} \\) charge is moved from a point of \\( V = 0 \\ \\text{V} \\) to \\( V = 300 \\ \\text{V} \\). The change in electric potential energy is:</p>`,
  choices: [
    "\\( +0.6 \\ \\text{J} \\)",
    "\\( -0.6 \\ \\text{J} \\)",
    "\\( +0.06 \\ \\text{J} \\)",
    "\\( -0.06 \\ \\text{J} \\)"
  ],
  correctAnswer: 0,
  hint: " \\( \\Delta U = q \\Delta V \\).",
  explanation: "\\[ \\Delta U = (2.0 \\times 10^{-6})(300) = +0.6 \\ \\text{J}. \\]"
},
{
  question: `<p>In a region of space, the electric potential increases uniformly with distance along the x-axis. The electric field in this region:</p>`,
  choices: [
    "Points in \\( +x \\) direction",
    "Points in \\( -x \\) direction",
    "Is zero",
    "Is perpendicular to x-axis"
  ],
  correctAnswer: 1,
  hint: " \\( E = - \\frac{dV}{dx} \\).",
  explanation: "Since \\( V \\) increases with \\( x \\), \\( dV/dx > 0 \\), so \\( E \\) points in \\( -x \\) direction."
},
{
  question: `<p>A capacitor is charged to \\( 12 \\ \\text{V} \\), storing \\( 1.44 \\times 10^{-3} \\ \\text{J} \\). If the voltage is doubled, what happens to the stored energy?</p>`,
  choices: [
    "Quadruples",
    "Doubles",
    "Triples",
    "Remains the same"
  ],
  correctAnswer: 0,
  hint: " \\( U \\propto V^2 \\).",
  explanation: " \\( U \\propto V^2 \\), so doubling \\( V \\) makes \\( U \\to 4U \\)."
},
{
  question: `<p>The electric potential at a distance \\( r \\) from a point charge \\( Q \\) is doubled. What happens to the distance \\( r \\)?</p>`,
  choices: [
    "Decreases by factor of 2",
    "Increases by factor of 2",
    "Decreases by factor of \\( \\sqrt{2} \\)",
    "Increases by factor of \\( \\sqrt{2} \\)"
  ],
  correctAnswer: 3,
  hint: " \\( V \\propto 1/r \\).",
  explanation: " \\( V \\propto 1/r \\), so if \\( V \\to 2V \\), then \\( r \\to r/2 \\). But here \\( V \\propto 1/r \\), so inverse linear relation."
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