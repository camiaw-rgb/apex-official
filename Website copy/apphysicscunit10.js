const questions= [
  {
    question: `<p>Three identical capacitors, each of capacitance \\( 3.0 \\, \\mu\\text{F} \\), are connected in a circuit with a 12 V battery as shown above.</p><img src="https://i.ibb.co/4ZZQBCp1/Screen-Shot-2025-06-24-at-6-25-46-PM.png" width="300"><p>The equivalent capacitance between points X and Z is</p>`,
    choices: [
      "1.0 \\( \\mu\\text{F} \\)",
      "2.0 \\( \\mu\\text{F} \\)",
      "4.5 \\( \\mu\\text{F} \\)",
      "6.0 \\( \\mu\\text{F} \\)",
      "9.0 \\( \\mu\\text{F} \\)"
    ],
    correctAnswer: 1,
    hint: "Consider how capacitors in series and parallel combine.",
    explanation: "The two capacitors in series give \\( C_{eq} = \\frac{C}{2} = 1.5 \\mu\\text{F} \\). This combination is in parallel with the third capacitor, so \\( C_{total} = 1.5 + 0.5 = 2.0 \\mu\\text{F} \\)."
  },
  {
    question: `<p>Three identical capacitors, each of capacitance \\( 3.0 \\, \\mu\\text{F} \\), are connected in a circuit with a 12 V battery as shown above.</p><img src="https://i.ibb.co/4ZZQBCp1/Screen-Shot-2025-06-24-at-6-25-46-PM.png" width="300"><p>The potential difference between points Y and Z is</p>`,
    choices: [
      "zero",
      "3 V",
      "4 V",
      "8 V",
      "9 V"
    ],
    correctAnswer: 3,
    hint: "Think about voltage division across series capacitors.",
    explanation: "Since two capacitors in series halve the voltage, the potential difference between Y and Z is \\( 12 \\, \\text{V} \\times \\frac{2}{3} = 8 \\, \\text{V} \\)."
  },
  {
    question: `<p>A capacitor is constructed of two identical conducting plates parallel to each other and separated by a distance \\( d \\). The capacitor is charged to a potential difference of \\( V_0 \\) by a battery, which is then disconnected. If any edge effects are negligible, what is the magnitude of the electric field between the plates?</p>`,
    choices: [
      "\\( V_0 d \\)",
      "\\( V_0 / d \\)",
      "\\( d / V_0 \\)",
      "\\( V_0 / d^2 \\)",
      "\\( V_0^2 / d \\)"
    ],
    correctAnswer: 1,
    hint: "Remember that \\( E = \\frac{V}{d} \\) for parallel plate capacitors.",
    explanation: "By definition, the electric field is \\( E = \\frac{V}{d} = \\frac{V_0}{d} \\)."
  },
  {
    question: `<p>A capacitor is constructed of two identical conducting plates parallel to each other and separated by a distance \\( d \\). The capacitor is charged to a potential difference of \\( V_0 \\) by a battery, which is then disconnected. A sheet of insulating plastic material is inserted between the plates without otherwise disturbing the system. What effect does this have on the capacitance?</p>`,
    choices: [
      "It causes the capacitance to increase.",
      "It causes the capacitance to decrease.",
      "None; the capacitance does not change.",
      "Cannot be determined without knowing the dielectric constant.",
      "Cannot be determined without knowing the thickness of the sheet."
    ],
    correctAnswer: 0,
    hint: "Consider what happens to capacitance when a dielectric is introduced.",
    explanation: "Inserting a dielectric increases the capacitance by a factor \\( \\kappa \\), so capacitance increases."
  },
  {
    question: `<p>A sheet of mica is inserted between the plates of an isolated charged parallel-plate capacitor. Which of the following statements is true?</p>`,
    choices: [
      "The capacitance decreases.",
      "The potential difference across the capacitor decreases.",
      "The energy of the capacitor does not change.",
      "The charge on the capacitor plates decreases.",
      "The electric field between the plates increases."
    ],
    correctAnswer: 1,
    hint: "Think about how inserting a dielectric affects voltage and capacitance when charge is constant.",
    explanation: "Since the capacitor is isolated, \\( Q \\) remains constant, and capacitance increases. Therefore, \\( V = Q / C \\) decreases."
  },
  {
    question: `<p>A solid neutral conductor contains a hollow cavity entirely within its bulk. A point charge of \\(+5\\,\\mu\\text{C}\\) is placed and held at a fixed off–center location inside the cavity without touching the walls. The conductor itself is then given a net charge of \\(-2\\,\\mu\\text{C}\\). After the system is allowed to reach electrostatic equilibrium, determine the net charge that resides on the <em>outer</em> surface of the conductor. Assume electrostatic conditions, no dielectric other than vacuum, and ignore edge effects.</p>`,
    choices: [
      `\\(-7\\,\\mu\\text{C}\\)`,
      `\\(-2\\,\\mu\\text{C}\\)`,
      `\\(+3\\,\\mu\\text{C}\\)`,
      `\\(+5\\,\\mu\\text{C}\\)`
    ],
    correctAnswer: 2,
    hint: "Inside a conductor at electrostatic equilibrium, the electric field is zero and the conductor’s interior metal carries no net volume charge; use Gauss’s law on a surface just inside the cavity wall and total charge conservation for the whole conductor.",
    explanation: `<p>At equilibrium, the field in the conducting material is zero, so the cavity wall must carry an induced charge of \\(-5\\,\\mu\\text{C}\\) on its inner surface to cancel the field from the \\(+5\\,\\mu\\text{C}\\) charge inside. The conductor’s total net charge is given as \\(-2\\,\\mu\\text{C}\\), which must equal the sum of charge on the inner and outer surfaces. Let \\(Q_\\text{outer}\\) be the charge on the outer surface. Then \\(Q_\\text{outer} + (-5\\,\\mu\\text{C}) = -2\\,\\mu\\text{C}\\), giving \\(Q_\\text{outer} = +3\\,\\mu\\text{C}\\). This result is independent of where the point charge sits inside the cavity, as long as it does not touch the wall.</p>`
  },
  {
    question: `<p>An isolated conducting sphere of radius \\(R\\) carries charge \\(Q\\) and is in otherwise empty space (vacuum). Treating the potential at infinity as zero, what is the capacitance of this single isolated spherical conductor?</p>`,
    choices: [
      `\\(C = 4\\pi\\varepsilon_0 R\\)`,
      `\\(C = 4\\pi\\varepsilon_0 R^2\\)`,
      `\\(C = \\dfrac{\\varepsilon_0}{4\\pi R}\\)`,
      `\\(C = \\dfrac{Q}{4\\pi\\varepsilon_0 R^2}\\)`
    ],
    correctAnswer: 0,
    hint: "Relate \\(V\\) at the surface to \\(Q\\) through Coulomb’s law potential and use \\(C = Q/V\\).",
    explanation: `<p>For an isolated sphere, the potential at the surface is \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{R}\\) relative to infinity. By definition, \\(C = Q/V\\), so \\(C = \\dfrac{Q}{(1/(4\\pi\\varepsilon_0))(Q/R)} = 4\\pi\\varepsilon_0 R\\). This depends only on geometry (and \\(\\varepsilon_0\\)), not on the actual value of \\(Q\\).</p>`
  },
  {
    question: `<p>Two capacitors with capacitances \\(C\\) and \\(2C\\) are connected in series across an ideal battery of emf \\(V\\). After equilibrium is reached, what is the magnitude of the charge on each capacitor?</p>`,
    choices: [
      `\\(Q = CV\\) on each`,
      `\\(Q = \\dfrac{2}{3}CV\\) on each`,
      `\\(Q_C = CV\\) and \\(Q_{2C} = 2CV\\)`,
      `\\(Q = \\dfrac{1}{3}CV\\) on each`
    ],
    correctAnswer: 1,
    hint: "In series, each branch element shares the same charge magnitude; compute the equivalent series capacitance first.",
    explanation: `<p>Series capacitors carry equal and opposite charges in magnitude at equilibrium. The equivalent is \\(C_\\text{eq} = \\dfrac{C\\cdot 2C}{C + 2C} = \\dfrac{2C^2}{3C} = \\dfrac{2}{3}C\\). The series charge is \\(Q = C_\\text{eq}V = \\dfrac{2}{3}CV\\) on each capacitor. Potential drops differ, but the charge magnitude is the same.</p>`
  },
  {
    question: `<p>A parallel-plate capacitor of plate area \\(A\\) and separation \\(d\\) is filled with two uniform layers between the plates: one layer of vacuum of thickness \\(d/2\\) and one layer of a dielectric with relative permittivity \\(k\\) and thickness \\(d/2\\). The layers fully cover the plate area and are stacked along the separation. What is the equivalent capacitance?</p>`,
    choices: [
      `\\(C = \\dfrac{\\varepsilon_0 A}{d}\\)`,
      `\\(C = \\dfrac{\\varepsilon_0 A}{\\d}\\dfrac{k+1}{2}\\)`,
      `\\(C = \\dfrac{2k}{k+1}\\dfrac{\\varepsilon_0 A}{d}\\)`,
      `\\(C = k\\dfrac{\\varepsilon_0 A}{d}\\)`
    ],
    correctAnswer: 2,
    hint: "Two dielectric slabs in series add their effective thicknesses scaled by \\(1/\\varepsilon\\).",
    explanation: `<p>The system is two capacitors in series per unit area. The per-area capacitance is \\(C' = \\dfrac{\\varepsilon_0}{(d/2)/\\varepsilon_0 + (d/2)/(\\varepsilon_0 k)} = \\dfrac{\\varepsilon_0}{\\frac{d}{2\\varepsilon_0}\\left(1 + \\frac{1}{k}\\right)} = \\dfrac{2\\varepsilon_0}{d\\left(1 + 1/k\\right)}\\). Multiplying by \\(A\\) gives \\(C = \\dfrac{2k}{k+1}\\dfrac{\\varepsilon_0 A}{d}\\). This lies between the vacuum value and the fully filled value.</p>`
  },
  {
    question: `<p>A parallel-plate capacitor of area \\(A\\) and separation \\(d\\) is laterally half-filled: the left half of the area (\\(A/2\\)) is vacuum and the right half of the area (\\(A/2\\)) is occupied by a dielectric slab with relative permittivity \\(k\\). The slabs span the full separation \\(d\\). What is the equivalent capacitance?</p>`,
    choices: [
      `\\(C = \\dfrac{k+1}{2}\\dfrac{\\varepsilon_0 A}{d}\\)`,
      `\\(C = \\dfrac{2k}{k+1}\\dfrac{\\varepsilon_0 A}{d}\\)`,
      `\\(C = k\\dfrac{\\varepsilon_0 A}{d}\\)`,
      `\\(C = \\dfrac{\\varepsilon_0 A}{d}\\)`
    ],
    correctAnswer: 0,
    hint: "Two side-by-side capacitors share the same voltage, so they are effectively in parallel.",
    explanation: `<p>The vacuum region is a capacitor \\(C_1 = \\dfrac{\\varepsilon_0 (A/2)}{d}\\). The dielectric region is \\(C_2 = \\dfrac{\\varepsilon_0 k (A/2)}{d}\\). They are in parallel (same \\(V\\)), so \\(C = C_1 + C_2 = \\dfrac{\\varepsilon_0 A}{2d}(1 + k) = \\dfrac{k+1}{2}\\dfrac{\\varepsilon_0 A}{d}\\).</p>`
  },
  {
    question: `<p>A parallel-plate capacitor is connected to an ideal battery that maintains a fixed potential difference \\(V\\). A dielectric slab with relative permittivity \\(k&gt;1\\) is slowly inserted to completely fill the space between the plates. Qualitatively, what happens to the charge on the plates and to the stored electrostatic energy?</p>`,
    choices: [
      `Charge increases; energy decreases`,
      `Charge decreases; energy increases`,
   `Charge increases; energy increases`,
      `Charge decreases; energy decreases`
    ],
    correctAnswer: 2,
    hint: "With the battery attached, the voltage stays fixed; think about how \\(C\\) changes and use \\(Q=CV\\) and \\(U=\\tfrac{1}{2}CV^2\\).",
    explanation: `<p>Inserting the dielectric increases the capacitance from \\(C\\) to \\(kC\\). Because the battery holds \\(V\\) fixed, the charge becomes \\(Q' = C'V = kCV\\), which is larger. The energy is \\(U' = \\tfrac{1}{2}C'V^2 = \\tfrac{1}{2}kCV^2\\), also larger than before. The battery supplies the additional energy and charge.</p>`
  },
  {
    question: `<p>A parallel-plate capacitor is first disconnected from its battery so that its charge \\(Q\\) is fixed. A dielectric slab with relative permittivity \\(k&gt;1\\) is then slowly inserted to fill the gap. How do the capacitor’s voltage and stored energy change after insertion?</p>`,
    choices: [
      `Voltage decreases; energy decreases`,
      `Voltage increases; energy increases`,
      `Voltage decreases; energy increases`,
      `Voltage increases; energy decreases`
    ],
    correctAnswer: 0,
    hint: "With the battery removed, charge is fixed; use \\(V=Q/C\\) and \\(U=Q^2/(2C)\\) as \\(C\\) changes.",
    explanation: `<p>With \\(Q\\) fixed, increasing \\(C\\) to \\(kC\\) gives \\(V' = Q/C' = Q/(kC) = V/k\\), which is smaller. The energy becomes \\(U' = Q^2/(2C') = Q^2/(2kC) = U/k\\), also smaller. The difference in energy is released as the dielectric is pulled in.</p>`
  },
  {
    question: `<p>A long dielectric slab is partially inserted a distance \\(x\\) into a parallel-plate capacitor of width \\(w\\) and plate separation \\(d\\). The capacitor remains connected to an ideal battery of fixed voltage \\(V\\). Treating fringing as negligible, which expression correctly gives the magnitude of the force pulling the dielectric further in as a function of \\(x\\)?</p>`,
    choices: [
      `\\(F = \\dfrac{1}{2}V^2\\,\\dfrac{dC}{dx}\\)`,
      `\\(F = -\\dfrac{1}{2}V^2\\,\\dfrac{dC}{dx}\\)`,
      `\\(F = \\dfrac{1}{2}\\,\\dfrac{Q^2}{C^2}\\,\\dfrac{dC}{dx}\\)`,
      `\\(F = -\\dfrac{1}{2}\\,\\dfrac{Q^2}{C^2}\\,\\dfrac{dC}{dx}\\)`
    ],
    correctAnswer: 0,
    hint: "For fixed voltage, the force magnitude relates to the slope of \\(C(x)\\) via energy \\(U=\\tfrac{1}{2}C(x)V^2\\).",
    explanation: `<p>With the battery maintaining \\(V\\) constant, the energy is \\(U(x) = \\tfrac{1}{2}C(x)V^2\\). The force magnitude in the direction of increasing \\(x\\) is \\(F = +\\dfrac{dU}{dx} = \\tfrac{1}{2}V^2\\,\\dfrac{dC}{dx}\\). Since inserting more dielectric increases \\(C\\), \\(dC/dx &gt; 0\\), the force pulls the slab in.</p>`
  },
  {
    question: `<p>In a linear dielectric with permittivity \\(\\varepsilon = k\\varepsilon_0\\), a uniform electric field of magnitude \\(E\\) exists between parallel plates. What is the electromagnetic energy density stored in the dielectric region?</p>`,
    choices: [
      `\\(u = \\tfrac{1}{2}\\varepsilon_0 E^2\\)`,
      `\\(u = \\varepsilon E^2\\)`,
      `\\(u = \\tfrac{1}{2}\\dfrac{E^2}{\\varepsilon}\\)`,
     `\\(u = \\tfrac{1}{2}\\varepsilon E^2\\)`
    ],
    correctAnswer: 3,
    hint: "For linear media, the energy density can be written in terms of \\(\\mathbf{E}\\) and \\(\\varepsilon\\).",
    explanation: `<p>In a linear dielectric, \\(\\mathbf{D} = \\varepsilon\\mathbf{E}\\) and the energy density is \\(u = \\tfrac{1}{2}\\mathbf{E}\\cdot\\mathbf{D} = \\tfrac{1}{2}\\varepsilon E^2\\). Using \\(\\varepsilon_0\\) would underestimate the stored energy when \\(k&gt;1\\).</p>`
  },
  {
    question: `<p>An ideal coaxial cable has inner conductor radius \\(a\\), outer conductor inner radius \\(b\\), and is filled uniformly with a dielectric of permittivity \\(\\varepsilon\\). What is its capacitance per unit length?</p>`,
    choices: [
      `\\(C' = \\dfrac{2\\pi\\varepsilon}{\\ln(b/a)}\\)`,
      `\\(C' = 2\\pi\\varepsilon\\,\\ln(b/a)\\)`,
      `\\(C' = \\dfrac{\\pi\\varepsilon}{\\ln(b/a)}\\)`,
      `\\(C' = \\dfrac{\\varepsilon}{2\\pi}\\,\\ln(b/a)\\)`
    ],
    correctAnswer: 0,
    hint: "Use Gauss’s law for cylindrical symmetry to find \\(E(r)\\), integrate to get \\(V\\), then apply \\(C' = Q'/V\\).",
    explanation: `<p>For a cylindrical Gaussian surface, \\(E(2\\pi r \\ell) = Q'/(\\varepsilon)\\) gives \\(E = \\dfrac{Q'}{2\\pi\\varepsilon r\\ell}\\). Integrating from \\(a\\) to \\(b\\) gives \\(V = \\int_a^b E\\,dr = \\dfrac{Q'}{2\\pi\\varepsilon\\ell}\\ln(b/a)\\). Thus \\(C' = Q'/V = \\dfrac{2\\pi\\varepsilon}{\\ln(b/a)}\\).</p>`
  },
  {
    question: `<p>A spherical capacitor consists of a solid inner conducting sphere of radius \\(a\\) and a concentric outer thin conducting shell of inner radius \\(b\\) (\\(b&gt;a\\)). The space between is completely filled with a uniform dielectric of relative permittivity \\(k\\). What is the capacitance?</p>`,
    choices: [
      `\\(C = 4\\pi\\varepsilon_0 k\\,\\dfrac{ab}{b-a}\\)`,
      `\\(C = 4\\pi\\varepsilon_0 \\dfrac{ab}{b-a}\\)`,
      `\\(C = 4\\pi\\varepsilon_0 k\\,\\dfrac{a}{b}\\)`,
      `\\(C = 4\\pi\\varepsilon_0 \\dfrac{b-a}{ab}\\)`
    ],
    correctAnswer: 0,
    hint: "Start from the vacuum result and replace \\(\\varepsilon_0\\) by \\(\\varepsilon = k\\varepsilon_0\\).",
    explanation: `<p>The vacuum spherical capacitor has \\(C = 4\\pi\\varepsilon_0\\dfrac{ab}{b-a}\\). Filling with a uniform dielectric multiplies \\(\\varepsilon_0\\) by \\(k\\), so \\(C = 4\\pi\\varepsilon_0 k\\,\\dfrac{ab}{b-a}\\).</p>`
  },
  {
    question: `<p>Two identical parallel-plate capacitors each of capacitance \\(C\\) are connected in parallel across an ideal battery that maintains voltage \\(V\\). After equilibrium, what is the total electrostatic energy stored in the pair?</p>`,
    choices: [
      `\\(U = \\tfrac{1}{2}CV^2\\)`,
      `\\(U = CV^2\\)`,
      `\\(U = 2CV^2\\)`,
      `\\(U = \\tfrac{1}{4}CV^2\\)`
    ],
    correctAnswer: 1,
    hint: "Equivalent capacitance in parallel adds; then apply \\(U=\\tfrac{1}{2}C_\\text{eq}V^2\\).",
    explanation: `<p>Two identical capacitors in parallel have \\(C_\\text{eq} = C + C = 2C\\). The stored energy is \\(U = \\tfrac{1}{2}(2C)V^2 = CV^2\\).</p>`
  },
  {
    question: `<p>A neutral solid conductor contains a single hollow cavity. A point charge \\(-q\\) is placed inside the cavity off-center and held in place. After electrostatic equilibrium is reached, choose the correct statement.</p>`,
    choices: [
      `The inner cavity surface carries induced charge \\(+q\\), and the outer surface carries induced charge \\(-q\\).`,
      `The inner cavity surface carries induced charge \\(-q\\), and the outer surface carries induced charge \\(+q\\).`,
      `The inner surface carries no induced charge because the point charge is off-center; the outer surface carries \\(-q\\).`,
      `The charge distributes uniformly throughout the conductor’s volume.`
    ],
    correctAnswer: 0,
    hint: "Gauss’s law around a surface just inside the conductor’s cavity wall determines the necessary induced charge there.",
    explanation: `<p>The field in the conductor’s bulk must be zero at equilibrium. A Gaussian surface just inside the cavity wall encloses the point charge \\(-q\\) and any induced inner-surface charge \\(Q_\\text{in}\\). For zero field in the metal, the net enclosed charge must be zero, so \\(Q_\\text{in} = +q\\). Because the conductor is neutral overall, the outer surface must then carry \\(-q\\). Off-center placement affects the <em>distribution</em> on the cavity surface, but not the <em>total</em> required charges.</p>`
  },
  {
    question: `<p>A capacitor \\(C_1 = 3\\,\\mu\\text{F}\\) is charged to \\(12\\,\\text{V}\\). A second capacitor \\(C_2 = 1\\,\\mu\\text{F}\\) is uncharged. The two are disconnected from any battery and then connected in parallel with like plates together (positive to positive, negative to negative). After charge redistribution, what is the final common voltage?</p>`,
    choices: [
      `\\(12\\,\\text{V}\\)`,
      `\\(9\\,\\text{V}\\)`,
      `\\(6\\,\\text{V}\\)`,
      `\\(3\\,\\text{V}\\)`
    ],
    correctAnswer: 1,
    hint: "Total charge is conserved when the system is isolated; parallel connection equalizes voltages.",
    explanation: `<p>The initial total charge is \\(Q_\\text{tot} = C_1V_1 = 3\\,\\mu\\text{F}\\times 12\\,\\text{V} = 36\\,\\mu\\text{C}\\). After connection, the equivalent capacitance is \\(C_\\text{eq} = C_1 + C_2 = 4\\,\\mu\\text{F}\\), and both share a common voltage \\(V_f\\). Charge conservation gives \\(Q_\\text{tot} = C_\\text{eq}V_f\\), so \\(V_f = 36/4 = 9\\,\\text{V}\\).</p>`
  },
  {
    question: `<p>A parallel-plate capacitor has separation \\(d\\). A perfectly conducting slab of thickness \\(t\\) (with \\(0&lt;t&lt;d\\)) is inserted to completely fill the area between the plates. Assuming the slab does not touch either plate, what is the new capacitance?</p>`,
    choices: [
      `\\(C = \\dfrac{\\varepsilon_0 A}{d+t}\\)`,
      `\\(C = \\dfrac{\\varepsilon_0 A}{d}\\)`,
      `\\(C = \\dfrac{\\varepsilon_0 A}{d-t}\\)`,
      `\\(C = \\dfrac{\\varepsilon_0 A}{t}\\)`
    ],
    correctAnswer: 2,
    hint: "Inside the conductor, the electric field is zero; only the vacuum gaps contribute to the potential drop.",
    explanation: `<p>Because \\(E=0\\) inside the conductor, the potential drop occurs only across the two vacuum gaps whose total thickness is \\(d-t\\). The capacitor behaves like a parallel-plate device with effective separation \\(d-t\\), hence \\(C = \\varepsilon_0 A/(d-t)\\), larger than the original.</p>`
  },
  {
    question: `<p>A positive point charge \\(+q\\) sits inside a cavity of a thick conducting shell that is connected to ground. After equilibrium, which statement is correct regarding the charges on the conductor surfaces?</p>`,
    choices: [
      `Inner surface has \\(-q\\), outer surface has \\(0\\).`,
      `Inner surface has \\(-q\\), outer surface has \\(+q\\).`,
      `Inner surface has \\(+q\\), outer surface has \\(-q\\).`,
      `Inner and outer surfaces are both neutral.`
    ],
    correctAnswer: 0,
    hint: "Grounding allows charge to flow to or from Earth to maintain the conductor at zero potential.",
    explanation: `<p>The inner surface must carry \\(-q\\) to cancel the field in the conductor’s bulk. Because the shell is grounded, charge can flow so that the shell’s outer surface need not carry any net charge. The ground supplies \\(+q\\) from Earth or removes it as needed to keep the outer surface at zero potential; the net result is \\(-q\\) on the inner surface and \\(0\\) on the outer surface.</p>`
  },
  {
    question: `<p>Two parallel-plate capacitors have the same geometry (same \\(A\\) and \\(d\\)). Capacitor \\(C_1\\) is vacuum-filled; capacitor \\(C_2\\) is filled with a dielectric of relative permittivity \\(k=3\\). They are connected in series across a battery of emf \\(V\\). What is the equivalent capacitance in terms of the vacuum value \\(C_0 = \\varepsilon_0 A/d\\)?</p>`,
    choices: [
      `\\(C_\\text{eq} = \\dfrac{4}{3}C_0\\)`,
    `\\(C_\\text{eq} = \\dfrac{3}{4}C_0\\)`,
      `\\(C_\\text{eq} = \\dfrac{3}{2}C_0\\)`,
      `\\(C_\\text{eq} = \\dfrac{1}{3}C_0\\)`
    ],
    correctAnswer: 1,
    hint: "Compute \\(C_1=C_0\\), \\(C_2=3C_0\\), then use the series formula.",
    explanation: `<p>\\(C_1 = C_0\\) and \\(C_2 = 3C_0\\). In series, \\(\\dfrac{1}{C_\\text{eq}} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} = \\dfrac{1}{C_0} + \\dfrac{1}{3C_0} = \\dfrac{4}{3C_0}\\). Hence \\(C_\\text{eq} = \\dfrac{3}{4}C_0\\).</p>`
  },
  {
    question: `<p>A parallel-plate capacitor of area \\(A\\) and separation \\(d\\) is charged to \\(\\pm Q\\) and disconnected. A dielectric with \\(k&gt;1\\) is then partially inserted so that exactly half the area is filled (side-by-side) while the other half remains vacuum. What happens to the voltage across the plates and the stored energy compared to the initial vacuum-filled case?</p>`,
    choices: [
      `Voltage increases; energy increases`,
      `Voltage decreases; energy increases`,
      `Voltage decreases; energy decreases`,
      `Voltage increases; energy decreases`
    ],
    correctAnswer: 2,
    hint: "Total charge stays fixed; the new capacitance is the parallel sum of a vacuum and a dielectric capacitor sharing the same voltage.",
    explanation: `<p>With charge fixed, adding a dielectric to half the area increases the capacitance from \\(C_0=\\varepsilon_0A/d\\) to \\(C' = \\dfrac{k+1}{2}\\,C_0\\), which is larger. Since \\(V = Q/C\\), the voltage decreases. The energy \\(U = Q^2/(2C)\\) therefore also decreases because \\(C\\) increased.</p>`
  },
{
    question: `<p>A thick, closed, neutral conducting shell contains a completely enclosed hollow cavity. No charges reside inside the cavity. The shell is placed in an external static configuration of charges located far away. After electrostatic equilibrium is reached, which statement correctly describes the field and induced charges associated with the cavity?</p>`,
    choices: [
      `A uniform field penetrates the cavity because external fields cannot be fully canceled without depositing charge on the inner surface.`,
      `The cavity develops a nonzero potential gradient set by the external charges, even though the conductor’s bulk remains at a single potential.`,
 `The electric field everywhere inside the cavity is zero and the cavity’s inner surface carries no induced surface charge; all induction occurs on the outer surface to cancel fields in the conductor’s bulk.`,
      `Equal and opposite charges must appear on the inner surface to mirror external charges; otherwise Gauss’s law would be violated in the cavity.`
    ],
    correctAnswer: 2,
    hint: "Electrostatic shielding within a closed conductor prevents penetration of external static fields into empty cavities.",
    explanation: `<p>To maintain \\(\\mathbf{E}=0\\) in the conducting material and a single potential throughout the metal, surface charge rearranges on the <em>outer</em> surface so that the field within the metal vanishes. With no free charge inside, the unique electrostatic solution produces \\(\\mathbf{E}=0\\) everywhere in the empty cavity, and the inner surface carries no induced charge. Gauss’s law is satisfied because the conductor’s bulk remains field-free and the cavity encloses no charge; the necessary induction occurs on the exterior surface.</p>`
  },

  {
    question: `<p>Consider a region between large parallel plates separated by \\(d\\) and filled entirely with a dielectric of \\(\\varepsilon = k\\varepsilon_0\\). The breakdown field of the dielectric is \\(E_\\text{bd}\\). Neglecting fringing, what is the maximum energy density the region can store without breakdown?</p>`,
    choices: [
      `\\(u_\\text{max} = \\tfrac{1}{2}\\varepsilon E_\\text{bd}^2\\)`,
      `\\(u_\\text{max} = \\tfrac{1}{2}\\varepsilon_0 E_\\text{bd}^2\\)`,
      `\\(u_\\text{max} = \\varepsilon E_\\text{bd}^2\\)`,
      `\\(u_\\text{max} = \\dfrac{E_\\text{bd}^2}{2\\varepsilon}\\)`
    ],
    correctAnswer: 0,
    hint: "Use the general expression for energy density in a linear dielectric and evaluate it at the limiting field.",
    explanation: `<p>In a linear dielectric, the energy density is \\(u = \\tfrac{1}{2}\\varepsilon E^2\\). At the threshold of breakdown, \\(E = E_\\text{bd}\\), so \\(u_\\text{max} = \\tfrac{1}{2}\\varepsilon E_\\text{bd}^2\\).</p>`
  },
  {
    question: `<p>A conducting object at electrostatic equilibrium is placed in an external electric field. Which statement is correct regarding its surface charges and interior field?</p>`,
    choices: [
      `Surface charges become uniformly distributed and the interior field equals the external field.`,
      `Surface charges rearrange but the interior field equals a constant nonzero value.`,
  `Surface charges rearrange so that the interior field is zero and the surface field is everywhere perpendicular to the surface.`,
      `No redistribution occurs because conductors block all external fields without surface charge motion.`
    ],
    correctAnswer: 2,
    hint: "Electrostatic equilibrium in a conductor imposes strict conditions on the interior field and surface tangential field.",
    explanation: `<p>In electrostatic equilibrium, \\(\\mathbf{E}=0\\) inside the conducting material and the potential is constant within the conductor. Surface charges redistribute until the tangential field at the surface vanishes and field lines are perpendicular to the surface. Nonuniform curvature leads to nonuniform surface charge density, but the interior remains field-free.</p>`
  },
  {
    question: `<p>A neutral conducting sphere of radius \\(R\\) is placed near a very distant positive point charge. Qualitatively, which statement about the sphere’s induced charges and potential is correct once equilibrium is reached?</p>`,
    choices: [
      `Negative charge is induced on the near side and positive on the far side; the sphere’s surface is an equipotential.`,
      `Positive charge is induced on the near side and negative on the far side; the sphere’s surface has varying potential.`,
      `Charge is induced uniformly; the interior potential varies linearly with position.`,
      `No charge is induced because the sphere is neutral; the exterior field is unchanged near the sphere.`
    ],
    correctAnswer: 0,
    hint: "Think about how conductors respond locally to nearby charges while keeping their surfaces equipotential in electrostatics.",
    explanation: `<p>The external positive charge pulls electrons toward the near side, creating induced negative charge there and positive charge on the far side. The surface of a conductor at electrostatic equilibrium is an equipotential, so the charge distribution must adjust to make the potential constant over the surface and \\(\\mathbf{E}=0\\) inside. The distribution is nonuniform but maintains these conditions.</p>`
  },
  {
    question: `<p>Two capacitors are connected in series and charged by a battery to total an energy \\(U\\). If one capacitor has twice the capacitance of the other, which statement about the energy stored in each is correct?</p>`,
    choices: [
      `The larger capacitor stores more energy than the smaller one.`,
      `Both store the same energy because the series charge is equal.`,
      `All the energy is stored in the larger capacitor only.`,
     `The smaller capacitor stores more energy than the larger one.`
    ],
    correctAnswer: 3,
    hint: "In series, the charge is the same, but the voltages divide inversely with capacitance; use \\(U_i = Q^2/(2C_i)\\).",
    explanation: `<p>With the same series charge \\(Q\\) on both, \\(U_i = Q^2/(2C_i)\\). The smaller capacitance has larger \\(U_i\\) because \\(U\\) scales as \\(1/C\\) at fixed \\(Q\\). Thus the smaller capacitor stores more energy than the larger one in a series pair.</p>`
  },
  {
    question: `<p>An isolated conducting sphere of radius \\(R\\) carries charge \\(Q\\). What is the total electrostatic energy stored in the field outside the sphere (equivalently, the energy required to assemble the charge on the sphere from infinity)?</p>`,
    choices: [
      `\\(U = \\dfrac{1}{8\\pi\\varepsilon_0}\\dfrac{Q^2}{R}\\)`,
      `\\(U = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q^2}{R}\\)`,
      `\\(U = \\dfrac{1}{16\\pi\\varepsilon_0}\\dfrac{Q^2}{R^2}\\)`,
      `\\(U = \\dfrac{1}{2}\\,\\dfrac{Q^2}{4\\pi\\varepsilon_0 R}\\)`
    ],
    correctAnswer: 0,
    hint: "Use \\(U=\\tfrac{1}{2}CV^2\\) with the sphere’s \\(C\\) and \\(V\\), or integrate energy density of the external field.",
    explanation: `<p>For a sphere, \\(C=4\\pi\\varepsilon_0 R\\) and \\(V = \\dfrac{Q}{4\\pi\\varepsilon_0 R}\\). Then \\(U=\\tfrac{1}{2}CV^2 = \\tfrac{1}{2}(4\\pi\\varepsilon_0 R)\\left(\\dfrac{Q}{4\\pi\\varepsilon_0 R}\\right)^2 = \\dfrac{1}{8\\pi\\varepsilon_0}\\dfrac{Q^2}{R}\\). This equals the integral of \\(\\tfrac{1}{2}\\varepsilon_0 E^2\\) over space outside the sphere.</p>`
  },
  {
    question: `<p>A parallel-plate capacitor (vacuum) with plate area \\(A\\) and gap \\(d\\) is connected to a battery \\(V\\). A thin dielectric film with \\(k&gt;1\\) and thickness equal to the full gap is slid fully between the plates <em>while the battery remains connected</em>. How does the electric field magnitude between the plates change?</p>`,
    choices: [
      `It remains \\(E=V/d\\).`,
      `It becomes \\(E = kV/d\\).`,
      `It becomes \\(E = V/(kd)\\).`,
      `It becomes \\(E = (k+1)V/(2d)\\).`
    ],
    correctAnswer: 0,
    hint: "With an ideal battery, the potential difference is fixed by the battery terminals.",
    explanation: `<p>The battery fixes the plate potential difference at \\(V\\). For infinite parallel plates with negligible fringing, the field is approximately uniform and given by \\(E = V/d\\), independent of \\(k\\). The presence of the dielectric alters the free charge required to maintain \\(V\\) (\\(Q\\) increases), but not the plate-to-plate voltage or the uniform field magnitude \\(V/d\\).</p>`
  },
  {
    question: `<p>A smooth, simply connected, isolated conducting object is held at a fixed potential \\(V_0\\) relative to infinity while immersed in otherwise empty space. The object has regions of both gentle curvature (nearly flat) and very sharp curvature (highly curved tips). After electrostatic equilibrium is reached, which statement best characterizes the surface charge density \\(\\sigma\\) and the nearby electric field magnitude just outside the conductor’s surface?</p>`,
    choices: [
      `\\(\\sigma\\) is uniform over the entire surface because the conductor is an equipotential, so \\(E_n\\) is also uniform.`,
    `\\(\\sigma\\) is largest at highly curved regions, and the outward normal field there is largest, consistent with \\(E_n = \\sigma/\\varepsilon_0\\).`,
      `\\(\\sigma\\) is largest on nearly flat regions, while highly curved regions carry the smallest \\(\\sigma\\) to minimize energy.`,
      `\\(\\sigma\\) is independent of geometry and determined only by \\(V_0\\) and total charge \\(Q\\), so local curvature is irrelevant.`
    ],
    correctAnswer: 1,
    hint: "Equipotential does not imply uniform surface charge density; consider boundary conditions relating surface fields and charge density.",
    explanation: `<p>At electrostatic equilibrium the conductor’s surface is an equipotential, but the boundary condition for the normal component of \\(\\mathbf{E}\\) at a conductor surface is \\(E_n = \\sigma/\\varepsilon_0\\). To satisfy Laplace’s equation with a fixed potential, sharper curvature requires stronger local fields to bend field lines, which corresponds to larger \\(\\sigma\\). Thus regions with small radius of curvature (sharp tips) carry larger \\(\\sigma\\) and larger \\(E_n\\), while flatter regions carry smaller \\(\\sigma\\). The conductor being an equipotential ensures tangential field is zero, not that \\(\\sigma\\) is uniform.</p>`
  },
  {
    question: `<p>A large parallel-plate capacitor is connected to an ideal battery that fixes the plate potential difference at \\(V\\). A thick, neutral, perfectly conducting slab is gently inserted between the plates without touching them, so it “floats” and divides the original gap into two smaller vacuum gaps. After equilibrium, which statement best describes the fields, charges, and energy storage?</p>`,
    choices: [
      `The field inside the slab equals \\(V/d\\), no charges are induced on the slab, and the stored energy is unchanged because \\(V\\) is fixed.`,
      `The slab acquires net charge and repels all field lines so that no energy is stored anywhere between the plates.`,
      `The battery must remove charge from the plates to keep \\(V\\) fixed, and the total stored energy decreases because conductors always reduce energy.`,
  `The field inside the slab is zero, equal and opposite induced charges appear on the slab’s two faces, the battery supplies additional free charge to the plates, and the total stored energy increases.`
    ],
    correctAnswer: 3,
    hint: "For a floating conductor, only the vacuum gaps sustain potential drop; relate energy to \\(U = \\tfrac{1}{2} C V^2\\) at fixed \\(V\\).",
    explanation: `<p>Inside a perfect conductor \\(\\mathbf{E}=0\\), so the entire potential difference \\(V\\) occurs across the two vacuum gaps, with equal and opposite induced surface charges on the slab faces to enforce \\(E=0\\) in the metal. Inserting the slab effectively reduces the active vacuum separation, increasing the equivalent capacitance. With \\(V\\) held fixed by the battery, the free charge on the plates increases and the stored energy \\(U=\\tfrac{1}{2}CV^2\\) increases. The slab remains net neutral; only induced charges appear on its faces.</p>`
  },
  {
    question: `<p>A parallel-plate capacitor is completely filled with a linear dielectric of relative permittivity \\(k\\) and remains connected to an ideal battery maintaining \\(V\\). You replace the dielectric with a new one of larger \\(k'&gt;k\\) without changing geometry. Which statement best captures what happens to the free surface charge density on the metal plates, the electric field in the dielectric, and the bound charges?</p>`,
    choices: [
      `The free surface charge density decreases because the stronger dielectric “does more work,” and the field increases to \\(kV/d\\).`,
      `The free surface charge density on the plates increases in proportion to \\(k\\) while the average field in the dielectric remains approximately \\(E \\approx V/d\\); the magnitudes of bound surface charges at the interfaces also increase.`,
      `Neither free charge nor bound charge changes because \\(V\\) is fixed; only the energy density changes numerically.`,
      `The free surface charge density is unchanged but the dielectric field drops to \\(V/(kd)\\), eliminating bound charge entirely.`
    ],
    correctAnswer: 1,
    hint: "At fixed \\(V\\), \\(E\\) between large plates is set by geometry; relate \\(\\mathbf{D}=\\varepsilon\\mathbf{E}\\) to free charge and \\(\\mathbf{P}\\) to bound charge.",
    explanation: `<p>With large plates and negligible fringing, the average field remains \\(E \\approx V/d\\) at fixed \\(V\\). The displacement field obeys \\(\\mathbf{D}=\\varepsilon\\mathbf{E}=k\\varepsilon_0\\mathbf{E}\\), and the free surface charge density is \\(\\sigma_f = D_n\\), so increasing \\(k\\) increases \\(\\sigma_f\\). A larger \\(k\\) also implies a larger polarization \\(\\mathbf{P} = (\\varepsilon-\\varepsilon_0)\\mathbf{E}\\), so the bound charges at the dielectric surfaces increase in magnitude. The field does not jump to \\(kV/d\\); it remains set by the plate separation for an ideal, uniform fill at fixed \\(V\\).</p>`
  },
  {
    question: `<p>You slowly pull a dielectric slab completely out of a parallel-plate capacitor that initially contains the slab fully between its plates. Consider two cases: (i) the capacitor is isolated with fixed free charge \\(Q\\); (ii) the capacitor remains connected to an ideal battery that fixes \\(V\\). Neglect fringing and dissipation. Which statement correctly describes the required work by the external agent in each case?</p>`,
    choices: [
      `Both cases require zero external work because the process is quasistatic and reversible in electrostatics.`,
      `Case (i) yields negative external work, and case (ii) requires positive external work, since fixed \\(Q\\) always lowers energy when \\(C\\) decreases.`,
 `Case (i) requires positive external work because \\(U=Q^2/(2C)\\) increases as \\(C\\) decreases; case (ii) yields negative external work (the system does work on you) because \\(U=\\tfrac{1}{2}CV^2\\) decreases as \\(C\\) decreases.`,
      `Both cases require positive external work because dielectrics are attracted into capacitors and therefore resist being removed in every circumstance.`
    ],
    correctAnswer: 2,
    hint: "Track how \\(U\\) depends on \\(C\\) for fixed \\(Q\\) versus fixed \\(V\\).",
    explanation: `<p>With fixed \\(Q\\) (isolated), the energy is \\(U=Q^2/(2C)\\). Removing the dielectric reduces \\(C\\), so \\(U\\) increases; the external agent must supply positive work to raise the system’s energy. With fixed \\(V\\) (battery), \\(U=\\tfrac{1}{2}CV^2\\). Removing the dielectric reduces \\(C\\), so \\(U\\) decreases; the system performs work on the external agent (negative external work). In both cases the quasistatic force on the slab tends to pull the dielectric into the region of higher \\(C\\); whether the agent must supply or extracts work depends on the constraint (\\(Q\\) or \\(V\\)).</p>`
  },
  {
    question: `<p>Two capacitors have identical plate area \\(A\\) and separation \\(d\\). In capacitor \\(X\\), half the separation is vacuum and half is a dielectric \\(k&gt;1\\) stacked <em>along</em> the separation (series layering). In capacitor \\(Y\\), half the <em>area</em> is vacuum and half is dielectric side-by-side spanning the full separation (parallel domains). Which configuration yields the larger equivalent capacitance, and why?</p>`,
    choices: [
      `Capacitor \\(Y\\) is larger because parallel subdomains add arithmetically, giving \\(C_Y = \\tfrac{k+1}{2}\\,C_0\\), which exceeds the series-layer value \\(C_X = \\tfrac{2k}{k+1}\\,C_0\\) for \\(k&gt;1\\).`,
      `Capacitor \\(X\\) is larger because series layering always increases capacitance by reducing field energy more efficiently than parallel arrangements.`,
      `Both are equal because the same fractions of vacuum and dielectric are present, so microstructure cannot affect \\(C\\).`,
      `Capacitor \\(X\\) is larger only when \\(k\\lt 1\\); for \\(k&gt;1\\) they are identical.`
    ],
    correctAnswer: 0,
    hint: "Compare the arithmetic mean from parallel addition to the harmonic-like mean from series addition.",
    explanation: `<p>For identical \\(A\\) and \\(d\\), the vacuum baseline is \\(C_0=\\varepsilon_0 A/d\\). Side-by-side domains act in parallel, so \\(C_Y = C_0\\tfrac{1+k}{2}\\). Series stacking along the separation gives \\(C_X = C_0\\tfrac{2k}{k+1}\\). For \\(k&gt;1\\), \\(\\tfrac{1+k}{2} &gt; \\tfrac{2k}{k+1}\\), so the parallel arrangement \\(Y\\) has larger \\(C\\). Physically, parallel domains place more of the higher-\\(\\varepsilon\\) material directly in parallel conduction paths, yielding a higher effective capacitance.</p>`
  },
  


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