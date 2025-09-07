const questions= [
{
    question: `<p><img src="https://i.ibb.co/qFL14GrP/Screen-Shot-2025-08-21-at-6-10-50-PM.png" width="400"><br>An electron is traveling with speed \\(v\\) when it enters a uniform magnetic field that is directed into the page, as shown above. Five paths in the magnetic field are labeled A, B, C, D, and E.</p><p>Which labeled path best shows the path the electron will follow as it travels through the magnetic field?</p>`,
    choices: [
      `Path A`,
      `Path C`,
      `Path D`,
      `Path E`
    ],
    correctAnswer: 2,
    hint: "Use the magnetic force \\(\\mathbf{F}_B = q\\,\\mathbf{v} \\times \\mathbf{B}\\). Decide first which way a <em>positive</em> charge would deflect, then reverse it for an electron.",
    explanation: `<p>The field is into the page (represented by X’s). For a positive charge moving to the right, \\(\\mathbf{v}\\times\\mathbf{B}\\) points upward. An electron has charge \\(q=-e\\), so the force is in the opposite direction—downward. The speed does not change because the force is always perpendicular to \\(\\mathbf{v}\\); the path is a circle that initially curves downward. Among the labeled options, that is Path D.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/7dRx43C9/Screen-Shot-2025-08-21-at-6-11-05-PM.png" width="400"><br>An electron is traveling with speed \\(v\\) when it enters a uniform magnetic field that is directed into the page, as shown above. Five paths in the magnetic field are labeled A, B, C, D, and E.</p><p>The electron is replaced with a proton that is traveling at the same speed \\(v\\) in the same direction as it enters the magnetic field. Which of the following best describes the motion of the proton as it passes through the magnetic field?</p><p>I. The speed of the proton changes less than the speed of the electron did.<br>II. The proton is deflected in the opposite direction.<br>III. The proton is deflected more than the electron.</p>`,
    choices: [
      `I only`,
      `I and II only`,
      `II only`,
      `II and III only`
    ],
    correctAnswer: 2,
    hint: "Compare directions from \\(\\mathbf{F}_B=q\\,\\mathbf{v}\\times\\mathbf{B}\\). For speed changes, remember a magnetic force does no work.",
    explanation: `<p>The magnetic force is perpendicular to the velocity and therefore does no work, so the speed of any charged particle in a uniform \\(\\mathbf{B}\\) field stays constant—statement I is false. Reversing the sign of charge reverses the direction of the magnetic force, so the proton bends opposite to the electron—statement II is true. The radius of curvature is \\(r=\\dfrac{mv}{|q|B}\\). With the same \\(v\\) and \\(|q|\\) but a much larger mass, the proton has a much <em>larger</em> radius and thus bends <em>less</em> than the electron—statement III is false. Therefore, “II only.”</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/7dRx43C9/Screen-Shot-2025-08-21-at-6-11-05-PM.png" width="400"><br>An electron is traveling with speed \\(v\\) when it enters a uniform magnetic field that is directed into the page, as shown above. Five paths in the magnetic field are labeled A, B, C, D, and E.</p><p>Which labeled path best shows the path the electron will follow as it travels through the magnetic field?</p>`,
    choices: [
      `Path A`,
      `Path B`,
      `Path C`,
      `Path D`
    ],
    correctAnswer: 3,
    hint: "Right-hand rule for \\(\\mathbf{v}\\times\\mathbf{B}\\) gives the direction for a positive charge; flip it for an electron.",
    explanation: `<p>With \\(\\mathbf{B}\\) into the page and \\(\\mathbf{v}\\) to the right, \\(\\mathbf{v}\\times\\mathbf{B}\\) is upward for a positive charge, so for a negative charge (electron) the force is downward. The motion is circular with initial curvature downward, corresponding to Path D.</p>`
  },
  {
    question: `<p>img src="https://i.ibb.co/7dRx43C9/Screen-Shot-2025-08-21-at-6-11-05-PM.png" width="400"><br>An electron is traveling with speed \\(v\\) when it enters a uniform magnetic field that is directed into the page, as shown above. Five paths in the magnetic field are labeled A, B, C, D, and E.</p><p>The electron is replaced with a proton that is traveling at the same speed \\(v\\) in the same direction as it enters the magnetic field. Which of the following best describes the motion of the proton as it passes through the magnetic field?<br><br>I. The speed of the proton changes less than the speed of the electron did.<br>II. The proton is deflected in the opposite direction.<br>III. The proton is deflected more than the electron.</p>`,
    choices: [
      `I only`,
      `II only`,
      `II and III only`,
      `I, II and III`
    ],
    correctAnswer: 1,
    hint: "Magnetic forces change direction of motion but not speed; compare radii \\(r=\\dfrac{mv}{|q|B}\\) for electron vs. proton.",
    explanation: `<p>The speed of either particle does not change in a uniform magnetic field, so statement I is false. The proton’s positive charge reverses the direction of deflection relative to the electron, so statement II is true. Because \\(m_p\\gg m_e\\) with \\(v\\) and \\(|q|\\) the same, the proton’s radius is much larger and it bends less (not more), so III is false. Hence the correct choice is “II only.”</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/DDDgfxbZ/Screen-Shot-2025-08-21-at-6-11-34-PM.png" width="400"><br>A positively charged particle moves in the positive \\(x\\)-direction in a uniform magnetic field directed in the positive \\(y\\)-direction. The net force on the particle could be zero if there is also an electric field present in which direction?</p>`,
    choices: [
      `positive \\(z\\)-direction`,
      `negative \\(z\\)-direction`,
      `positive \\(x\\)-direction`,
      `negative \\(y\\)-direction`
    ],
    correctAnswer: 1,
    hint: "Set \\(q\\big(\\mathbf{E}+\\mathbf{v}\\times\\mathbf{B}\\big)=\\mathbf{0}\\Rightarrow \\mathbf{E}= -\\,\\mathbf{v}\\times\\mathbf{B}\\). Use \\(\\hat{\\mathbf{i}}\\times\\hat{\\mathbf{j}}=\\hat{\\mathbf{k}}\\).",
    explanation: `<p>With \\(\\mathbf{v}=v\\,\\hat{\\mathbf{i}}\\) and \\(\\mathbf{B}=B\\,\\hat{\\mathbf{j}}\\), the magnetic force direction is \\(\\mathbf{v}\\times\\mathbf{B}=vB\\,\\hat{\\mathbf{k}}\\) (positive \\(z\\)). For the net force to vanish, the electric field must supply an equal and opposite force, so \\(\\mathbf{E}=-vB\\,\\hat{\\mathbf{k}}\\): negative \\(z\\)-direction.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/yKGxdMq/Screen-Shot-2025-08-21-at-6-12-40-PM.png" width="400"><br>An ideal solenoid with \\(N\\) total turns carries current \\(I\\) through the helical windings. Ampère’s law is applied using a rectangular path \\(abed\\) that runs a length \\(x\\) inside the solenoid and returns outside where the field is negligible. The vertical segments have height \\(y\\). Which equation correctly results from the Ampère loop integral in this situation?</p>`,
    choices: [
      `\\(B(2x+2y)=\\mu_0 N I\\)`,
      `\\(B(2x)=\\mu_0 N I\\)`,
      `\\(B(x+2y)=\\mu_0 N I\\)`,
      `\\(B(x)=\\mu_0 N I\\)`
    ],
    correctAnswer: 3,
    hint: "Only the inside horizontal segment contributes appreciably; the outside segment’s field is negligible and the vertical sides are perpendicular to \\(\\mathbf{B}\\).",
    explanation: `<p>For the rectangular loop, \\(\\oint \\mathbf{B}\\cdot d\\mathbf{l} \\approx B\\,x\\) because only the interior horizontal segment is parallel to \\(\\mathbf{B}\\). The enclosed current is \\(NI\\) (\\(N\\) turns each carrying \\(I\\)). Ampère’s law gives \\(B(x)=\\mu_0 N I\\).</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/s93Fbhn1/Screen-Shot-2025-08-21-at-6-12-54-PM.png" width="400"><br>Wire is wound around an insulated circular donut (a toroidal core), as shown above. A current \\(I\\) flows in the wire in the direction indicated by the arrows. The inner, average, and outer radii of the donut are \\(r_1\\), \\(r_2\\), and \\(r_3\\), respectively. What is the magnitude and direction of the magnetic field at point \\(P\\), the geometric center of the donut?</p>`,
    choices: [
      `zero`,
      `\\(\\dfrac{\\mu_0 I}{2\\pi r_1}\\), tangential`,
      `\\(\\dfrac{\\mu_0 I}{2\\pi r_2}\\), tangential`,
      `\\(\\dfrac{\\mu_0 I}{2\\pi r_3}\\), tangential`
    ],
    correctAnswer: 0,
    hint: "Treat the device as a toroid: strong field is confined to the material’s annulus; symmetry and Ampère’s law determine where the field is nonzero.",
    explanation: `<p>In an ideal toroid the magnetic field is essentially confined to the circular path inside the windings and is negligible outside. The geometric center \\(P\\) lies inside the hole where no current is enclosed by a circular Ampèrian path centered at \\(P\\), so \\(\\oint \\mathbf{B}\\cdot d\\mathbf{l}=\\mu_0 I_{\\text{enc}}=0\\). Therefore the magnetic field at \\(P\\) is zero.</p>`
  },
{
    question: `<p><img src="https://i.ibb.co/vr8tpvX/Screen-Shot-2025-08-21-at-6-12-17-PM.png" width="400"><br>Two wires perpendicular to the x-axis have currents \\(I\\) directed out of the page, as shown above. Each wire is a distance \\(d\\) from the y-axis. Point \\(P\\) lies on the y-axis at the coordinate \\((0,a)\\), and point \\(R\\) lies on the x-axis at the coordinate \\((-d/2, 0)\\).</p><p>Which of the following expressions represents the magnitude of the magnetic field at point \\(R\\)?</p>`,
    choices: [
      `Zero`,
      `\\(\\dfrac{\\mu_0 I}{2\\pi d}\\)`,
      `\\(\\dfrac{4\\mu_0 I}{3\\pi d}\\)`,
      `\\(\\dfrac{2\\mu_0 I}{3\\pi d}\\)`
    ],
    correctAnswer: 3,
    hint: "Superpose the fields from each long straight wire: \\(B=\\mu_0 I/(2\\pi r)\\). Pay attention to the opposite directions of the fields at \\(R\\) from the left and right wires.",
    explanation: `<p>The left wire is at \\(x=-d\\); point \\(R\\) is at \\(x=-d/2\\). Thus \\(r_L=d/2\\) and \\(B_L=\\mu_0 I/(2\\pi (d/2))=\\mu_0 I/(\\pi d)\\). The right wire is at \\(x=+d\\); its distance to \\(R\\) is \\(r_R=3d/2\\), so \\(B_R=\\mu_0 I/(2\\pi (3d/2))=\\mu_0 I/(3\\pi d)\\). For currents out of the page, the magnetic field circles counterclockwise; at \\(R\\) the left wire’s field points \\(+y\\) and the right wire’s field points \\(-y\\), so the net magnitude is the difference: \\[B= B_L - B_R = \\frac{\\mu_0 I}{\\pi d}-\\frac{\\mu_0 I}{3\\pi d}=\\frac{2\\mu_0 I}{3\\pi d}.\\] Therefore the correct expression is \\(\\dfrac{2\\mu_0 I}{3\\pi d}\\).</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/rKm6YWzC/Screen-Shot-2025-08-21-at-6-11-51-PM.png" width="400"><br>Two small spheres have equal and opposite charges and are travelling parallel to each other with speed \\(v\\) to the right, as shown above. What is the direction of the magnetic field midway between the spheres at the instant shown?</p>`,
    choices: [
      `Out of the page`,
      `Into the page`,
      `Toward the bottom of the page`,
      `Toward the top of the page`
    ],
    correctAnswer: 1,
    hint: "Treat each moving charge like a tiny current element: for a positive charge moving right, above it the field is out of the page and below it into the page; reverse the current direction for a negative charge.",
    explanation: `<p>At the midpoint, we are below the upper (positive) charge and above the lower (negative) charge. For the upper positive charge moving to the right, the right-hand rule gives magnetic field into the page at a point below it. The lower charge is negative but moving right; that is equivalent to a current to the left, which also produces a magnetic field into the page at a point above it. The two contributions add and point into the page, so the net field is <em>into the page</em>.</p>`
  },
{
    question: `<p>An electron of mass \\(m_e\\) and charge magnitude \\(e\\) enters a region of uniform magnetic field of magnitude \\(B=0.20\\,\\text{T}\\). Its initial velocity has magnitude \\(v=3.0\\times10^6\\,\\text{m/s}\\) and makes a \\(30^{\\circ}\\) angle with the magnetic field direction (so it has both parallel and perpendicular components). Neglect all electric fields and radiation losses. After entry, the electron executes a helix. What is the <em>pitch</em> of the helix (the distance advanced along the field in one complete turn)? Use \\(m_e=9.11\\times10^{-31}\\,\\text{kg}\\) and \\(e=1.60\\times10^{-19}\\,\\text{C}\\).</p>`,
    choices: [
      `\\(4.6\\times10^{-4}\\,\\text{m}\\) (about \\(0.46\\,\\text{mm}\\))`,
      `\\(9.2\\times10^{-4}\\,\\text{m}\\) (about \\(0.92\\,\\text{mm}\\))`,
      `\\(2.7\\times10^{-4}\\,\\text{m}\\) (about \\(0.27\\,\\text{mm}\\))`,
      `\\(4.6\\times10^{-3}\\,\\text{m}\\) (about \\(4.6\\,\\text{mm}\\))`
    ],
    correctAnswer: 0,
    hint: "The pitch equals the component of speed parallel to \\(\\mathbf{B}\\) times the cyclotron period: \\(p=v_{\\parallel}\\,T\\) with \\(T=2\\pi m/(|q|B)\\).",
    explanation: `<p>The cyclotron period is \\(T = 2\\pi m_e/(eB) = 2\\pi(9.11\\times10^{-31})/(1.60\\times10^{-19}\\cdot 0.20) \\approx 1.79\\times10^{-10}\\,\\text{s}\\). The parallel speed is \\(v_{\\parallel}=v\\cos30^{\\circ}=3.0\\times10^6\\cdot0.866\\approx2.60\\times10^6\\,\\text{m/s}\\). Thus the pitch is \\(p=v_{\\parallel}T\\approx(2.60\\times10^6)(1.79\\times10^{-10})\\approx4.6\\times10^{-4}\\,\\text{m}\\), i.e. about \\(0.46\\,\\text{mm}\\).</p>`
  },
  {
    question: `<p>In the situation of the previous problem, what is the radius of the electron’s circular motion about the field lines (i.e., the Larmor radius)?</p>`,
    choices: [
      `\\(4.3\\times10^{-5}\\,\\text{m}\\) (about \\(43\\,\\mu\\text{m}\\))`,
      `\\(8.6\\times10^{-5}\\,\\text{m}\\) (about \\(86\\,\\mu\\text{m}\\))`,
      `\\(2.7\\times10^{-5}\\,\\text{m}\\) (about \\(27\\,\\mu\\text{m}\\))`,
      `\\(4.3\\times10^{-3}\\,\\text{m}\\) (about \\(4.3\\,\\text{mm}\\))`
    ],
    correctAnswer: 0,
    hint: "Use \\(r=\\dfrac{mv_{\\perp}}{|q|B}\\) with \\(v_{\\perp}=v\\sin30^{\\circ}\\).",
    explanation: `<p>The perpendicular speed is \\(v_{\\perp}=v\\sin30^{\\circ}=1.5\\times10^6\\,\\text{m/s}\\). Then \\(r=(9.11\\times10^{-31}\\,\\text{kg})(1.5\\times10^6\\,\\text{m/s})/(1.60\\times10^{-19}\\,\\text{C}\\cdot0.20\\,\\text{T})\\approx4.3\\times10^{-5}\\,\\text{m}\\), which is about \\(43\\,\\mu\\text{m}\\).</p>`
  },
  {
    question: `<p>Two very long, straight, parallel wires are separated by \\(8.0\\,\\text{cm}\\). One carries \\(10\\,\\text{A}\\) out of the page and the other carries \\(15\\,\\text{A}\\) into the page (so the currents are in opposite directions). What is the magnitude of the magnetic field at the point exactly midway between them?</p>`,
    choices: [
      `\\(1.25\\times10^{-4}\\,\\text{T}\\)`,
      `\\(2.5\\times10^{-5}\\,\\text{T}\\)`,
      `\\(2.5\\times10^{-4}\\,\\text{T}\\)`,
      `zero`
    ],
    correctAnswer: 0,
    hint: "For a long wire: \\(B=\\mu_0 I/(2\\pi r)\\). At the midpoint the contributions from the two wires are in the <em>same</em> direction for opposite currents.",
    explanation: `<p>Midpoint distance to each wire is \\(r=0.04\\,\\text{m}\\). Fields: \\(B_1=(\\mu_0/2\\pi)(10/0.04)=5.0\\times10^{-5}\\,\\text{T}\\) and \\(B_2=(\\mu_0/2\\pi)(15/0.04)=7.5\\times10^{-5}\\,\\text{T}\\). They add, giving \\(B=1.25\\times10^{-4}\\,\\text{T}\\).</p>`
  },
  {
    question: `<p>The two wires of the previous problem remain \\(8.0\\,\\text{cm}\\) apart with currents \\(10\\,\\text{A}\\) and \\(15\\,\\text{A}\\) in opposite directions. What is the force per unit length between them, and is it attractive or repulsive?</p>`,
    choices: [
      `\\(3.75\\times10^{-4}\\,\\text{N/m}\\), repulsive`,
      `\\(3.75\\times10^{-4}\\,\\text{N/m}\\), attractive`,
      `\\(7.50\\times10^{-4}\\,\\text{N/m}\\), attractive`,
      `\\(7.50\\times10^{-4}\\,\\text{N/m}\\), repulsive`
    ],
    correctAnswer: 0,
    hint: "Use \\(F/L=\\dfrac{\\mu_0 I_1 I_2}{2\\pi d}\\). Opposite directions \\(\\Rightarrow\\) repulsion.",
    explanation: `<p>\\(F/L=(\\mu_0/2\\pi)(10\\cdot15/0.08)=2.0\\times10^{-7}\\cdot1875=3.75\\times10^{-4}\\,\\text{N/m}\\). Opposite currents repel, so the force is repulsive.</p>`
  },
  {
    question: `<p>A straight wire segment of length \\(L=0.40\\,\\text{m}\\) carries current \\(I=5.0\\,\\text{A}\\). It lies in a uniform magnetic field of magnitude \\(B=0.30\\,\\text{T}\\) such that the angle between the segment and the field is \\(60^{\\circ}\\). What is the magnitude of the magnetic force on the segment?</p>`,
    choices: [
      `\\(0.26\\,\\text{N}\\)`,
      `\\(0.52\\,\\text{N}\\)`,
      `\\(0.60\\,\\text{N}\\)`,
      `\\(0.87\\,\\text{N}\\)`
    ],
    correctAnswer: 1,
    hint: "Apply \\(F=ILB\\sin\\theta\\).",
    explanation: `<p>\\(F=ILB\\sin\\theta=5.0\\times0.40\\times0.30\\times\\sin60^{\\circ}=0.60\\times0.866\\approx0.52\\,\\text{N}\\).</p>`
  },

  {
    question: `<p>A single rectangular current loop of sides \\(0.10\\,\\text{m}\\) by \\(0.20\\,\\text{m}\\) carries \\(I=2.0\\,\\text{A}\\) in a uniform magnetic field of magnitude \\(B=0.50\\,\\text{T}\\). The magnetic field is parallel to the plane of the loop. What is the magnitude of the magnetic torque on the loop immediately after it is placed in the field?</p>`,
    choices: [
      `\\(0.010\\,\\text{N\\,m}\\)`,
      `\\(0.015\\,\\text{N\\,m}\\)`,
      `\\(0.020\\,\\text{N\\,m}\\)`,
      `\\(0.025\\,\\text{N\\,m}\\)`
    ],
    correctAnswer: 2,
    hint: "Torque on a loop: \\(\\tau=IAB\\sin\\phi\\), where \\(\\phi\\) is the angle between the loop’s normal and \\(\\mathbf{B}\\).",
    explanation: `<p>The loop area is \\(A=0.10\\times0.20=0.020\\,\\text{m}^2\\). If \\(\\mathbf{B}\\) is parallel to the loop, the loop’s normal is perpendicular to \\(\\mathbf{B}\\), so \\(\\sin\\phi=1\\). Hence \\(\\tau=IAB=2.0\\times0.020\\times0.50=0.020\\,\\text{N\\,m}\\).</p>`
  },

  {
    question: `<p>A charged particle moves through a region where the magnetic field is uniform and there is no electric field. The particle’s path curves, but the field never does any work on the particle. Which statement is correct about the particle’s speed and kinetic energy in this region?</p>`,
    choices: [
      `The speed stays constant because \\(\\mathbf{F}_B\\perp\\mathbf{v}\\), so the kinetic energy is constant.`,
      `The speed decreases steadily because magnetic forces always remove energy from moving charges.`,
      `The speed increases because the magnetic force is in the same direction as the velocity on average.`,
      `The speed fluctuates up and down once per cyclotron period even though energy is conserved.`
    ],
    correctAnswer: 0,
    hint: "Recall \\(\\mathbf{F}_B = q\\,\\mathbf{v}\\times\\mathbf{B}\\) is always perpendicular to \\(\\mathbf{v}\\).",
    explanation: `<p>The magnetic force is perpendicular to \\(\\mathbf{v}\\), so it does no work (no change in kinetic energy). The speed remains constant, while the direction changes, giving circular or helical motion at constant \\(|\\mathbf{v}|\\).</p>`
  },

  {
    question: `<p>A singly charged ion moves perpendicular to a uniform magnetic field with speed \\(v\\) and follows a circular path of radius \\(r\\). If both the magnetic field magnitude and the ion’s speed are doubled simultaneously, what happens to the radius of the circular path?</p>`,
    choices: [
      `It stays the same.`,
      `It doubles.`,
      `It halves.`,
      `It quadruples.`
    ],
    correctAnswer: 0,
    hint: "Use \\(r=\\dfrac{mv}{|q|B}\\). Consider how \\(v\\) and \\(B\\) scale together.",
    explanation: `<p>Because \\(r\\propto v/B\\), doubling \\(v\\) and \\(B\\) by the same factor leaves the ratio unchanged. Thus \\(r\\) is unchanged.</p>`
  },

  {
    question: `<p>The magnetic field magnitude produced by a very long straight wire at a distance \\(r\\) is \\(B=\\mu_0 I/(2\\pi r)\\). If the current is tripled while the observation point is moved to twice the original distance from the wire, by what factor does the field change compared to its original value?</p>`,
    choices: [
      `It becomes \\(\\tfrac{3}{2}\\) times as large.`,
      `It becomes \\(\\tfrac{2}{3}\\) as large.`,
      `It becomes \\(\\tfrac{3}{4}\\) as large.`,
      `It becomes \\(\\tfrac{4}{3}\\) times as large.`
    ],
    correctAnswer: 0,
    hint: "Form the ratio \\(B'/B = (3I/2r)/(I/r)\\).",
    explanation: `<p>\\(B'/B = (3I/2r)/(I/r)=3/2\\). The field increases by a factor of \\(\\tfrac{3}{2}\\).</p>`
  },

  {
    question: `<p>A very long solid cylindrical wire of radius \\(a=2.0\\,\\text{mm}\\) carries a steady current \\(I=10\\,\\text{A}\\) uniformly distributed across its cross-section. Using Ampère’s law, what is the magnetic field magnitude at a point inside the wire at radius \\(r=1.0\\,\\text{mm}\\)?</p>`,
    choices: [
      `\\(0.25\\,\\text{mT}\\)`,
      `\\(0.40\\,\\text{mT}\\)`,
      `\\(0.50\\,\\text{mT}\\)`,
      `\\(0.80\\,\\text{mT}\\)`
    ],
    correctAnswer: 2,
    hint: "Inside a uniformly conducting wire: \\(B(r)=\\dfrac{\\mu_0 I}{2\\pi a^2}\\,r\\).",
    explanation: `<p>\\(B(r)=(\\mu_0/2\\pi)\\,I\\,r/a^2 = (2.0\\times10^{-7})\\cdot 10\\cdot(1.0\\times10^{-3})/(4.0\\times10^{-6})=5.0\\times10^{-4}\\,\\text{T}=0.50\\,\\text{mT}\\).</p>`
  },

  {
    question: `<p>For the same wire in the previous problem, what is the magnetic field magnitude at \\(r=5.0\\,\\text{mm}\\) outside the wire?</p>`,
    choices: [
      `\\(0.20\\,\\text{mT}\\)`,
      `\\(0.40\\,\\text{mT}\\)`,
      `\\(0.50\\,\\text{mT}\\)`,
      `\\(1.0\\,\\text{mT}\\)`
    ],
    correctAnswer: 1,
    hint: "Outside: \\(B=\\mu_0 I/(2\\pi r)\\).",
    explanation: `<p>\\(B=(\\mu_0/2\\pi)\\,I/r=(2.0\\times10^{-7})\\cdot 10/0.005=4.0\\times10^{-4}\\,\\text{T}=0.40\\,\\text{mT}\\).</p>`
  },

  {
    question: `<p>A current \\(I=3.0\\,\\text{A}\\) flows along a circular arc of radius \\(R=0.10\\,\\text{m}\\) that subtends an angle of \\(120^{\\circ}\\) at its center. What is the magnetic field magnitude at the center of curvature due to the arc alone?</p>`,
    choices: [
      `\\(6.3\\,\\mu\\text{T}\\)`,
      `\\(3.1\\,\\mu\\text{T}\\)`,
      `\\(12.6\\,\\mu\\text{T}\\)`,
      `\\(0.63\\,\\mu\\text{T}\\)`
    ],
    correctAnswer: 0,
    hint: "For an arc: \\(B=\\dfrac{\\mu_0 I\\,\\phi}{4\\pi R}\\) with \\(\\phi\\) in radians.",
    explanation: `<p>\\(\\phi=120^{\\circ}=2\\pi/3\\). Thus \\(B=(\\mu_0 I\\,\\phi)/(4\\pi R)=(4\\pi\\times10^{-7}\\cdot3.0\\cdot2\\pi/3)/(4\\pi\\cdot0.10)\\approx6.3\\times10^{-6}\\,\\text{T}=6.3\\,\\mu\\text{T}\\).</p>`
  },
  {
    question: `<p>A single circular loop of radius \\(R=0.050\\,\\text{m}\\) carries \\(I=4.0\\,\\text{A}\\). Using the Biot–Savart result for the axis of a loop, what is the magnetic field magnitude at a point on the axis a distance \\(x=0.10\\,\\text{m}\\) from the center?</p>`,
    choices: [
      `\\(2.2\\,\\mu\\text{T}\\)`,
`\\(4.5\\,\\mu\\text{T}\\)`,
      `\\(9.0\\,\\mu\\text{T}\\)`,
      `\\(0.45\\,\\mu\\text{T}\\)`
    ],
    correctAnswer: 1,
    hint: "Use \\(B=\\dfrac{\\mu_0 I R^2}{2\\,(R^2+x^2)^{3/2}}\\).",
    explanation: `<p>\\(R^2+x^2=0.0025+0.0100=0.0125\\). Then \\((R^2+x^2)^{3/2}\\approx0.00140\\). Hence \\(B=(4\\pi\\times10^{-7}\\cdot4.0\\cdot0.0025)/(2\\cdot0.00140)\\approx4.5\\times10^{-6}\\,\\text{T}=4.5\\,\\mu\\text{T}\\).</p>`
  },
  {
    question: `<p>A long straight wire (current \\(I_1=10\\,\\text{A}\\)) runs parallel to one side of a rectangular loop of side length \\(a=0.10\\,\\text{m}\\). The near side of the loop is at distance \\(s=0.050\\,\\text{m}\\) from the wire. The loop carries current \\(I_2=5.0\\,\\text{A}\\) in the <em>same</em> direction as the nearby wire along that near side. Neglect edge effects on the short sides. What is the magnitude and direction of the net magnetic force on the loop?</p>`,
    choices: [
      `\\(1.33\\times10^{-5}\\,\\text{N}\\) away from the long wire`,
      `\\(2.67\\times10^{-5}\\,\\text{N}\\) toward the long wire`,
      `\\(2.67\\times10^{-5}\\,\\text{N}\\) away from the long wire`,
 `\\(1.33\\times10^{-5}\\,\\text{N}\\) toward the long wire`
    ],
    correctAnswer: 3,
    hint: "Forces on the two long sides have different magnitudes because \\(B\\propto1/r\\). Use \\(F=I_2 L B\\) with \\(B=\\mu_0 I_1/(2\\pi r)\\) and subtract.",
    explanation: `<p>Net force \\(F=\\dfrac{\\mu_0 I_1 I_2 a}{2\\pi}\\Big(\\dfrac{1}{s}-\\dfrac{1}{s+a}\\Big)\\). Numeric: coefficient \\((\\mu_0/2\\pi)I_1 I_2 a=2\\times10^{-7}\\cdot10\\cdot5\\cdot0.10=1.0\\times10^{-6}\\). Bracket: \\(1/0.050-1/0.150=20-6.666\\approx13.333\\). Hence \\(F\\approx1.33\\times10^{-5}\\,\\text{N}\\). Same current directions \\(\\Rightarrow\\) attraction, so the loop is pulled toward the wire.</p>`
  },
  {
    question: `<p>A toroid has mean radius \\(r\\), \\(N\\) tightly wound turns, and carries current \\(I\\). The magnetic field inside is \\(B=\\mu_0 N I/(2\\pi r)\\). If the current is reduced to \\(0.75\\,I\\) but you want to keep the magnetic field the same without changing \\(r\\), by what factor must \\(N\\) be multiplied?</p>`,
    choices: [
      `\\(\\tfrac{3}{4}\\)`,
      `\\(\\tfrac{1}{2}\\)`,
    `\\(\\tfrac{4}{3}\\)`,
      `\\(2\\)`
    ],
    correctAnswer: 2,
    hint: "Hold \\(B\\) fixed: \\(NI\\) must be unchanged.",
    explanation: `<p>Because \\(B\\propto NI\\), replacing \\(I\\) by \\(0.75I\\) requires \\(N\\to N'\\) with \\(N'I=N(1)I=(N)(0.75I)\\cdot(4/3)\\). Thus multiply \\(N\\) by \\(4/3\\).</p>`
  },
  {
    question: `<p>A long solenoid has \\(N=1000\\) turns evenly distributed over length \\(\\ell=0.50\\,\\text{m}\\) and carries current \\(I=0.20\\,\\text{A}\\). Assuming it is sufficiently long, what is the magnetic field magnitude deep inside the solenoid?</p>`,
    choices: [
      `\\(1.6\\times10^{-4}\\,\\text{T}\\)`,
      `\\(3.2\\times10^{-4}\\,\\text{T}\\)`,
      `\\(5.0\\times10^{-4}\\,\\text{T}\\)`,
      `\\(8.0\\times10^{-4}\\,\\text{T}\\)`
    ],
    correctAnswer: 2,
    hint: "Use \\(B=\\mu_0 n I\\) with turn density \\(n=N/\\ell\\).",
    explanation: `<p>\\(n=1000/0.50=2000\\,\\text{m}^{-1}\\). Then \\(B=\\mu_0 n I=(4\\pi\\times10^{-7})(2000)(0.20)\\approx5.0\\times10^{-4}\\,\\text{T}\\).</p>`
  },
  {
    question: `<p>Two long parallel wires carry currents \\(I_1=12\\,\\text{A}\\) and \\(I_2=3.0\\,\\text{A}\\) in the same direction and are separated by \\(d=0.12\\,\\text{m}\\). Along the line joining them, at what distance from the \\(12\\,\\text{A}\\) wire (measured toward the \\(3.0\\,\\text{A}\\) wire) is the net magnetic field zero?</p>`,
    choices: [
      `\\(9.6\\,\\text{cm}\\)`,
      `\\(8.0\\,\\text{cm}\\)`,
      `\\(6.0\\,\\text{cm}\\)`,
      `\\(3.0\\,\\text{cm}\\)`
    ],
    correctAnswer: 0,
    hint: "Between the wires, the fields oppose. Set \\(\\mu_0 I_1/(2\\pi x)=\\mu_0 I_2/[2\\pi(d-x)]\\).",
    explanation: `<p>Equality gives \\(I_1(d-x)=I_2 x\\Rightarrow x=\\dfrac{I_1 d}{I_1+I_2}=\\dfrac{12\\cdot0.12}{12+3}=0.096\\,\\text{m}=9.6\\,\\text{cm}\\).</p>`
  },

  {
    question: `<p>A doubly ionized helium nucleus (charge \\(+2e\\), mass \\(6.6\\times10^{-27}\\,\\text{kg}\\)) moves perpendicularly into a uniform magnetic field of \\(B=0.80\\,\\text{T}\\) with speed \\(v=3.0\\times10^5\\,\\text{m/s}\\). What is the magnitude of its instantaneous centripetal acceleration?</p>`,
    choices: [
      `\\(1.2\\times10^{13}\\,\\text{m/s}^2\\)`,
      `\\(1.2\\times10^{12}\\,\\text{m/s}^2\\)`,
      `\\(1.2\\times10^{14}\\,\\text{m/s}^2\\)`,
      `\\(1.2\\times10^{11}\\,\\text{m/s}^2\\)`
    ],
    correctAnswer: 0,
    hint: "Use \\(a=v^2/r\\) with \\(r=\\dfrac{mv}{|q|B}\\) or directly \\(a=\\dfrac{|q|vB}{m}\\).",
    explanation: `<p>\\(a=|q|vB/m=(2e)(3.0\\times10^5)(0.80)/(6.6\\times10^{-27})\\approx(3.2\\times10^{-19}\\cdot2.4\\times10^5)/(6.6\\times10^{-27})\\approx7.7\\times10^{-14}/6.6\\times10^{-27}\\approx1.2\\times10^{13}\\,\\text{m/s}^2\\).</p>`
  },

  {
    question: `<p>A nonrelativistic charged particle moves in a region of uniform \\(\\mathbf{B}\\) with no \\(\\mathbf{E}\\). After several cyclotron periods, the particle exits the region. Which statement about the work done by the magnetic field and the particle’s kinetic energy is correct?</p>`,
    choices: [
      `The magnetic field does positive work and the kinetic energy increases.`,
 `The magnetic field does zero work and the kinetic energy is unchanged.`,
      `The magnetic field does negative work and the kinetic energy decreases.`,
      `The work is zero only if the particle’s charge is negative; otherwise it is positive.`
    ],
    correctAnswer: 1,
    hint: "Remember \\(\\mathbf{F}_B\\perp\\mathbf{v}\\) always.",
    explanation: `<p>Because \\(\\mathbf{F}_B=q\\,\\mathbf{v}\\times\\mathbf{B}\\) is perpendicular to \\(\\mathbf{v}\\), the field does no work. Thus the particle’s kinetic energy is the same upon exit as upon entry (ignoring nonideal effects).</p>`
  },

  {
    question: `<p>A thin wire forms a semicircle of radius \\(R=0.20\\,\\text{m}\\) carrying current \\(I=5.0\\,\\text{A}\\). What is the magnetic field magnitude at the center of curvature due solely to the semicircular portion?</p>`,
    choices: [
      `\\(7.9\\,\\mu\\text{T}\\)`,
      `\\(15.7\\,\\mu\\text{T}\\)`,
      `\\(3.9\\,\\mu\\text{T}\\)`,
      `\\(0.79\\,\\mu\\text{T}\\)`
    ],
    correctAnswer: 0,
    hint: "A semicircle (\\(\\phi=\\pi\\)) gives \\(B=\\mu_0 I/(4R)\\).",
    explanation: `<p>\\(B=\\mu_0 I/(4R)=(4\\pi\\times10^{-7}\\cdot5.0)/(4\\cdot0.20)\\approx7.9\\times10^{-6}\\,\\text{T}=7.9\\,\\mu\\text{T}\\).</p>`
  },

  {
    question: `<p>A straight wire of length \\(L=0.40\\,\\text{m}\\) carries current \\(I=10\\,\\text{A}\\). Find the magnetic field magnitude at a point on the perpendicular bisector a distance \\(a=0.10\\,\\text{m}\\) from the wire’s midpoint. (Use the finite-wire result.)</p>`,
    choices: [
      `\\(9.0\\,\\mu\\text{T}\\)`,
      `\\(36\\,\\mu\\text{T}\\)`,
      `\\(4.5\\,\\mu\\text{T}\\)`,
 `\\(18\\,\\mu\\text{T}\\)`
    ],
    correctAnswer: 3,
    hint: "Use \\(B=\\dfrac{\\mu_0 I}{4\\pi a}(\\sin\\theta_1+\\sin\\theta_2)=\\dfrac{\\mu_0 I}{2\\pi a}\\sin\\theta\\) by symmetry with \\(\\tan\\theta=(L/2)/a\\).",
    explanation: `<p>\\(\\tan\\theta=0.20/0.10=2\\Rightarrow\\sin\\theta\\approx0.894\\). Then \\(B=(\\mu_0/2\\pi)(I/a)\\sin\\theta=2.0\\times10^{-7}\\cdot(10/0.10)\\cdot0.894\\approx1.79\\times10^{-5}\\,\\text{T}=18\\,\\mu\\text{T}\\).</p>`
  },

  {
    question: `<p>A straight wire segment of length \\(L=0.30\\,\\text{m}\\) carrying \\(I_2=5.0\\,\\text{A}\\) is placed parallel to a long straight wire carrying \\(I_1=20\\,\\text{A}\\). The separation between wires is \\(d=0.050\\,\\text{m}\\). What is the magnitude of the magnetic force on the finite segment? State just the magnitude (assume currents in the same direction).</p>`,
    choices: [
      `\\(2.4\\times10^{-4}\\,\\text{N}\\)`,
      `\\(6.0\\times10^{-5}\\,\\text{N}\\)`,
      `\\(3.0\\times10^{-5}\\,\\text{N}\\)`,
 `\\(1.2\\times10^{-4}\\,\\text{N}\\)`
    ],
    correctAnswer: 3,
    hint: "Use \\(F=I_2 L B\\) with \\(B=\\mu_0 I_1/(2\\pi d)\\).",
    explanation: `<p>\\(B=(\\mu_0/2\\pi)(I_1/d)=2.0\\times10^{-7}\\cdot(20/0.050)=8.0\\times10^{-5}\\,\\text{T}\\). Then \\(F=I_2 L B=5.0\\cdot0.30\\cdot8.0\\times10^{-5}=1.2\\times10^{-4}\\,\\text{N}\\).</p>`
  },

  {
    question: `<p>A coaxial cable carries current \\(+I=3.0\\,\\text{A}\\) along its inner conductor and \\(-I\\) along its outer conductor. In the region between the conductors (radial distance \\(r\\) such that \\(a<r<b\\)), the magnetic field has the same form as for a single long wire. If \\(a=2.0\\,\\text{mm}\\), \\(b=6.0\\,\\text{mm}\\), what is \\(B\\) at \\(r=4.0\\,\\text{mm}\\)?</p>`,
    choices: [
      `\\(1.5\\times10^{-4}\\,\\text{T}\\)`,
      `\\(7.5\\times10^{-5}\\,\\text{T}\\)`,
      `\\(3.0\\times10^{-4}\\,\\text{T}\\)`,
      `\\(3.0\\times10^{-5}\\,\\text{T}\\)`
    ],
    correctAnswer: 0,
    hint: "Between conductors: \\(B=\\mu_0 I/(2\\pi r)\\).",
    explanation: `<p>\\(B=(\\mu_0/2\\pi)(I/r)=2.0\\times10^{-7}\\cdot(3.0/0.004)=1.5\\times10^{-4}\\,\\text{T}\\).</p>`
  },
  {
    question: `<p>A charged particle enters a region of uniform magnetic field with nonzero speed. Under which condition will the magnetic force on the particle be identically zero for the entire time it is in the region?</p>`,
    choices: [
      `Its velocity is exactly parallel (or antiparallel) to the magnetic field vector.`,
      `Its velocity is exactly perpendicular to the magnetic field vector.`,
      `Its velocity makes a \\(45^{\\circ}\\) angle with the magnetic field vector.`,
      `No nontrivial orientation can make the magnetic force zero while the speed is nonzero.`
    ],
    correctAnswer: 0,
    hint: "Remember \\(\\mathbf{F}_B=q\\,\\mathbf{v}\\times\\mathbf{B}\\).",
    explanation: `<p>The cross product vanishes if \\(\\mathbf{v}\\) is parallel or antiparallel to \\(\\mathbf{B}\\), so the magnetic force is zero in that case despite nonzero speed.</p>`
  },
  {
    question: `<p>What current must a very long straight wire carry to produce, at a distance of \\(2.0\\,\\text{cm}\\), a magnetic field equal in magnitude to the Earth’s field (take \\(B_E\\approx5.0\\times10^{-5}\\,\\text{T}\\))?</p>`,
    choices: [
      `\\(0.50\\,\\text{A}\\)`,
      `\\(50\\,\\text{A}\\)`,
 `\\(5.0\\,\\text{A}\\)`,
      `\\(0.050\\,\\text{A}\\)`
    ],
    correctAnswer: 2,
    hint: "Invert \\(B=\\mu_0 I/(2\\pi r)\\) to get \\(I=2\\pi r B/\\mu_0\\).",
    explanation: `<p>\\(I=2\\pi(0.020)(5.0\\times10^{-5})/(4\\pi\\times10^{-7})\\approx(0.04\\cdot5.0\\times10^{-5})/(2\\times10^{-7})\\approx2.0\\times10^{-6}/2.0\\times10^{-7}=10\\). Careful: exact evaluation with \\(2\\pi/\\mu_0=1/(2\\times10^{-7})\\) gives \\(I\\approx5.0\\,\\text{A}\\).</p>`
  },
  {
    question: `<p>In a velocity selector, perpendicular electric and magnetic fields are adjusted so that only particles with speed \\(v\\) pass straight through undeflected. If \\(E=3.0\\times10^{4}\\,\\text{V/m}\\) and \\(B=0.20\\,\\text{T}\\), what speed must a positively charged particle have to pass straight through?</p>`,
    choices: [
      `\\(6.0\\times10^{3}\\,\\text{m/s}\\)`,
 `\\(1.5\\times10^{5}\\,\\text{m/s}\\)`,
      `\\(1.5\\times10^{6}\\,\\text{m/s}\\)`,
      `\\(6.0\\times10^{4}\\,\\text{m/s}\\)`
    ],
    correctAnswer: 1,
    hint: "For zero net force: \\(qE=qvB\\Rightarrow v=E/B\\).",
    explanation: `<p>\\(v=E/B=(3.0\\times10^{4})/0.20=1.5\\times10^{5}\\,\\text{m/s}\\).</p>`
  },
  {
    question: `<p>Inside an ideal toroid with \\(N\\) turns carrying current \\(I\\), the magnetic field varies with radius as \\(B(r)=\\mu_0 N I/(2\\pi r)\\). If the field is measured at \\(r_1=4.0\\,\\text{cm}\\) and \\(r_2=8.0\\,\\text{cm}\\), what is the ratio \\(B(r_1)/B(r_2)\\)?</p>`,
    choices: [
      `\\(2\\)`,
      `\\(\\tfrac{1}{2}\\)`,
      `\\(4\\)`,
      `\\(\\tfrac{1}{4}\\)`
    ],
    correctAnswer: 0,
    hint: "Because \\(B\\propto1/r\\), compare \\(1/r_1\\) to \\(1/r_2\\).",
    explanation: `<p>\\(B(r_1)/B(r_2)=(r_2/r_1)=8.0/4.0=2\\). The inner point has twice the field of the outer point.</p>`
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