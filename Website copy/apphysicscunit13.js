const questions= [
  {
    question: `<p><img src="https://i.ibb.co/zV5KLZ1N/Screen-Shot-2025-08-21-at-8-25-52-PM.png" width="400"><br>A square wire loop of side \\(0.20\\,\\text{m}\\) moves with a constant speed of \\(v=25\\,\\text{m/s}\\) through a region containing a uniform magnetic field of magnitude \\(B=0.15\\,\\text{T}\\). A graph of the magnetic flux \\(\\phi\\) through the loop versus time shows \\(\\phi\\) increasing linearly from \\(0\\) to \\(0.006\\,\\text{Wb}\\) over the first \\(8\\,\\text{ms}\\), remaining constant at \\(0.006\\,\\text{Wb}\\) from \\(8\\) to \\(16\\,\\text{ms}\\), and then decreasing linearly back to \\(0\\) by \\(24\\,\\text{ms}\\). Time \\(t=0\\) is when the right edge of the loop just begins to enter the field. What is the total width of the magnetic-field region through which the loop moves?</p>`,
    choices: ["0.10 m", "0.20 m", "0.40 m", "0.60 m"],
    correctAnswer: 2,
    hint: "The ramp-up time equals the time to move one loop width, \\(t_1 = s/v\\). The flat-top time corresponds to the extra field width beyond the loop, \\(W-s\\).",
    explanation: `<p>During entry, the flux rises for \\(t_1=8\\,\\text{ms}\\), so the loop width is \\(s=v t_1=(25)(8\\times10^{-3})=0.20\\,\\text{m}\\). The plateau lasts another \\(8\\,\\text{ms}\\), so the extra distance is \\(v(8\\,\\text{ms})=0.20\\,\\text{m}\\). Therefore the total field width is \\(W=s+(W-s)=0.20+0.20=0.40\\,\\text{m}\\).</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/zV5KLZ1N/Screen-Shot-2025-08-21-at-8-25-52-PM.png" width="400"><br>A square wire loop of side \\(0.20\\,\\text{m}\\) moves with a constant speed of \\(v=25\\,\\text{m/s}\\) through a region containing a uniform magnetic field of magnitude \\(B=0.15\\,\\text{T}\\). A graph of the magnetic flux \\(\\phi\\) through the loop versus time shows \\(\\phi\\) increasing linearly from \\(0\\) to \\(0.006\\,\\text{Wb}\\) over the first \\(8\\,\\text{ms}\\), remaining constant at \\(0.006\\,\\text{Wb}\\) from \\(8\\) to \\(16\\,\\text{ms}\\), and then decreasing linearly back to \\(0\\) by \\(24\\,\\text{ms}\\). Time \\(t=0\\) is when the right edge of the loop just begins to enter the field. What is the magnitude of the induced emf in the loop at \\(t=4\\,\\text{ms}\\)?</p>`,
    choices: ["0 V", "0.50 V", "0.75 V", "3.0 V"],
    correctAnswer: 2,
    hint: "Use Faraday’s law in magnitude form: \\(\\mathcal{E}=\\left|\\mathrm{d}\\phi/\\mathrm{d}t\\right|\\) and read the slope of the graph at \\(t=4\\,\\text{ms}\\).",
    explanation: `<p>From \\(0\\) to \\(8\\,\\text{ms}\\), \\(\\phi\\) increases linearly from \\(0\\) to \\(0.006\\,\\text{Wb}\\). Thus \\(\\mathcal{E}=\\Delta\\phi/\\Delta t=0.006\\,/\\,0.008=0.75\\,\\text{V}\\). At \\(t=4\\,\\text{ms}\\) the loop is on this linear ramp, so the induced emf is \\(0.75\\,\\text{V}\\).</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/KcSzhTsY/Screen-Shot-2025-08-21-at-8-26-31-PM.png" width="400"><br>A rectangular wire loop with width \\(w\\) and height \\(h\\) is in a spatially uniform magnetic field directed into the page. The field’s magnitude varies in time so that the induced emf in the loop has magnitude \\(\\mathcal{E}(t)=\\beta h w t^{3}\\), where \\(\\beta\\) is a positive constant with units of \\(\\text{T}/\\text{s}^{4}\\). Assuming \\(B(0)=0\\), which expression could represent the magnetic-field magnitude \\(B(t)\\)?</p>`,
    choices: [
      `\\(\\frac{1}{4}\\,\\beta t^{3}\\)`,
      `\\(3\\,\\beta t^{4}\\)`,
      `\\(\\tfrac{1}{4}\\,h w\\,\\beta t^{4}\\)`,
      `\\(\\tfrac{1}{4}\\,\\beta t^{4}\\)`
    ],
    correctAnswer: 3,
    hint: "For a uniform field and fixed area, \\(\\mathcal{E}=A\\,\\left|\\mathrm{d}B/\\mathrm{d}t\\right|\\) with \\(A=hw\\).",
    explanation: `<p>Faraday’s law gives \\(\\mathcal{E}=A\\,\\mathrm{d}B/\\mathrm{d}t=hw\\,\\mathrm{d}B/\\mathrm{d}t\\). Given \\(\\mathcal{E}=\\beta h w t^{3}\\), we have \\(\\mathrm{d}B/\\mathrm{d}t=\\beta t^{3}\\). Integrating with \\(B(0)=0\\) yields \\(B(t)=\\tfrac{1}{4}\\beta t^{4}\\).</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/mCMbNDMD/Screen-Shot-2025-08-21-at-8-26-45-PM.png" width="400"><br>A uniform magnetic field of magnitude \\(4.0\\,\\text{T}\\) makes a \\(30^{\\circ}\\) angle with the <em>plane</em> of a rectangular loop whose area is \\(5.0\\,\\text{m}^2\\). What is the magnetic flux through the loop at that instant?</p>`,
    choices: ["10 \\(\\text{T}\\cdot\\text{m}^2\\)", "12 \\(\\text{T}\\cdot\\text{m}^2\\)", "17 \\(\\text{T}\\cdot\\text{m}^2\\)", "20 \\(\\text{T}\\cdot\\text{m}^2\\)"],
    correctAnswer: 0,
    hint: "Flux is \\(\\Phi = BA\\cos\\theta'\\) where \\(\\theta'\\) is the angle between \\(\\mathbf{B}\\) and the area normal; here \\(\\theta'=60^{\\circ}\\).",
    explanation: `<p>The area vector is perpendicular to the plane, so \\(\\theta'=90^{\\circ}-30^{\\circ}=60^{\\circ}\\). Hence \\(\\Phi=BA\\cos60^{\\circ}=(4.0)(5.0)(0.5)=10\\,\\text{T}\\cdot\\text{m}^2\\).</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/zVCZ9n4K/Screen-Shot-2025-08-21-at-8-27-01-PM.png" width="400"><br>A rectangular conducting loop is located above a long straight wire carrying a current \\(I\\) to the right. The wire and the loop lie in the plane of the page. Which action will induce a <em>clockwise</em> current in the loop?</p>`,
    choices: [
      "Decreasing the current in the wire",
      "Moving the loop to the right",
      "Moving the loop up away from the wire",
      "Moving the loop down toward the wire"
    ],
    correctAnswer: 3,
    hint: "Above a wire with current to the right, the wire’s magnetic field at the loop points out of the page. Think Lenz’s law: the induced current opposes changes in out-of-page flux.",
    explanation: `<p>Above the wire the field due to the wire is <em>out</em> of the page. Moving the loop downward increases the out-of-page flux through it. By Lenz’s law, the induced current must produce a field into the page to oppose this increase. A loop’s field is into the page when its current is clockwise, so the current is clockwise only when the loop moves down toward the wire.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/sXQByTJ/Screen-Shot-2025-08-21-at-8-27-17-PM.png" width="400"><br>A bar magnet with its south pole pointing downward is released from rest and falls through the center of a horizontal wire coil. A resistor is connected across the coil’s ends. As observed by a person directly above the coil, what current is produced in the coil?</p>`,
    choices: [
      "A clockwise current only",
      "A counterclockwise current only",
      "A current that is first clockwise and then counterclockwise",
      "A current that is first counterclockwise and then clockwise"
    ],
    correctAnswer: 3,
    hint: "The approaching south pole increases downward flux; the receding south pole decreases downward flux.",
    explanation: `<p>The south pole approaching the coil increases downward (into-page) flux. The coil responds by producing upward (out-of-page) flux, which requires a <em>counterclockwise</em> current as seen from above. After the magnet passes through, the downward flux decreases, so the coil produces downward flux (into the page), requiring a <em>clockwise</em> current. Thus: first counterclockwise, then clockwise.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/rR3t2WHw/Screen-Shot-2025-08-21-at-8-58-20-PM.png" width="400"><br>A permanent magnet of mass \\(M\\) is dropped down the interior of a thick copper tube. Eddy currents in the tube produce an upward magnetic drag force \\(F_B\\), and the magnet quickly reaches a terminal speed \\(V_T\\). The experiment is repeated with a nonmagnetic object of mass \\(M\\) attached to the magnet. After terminal speed is again reached, how do the new values of \\(F_B\\) and \\(V_T\\) compare to their original values?</p>`,
    choices: [
      "Both \\(F_B\\) and \\(V_T\\) are the same as before",
      "\\(F_B\\) is larger and \\(V_T\\) is smaller",
"Both \\(F_B\\) and \\(V_T\\) are larger",
      "\\(F_B\\) is smaller and \\(V_T\\) is larger"
      
    ],
    correctAnswer: 2,
    hint: "At terminal speed the upward magnetic drag balances weight: \\(F_B=Mg\\). Increasing the total mass increases the balancing drag and typically requires a higher speed.",
    explanation: `<p>With the added nonmagnetic mass, the total downward weight doubles. Terminal conditions require \\(F_B=\\text{(total weight)}\\), so \\(F_B\\) must be larger. For eddy-current drag that increases with speed, a larger drag requires a larger speed, so \\(V_T\\) is also larger.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/svS2Kzf4/Screen-Shot-2025-08-21-at-8-58-37-PM.png" width="400"><br>An inductor and two resistors are connected to an ideal battery, as shown in the figure above. What is the time constant for the circuit?</p>`,
    choices: ["0.22 \\(\\mu\\text{s}\\)", "0.33 \\(\\mu\\text{s}\\)", "0.67 \\(\\mu\\text{s}\\)", "1.0 \\(\\mu\\text{s}\\)"],
    correctAnswer: 3,
    hint: "Use \\(\\tau=L/R_{\\text{th}}\\) where \\(R_{\\text{th}}\\) is the Thevenin resistance seen by the inductor with the battery replaced by its internal resistance (a short for an ideal source).",
    explanation: `<p>From the inductor’s node to ground the resistors are in parallel: \\(R_{\\text{th}}=(6.0\\,\\text{k}\\Omega\\parallel12.0\\,\\text{k}\\Omega)=4.0\\,\\text{k}\\Omega\\). Thus \\(\\tau=L/R_{\\text{th}}=4.0\\times10^{-3}\\,\\text{H}/(4.0\\times10^{3}\\,\\Omega)=1.0\\times10^{-6}\\,\\text{s}=1.0\\,\\mu\\text{s}\\).</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/7d6rkR8s/Screen-Shot-2025-08-21-at-8-59-23-PM.png" width="400"><br>In the RL circuit consisting of an ideal battery of emf \\(\\mathcal{E}=20\\,\\text{V}\\), an inductor of \\(L=5.0\\,\\text{H}\\), and a resistor of \\(R=20\\,\\text{k}\\Omega\\) in series, the current after the switch is closed is given by \\(i(t)=I\\big(1-e^{-t/\\xi}\\big)\\), where \\(I\\) and \\(\\xi\\) are constants. What is the value of \\(I\\)?</p>`,
    choices: ["0", "0.001 A", "0.80 A", "1.0 A"],
    correctAnswer: 1,
    hint: "The constant \\(I\\) is the steady-state current as \\(t\\to\\infty\\).",
    explanation: `<p>At long times the inductor behaves like a wire, so the current approaches \\(I=\\mathcal{E}/R=20\\,\\text{V}/(20\\,000\\,\\Omega)=1.0\\times10^{-3}\\,\\text{A}=0.001\\,\\text{A}\\).</p>`
  },
  {
    question: `<p>A light conducting rod of length \\(L=0.50\\,\\text{m}\\) slides without friction on two perfectly conducting, horizontal rails that are connected at one end by a resistor so the rails and rod form a closed rectangular circuit. A uniform magnetic field of magnitude \\(B=0.80\\,\\text{T}\\) fills the region and points straight into the page. Starting from rest, the rod is pulled to the right with a constant horizontal acceleration \\(a=3.0\\,\\text{m/s}^2\\). Using the motional-emf idea (charges in the rod feel a magnetic force as the rod moves through \\(\\mathbf{B}\\)), what is the magnitude of the induced emf in the circuit at time \\(t=4.0\\,\\text{s}\\)?</p>`,
    choices: ["1.2\\(\\text{V}\\)", "2.4\\(\\text{V}\\)", "3.6\\(\\text{V}\\)", "4.8\\(\\text{V}\\)"],
    correctAnswer: 3,
    hint: "For a straight rod of length L moving perpendicular to a uniform field with speed v, the motional emf magnitude is \\(\\mathcal{E}=BLv\\). Here \\(v=a t\\).",
    explanation: `<p>The speed after \\(t=4.0\\,\\text{s}\\) is \\(v=at=3.0\\times 4.0=12\\,\\text{m/s}\\). The motional emf is \\(\\mathcal{E}=BLv=(0.80)(0.50)(12)=4.8\\,\\text{V}\\). The direction follows Lenz’s law, but the question asks only for the magnitude.</p>`
  },

  {
    question: `<p>A battery of emf \\(\\mathcal{E}=12\\,\\text{V}\\) is suddenly connected in series with a resistor of \\(R=6.0\\,\\Omega\\) and an inductor of \\(L=3.0\\,\\text{H}\\). After the switch is closed, the current grows according to the standard RL step response. What is the current at \\(t=3.0\\,\\text{s}\\)? Give your answer to three significant figures.</p>`,
    choices: ["2.40\\(\\text{A}\\)", "2.00\\(\\text{A}\\)", "0.742\\(\\text{A}\\)", "1.26\\(\\text{A}\\)"],
    correctAnswer: 1,
    hint: "For an RL turn-on, \\(i(t)=I\\big(1-e^{-t/\\tau}\\big)\\) with \\(I=\\mathcal{E}/R\\) and \\(\\tau=L/R\\).",
    explanation: `<p>The final current is \\(I=\\mathcal{E}/R=12/6.0=2.00\\,\\text{A}\\). The time constant is \\(\\tau=L/R=3.0/6.0=0.500\\,\\text{s}\\). Then \\(i(3.0)=2.00\\big(1-e^{-3.0/0.50}\\big)=2.00\\big(1-e^{-6}\\big)\\approx 2.00(1-0.00248)=1.995\\,\\text{A}\\approx 2.00\\,\\text{A}\\).</p>`
  },
  {
    question: `<p>A rigid rectangular loop with \\(N=200\\) turns and area \\(A=1.0\\times 10^{-2}\\,\\text{m}^2\\) spins at a constant angular speed \\(\\omega=120\\,\\text{rad/s}\\) about an axis in its plane so that the loop’s area vector sweeps through a uniform magnetic field of magnitude \\(B=0.20\\,\\text{T}\\). Neglect resistance and self-inductance of the loop. What is the maximum magnitude of the induced emf during the rotation?</p>`,
    choices: ["48\\(\\text{V}\\)", "24\\(\\text{V}\\)", "12\\(\\text{V}\\)", "96\\(\\text{V}\\)"],
    correctAnswer: 0,
    hint: "For a rotating coil, \\(\\mathcal{E}_{\\text{max}}=NAB\\omega\\).",
    explanation: `<p>Using \\(\\mathcal{E}_{\\max}=NAB\\omega\\): \\(200\\times 0.010\\times 0.20\\times 120=48\\,\\text{V}\\).</p>`
  },
  {
    question: `<p>Two thin, coplanar, coaxial conducting rings are centered on the same point. The inner ring is small and the outer ring is much larger, but both lie flat on the table. The current in the small inner ring is increased smoothly, counterclockwise as viewed from above, so the magnetic field through the rings at the center points upward (out of the page) and is increasing in magnitude. What is the direction of the induced current in the larger outer ring while the inner ring’s current is increasing?</p>`,
    choices: ["counterclockwise", "clockwise", "no induced current because the net flux is zero", "cannot be determined without numbers"],
    correctAnswer: 1,
    hint: "Induced current produces a magnetic field that opposes the <em>change</em> in flux (Lenz’s law).",
    explanation: `<p>The increasing out-of-page flux through the larger ring must be opposed. A clockwise current in the outer ring produces into-the-page magnetic field at the center, opposing the increase. Therefore the induced current is clockwise.</p>`
  },
{
    question: `<p>A single circular conducting loop lies in a horizontal plane. A spatially uniform magnetic field fills the region and points straight into the page. The magnitude of the field increases smoothly from zero to a larger value over a short time interval while the loop’s shape and area remain fixed. Ignoring any mechanical motion of the loop and any self inductance of the loop itself, which statement best describes the direction of the induced current in the loop as the field increases?</p>`,
    choices: [
      "Counterclockwise around the loop",
      "Clockwise around the loop",
      "No current is induced",
      "The direction alternates back and forth during the increase"
    ],
    correctAnswer: 0,
    hint: "Identify the change in magnetic flux and choose the induced current that produces a magnetic field that opposes that change.",
    explanation: `<p>Faraday’s Law states \\( \\mathcal{E} = -\\dfrac{d\\Phi_B}{dt} \\). The negative sign is Lenz’s Law. The flux through the loop is into the page and it is increasing, so the induced current must create a magnetic field out of the page in order to oppose the increase. A current that is counterclockwise creates an out of page magnetic field by the right hand rule. Therefore the induced current is counterclockwise.</p>`
  },

  // 2 — Conceptual: Induced E-field geometry
  {
    question: `<p>In a laboratory a wide, long solenoid produces a spatially uniform magnetic field along its axis. The current in the solenoid is increased at a constant rate so the field magnitude increases steadily in time. Consider the electric field that appears in the surrounding space due to this time varying magnetic field. Which description of the electric field lines is most accurate in the region near the solenoid?</p>`,
    choices: [
      "Concentric circles centered on the solenoid axis with field vectors tangent to those circles",
      "Radial straight lines that point directly toward the solenoid axis",
      "Uniform straight lines that run parallel to the solenoid axis",
      "Zero everywhere because electrostatic fields cannot be produced without charges"
    ],
    correctAnswer: 0,
    hint: "Relate the line integral of the electric field around a closed loop to the time rate of change of magnetic flux through the loop.",
    explanation: `<p>When \\(B\\) changes with time, Maxwell–Faraday induction gives \\(\\oint \\mathbf{E}\\cdot d\\mathbf{l} = -\\dfrac{d\\Phi_B}{dt}\\). Symmetry requires that the induced \\(\\mathbf{E}\\) form closed loops around the axis of the changing field with magnitude that depends on distance from the axis. The vectors are tangent to circles centered on the axis. The other options describe electrostatic fields or do not satisfy the nonzero circulation required by induction.</p>`
  },

  // 3 — Conceptual: RL at the instant of connection
  {
    question: `<p>A battery of emf \\(V\\) is suddenly connected in series with an ideal inductor of inductance \\(L\\) and a resistor of resistance \\(R\\). Just after the switch is closed at \\(t=0^+\\), which statement best describes the circuit? Assume the inductor has no internal resistance.</p>`,
    choices: [
      "Current is approximately zero, the inductor has a voltage drop approximately equal to \\(V\\), and the resistor has nearly zero voltage drop",
      "Current is immediately \\(V/R\\), the inductor has zero voltage drop, and the resistor has voltage drop \\(V\\)",
      "Current is infinite for an instant because the inductor acts like a short circuit",
      "Current is zero forever because the inductor blocks all current"
    ],
    correctAnswer: 0,
    hint: "An inductor resists changes in current. Consider the very first instant after connection.",
    explanation: `<p>The inductor current cannot change instantaneously, so immediately after the switch closes the current is still essentially zero. KVL requires that the battery voltage appear across the inductor at that instant. The resistor drop is \\(iR\\), which is near zero because \\(i\\) is near zero at \\(t=0^+\\). The current then grows toward \\(V/R\\) on the time scale \\(\\tau = L/R\\).</p>`
  },

  // 4 — Conceptual: RL steady state with DC
  {
    question: `<p>A constant dc source \\(V\\) is connected for a very long time to a series \\(RL\\) circuit with ideal inductor \\(L\\) and resistor \\(R\\). Which statement is correct for times \\(t \\gg L/R\\)?</p>`,
    choices: [
      "The current decays to zero and the inductor maintains a nonzero dc voltage equal to \\(V\\)",
      "The current reaches \\(V/R\\) and the inductor’s voltage approaches zero",
      "The current grows without bound because the inductor adds energy continuously",
      "The resistor’s voltage approaches zero while the inductor’s voltage approaches \\(V\\)"
    ],
    correctAnswer: 1,
    hint: "Think about the long time limit of the transient solution for an \\(RL\\) circuit driven by a dc source.",
    explanation: `<p>In steady state with a dc source the inductor behaves like an ideal wire since \\(\\dfrac{di}{dt}=0\\) and \\(v_L = L\\,\\dfrac{di}{dt}=0\\). The current reaches the constant value \\(i = V/R\\). The resistor then has a drop \\(iR = V\\) and the inductor has essentially zero drop. The inductor stores energy \\(\\tfrac{1}{2} L i^2\\) but its terminal voltage is zero once the transient ends.</p>`
  },

  // 5 — Conceptual: How to increase inductance
  {
    question: `<p>A student builds a long solenoid of fixed length and fixed cross sectional area using copper wire. The student wants to make the inductance larger without changing the length or the cross sectional area. Which single change would achieve this goal most effectively while keeping the core material and geometry the same?</p>`,
    choices: [
      "Reduce the number of turns by a factor of two",
      "Replace air with a material that has relative permeability less than one",
      "Increase the length while keeping the number of turns the same",
      "Double the number of turns while keeping the geometry and core the same"
    ],
    correctAnswer: 3,
    hint: "Recall that for a long solenoid \\(L \\propto N^2\\) and it also depends on permeability and length.",
    explanation: `<p>For a long solenoid \\(L = \\mu_0 \\mu_r \\dfrac{N^2 A}{\\ell}\\). Doubling \\(N\\) increases \\(L\\) by a factor of four. Reducing \\(N\\) decreases \\(L\\). Increasing \\(\\ell\\) decreases \\(L\\) if \\(N\\) and \\(A\\) are fixed. A material with relative permeability less than one reduces \\(L\\). Therefore doubling the number of turns increases the inductance as required.</p>`
  },

  // 6 — Motional emf with constant acceleration
  {
    question: `<p>A light conducting rod of length \\(\\ell = 0.50\\,\\text{m}\\) slides without friction on two parallel rails that are connected by a resistor to make a rectangular circuit. A uniform magnetic field of magnitude \\(B = 0.80\\,\\text{T}\\) fills the region and points into the page. Starting from rest, the rod is pulled to the right with constant horizontal acceleration \\(a = 3.0\\,\\text{m}\\,\\text{s}^{-2}\\). At time \\(t = 4.0\\,\\text{s}\\), what is the magnitude of the induced emf in the circuit?</p>`,
    choices: [`\\(1.2\\,\\text{V}\\)`, `\\(2.4\\,\\text{V}\\)`, `\\(3.6\\,\\text{V}\\)`, `\\(4.8\\,\\text{V}\\)`],
    correctAnswer: 3,
    hint: "For a rod moving perpendicular to \\(\\mathbf{B}\\) use \\(\\mathcal{E} = B\\,\\ell\\,v\\). Find \\(v\\) from constant acceleration motion.",
    explanation: `<p>With constant acceleration \\(v = at = (3.0)\\,(4.0) = 12\\,\\text{m}\\,\\text{s}^{-1}\\). The motional emf is \\(\\mathcal{E} = B\\,\\ell\\,v = (0.80)(0.50)(12) = 4.8\\,\\text{V}\\). The other values follow from incorrect factors of \\(B\\), \\(\\ell\\), or \\(v\\).</p>`
  },

  // 7 — Pulling force for constant speed
  {
    question: `<p>A conducting rod of length \\(\\ell = 0.40\\,\\text{m}\\) slides to the right at a constant speed \\(v = 5.0\\,\\text{m}\\,\\text{s}^{-1}\\) on frictionless rails that are connected by a resistor \\(R = 0.20\\,\\Omega\\), forming a closed rectangular loop. A uniform magnetic field of magnitude \\(B = 0.60\\,\\text{T}\\) points into the page everywhere. Neglect the rod’s resistance. What constant horizontal pulling force must be applied to the rod to maintain this speed?</p>`,
    choices: [`\\(0.72\\,\\text{N}\\)`, `\\(1.44\\,\\text{N}\\)`, `\\(2.40\\,\\text{N}\\)`, `\\(3.60\\,\\text{N}\\)`],
    correctAnswer: 1,
    hint: "Relate mechanical power input \\(Fv\\) to electrical power dissipation \\(\\mathcal{E}^2/R\\) for steady motion.",
    explanation: `<p>The motional emf is \\(\\mathcal{E} = B\\,\\ell\\,v = (0.60)(0.40)(5.0) = 1.2\\,\\text{V}\\). The current is \\(I = \\mathcal{E}/R = 1.2/0.20 = 6.0\\,\\text{A}\\). The magnetic force on the rod is \\(F = B\\,I\\,\\ell = (0.60)(6.0)(0.40) = 1.44\\,\\text{N}\\), which equals the required pulling force for constant speed. An equivalent method uses \\(F = \\dfrac{B^2 \\ell^2 v}{R}\\).</p>`
  },

  // 8 — Changing B through N-turn loop
  {
    question: `<p>A coil with \\(N = 200\\) turns and fixed area \\(A = 2.0\\times 10^{-2}\\,\\text{m}^2\\) is placed in a region with a spatially uniform magnetic field perpendicular to the plane of the coil. The field magnitude increases at a constant rate \\(\\dfrac{dB}{dt} = 0.50\\,\\text{T}\\,\\text{s}^{-1}\\). What is the magnitude of the induced emf in the coil at that instant?</p>`,
    choices: [`\\(0.50\\,\\text{V}\\)`, `\\(1.0\\,\\text{V}\\)`, `\\(2.0\\,\\text{V}\\)`, `\\(5.0\\,\\text{V}\\)`],
    correctAnswer: 2,
    hint: "Use \\(\\mathcal{E} = N A\\,\\dfrac{dB}{dt}\\) for uniform fields perpendicular to the coil.",
    explanation: `<p>For a uniform field through a fixed area \\(\\Phi_B = B A\\). Faraday’s Law gives \\(|\\mathcal{E}| = N A\\,\\dfrac{dB}{dt} = (200)(2.0\\times 10^{-2})(0.50) = 2.0\\,\\text{V}\\). This is the magnitude. The direction is set by Lenz’s Law but the question asks only for magnitude.</p>`
  },

  // 9 — Loop exiting a field region
  {
    question: `<p>A rectangular wire loop moves to the right at constant speed \\(v = 2.5\\,\\text{m}\\,\\text{s}^{-1}\\) as it exits a region of uniform magnetic field \\(B = 0.30\\,\\text{T}\\) that points into the page. The side of the loop that is crossing the boundary has length \\(\\ell = 0.10\\,\\text{m}\\) and remains perpendicular to \\(\\mathbf{B}\\) and parallel to the boundary during the exit. While the loop is partially inside and partially outside, what is the magnitude of the induced emf?</p>`,
    choices: [`\\(0.030\\,\\text{V}\\)`, `\\(0.060\\,\\text{V}\\)`, `\\(0.075\\,\\text{V}\\)`, `\\(0.090\\,\\text{V}\\)`],
    correctAnswer: 2,
    hint: "During entry or exit the effective motional emf is \\(\\mathcal{E} = B\\,\\ell\\,v\\) for the edge that cuts field lines.",
    explanation: `<p>Only the segment that crosses the field boundary contributes. The motional emf magnitude is \\(\\mathcal{E} = B\\,\\ell\\,v = (0.30)(0.10)(2.5) = 0.075\\,\\text{V}\\). The changing flux sets the direction but the magnitude is as computed.</p>`
  },

  // 10 — Changing loop radius in constant B
  {
    question: `<p>A circular conducting loop lies in a uniform magnetic field of magnitude \\(B = 0.40\\,\\text{T}\\) directed into the page. The loop’s radius is increasing at the instant of interest at rate \\(\\dfrac{dr}{dt} = 2.0\\times 10^{-2}\\,\\text{m}\\,\\text{s}^{-1}\\). When the radius is \\(r = 0.10\\,\\text{m}\\), what is the magnitude of the induced emf?</p>`,
    choices: [`\\(2.5\\times 10^{-3}\\,\\text{V}\\)`, `\\(5.0\\times 10^{-3}\\,\\text{V}\\)`, `\\(7.5\\times 10^{-3}\\,\\text{V}\\)`, `\\(1.0\\times 10^{-2}\\,\\text{V}\\)`],
    correctAnswer: 1,
    hint: "Use \\(\\mathcal{E} = \\left|B\\,\\dfrac{dA}{dt}\\right|\\) with \\(A=\\pi r^2\\).",
    explanation: `<p>\\(A=\\pi r^2\\) so \\(\\dfrac{dA}{dt} = 2\\pi r\\,\\dfrac{dr}{dt}\\). Then \\(|\\mathcal{E}| = B\\,2\\pi r\\,\\dfrac{dr}{dt} = (0.40)(2\\pi)(0.10)(2.0\\times 10^{-2}) \\approx 5.0\\times 10^{-3}\\,\\text{V}\\).</p>`
  },

  // 11 — Inductance of a solenoid
  {
    question: `<p>A long tightly wound solenoid has \\(N = 1.00\\times 10^3\\) turns, length \\(\\ell = 0.20\\,\\text{m}\\), and cross sectional area \\(A = 1.0\\times 10^{-4}\\,\\text{m}^2\\). The core is air so \\(\\mu_r \\approx 1\\). What is the inductance \\(L\\) of the solenoid?</p>`,
    choices: [`\\(0.063\\,\\text{mH}\\)`, `\\(0.63\\,\\text{mH}\\)`, `\\(6.3\\,\\text{mH}\\)`, `\\(63\\,\\text{mH}\\)`],
    correctAnswer: 1,
    hint: "For a long solenoid, \\(L = \\mu_0 \\mu_r \\dfrac{N^2 A}{\\ell}\\).",
    explanation: `<p>With \\(\\mu_0 = 4\\pi\\times 10^{-7}\\,\\text{H}\\,\\text{m}^{-1}\\) and \\(\\mu_r \\approx 1\\), \\(L = \\mu_0 \\dfrac{N^2 A}{\\ell} = (4\\pi\\times 10^{-7})\\dfrac{(10^3)^2 (10^{-4})}{0.20} \\approx 6.28\\times 10^{-4}\\,\\text{H} = 0.63\\,\\text{mH}\\).</p>`
  },

  // 12 — Energy stored in a solenoid
  {
    question: `<p>Using the solenoid of the previous problem, suppose a steady current of \\(I = 2.0\\,\\text{A}\\) flows. What is the energy stored in its magnetic field?</p>`,
    choices: [`\\(0.31\\,\\text{mJ}\\)`, `\\(0.63\\,\\text{mJ}\\)`, `\\(1.26\\,\\text{mJ}\\)`, `\\(2.52\\,\\text{mJ}\\)`],
    correctAnswer: 2,
    hint: "Use \\(U = \\tfrac{1}{2} L I^2\\).",
    explanation: `<p>With \\(L \\approx 0.63\\,\\text{mH}\\) and \\(I = 2.0\\,\\text{A}\\), \\(U = \\tfrac{1}{2} L I^2 \\approx \\tfrac{1}{2} (6.3\\times 10^{-4})(4.0) = 1.26\\times 10^{-3}\\,\\text{J} = 1.26\\,\\text{mJ}\\).</p>`
  },

  // 13 — RL growth: current at a time
  {
    question: `<p>In a series \\(RL\\) circuit with \\(L = 0.30\\,\\text{H}\\) and \\(R = 6.0\\,\\Omega\\), a \\(12\\,\\text{V}\\) dc source is applied at \\(t=0\\). What is the current at \\(t = 0.10\\,\\text{s}\\)?</p>`,
    choices: [`\\(1.25\\,\\text{A}\\)`, `\\(1.73\\,\\text{A}\\)`, `\\(1.95\\,\\text{A}\\)`, `\\(2.00\\,\\text{A}\\)`],
    correctAnswer: 1,
    hint: "Use \\(i(t) = \\dfrac{V}{R}\\big(1 - e^{-t/\\tau}\\big)\\) with \\(\\tau = L/R\\).",
    explanation: `<p>\\(\\tau = L/R = 0.30/6.0 = 0.050\\,\\text{s}\\). The final current is \\(V/R = 2.0\\,\\text{A}\\). Then \\(i(0.10) = 2.0\\big(1 - e^{-0.10/0.050}\\big) = 2.0\\big(1 - e^{-2}\\big) \\approx 2.0(0.8647) = 1.73\\,\\text{A}\\).</p>`
  },

  // 14 — Time to reach a given fraction
  {
    question: `<p>A series \\(RL\\) circuit has \\(L = 0.40\\,\\text{H}\\) and \\(R = 2.0\\,\\Omega\\). A dc source is suddenly applied at \\(t=0\\). How long does it take for the current to reach \\(90\\%\\) of its final value?</p>`,
    choices: [`\\(0.23\\,\\text{s}\\)`, `\\(0.35\\,\\text{s}\\)`, `\\(0.46\\,\\text{s}\\)`, `\\(0.69\\,\\text{s}\\)`],
    correctAnswer: 2,
    hint: "Solve \\(1 - e^{-t/\\tau} = 0.90\\) for \\(t\\).",
    explanation: `<p>\\(\\tau = L/R = 0.40/2.0 = 0.20\\,\\text{s}\\). Set \\(1 - e^{-t/\\tau} = 0.90\\) which gives \\(e^{-t/\\tau} = 0.10\\). Therefore \\(t = -\\tau \\ln(0.10) = 0.20\\times 2.3026 \\approx 0.46\\,\\text{s}\\).</p>`
  },

  // 15 — Voltage across inductor during growth
  {
    question: `<p>In a series \\(RL\\) circuit the source is \\(V = 10\\,\\text{V}\\) and the time constant is \\(\\tau = 0.100\\,\\text{s}\\). At \\(t = 0.150\\,\\text{s}\\) after the switch is closed, what is the magnitude of the voltage across the inductor?</p>`,
    choices: ["\\(1.35\\,\\text{V}\\)", "\\(2.23\\,\\text{V}\\)", "\\(3.68\\,\\text{V}\\)", "\\(5.00\\,\\text{V}\\)"],
    correctAnswer: 1,
    hint: "Use \\(v_L(t) = V\\,e^{-t/\\tau}\\) for the growth transient.",
    explanation: `<p>For a dc step, the inductor voltage decays as \\(v_L = V e^{-t/\\tau}\\). Thus \\(v_L(0.150) = 10\\,e^{-1.5} \\approx 10(0.223) = 2.23\\,\\text{V}\\).</p>`
  },

  // 16 — Induced E inside a changing solenoid
  {
    question: `<p>A very long solenoid with radius \\(R\\) carries a current that increases so that the magnetic field inside changes at rate \\(\\dfrac{dB}{dt} = 0.80\\,\\text{T}\\,\\text{s}^{-1}\\). At a distance \\(r = 3.0\\times 10^{-2}\\,\\text{m}\\) from the axis where \\(r < R\\), what is the magnitude of the induced electric field?</p>`,
    choices: ["\\(6.0\\times 10^{-3}\\,\\text{V}\\,\\text{m}^{-1}\\)", "\\(1.2\\times 10^{-2}\\,\\text{V}\\,\\text{m}^{-1}\\)", "\\(2.4\\times 10^{-2}\\,\\text{V}\\,\\text{m}^{-1}\\)", "\\(8.0\\times 10^{-2}\\,\\text{V}\\,\\text{m}^{-1}\\)"],
    correctAnswer: 1,
    hint: "For \\(r<R\\), symmetry gives \\(E(2\\pi r) = \\pi r^2 \\dfrac{dB}{dt}\\).",
    explanation: `<p>Inside the solenoid \\(E(2\\pi r) = \\left|\\dfrac{d\\Phi_B}{dt}\\right| = \\pi r^2 \\dfrac{dB}{dt}\\). Hence \\(E = \\dfrac{r}{2}\\,\\dfrac{dB}{dt} = (0.030/2)(0.80) = 1.2\\times 10^{-2}\\,\\text{V}\\,\\text{m}^{-1}\\).</p>`
  },

  // 17 — Induced E outside a changing solenoid
  {
    question: `<p>The solenoid in the previous question has radius \\(R = 5.0\\times 10^{-2}\\,\\text{m}\\). At a point located at radius \\(r = 1.0\\times 10^{-1}\\,\\text{m}\\) from the axis where \\(r > R\\), the magnetic field still changes at \\(\\dfrac{dB}{dt} = 0.80\\,\\text{T}\\,\\text{s}^{-1}\\). What is the magnitude of the induced electric field at this point?</p>`,
    choices: ["\\(7.5\\times 10^{-3}\\,\\text{V}\\,\\text{m}^{-1}\\)", "\\(1.0\\times 10^{-2}\\,\\text{V}\\,\\text{m}^{-1}\\)", "\\(1.2\\times 10^{-2}\\,\\text{V}\\,\\text{m}^{-1}\\)", "\\(1.6\\times 10^{-2}\\,\\text{V}\\,\\text{m}^{-1}\\)"],
    correctAnswer: 1,
    hint: "For \\(r>R\\), use \\(E(2\\pi r) = \\pi R^2 \\dfrac{dB}{dt}\\).",
    explanation: `<p>Outside the solenoid the flux change through the circular Amperian loop is set by the solenoid cross section, so \\(E(2\\pi r) = \\pi R^2 \\dfrac{dB}{dt}\\). This gives \\(E = \\dfrac{R^2}{2r}\\,\\dfrac{dB}{dt} = \\dfrac{(0.050)^2}{2(0.10)}(0.80) = 1.0\\times 10^{-2}\\,\\text{V}\\,\\text{m}^{-1}\\).</p>`
  },

  // 18 — Mutual inductance: emf amplitude
  {
    question: `<p>Two coaxial coils are fixed in place. The primary coil carries a current \\(I_1(t) = I_0\\sin(\\omega t)\\) with \\(I_0 = 4.0\\,\\text{A}\\) and \\(\\omega = 500\\,\\text{rad}\\,\\text{s}^{-1}\\). The mutual inductance of the pair is \\(M = 2.5\\,\\text{mH}\\). Neglect resistance in the secondary. What is the amplitude of the induced emf in the secondary coil?</p>`,
    choices: ["\\(2.0\\,\\text{V}\\)", "\\(3.0\\,\\text{V}\\)", "\\(4.0\\,\\text{V}\\)", "\\(5.0\\,\\text{V}\\)"],
    correctAnswer: 3,
    hint: "Use \\(\\mathcal{E}_2 = M\\,\\dfrac{dI_1}{dt}\\) and take the amplitude.",
    explanation: `<p>\\(\\dfrac{dI_1}{dt} = I_0\\,\\omega \\cos(\\omega t)\\). The emf amplitude is \\(M I_0 \\omega = (2.5\\times 10^{-3})(4.0)(500) = 5.0\\,\\text{V}\\).</p>`
  },

  // 19 — Rotating loop in uniform B
  {
    question: `<p>A rigid rectangular \\(N\\)-turn coil of area \\(A = 1.2\\times 10^{-3}\\,\\text{m}^2\\) with \\(N = 50\\) rotates with constant angular speed \\(\\omega = 120\\,\\text{rad}\\,\\text{s}^{-1}\\) in a uniform magnetic field \\(B = 0.40\\,\\text{T}\\). The coil’s normal makes angle \\(\\theta = \\omega t\\) with \\(\\mathbf{B}\\). What is the induced emf at \\(t = 10.4\\,\\text{ms}\\)? Give the magnitude.</p>`,
    choices: ["\\(2.49\\,\\text{V}\\)", "\\(2.59\\,\\text{V}\\)", "\\(2.73\\,\\text{V}\\)", "\\(2.88\\,\\text{V}\\)"],
    correctAnswer: 2,
    hint: "For a rotating coil, \\(\\mathcal{E}(t) = N A B \\omega\\,\\sin(\\omega t)\\).",
    explanation: `<p>The amplitude is \\(N A B \\omega = (50)(1.2\\times 10^{-3})(0.40)(120) = 2.88\\,\\text{V}\\). With \\(t = 0.0104\\,\\text{s}\\), \\(\\omega t = 1.248\\,\\text{rad}\\) and \\(\\sin(\\omega t) \\approx 0.949\\). Thus \\(\\mathcal{E} \\approx 2.88\\times 0.949 \\approx 2.73\\,\\text{V}\\).</p>`
  },

  // 20 — Inductive kick on interruption
  {
    question: `<p>A steady current \\(I_0 = 3.0\\,\\text{A}\\) flows in an ideal inductor of inductance \\(L = 0.20\\,\\text{H}\\). A switch is opened so that the current is forced to drop to zero in \\(\\Delta t = 1.0\\,\\text{ms}\\). What is the magnitude of the induced voltage across the inductor during this interruption if the change is approximately linear in time?</p>`,
    choices: ["\\(60\\,\\text{V}\\)", "\\(200\\,\\text{V}\\)", "\\(400\\,\\text{V}\\)", "\\(600\\,\\text{V}\\)"],
    correctAnswer: 3,
    hint: "Use \\(v_L = -L\\,\\dfrac{dI}{dt}\\) and estimate \\(\\dfrac{dI}{dt} \\approx \\dfrac{\\Delta I}{\\Delta t}\\).",
    explanation: `<p>\\(\\dfrac{dI}{dt} \\approx -\\dfrac{3.0}{1.0\\times 10^{-3}} = -3.0\\times 10^{3}\\,\\text{A}\\,\\text{s}^{-1}\\). The magnitude is \\(|v_L| = L\\,\\left|\\dfrac{dI}{dt}\\right| = (0.20)(3.0\\times 10^{3}) = 600\\,\\text{V}\\).</p>`
  },

  // 21 — Mutual inductance and induced current amplitude
  {
    question: `<p>A primary coil carries \\(I_1(t) = 2.0\\cos(1000 t)\\,\\text{A}\\). The mutual inductance between the primary and a secondary coil is \\(M = 3.0\\,\\text{mH}\\). The secondary coil has resistance \\(R_2 = 3.0\\,\\Omega\\) and negligible self inductance at this frequency. What is the amplitude of the induced current in the secondary?</p>`,
    choices: ["\\(0.50\\,\\text{A}\\)", "\\(1.0\\,\\text{A}\\)", "\\(2.0\\,\\text{A}\\)", "\\(3.0\\,\\text{A}\\)"],
    correctAnswer: 2,
    hint: "First find the emf amplitude \\(M\\omega I_0\\). Then divide by \\(R_2\\).",
    explanation: `<p>The induced emf amplitude is \\(\\mathcal{E}_0 = M\\omega I_0 = (3.0\\times 10^{-3})(1000)(2.0) = 6.0\\,\\text{V}\\). The current amplitude is \\(I_2 = \\mathcal{E}_0/R_2 = 6.0/3.0 = 2.0\\,\\text{A}\\).</p>`
  },

  // 22 — Motional emf in nonuniform B(x)
  {
    question: `<p>A conducting rod of length \\(\\ell = 0.30\\,\\text{m}\\) is oriented along the \\(x\\)-axis from \\(x=0\\) to \\(x=0.30\\,\\text{m}\\). It moves in the \\(+y\\) direction at \\(v = 6.0\\,\\text{m}\\,\\text{s}^{-1}\\) through a magnetic field \\(\\mathbf{B}(x) = \\big(B_0 + \\beta x\\big)\\,\\hat{\\mathbf{z}}\\) with \\(B_0 = 0.20\\,\\text{T}\\) and \\(\\beta = 0.50\\,\\text{T}\\,\\text{m}^{-1}\\). The rod stays perpendicular to \\(\\mathbf{B}\\) and moves so that each element of length samples its local field. What is the magnitude of the motional emf between the ends?</p>`,
    choices: ["\\(0.30\\,\\text{V}\\)", "\\(0.42\\,\\text{V}\\)", "\\(0.495\\,\\text{V}\\)", "\\(0.60\\,\\text{V}\\)"],
    correctAnswer: 2,
    hint: "Use \\(\\mathcal{E} = v\\int_0^{\\ell} B(x)\\,dx\\).",
    explanation: `<p>\\(\\mathcal{E} = v\\int_0^{\\ell} \\big(B_0 + \\beta x\\big) dx = v\\big(B_0\\ell + \\tfrac{1}{2}\\beta \\ell^2\\big)\\). With numbers, \\(B_0\\ell = 0.20\\times 0.30 = 0.060\\) and \\(\\tfrac{1}{2}\\beta \\ell^2 = 0.5\\times 0.50\\times 0.30^2 = 0.0225\\). Sum is \\(0.0825\\). Multiply by \\(v=6.0\\) to get \\(0.495\\,\\text{V}\\).</p>`
  },

  // 23 — Series inductors with coupling
  {
    question: `<p>Two inductors are connected in series in the same magnetic sense so their fluxes aid each other. The self inductances are \\(L_1 = 0.30\\,\\text{H}\\) and \\(L_2 = 0.20\\,\\text{H}\\). The mutual inductance is \\(M = 0.050\\,\\text{H}\\). What is the equivalent inductance of the series combination?</p>`,
    choices: ["\\(0.40\\,\\text{H}\\)", "\\(0.50\\,\\text{H}\\)", "\\(0.55\\,\\text{H}\\)", "\\(0.60\\,\\text{H}\\)"],
    correctAnswer: 3,
    hint: "For series aiding, \\(L_{\\text{eq}} = L_1 + L_2 + 2M\\).",
    explanation: `<p>Since the windings aid each other, \\(L_{\\text{eq}} = L_1 + L_2 + 2M = 0.30 + 0.20 + 0.10 = 0.60\\,\\text{H}\\).</p>`
  },

  // 24 — Energy delivered vs stored in RL charge
  {
    question: `<p>A battery of \\(V = 9.0\\,\\text{V}\\) is connected to a series \\(RL\\) circuit with \\(R = 3.0\\,\\Omega\\) and \\(L = 0.50\\,\\text{H}\\). The switch is closed at \\(t=0\\) and the current rises to its steady value. How much energy is eventually stored in the inductor, and how much energy is dissipated by the resistor during the transient charging process?</p>`,
    choices: [
      "Stored \\(1.13\\,\\text{J}\\), dissipated \\(3.37\\,\\text{J}\\)",
      "Stored \\(2.25\\,\\text{J}\\), dissipated \\(2.25\\,\\text{J}\\)",
      "Stored \\(3.37\\,\\text{J}\\), dissipated \\(1.13\\,\\text{J}\\)",
      "Stored \\(4.50\\,\\text{J}\\), dissipated \\(0\\,\\text{J}\\)"
    ],
    correctAnswer: 1,
    hint: "At steady state \\(I_f = V/R\\). Use \\(U = \\tfrac{1}{2} L I_f^2\\). The battery delivers \\(L I_f^2\\) during the rise.",
    explanation: `<p>The final current is \\(I_f = 9.0/3.0 = 3.0\\,\\text{A}\\). Energy stored is \\(U = \\tfrac{1}{2} L I_f^2 = \\tfrac{1}{2}(0.50)(3.0)^2 = 2.25\\,\\text{J}\\). The total energy delivered by the source during the transient is \\(L I_f^2 = 0.50\\times 9.0 = 4.50\\,\\text{J}\\). The difference is dissipated in the resistor, which is \\(4.50 - 2.25 = 2.25\\,\\text{J}\\).</p>`
  },

  // 25 — Rotating conducting rod in B
  {
    question: `<p>A thin conducting rod of length \\(\\ell = 0.50\\,\\text{m}\\) rotates with constant angular speed \\(\\omega = 120\\,\\text{rad}\\,\\text{s}^{-1}\\) about one end in a plane perpendicular to a uniform magnetic field \\(B = 0.80\\,\\text{T}\\) that points into the page. What is the magnitude of the emf between the center and the outer end of the rod?</p>`,
    choices: ["\\(6.0\\,\\text{V}\\)", "\\(9.0\\,\\text{V}\\)", "\\(12\\,\\text{V}\\)", "\\(16\\,\\text{V}\\)"],
    correctAnswer: 2,
    hint: "For a rod rotating about one end, \\(\\mathcal{E} = \\tfrac{1}{2} B\\,\\omega\\,\\ell^2\\).",
    explanation: `<p>The motional emf is \\(\\mathcal{E} = \\tfrac{1}{2} B\\,\\omega\\,\\ell^2 = \\tfrac{1}{2}(0.80)(120)(0.50)^2 = 12\\,\\text{V}\\). This comes from integrating \\(B\\,v\\,dl\\) where \\(v = \\omega r\\) varies along the rod.</p>`
  },

  // 26 — Induced current in a ring with time varying B(t)
  {
    question: `<p>A circular metal ring of radius \\(r = 8.0\\,\\text{cm}\\) and total resistance \\(R = 0.40\\,\\Omega\\) lies in a region where the perpendicular magnetic field varies with time as \\(B(t) = 0.60\\,t^2\\,\\text{T}\\) with \\(t\\) in seconds. What is the magnitude of the induced current at \\(t = 2.0\\,\\text{s}\\)?</p>`,
    choices: ["\\(6.3\\times 10^{-2}\\,\\text{A}\\)", "\\(9.5\\times 10^{-2}\\,\\text{A}\\)", "\\(1.21\\times 10^{-1}\\,\\text{A}\\)", "\\(1.58\\times 10^{-1}\\,\\text{A}\\)"],
    correctAnswer: 2,
    hint: "Compute \\(\\mathcal{E} = \\left|\\dfrac{d\\Phi_B}{dt}\\right| = A\\,\\left|\\dfrac{dB}{dt}\\right|\\) with \\(A = \\pi r^2\\) and \\(I = \\mathcal{E}/R\\).",
    explanation: `<p>\\(\\dfrac{dB}{dt} = 1.20\\,t\\), so at \\(t=2.0\\,\\text{s}\\) it is \\(2.4\\,\\text{T}\\,\\text{s}^{-1}\\). The area is \\(A = \\pi (0.080)^2 = \\pi(6.4\\times 10^{-3})\\,\\text{m}^2\\). The emf is \\(\\mathcal{E} = A\\,\\dfrac{dB}{dt} \\approx \\pi(6.4\\times 10^{-3})(2.4) \\approx 4.83\\times 10^{-2}\\,\\text{V}\\). The current is \\(I = \\mathcal{E}/R \\approx 0.0483/0.40 \\approx 1.21\\times 10^{-1}\\,\\text{A}\\).</p>`
  },

  // 27 — RL discharge current at a time
  {
    question: `<p>An inductor with \\(L = 0.80\\,\\text{H}\\) is in series with a resistor of \\(R = 4.0\\,\\Omega\\). The circuit initially carries a steady current \\(I_0 = 4.0\\,\\text{A}\\). At \\(t=0\\) the battery is removed and the inductor is left to discharge through the resistor. What is the current at \\(t = 0.30\\,\\text{s}\\)?</p>`,
    choices: ["\\(0.67\\,\\text{A}\\)", "\\(0.89\\,\\text{A}\\)", "\\(1.35\\,\\text{A}\\)", "\\(2.23\\,\\text{A}\\)"],
    correctAnswer: 1,
    hint: "Use \\(i(t) = I_0 e^{-t/\\tau}\\) with \\(\\tau = L/R\\).",
    explanation: `<p>The time constant is \\(\\tau = L/R = 0.80/4.0 = 0.20\\,\\text{s}\\). Then \\(i(0.30) = 4.0\\,e^{-0.30/0.20} = 4.0\\,e^{-1.5} \\approx 4.0(0.223) = 0.89\\,\\text{A}\\).</p>`
  },

  // 28 — Direction with Lenz during decreasing flux
  {
    question: `<p>A circular conducting loop lies in a uniform magnetic field that points out of the page. The field magnitude is steadily decreased by external means. Ignoring self inductance of the loop, which statement correctly describes the direction of the induced current during the decrease?</p>`,
    choices: [
      "Clockwise, producing a magnetic field into the page",
      "Counterclockwise, producing a magnetic field into the page",
      "Clockwise, producing a magnetic field out of the page",
      "Counterclockwise, producing a magnetic field out of the page"
    ],
    correctAnswer: 3,
    hint: "Identify the change in the magnetic flux and pick the current that produces a field that tries to keep that flux from decreasing.",
    explanation: `<p>The flux out of the page is getting smaller. The induced current must create a magnetic field out of the page to oppose the decrease. By the right hand rule, a counterclockwise current produces a field out of the page. Therefore the induced current is counterclockwise and it produces a field out of the page.</p>`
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