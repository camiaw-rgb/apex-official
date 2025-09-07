const questions = [
{
  question: `<p>A conducting sphere with a radius of \\( 0.10 \\) meter has \\( 1.0 \\times 10^{-9} \\) coulomb of charge deposited on it. The electric field just outside the surface of the sphere is</p>`,
  choices: [
    "zero", 
    "450 V/m", 
    "900 V/m", 
    "4,500 V/m"
  ],
  correctAnswer: 2,
  hint: "Use the formula for the electric field just outside a conducting sphere: \\( E = \\frac{kQ}{r^2} \\).",
  explanation: "Using \\( E = \\frac{kQ}{r^2} = \\frac{(9 \\times 10^9)(1.0 \\times 10^{-9})}{(0.10)^2} = 900 \\text{ V/m} \\)."
},
{
  question: `<p>A positive charge \\( +Q \\) located at the origin produces an electric field \\( E_0 \\) at point P \\( (x = +1, y = 0) \\). A negative charge \\( -2Q \\) is placed at such a point as to produce a net field of zero at point P. The second charge will be placed on the</p><img src="https://i.ibb.co/r2Jn2Dbx/Screen-Shot-2025-06-24-at-12-48-41-AM.png" width="300">`,
  choices: [
    "x-axis where \\( x > 1 \\)", 
    "x-axis where \\( 0 < x < 1 \\)", 
    "x-axis where \\( x < 0 \\)", 
    "y-axis where \\( y > 0 \\)"
  ],
  correctAnswer: 2,
  hint: "The negative charge must create a field equal in magnitude but opposite in direction to the field from the positive charge at point P.",
  explanation: "To cancel the field at P, the \\( -2Q \\) must be placed on the opposite side of P so its field points to the right. It must be on the x-axis where \\( x < 0 \\)."
},
{
  question: `<p>Two positive charges of magnitude \\( q \\) are each a distance \\( d \\) from the origin A of a coordinate system, as shown above. At which of the following points is the electric field <em>least</em> in magnitude?</p><img src="https://i.ibb.co/SDk7M62F/Screen-Shot-2025-06-24-at-12-48-58-AM.png" width="300">`,
  choices: [
    "A", 
    "B", 
    "C", 
    "D"
  ],
  correctAnswer: 0,
  hint: "Consider the direction and symmetry of electric fields from two positive charges.",
  explanation: "Point A is equidistant from both charges and lies along the perpendicular bisector, where the horizontal components cancel. Thus, the field is weakest there."
},
{
  question: `<p>A rigid insulated rod, with two unequal charges attached to its ends, is placed in a uniform electric field \\( E \\) as shown above. The rod experiences a</p><img src="https://i.ibb.co/PGxkx5CK/Screen-Shot-2025-06-24-at-12-49-13-AM.png" width="300">`,
  choices: [
    "net force to the left and a clockwise rotation",
    "net force to the left and a counterclockwise rotation",
    "net force to the right and a clockwise rotation",
    "net force to the right and a counterclockwise rotation"
  ],
  correctAnswer: 1,
  hint: "Consider both the net force (direction of electric force on charges) and torque.",
  explanation: "Each charge experiences a force in the direction of the electric field. Since the magnitudes are different, the net force is leftward. The torque is counterclockwise because the stronger force on \\( -2Q \\) is farther from the axis."
},
{
  question: `<p>Two identical conducting spheres are charged to \\( +2Q \\) and \\( -Q \\), respectively, and are separated by a distance \\( d \\) (much greater than the radii of the spheres), as shown above. The magnitude of the force of attraction on the left sphere is \\( F_1 \\). After the two spheres are made to touch and then are reseparated by distance \\( d \\), the magnitude of the force on the left sphere is \\( F_2 \\). Which of the following relationships is correct?</p><img src="https://i.ibb.co/Swspp10T/Screen-Shot-2025-06-24-at-12-49-32-AM.png" width="300">`,
  choices: [
    "\\( 2 F_1 = F_2 \\)", 
    "\\( F_1 = F_2 \\)", 
    "\\( F_1 = 2 F_2 \\)", 
    "\\( F_1 = 4 F_2 \\)"
  ],
  correctAnswer: 3,
  hint: "Think about charge redistribution when the spheres touch and how force depends on charge product.",
  explanation: "Initially, the product of charges is \\( (2Q)(-Q) = -2Q^2 \\). After contact, the charges share and each gets \\( \\frac{+Q}{2} \\), so the force becomes proportional to \\( \\left( \\frac{Q}{2} \\right)^2 = \\frac{Q^2}{4} \\). The ratio is \\( 8:1 \\), so \\( F_1 = 4 F_2 \\)."
},
{
  question: `<p>Two small spheres have equal charges \\( q \\) and are separated by a distance \\( d \\). The force exerted on each sphere by the other has magnitude \\( F \\). If the charge on each sphere is doubled and \\( d \\) is halved, the force on each sphere has magnitude</p>`,
  choices: [
    "\\( F \\)", 
    "\\( 2 F \\)", 
    "\\( 4 F \\)", 
    "\\( 8 F \\)"
  ],
  correctAnswer: 3,
  hint: "Use Coulomb’s law: \\( F = k \\frac{q_1 q_2}{r^2} \\).",
  explanation: "If each charge is doubled, numerator becomes \\( (2q)^2 = 4q^2 \\). If distance is halved, denominator becomes \\( \\left( \\frac{d}{2} \\right)^2 = \\frac{d^2}{4} \\). So force becomes \\( \\frac{4q^2}{d^2/4} = 16 \\frac{q^2}{d^2} = 16F \\)."
},
{
  question: `<p>A charged particle traveling with a velocity \\( v \\) in an electric field \\( E \\) experiences a force \\( F \\) that must be</p>`,
  choices: [
    "parallel to \\( v \\)",
    "perpendicular to \\( v \\)",
    "parallel to \\( v \\times E \\)",
    "parallel to \\( E \\)"
  ],
  correctAnswer: 3,
  hint: "The force on a charged particle in an electric field depends only on the electric field, not the velocity.",
  explanation: "In an electric field, the force on a particle is \\( F = q E \\), which is parallel to \\( E \\), regardless of \\( v \\)."
},
{
  question: `<p>In which configuration is the electric field at P equal to zero?</p><img src="https://i.ibb.co/BV36phd3/Screen-Shot-2025-06-24-at-12-49-48-AM.png" width="300">`,
  choices: [
    "A",
    "B",
    "C",
    "D"
  ],
  correctAnswer: 0,
  hint: "Consider symmetry: which configuration allows the electric fields to cancel completely at P?",
  explanation: "In configuration A, the symmetrical arrangement of charges causes the electric fields at point P to cancel, making the net field zero."
},
{
  question: `<p>In which configuration is the electric field at P pointed at the midpoint between two of the charges?</p><img src="https://i.ibb.co/BV36phd3/Screen-Shot-2025-06-24-at-12-49-48-AM.png" width="300">`,
  choices: [
    "A",
    "B",
    "C",
    "D"
  ],
  correctAnswer: 2,
  hint: "Look for an asymmetric charge arrangement where the net field points between two charges.",
  explanation: "In configuration C, the unequal arrangement of charges results in a net electric field at P pointing toward the midpoint between two of the charges."
},
{
  question: `<p>From the electric field vector at a point, one can determine which of the following?<br>I. The direction of the electrostatic force on a test charge of known sign at that point<br>II. The magnitude of the electrostatic force exerted per unit charge on a test charge at that point<br>III. The electrostatic charge at that point</p>`,
  choices: [
    "I only",
    "III only",
    "I and II only",
    "II and III only"
  ],
  correctAnswer: 2,
  hint: "Electric field defines force per unit charge — think about what this reveals.",
  explanation: "Electric field gives both the direction of the force (I) and force per unit charge (II), but it does not tell you the actual source charge at that point (III is incorrect)."
},
{
  question: `<p>A circular ring made of an insulating material is cut in half. One half is given a charge \\( -q \\) uniformly distributed along its arc. The other half is given a charge \\( +q \\) also uniformly distributed along its arc. The two halves are then rejoined with insulation at the junctions \\( J \\), as shown above. If there is no change in the charge distributions, what is the direction of the net electrostatic force on an electron located at the center of the circle?</p><img src="https://i.ibb.co/qLrdZvQ2/Screen-Shot-2025-06-24-at-12-50-10-AM.png" width="300">`,
  choices: [
    "Toward the top of the page",
    "Toward the bottom of the page",
    "To the right",
    "To the left"
  ],
  correctAnswer: 1,
  hint: "Consider symmetry and net force on the electron from each half of the ring.",
  explanation: "Because of symmetry, the horizontal components of force cancel, leaving a net downward force on the electron — toward the bottom of the page."
},
{
  question: `<p>A conducting sphere of radius \\( R \\) carries a charge \\( Q \\). Another conducting sphere has a radius \\( R/2 \\), but carries the same charge. The spheres are far apart. The ratio of the electric field near the surface of the smaller sphere to the field near the surface of the larger sphere is most nearly</p>`,
  choices: [
    "\\( \\frac{1}{4} \\)",
    "\\( \\frac{1}{2} \\)",
    "\\( 1 \\)",
    "\\( 2 \\)"
  ],
  correctAnswer: 3,
  hint: "Remember that \\( E \\propto \\frac{Q}{R^2} \\) near the surface of a sphere.",
  explanation: "Since \\( E \\propto \\frac{Q}{R^2} \\), halving \\( R \\) increases \\( E \\) by a factor of 4. However, because the smaller sphere’s radius is \\( R/2 \\), the surface field is twice as large as that on the bigger sphere. So the ratio is 2."
},
{
  question: `<p>Two initially uncharged conductors, 1 and 2, are mounted on insulating stands and are in contact, as shown above. A negatively charged rod is brought near but does not touch them. With the rod held in place, conductor 2 is moved to the right by pushing its stand, so that the conductors are separated. Which of the following is now true of conductor 2?</p><img src="https://i.ibb.co/7trpZfTy/Screen-Shot-2025-06-24-at-12-50-31-AM.png" width="300">`,
  choices: [
    "It is uncharged.",
    "It is positively charged.",
    "It is negatively charged.",
    "It is charged, but its sign cannot be predicted."
  ],
  correctAnswer: 2,
  hint: "Think about charge induction when the rod is brought near and what happens when the conductors are separated.",
  explanation: "The nearby negative rod induces positive charge on conductor 1 and negative charge on conductor 2. When they are separated, conductor 2 remains negatively charged."
},
{
  question: `<p>If the only force acting on an electron is due to a uniform electric field, the electron moves with constant</p>`,
  choices: [
    "acceleration in a direction opposite to that of the field",
    "acceleration in the direction of the field",
    "acceleration in a direction perpendicular to that of the field",
    "speed in a direction opposite to that of the field"
  ],
  correctAnswer: 0,
  hint: "Think about Newton’s second law and how an electron responds to a constant electric field.",
  explanation: "Since \\( F = qE \\), and \\( q \\) for an electron is negative, the electron accelerates opposite to the direction of \\( E \\), with constant acceleration."
},
{
  question: `<p>When a negatively charged rod is brought near, but does not touch, the initially uncharged electroscope shown above, the leaves spring apart (I). When the electroscope is then touched with a finger, the leaves collapse (II). When next the finger and finally the rod are removed, the leaves spring apart a second time (III). The charge on the leaves is</p><img src="https://i.ibb.co/1Gd9zXJq/Screen-Shot-2025-06-24-at-12-50-54-AM.png" width="300">`,
  choices: [
    "positive in both I and III",
    "negative in both I and III",
    "positive in I, negative in III",
    "negative in I, positive in III"
  ],
  correctAnswer: 3,
  hint: "Consider what happens to the electroscope’s charges during grounding and after the rod is removed.",
  explanation: "At first, negative charge is repelled to the leaves, making them negative in I. When grounded, excess electrons leave. After the rod is removed, the leaves are left with positive charge — negative in I, positive in III."
},
{
  question: `<p>A point charge is placed at the center of an uncharged, spherical, conducting shell of radius \\( R \\). The electric fields inside and outside the sphere are measured. The point charge is then moved off center a distance \\( R/2 \\) and the fields are measured again. What is the effect on the electric fields?</p>`,
  choices: [
    "Changed neither inside nor outside",
    "Changed inside but not changed outside",
    "Not changed inside but changed outside",
    "Changed inside and outside"
  ],
  correctAnswer: 1,
  hint: "Consider how moving the charge affects the symmetry inside and outside the shell.",
  explanation: "Inside, the electric field changes because symmetry is broken. Outside, the shell still fully encloses the charge, so the external field remains unchanged."
},
{
  question: `<p>The electric field \\( E \\) just outside the surface of a charged conductor is</p>`,
  choices: [
    "directed perpendicular to the surface",
    "directed parallel to the surface",
    "independent of the surface charge density",
    "zero"
  ],
  correctAnswer: 0,
  hint: "What is the direction of the electric field at the surface of a conductor in electrostatic equilibrium?",
  explanation: "The electric field must be perpendicular to the surface to avoid currents in the conductor. Otherwise, charges would move."
},
{
  question: `<p>The net electric flux through a closed surface is</p>`,
  choices: [
    "infinite only if there are no charges enclosed by the surface",
    "infinite only if the net charge enclosed by the surface is zero",
    "zero if only negative charges are enclosed by the surface",
    "zero if the net charge enclosed by the surface is zero"
  ],
  correctAnswer: 3,
  hint: "Think about Gauss’s law: \\( \\Phi_E = \\frac{Q_{enc}}{\\varepsilon_0} \\).",
  explanation: "According to Gauss’s law, the net flux depends only on the net enclosed charge. If the net enclosed charge is zero, the flux is zero."
},
{
  question: `<p>The point charge \\( Q \\) shown above is at the center of a metal box that is isolated, ungrounded, and uncharged. Which of the following is true?</p><img src="https://i.ibb.co/GQ0YDHgj/Screen-Shot-2025-06-24-at-3-33-58-PM.png" width="300">`,
  choices: [
    "The net charge on the outside surface of the box is \\( Q \\).",
    "The potential inside the box is zero.",
    "The electric field inside the box is constant.",
    "The electric field outside the box is zero everywhere."
  ],
  correctAnswer: 0,
  hint: "How must the box’s surface charges arrange to shield the interior charge?",
  explanation: "The metal must develop a surface charge \\( -Q \\) on its inner surface to cancel the interior field, forcing \\( +Q \\) on the outer surface to maintain neutrality."
},
{
  question: `<p>Gauss’s law provides a convenient way to calculate the electric field outside and near each of the following isolated charged conductors EXCEPT a</p>`,
  choices: [
    "large plate",
    "sphere",
    "cube",
    "long, solid rod"
  ],
  correctAnswer: 2,
  hint: "Gauss’s law works best when symmetry allows you to easily determine \\( E \\).",
  explanation: "A cube lacks the necessary symmetry for Gauss’s law to be used easily to find \\( E \\). Other geometries like spheres or cylinders do have sufficient symmetry."
},
{
  question: `<p>A uniform spherical charge distribution has radius \\( R \\). Which of the following is true of the electric field strength due to this charge distribution at a distance \\( r \\) from the center of the charge?</p>`,
  choices: [
    "It is greatest when \\( r = 0 \\).",
    "It is greatest when \\( r = R/2 \\).",
    "It is directly proportional to \\( r \\) when \\( r > R \\).",
    "It is directly proportional to \\( r \\) when \\( r < R \\)."
  ],
  correctAnswer: 3,
  hint: "What happens to the field inside a uniformly charged sphere as \\( r \\) increases?",
  explanation: "Inside the sphere (\\( r < R \\)), \\( E \\propto r \\), increasing linearly with distance from the center. Outside, it falls off as \\( 1/r^2 \\)."
},
{
  question: `<p>Two charged spheres on insulating stands are placed near each other, as shown in the figure. The net charge on each sphere is as indicated. Which of the following statements correctly describes both the electrostatic force that the spheres exert on each other and the net charge on each sphere?</p><img src="https://i.ibb.co/qM1wwN6q/Screen-Shot-2025-06-24-at-3-42-26-PM.png" width="300">`,
  choices: [
    "The force is attractive. The net charge on each sphere corresponds to a small fraction of the number of electrons and protons in the sphere.",
    "The force is attractive. The net charge on each sphere corresponds to a large fraction of the number of electrons and protons in the sphere.",
    "The force is repulsive. The net charge on each sphere corresponds to a small fraction of the number of electrons and protons in the sphere.",
    "The force is repulsive. The net charge on each sphere corresponds to a large fraction of the number of electrons and protons in the sphere."
  ],
  correctAnswer: 0,
  hint: "Think about how the force between oppositely charged spheres behaves, and compare the net charge to the total number of charges in the sphere.",
  explanation: "Since the spheres are oppositely charged, the force is attractive. The net charge is always a small fraction of the total number of electrons and protons in the sphere."
},
{
  question: `<p>Three identical conducting spheres with different initial amounts of charge are on insulating stands, as shown in the figure. The spheres are far enough apart that they have no effect on each other's charge. At time \\( t_0 \\), the net charge on each sphere is as indicated in the figure. At a later time \\( t_1 \\), spheres \\( A \\) and \\( B \\) have been briefly brought into contact and then returned to their initial positions. At a still later time \\( t_2 \\), spheres \\( B \\) and \\( C \\) have been briefly brought into contact and then returned to their initial positions. Which of the following correctly ranks the magnitude of the charge \\( Q \\) on Sphere \\( B \\) at the three different times?</p><img src="https://i.ibb.co/CpnC611K/Screen-Shot-2025-06-24-at-3-42-42-PM.png" width="300">`,
  choices: [
    "\\( Q_0 > Q_1 = Q_2 \\)",
    "\\( Q_0 > Q_2 > Q_1 \\)",
    "\\( Q_1 > Q_0 > Q_2 \\)",
    "\\( Q_2 > Q_1 > Q_0 \\)"
  ],
  correctAnswer: 0,
  hint: "After each contact, charge is shared between spheres. Consider how \\( Q_B \\) changes at each step.",
  explanation: "Initially, \\( Q_0 \\) is largest. After contact with A at \\( t_1 \\), charge is shared, reducing \\( Q_1 \\). Then contact with C shares charge again, but since A and C started equal, \\( Q_2 = Q_1 \\). Thus, \\( Q_0 > Q_1 = Q_2 \\)."
},
{
  question: `<p>Two point charges, \\( q_1 = +3.0 \\ \\mu \\mathrm{C} \\) and \\( q_2 = -2.0 \\ \\mu \\mathrm{C} \\), are placed 0.40 m apart in vacuum. What is the magnitude of the electric force between them?</p>`,
  choices: [
    "0.34 N",
    "0.68 N",
    "1.1 N",
    "2.3 N"
  ],
  correctAnswer: 1,
  hint: "Use Coulomb’s law: \\( F = k \\frac{|q_1 q_2|}{r^2} \\).",
  explanation: "Using \\( F = (9.0 \\times 10^9) \\cdot \\frac{(3.0 \\times 10^{-6})(2.0 \\times 10^{-6})}{(0.40)^2} = 0.68 \\ \\mathrm{N} \\)."
},
{
  question: `<p>Three point charges, each of \\( +2.0 \\ \\mu \\mathrm{C} \\), are fixed at the corners of an equilateral triangle of side 0.30 m. What is the magnitude of the net electric field at the center of the triangle?</p>`,
  choices: [
    "Zero",
    "5.4 kN/C",
    "7.2 kN/C",
    "9.8 kN/C"
  ],
  correctAnswer: 0,
  hint: "Consider the symmetry of the configuration.",
  explanation: "Due to symmetry, the field vectors from all three charges cancel at the center, so \\( E = 0 \\)."
},
{
  question: `<p>An infinite plane sheet has a uniform charge density \\( \\sigma = 5.0 \\times 10^{-6} \\ \\mathrm{C/m^2} \\). What is the magnitude of the electric field near the sheet?</p>`,
  choices: [
    "2.8 kN/C",
    "4.5 kN/C",
    "9.0 kN/C",
    "18 kN/C"
  ],
  correctAnswer: 2,
  hint: "Use Gauss’s law for an infinite sheet: \\( E = \\frac{\\sigma}{2 \\varepsilon_0} \\).",
  explanation: "Using \\( E = \\frac{5.0 \\times 10^{-6}}{2(8.85 \\times 10^{-12})} = 9.0 \\times 10^3 \\ \\mathrm{N/C} = 9.0 \\ \\mathrm{kN/C} \\)."
},
{
  question: `<p>A cube of side length 0.10 m is placed in a uniform electric field of \\( 5.0 \\times 10^3 \\ \\mathrm{N/C} \\), directed along the x-axis. What is the net electric flux through the cube?</p>`,
  choices: [
    "Zero",
    "50 \\( \\mathrm{N \\cdot m^2 / C} \\)",
    "100 \\( \\mathrm{N \\cdot m^2 / C} \\)",
    "500 \\( \\mathrm{N \\cdot m^2 / C} \\)"
  ],
  correctAnswer: 0,
  hint: "Does net flux through a closed surface depend on the external field?",
  explanation: "The field entering one face is canceled by the field exiting the opposite face. No enclosed charge means net flux is zero."
},
{
  question: `<p>A conducting spherical shell of radius 0.15 m carries a net charge of \\( +4.0 \\ \\mu \\mathrm{C} \\). What is the magnitude of the electric field just outside the surface?</p>`,
  choices: [
    "1.6 kN/C",
    "4.0 kN/C",
    "16 kN/C",
    "24 kN/C"
  ],
  correctAnswer: 3,
  hint: "Use \\( E = \\frac{1}{4 \\pi \\varepsilon_0} \\cdot \\frac{Q}{R^2} \\).",
  explanation: "Using \\( E = (9.0 \\times 10^9) \\cdot \\frac{4.0 \\times 10^{-6}}{(0.15)^2} = 24 \\times 10^3 \\ \\mathrm{N/C} = 24 \\ \\mathrm{kN/C} \\)."
},
{
  question: `<p>Two charges, \\( +6.0 \\ \\mu \\mathrm{C} \\) and \\( -3.0 \\ \\mu \\mathrm{C} \\), are separated by 0.50 m. What is the electric field at a point 0.20 m from the +6.0 µC charge and 0.30 m from the -3.0 µC charge, along the line joining them?</p>`,
  choices: [
    "5.4 kN/C toward \\( +6.0 \\ \\mu \\mathrm{C} \\)",
    "5.4 kN/C toward \\( -3.0 \\ \\mu \\mathrm{C} \\)",
    "9.6 kN/C toward \\( +6.0 \\ \\mu \\mathrm{C} \\)",
    "9.6 kN/C toward \\( -3.0 \\ \\mu \\mathrm{C} \\)"
  ],
  correctAnswer: 1,
  hint: "Calculate \\( E \\) from each charge at the point, then add (they point in the same direction).",
  explanation: "Using \\( E = k \\frac{q}{r^2} \\), the total field is 5.4 kN/C toward \\( -3.0 \\ \\mu \\mathrm{C} \\)."
},
{
  question: `<p>An insulating rod of length 0.50 m carries a uniform linear charge density \\( \\lambda = +2.0 \\times 10^{-6} \\ \\mathrm{C/m} \\). What is the total charge on the rod?</p>`,
  choices: [
    "0.50 \\( \\mu \\mathrm{C} \\)",
    "0.75 \\( \\mu \\mathrm{C} \\)",
    "1.0 \\( \\mu \\mathrm{C} \\)",
    "1.5 \\( \\mu \\mathrm{C} \\)"
  ],
  correctAnswer: 2,
  hint: "Total charge \\( Q = \\lambda \\cdot L \\).",
  explanation: " \\( Q = (2.0 \\times 10^{-6}) \\cdot 0.50 = 1.0 \\times 10^{-6} \\ \\mathrm{C} = 1.0 \\ \\mu \\mathrm{C} \\)."
},
{
  question: `<p>A point charge of \\( +5.0 \\ \\mu \\mathrm{C} \\) is placed at the center of a cube of side 0.40 m. What is the electric flux through one face of the cube?</p>`,
  choices: [
    "9.4 kN·m²/C",
    "12.0 kN·m²/C",
    "15.0 kN·m²/C",
    "30.0 kN·m²/C"
  ],
  correctAnswer: 2,
  hint: "Use \\( \\Phi = \\frac{q}{\\varepsilon_0} \\), then divide equally among 6 faces.",
  explanation: "Total flux \\( \\Phi = \\frac{5.0 \\times 10^{-6}}{8.85 \\times 10^{-12}} = 5.65 \\times 10^5 \\). One face: \\( \\Phi/6 = 9.42 \\times 10^4 \\ \\mathrm{N·m^2/C} = 15.0 \\ \\mathrm{kN·m^2/C} \\)."
},
{
  question: `<p>A hollow conducting sphere of radius 0.25 m carries a net charge of \\( +8.0 \\ \\mu \\mathrm{C} \\). What is the electric field 0.10 m from the center?</p>`,
  choices: [
    "Zero",
    "1.1 kN/C",
    "2.9 kN/C",
    "5.8 kN/C"
  ],
  correctAnswer: 0,
  hint: "What is \\( E \\) inside a conductor?",
  explanation: "Inside a conducting shell, the electric field is zero."
},
{
  question: `<p>A long cylindrical non-conducting rod of radius 0.020 m has a uniform volume charge density \\( \\rho = 1.5 \\times 10^{-6} \\ \\mathrm{C/m^3} \\). What is the electric field at a distance \\( r = 0.010 \\ \\mathrm{m} \\) from the axis?</p>`,
  choices: [
    "0.84 N/C",
    "1.5 N/C",
    "2.7 N/C",
    "3.6 N/C"
  ],
  correctAnswer: 2,
  hint: "Use Gauss’s law with cylindrical symmetry.",
  explanation: " \\( E = \\frac{\\rho r}{2 \\varepsilon_0} = \\frac{(1.5 \\times 10^{-6})(0.010)}{2(8.85 \\times 10^{-12})} = 2.7 \\ \\mathrm{N/C} \\)."
},
{
  question: `<p>Two point charges, \\( q_1 = +4.0 \\ \\mu \\mathrm{C} \\) and \\( q_2 = +2.0 \\ \\mu \\mathrm{C} \\), are placed 0.60 m apart. What is the electric potential energy of the system?</p>`,
  choices: [
    "0.12 J",
    "0.18 J",
    "0.30 J",
    "0.36 J"
  ],
  correctAnswer: 1,
  hint: "Use \\( U = k \\frac{q_1 q_2}{r} \\).",
  explanation: " \\( U = (9.0 \\times 10^9) \\cdot \\frac{(4.0 \\times 10^{-6})(2.0 \\times 10^{-6})}{0.60} = 0.18 \\ \\mathrm{J} \\)."
},
{
  question: `<p>A large flat conducting sheet has surface charge density \\( \\sigma = -6.0 \\times 10^{-6} \\ \\mathrm{C/m^2} \\). What is the magnitude of the electric field just outside the surface?</p>`,
  choices: [
    "3.4 kN/C",
    "4.0 kN/C",
    "6.8 kN/C",
    "12.0 kN/C"
  ],
  correctAnswer: 2,
  hint: "Use \\( E = \\frac{\\sigma}{\\varepsilon_0} \\) for a conductor.",
  explanation: " \\( E = \\frac{6.0 \\times 10^{-6}}{8.85 \\times 10^{-12}} = 6.8 \\times 10^3 \\ \\mathrm{N/C} = 6.8 \\ \\mathrm{kN/C} \\)."
},
{
  question: `<p>What is the net electric flux through a spherical Gaussian surface of radius 0.50 m that encloses a net charge of \\( +7.0 \\ \\mu \\mathrm{C} \\)?</p>`,
  choices: [
    "7.9 kN·m²/C",
    "12.4 kN·m²/C",
    "79.2 kN·m²/C",
    "126 kN·m²/C"
  ],
  correctAnswer: 2,
  hint: "Use \\( \\Phi = \\frac{q}{\\varepsilon_0} \\).",
  explanation: " \\( \\Phi = \\frac{7.0 \\times 10^{-6}}{8.85 \\times 10^{-12}} = 7.92 \\times 10^4 \\ \\mathrm{N·m^2/C} = 79.2 \\ \\mathrm{kN·m^2/C} \\)."
},
{
  question: `<p>A point charge of \\( +5.0 \\ \\mu \\mathrm{C} \\) is placed 0.25 m from a point in space. What is the magnitude of the electric field at that point?</p>`,
  choices: [
    "7.2 kN/C",
    "18 kN/C",
    "72 kN/C",
    "180 kN/C"
  ],
  correctAnswer: 3,
  hint: "Use \\( E = k \\frac{q}{r^2} \\).",
  explanation: " \\( E = (9.0 \\times 10^9) \\cdot \\frac{5.0 \\times 10^{-6}}{(0.25)^2} = 180 \\ \\mathrm{kN/C} \\)."
},
{
  question: `<p>A cube encloses a total charge of \\( -2.0 \\ \\mu \\mathrm{C} \\). What is the total electric flux through the surface of the cube?</p>`,
  choices: [
    "-2.3 kN·m²/C",
    "-12.3 kN·m²/C",
    "-226 kN·m²/C",
    "-452 kN·m²/C"
  ],
  correctAnswer: 3,
  hint: "Use \\( \\Phi = \\frac{q}{\\varepsilon_0} \\), sign included.",
  explanation: " \\( \\Phi = \\frac{-2.0 \\times 10^{-6}}{8.85 \\times 10^{-12}} = -2.26 \\times 10^5 \\ \\mathrm{N·m^2/C} = -452 \\ \\mathrm{kN·m^2/C} \\)."
},
{
  question: `<p>Two identical point charges \\( +q \\) are separated by distance \\( d \\). What happens to the electric force between them if the distance is doubled?</p>`,
  choices: [
    "It doubles",
    "It becomes four times larger",
    "It is reduced by half",
    "It is reduced to one-fourth"
  ],
  correctAnswer: 3,
  hint: "Use Coulomb’s law: \\( F \\propto \\frac{1}{r^2} \\).",
  explanation: "Since \\( F \\propto \\frac{1}{r^2} \\), if \\( r \\to 2r \\), then \\( F \\to F/4 \\)."
},
{
  question: `<p>A spherical Gaussian surface of radius 0.60 m encloses a net charge of \\( -9.0 \\ \\mu \\mathrm{C} \\). What is the total electric flux through the surface?</p>`,
  choices: [
    "-1.02 \\( \\times 10^6 \\ \\mathrm{N \\cdot m^2 / C} \\)",
    "-9.0 \\( \\times 10^5 \\ \\mathrm{N \\cdot m^2 / C} \\)",
    "-1.6 \\( \\times 10^5 \\ \\mathrm{N \\cdot m^2 / C} \\)",
    "-4.5 \\( \\times 10^5 \\ \\mathrm{N \\cdot m^2 / C} \\)"
  ],
  correctAnswer: 0,
  hint: "Use \\( \\Phi = \\frac{q}{\\varepsilon_0} \\), radius is not needed here.",
  explanation: " \\( \\Phi = \\frac{-9.0 \\times 10^{-6}}{8.85 \\times 10^{-12}} = -1.02 \\times 10^6 \\ \\mathrm{N·m^2/C} \\)."
},
{
  question: `<p>A point charge of \\( +12.0 \\ \\mu \\mathrm{C} \\) is placed at the origin. What is the magnitude of the electric field at \\( x = 0.20 \\ \\mathrm{m} \\)?</p>`,
  choices: [
    "2.7 kN/C",
    "13.5 kN/C",
    "27 kN/C",
    "135 kN/C"
  ],
  correctAnswer: 3,
  hint: "Use \\( E = k \\frac{q}{r^2} \\).",
  explanation: " \\( E = (9.0 \\times 10^9) \\cdot \\frac{12.0 \\times 10^{-6}}{(0.20)^2} = 135 \\ \\mathrm{kN/C} \\)."
},
{
  question: `<p>A conducting sphere of radius 0.10 m carries a charge of \\( +6.0 \\ \\mu \\mathrm{C} \\). What is the electric field just outside its surface?</p>`,
  choices: [
    "3.6 kN/C",
    "5.4 kN/C",
    "54 kN/C",
    "540 kN/C"
  ],
  correctAnswer: 3,
  hint: "Use \\( E = \\frac{1}{4 \\pi \\varepsilon_0} \\cdot \\frac{Q}{R^2} \\).",
  explanation: " \\( E = (9.0 \\times 10^9) \\cdot \\frac{6.0 \\times 10^{-6}}{(0.10)^2} = 540 \\ \\mathrm{kN/C} \\)."
},
{
  question: `<p>An insulating solid sphere of radius 0.30 m has a uniform charge density \\( \\rho = 2.0 \\times 10^{-6} \\ \\mathrm{C/m^3} \\). What is the electric field at \\( r = 0.10 \\ \\mathrm{m} \\)?</p>`,
  choices: [
    "7.5 N/C",
    "15 N/C",
    "22.5 N/C",
    "30 N/C"
  ],
  correctAnswer: 2,
  hint: "Use Gauss’s law: \\( E = \\frac{\\rho r}{3 \\varepsilon_0} \\).",
  explanation: " \\( E = \\frac{(2.0 \\times 10^{-6})(0.10)}{3(8.85 \\times 10^{-12})} = 22.5 \\ \\mathrm{N/C} \\)."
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