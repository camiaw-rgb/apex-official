const questions = [
{
  question: `<p>On the basis of electronegativity differences between atoms, which of the following scientific claims is the most accurate regarding the bonding in \\( \\text{Mg(NO}_3)_2 \\, (s) \\)?</p>`,
  choices: [
    "There is polar covalent bonding between Mg atoms and N atoms.",
    "There is polar covalent bonding between Mg atoms and O atoms.",
    "There is ionic bonding between N³⁻ ions and O²⁻ ions.",
    "There is ionic bonding between Mg²⁺ ions and NO₃⁻ ions."
  ],
  correctAnswer: 3,
  hint: "Think about what types of elements form ionic bonds versus covalent bonds and which groups on the periodic table magnesium and nitrate belong to.",
  explanation: `<p>In \\( \\text{Mg(NO}_3)_2 \\), magnesium is a metal from group 2 (alkaline earth metals), and nitrate \\( \\text{NO}_3^- \\) is a polyatomic ion. Metals and polyatomic ions typically form **ionic bonds**.</p
<p>More specifically:</p>
<ul>
  <li>Magnesium donates two electrons to form \\( \\text{Mg}^{2+} \\)</li>
  <li>The nitrate ion \\( \\text{NO}_3^- \\) is a group of nonmetals covalently bonded together with an overall charge of -1</li>
  <li>The electrostatic attraction between \\( \\text{Mg}^{2+} \\) and \\( \\text{NO}_3^- \\) is what forms the **ionic bond** in this compound</li>
</ul>
<p>While there are **polar covalent bonds** within the nitrate ion (between nitrogen and oxygen), the question specifically asks about the bonding in the compound as a whole. The most accurate scientific claim is that there is <strong>ionic bonding between \\( \\text{Mg}^{2+} \\) and \\( \\text{NO}_3^- \\)</strong>.</p>`
},
{
  question: `<p>Which of the following claims about a binary compound in which the bonding is ionic is most likely to be scientifically valid?</p>`,
  choices: [
    "Both elements in the compound are metals.",
    "The atomic masses of the elements in the compound are relatively small.",
    "There is equal sharing of electrons between the atoms of the elements in the compound.",
    "The compound is composed of metal and nonmetal elements."
  ],
  correctAnswer: 3,
  hint: "Think about how ionic compounds form — especially between elements on opposite sides of the periodic table.",
  explanation: "Ionic bonds are formed between metals and nonmetals, where one atom donates electrons and the other accepts them. This results in positively and negatively charged ions held together by electrostatic forces. Therefore, the scientifically valid statement is that the compound is composed of metal and nonmetal elements."
},
{
  question: `<p>Which of the following claims about a binary compound composed of elements with the same electronegativity is most likely to be true?</p>`,
  choices: [
    "The compound has properties similar to those of both elements.",
    "The bonding in the compound is nonpolar covalent.",
    "The boiling point of the compound is above 1000°C.",
    "The compound forms an extended crystal lattice structure."
  ],
  correctAnswer: 1,
  hint: "If both elements have identical electronegativities, how are the electrons distributed in the bond?",
  explanation: "When two atoms with the same electronegativity bond, they share electrons equally. This results in nonpolar covalent bonding. Since there’s no difference in their pull on electrons, there is no polarity in the bond. So the correct answer is that the bonding is nonpolar covalent."
},
  {
    question: `<p>Molten (liquid) NaCl is represented by the particulate diagram shown above. Which of the following indicates whether NaCl(l) conducts electricity and best explains why or why not?</p><img src="https://i.ibb.co/zWjPVcvK/Screen-Shot-2025-06-27-at-12-05-57-PM.png" width="300">`,
    choices: [
      "It conducts electricity because Na is a metal.",
      "It conducts electricity because ions are free to move.",
      "It does not conduct electricity because Cl is a nonmetal.",
      "It does not conduct electricity because there are no free electrons."
    ],
    correctAnswer: 1,
    hint: "Think about what is necessary for a substance to conduct electricity—charged particles that can move.",
    explanation: `In order for a substance to conduct electricity, it must contain mobile charged particles. In solid NaCl, the ions are locked into place in a lattice and cannot move freely. However, in molten (liquid) NaCl, the crystal structure breaks down, and both \\( \\text{Na}^+ \\) and \\( \\text{Cl}^- \\) ions are free to move throughout the liquid. These moving ions allow the substance to conduct electricity, which is why the correct answer is: it conducts electricity because ions are free to move.`
  },
  {
    question: `<p>The particulate-level diagram shown above best helps to explain which of the following properties of ionic solids?</p><img src="https://i.ibb.co/Gf4b7r9R/Screen-Shot-2025-06-27-at-12-07-40-PM.png" width="300">`,
    choices: [
      "Density",
      "Brittleness",
      "Malleability",
      "Conductivity"
    ],
    correctAnswer: 1,
    hint: "What happens when like-charged particles are forced close together?",
    explanation: `The diagram shows that applying a force to an ionic solid can shift the layers of ions such that like charges (\\( + \\) with \\( + \\), or \\( - \\) with \\( - \\)) are forced near one another. This causes strong repulsive forces and leads to the structure breaking apart, which is why ionic compounds are brittle. They shatter rather than bend because of this repulsion between like-charged ions when disturbed.`
  },
  {
    question: `<p>Which of the following indicates whether the solid substance represented by the particulate diagram shown above conducts electricity and explains why or why not?</p><img src="https://i.ibb.co/jk1814vn/Screen-Shot-2025-06-27-at-12-09-22-PM.png" width="300">`,
    choices: [
      "It conducts electricity because it is made of positive and negative particles.",
      "It conducts electricity because electrons are free to move through the substance.",
      "It does not conduct electricity because electrons are strongly attracted to specific positive particles.",
      "It does not conduct electricity because the positive particles are not free to move through the substance."
    ],
    correctAnswer: 1,
    hint: "Look at what particles appear to be floating around between the larger spheres.",
    explanation: `In the diagram, smaller negative particles (electrons) are shown moving between larger positive particles, which is characteristic of metallic bonding. In metallic solids, the 'sea of electrons' is delocalized and free to move throughout the structure. This movement of electrons is what allows metals to conduct electricity so effectively. The presence of mobile electrons is the key to conductivity in this context.`
  },
  {
    question: `<p>The diagram above best illustrates which of the following phenomena associated with solids that have metallic bonding?</p><img src="https://i.ibb.co/GQQW95Vb/Screen-Shot-2025-06-27-at-12-10-20-PM.png" width="300">`,
    choices: [
      "Electrical conductivity, because it shows a lattice of positive ions immersed in a sea of electrons.",
      "Malleability, because it shows how adjacent layers of positive ions can move relative to one another while remaining in full contact with the electron sea.",
      "Heat conductivity, because it shows how layers of atoms can slide past one another, creating friction between layers and causing the temperature of the solid to increase.",
      "The ability to form substitutional alloys, because it shows how atoms of two different metals can combine in a one-to-one ratio."
    ],
    correctAnswer: 1,
    hint: "Consider why metals don’t break apart when hit, but instead bend.",
    explanation: `Malleability refers to the ability of a material to deform without breaking. In metallic solids, the positive ions are arranged in a lattice and surrounded by a 'sea' of delocalized electrons. When a force is applied, the ions can slide past one another, and the electrons simply flow to accommodate the shift, maintaining cohesion. This is why metals bend instead of shattering—the sea of electrons maintains bonding even as ions shift positions.`
  },
{
  question: `<p><img src="https://i.ibb.co/JFGHJTnS/Screen-Shot-2025-06-27-at-12-35-49-PM.png" width="300"><br>Which of the following can be inferred from the diagram above that shows the dependence of potential energy on the internuclear distance between two atoms?</p>`,
  choices: [
    "The atoms form a bond with a bond length of 25 pm.",
    "The atoms form a bond with a bond length of 75 pm.",
    "The net force between the atoms is attractive at 25 pm.",
    "The net force between the atoms is attractive at 75 pm."
  ],
  correctAnswer: 1,
  hint: "The bond length corresponds to the distance at the minimum potential energy.",
  explanation: "From the diagram, the potential energy is minimized (lowest point) at around 75 pm. This corresponds to the most stable configuration, meaning the atoms form a bond at this internuclear distance. Therefore, the bond length is 75 pm, making choice B the correct answer."
},
{
  question: `<p><img src="https://i.ibb.co/1fKM6xjX/Screen-Shot-2025-06-27-at-12-37-59-PM.png" width="300"><br>The structural formula of the glycinium cation is shown above. Arrows indicate the \( pK_a \) values for the labile protons in the molecule.<br><br>What is the approximate H–O–C bond angle in the glycinium cation?</p>`,
  choices: [
    "180°",
    "120°",
    "105°",
    "90°"
  ],
  correctAnswer: 1,
  hint: "Think about the bond angles around a central atom with sp² hybridization.",
  explanation: "Based on the structural formula of the glycinium cation shown in the image, the correct answer for the approximate H–O–C bond angle is (B) 120°.<br><br>The central carbon atom to which the -OH group is attached exhibits trigonal planar geometry due to sp² hybridization. In a trigonal planar geometry, the bond angles between the three atoms bonded to the central atom are approximately 120°.<br><br>Therefore, the H–O–C bond angle in the glycinium cation, which arises from the trigonal planar geometry around that central carbon atom, should be approximately 120°."
},
{
  question: `<p>Which of the following molecules exhibits resonance?</p>`,
  choices: [
    "CH₄",
    "H₂O",
    "CO₃²⁻",
    "NH₄⁺"
  ],
  correctAnswer: 2,
  hint: "Look for delocalized electrons that allow multiple valid Lewis structures.",
  explanation: `CO₃²⁻ (carbonate ion) exhibits resonance because the double bond between carbon and one oxygen can be drawn with any of the three oxygen atoms. The actual structure is a hybrid of three resonance structures, where the π electrons are delocalized over all three oxygen atoms. This stabilizes the molecule. CH₄, H₂O, and NH₄⁺ do not have resonance structures because they have only single bonds and no delocalized π electrons.`
},
{
  question: `<p>Which hybridization corresponds to a molecule with bond angles closest to 109.5°?</p>`,
  choices: [
    "sp",
    "sp²",
    "sp³",
    "sp³d"
  ],
  correctAnswer: 2,
  hint: "Think of a tetrahedral geometry.",
  explanation: `An sp³ hybridization corresponds to a tetrahedral arrangement with bond angles of approximately 109.5°. This occurs when an atom forms four sigma bonds (e.g., CH₄). sp and sp² correspond to linear (180°) and trigonal planar (120°) geometries, respectively, while sp³d involves five regions of electron density with different bond angles.`
},
{
  question: `<p>What is the formal charge on the central nitrogen atom in NO₃⁻ assuming one double bond and two single bonds?</p>`,
  choices: [
    "0",
    "+1",
    "-1",
    "+2"
  ],
  correctAnswer: 1,
  hint: "Use the formal charge formula: FC = valence electrons - (lone pairs + ½ bonding electrons).",
  explanation: `Nitrogen has 5 valence electrons. In NO₃⁻ (with one double bond and two single bonds), nitrogen forms 4 bonds: one double (4 electrons), and two singles (2 electrons each), totaling 8 bonding electrons or 4 bonds.  
Formal charge = 5 − 0 − 4 = +1.  
So the central nitrogen has a formal charge of +1.`
},
{
  question: `<p>An ionic compound contains 1.50 mol of Na⁺ and 0.75 mol of PO₄³⁻. What is the empirical formula of the compound?</p>`,
  choices: [
    "NaPO₄",
    "Na₃PO₄",
    "Na₂PO₄",
    "Na₄PO₄"
  ],
  correctAnswer: 1,
  hint: "Balance total charges to get a neutral formula.",
  explanation: `You have twice as many moles of Na⁺ (1.50 mol) as PO₄³⁻ (0.75 mol), giving a 2:1 ratio. But this doesn’t yield a neutral compound yet.  
PO₄³⁻ has a −3 charge, so we need 3 Na⁺ ions per PO₄³⁻ to neutralize:  
Na₃PO₄ has a 3(+1) + (−3) = 0 charge balance, which is neutral.  
That matches the ratio of 1.5:0.75 → 2:1 = simplified 3:2 (multiply PO₄³⁻ by 2 → 1.5 mol Na⁺ × 2 = 3 mol Na⁺).  
Empirical formula = Na₃PO₄.`
},
{
  question: `<p>An unknown solid compound is analyzed and found to conduct electricity in the molten state, has a high melting point, and forms a crystalline lattice in which positive and negative ions alternate in a repeating pattern. Based on this information, which of the following best describes the type of bonding and structure present in the substance?</p>`,
  choices: [
    "The substance contains polar covalent bonds forming a network solid.",
    "The compound exhibits ionic bonding and forms a crystalline ionic lattice.",
    "The material is metallic, with mobile electrons embedded in a cation lattice.",
    "The solid contains nonpolar molecules held together by London dispersion forces."
  ],
  correctAnswer: 1,
  hint: "Consider the physical properties: high melting point and electrical conductivity in molten state.",
  explanation: "The substance's high melting point and electrical conductivity when molten suggest strong electrostatic forces and the presence of mobile ions. These are characteristics of an ionic compound. In an ionic lattice, oppositely charged ions are held together in a rigid structure, and while solid ionic compounds don't conduct electricity, the molten state allows ions to move freely, enabling conductivity."
},
{
  question: `<p>Consider the molecules \\( \\ce{BF_3} \\), \\( \\ce{NH_3} \\), and \\( \\ce{H_2O} \\). Although all contain atoms with lone pairs or polar bonds, only some have permanent dipole moments. Which of the following correctly ranks these molecules in order of increasing polarity and explains the underlying reason for the ranking?</p>`,
  choices: [
    "\\( \\ce{BF_3} < \\ce{NH_3} < \\ce{H_2O} \\), because increasing molecular asymmetry leads to stronger net dipole moments.",
    "\\( \\ce{NH_3} < \\ce{H_2O} < \\ce{BF_3} \\), because \\( \\ce{BF_3} \\) has the most polar bonds.",
    "\\( \\ce{H_2O} < \\ce{NH_3} < \\ce{BF_3} \\), because lone pairs always make molecules more polar.",
    "\\( \\ce{BF_3} < \\ce{H_2O} < \\ce{NH_3} \\), because of differences in electronegativity between the central atoms."
  ],
  correctAnswer: 0,
  hint: "Focus on geometry: does the structure cancel dipoles?",
  explanation: "\\( \\ce{BF_3} \\) is a trigonal planar molecule with symmetrical charge distribution, so even though the B–F bonds are polar, their vectors cancel, making it nonpolar. \\( \\ce{NH_3} \\) has a trigonal pyramidal shape, resulting in a net dipole. \\( \\ce{H_2O} \\) is bent and has two highly electronegative oxygen atoms with lone pairs, giving it the strongest dipole. Thus, polarity increases from \\( \\ce{BF_3} \\) to \\( \\ce{H_2O} \\)."
},
{
  question: `<p>A sample of a gaseous compound is exposed to high-energy photons in a photoelectron spectrometer. The spectrum shows several peaks corresponding to the removal of electrons from different energy levels. One peak occurs at a very high binding energy. Which conclusion can be drawn about the electrons responsible for that peak, and what does this reveal about the electronic structure of the atom?</p>`,
  choices: [
    "These electrons are from the outermost shell, and their high energy indicates weak nuclear attraction.",
    "These electrons are from a core shell, close to the nucleus, and experience strong nuclear attraction.",
    "These electrons are from unpaired orbitals and show strong shielding effects.",
    "These electrons are in partially filled p-orbitals and require high energy to remove due to electron repulsion."
  ],
  correctAnswer: 1,
  hint: "High binding energy means the electron is strongly bound to the nucleus.",
  explanation: "Photoelectron spectroscopy measures the energy required to remove electrons from atoms. Electrons in inner (core) shells are closer to the nucleus and experience less shielding, leading to stronger electrostatic attraction and higher binding energy. The peak at high binding energy indicates these core electrons, not outer (valence) ones."
},
{
  question: `<p>A student is asked to compare the bonding and physical properties of two substances: solid sodium chloride (\\( \\ce{NaCl} \\)) and solid carbon (in the form of diamond). The student notes that \\( \\ce{NaCl} \\) readily dissolves in water and conducts electricity when molten, while diamond is an excellent electrical insulator and does not dissolve in water. Based on this data, which of the following best explains the differences in bonding and structure between these two substances?</p>`,
  choices: [
    "Diamond is composed of nonpolar molecules, while \\( \\ce{NaCl} \\) is made of polar covalent bonds.",
    "Diamond consists of ionic bonds, while \\( \\ce{NaCl} \\) contains metallic bonding.",
    "\\( \\ce{NaCl} \\) has an ionic lattice, while diamond consists of a covalent network solid.",
    "Both \\( \\ce{NaCl} \\) and diamond form giant molecular structures held by metallic bonding."
  ],
  correctAnswer: 2,
  hint: "Focus on whether the bonding is between atoms or ions.",
  explanation: "\\( \\ce{NaCl} \\) is an ionic compound composed of \\( \\ce{Na^+} \\) and \\( \\ce{Cl^-} \\) ions arranged in a crystal lattice. It dissolves in water and conducts electricity in molten state due to mobile ions. Diamond is a covalent network solid made entirely of carbon atoms bonded in a rigid tetrahedral lattice, which accounts for its hardness and lack of conductivity."
},
{
  question: `<p>In the molecule \\( \\ce{XeF_4} \\), xenon is the central atom bonded to four fluorine atoms and has two lone pairs. Despite the presence of lone pairs, the molecule is nonpolar. Which of the following correctly explains the geometry and polarity of \\( \\ce{XeF_4} \\)?</p>`,
  choices: [
    "The molecule is trigonal planar, and the lone pairs cancel the bond dipoles.",
    "It is a square planar molecule, and the symmetrical placement of lone pairs cancels out dipoles.",
    "The molecule is seesaw-shaped, and the polar bonds cancel out the lone pairs.",
    "It is a tetrahedral molecule with lone pairs aligned along the axial positions."
  ],
  correctAnswer: 1,
  hint: "Symmetry plays a key role in net dipole moments.",
  explanation: "The geometry of \\( \\ce{XeF_4} \\) is square planar due to six electron domains: four bonding pairs and two lone pairs. The lone pairs are placed opposite each other in the octahedral framework, canceling their dipole moments. The four fluorine atoms are symmetrically placed in the square plane, resulting in a nonpolar molecule."
},
{
  question: `<p>Consider the compounds \\( \\ce{NaCl} \\), \\( \\ce{MgO} \\), and \\( \\ce{Al_2O_3} \\). All three are ionic compounds, but their lattice energies differ significantly. Which of the following correctly ranks the compounds from lowest to highest lattice energy and explains the reasoning?</p>`,
  choices: [
    "\\( \\ce{NaCl} < \\ce{MgO} < \\ce{Al_2O_3} \\), because increasing charge and decreasing ionic radii increase lattice energy.",
    "\\( \\ce{Al_2O_3} < \\ce{MgO} < \\ce{NaCl} \\), because aluminum has the lowest electronegativity.",
    "\\( \\ce{MgO} < \\ce{NaCl} < \\ce{Al_2O_3} \\), because lattice energy depends only on bond length.",
    "\\( \\ce{NaCl} < \\ce{Al_2O_3} < \\ce{MgO} \\), because oxygen makes stronger lattices."
  ],
  correctAnswer: 0,
  hint: "Think Coulomb's Law: lattice energy depends on ionic charge and size.",
  explanation: "Lattice energy increases with greater ionic charges and smaller ionic radii. \\( \\ce{Na^+} \\) and \\( \\ce{Cl^-} \\) have charges of ±1, while \\( \\ce{Mg^{2+}} \\) and \\( \\ce{O^{2-}} \\) have charges of ±2. \\( \\ce{Al^{3+}} \\) and \\( \\ce{O^{2-}} \\) have even higher charges. Therefore, \\( \\ce{NaCl} < \\ce{MgO} < \\ce{Al_2O_3} \\) in lattice energy."
},
{
  question: `<p>The molecule \\( \\ce{NO_3^-} \\) has three resonance structures. Which of the following statements best describes the bond lengths observed in this ion?</p>`,
  choices: [
    "There are two short bonds and one long bond, depending on which structure dominates.",
    "All three N–O bonds have equal length, intermediate between single and double bonds.",
    "One of the bonds is a true double bond and the others are single bonds.",
    "The ion vibrates rapidly, averaging the bond lengths dynamically."
  ],
  correctAnswer: 1,
  hint: "Resonance creates delocalized bonding.",
  explanation: "Resonance structures do not actually switch between states. Instead, the actual structure is a resonance hybrid. In \\( \\ce{NO_3^-} \\), the three N–O bonds are equivalent due to delocalization of electrons, leading to bond lengths that are between single and double bonds in character and strength."
},
{
  question: `<p>Which of the following best explains why the \\( \\ce{C–F} \\) bond in \\( \\ce{CF_4} \\) is stronger than the \\( \\ce{C–Cl} \\) bond in \\( \\ce{CCl_4} \\)? Consider factors such as bond length, electronegativity, and orbital overlap in your reasoning.</p>`,
  choices: [
    "The \\( \\ce{C–F} \\) bond is longer and stronger due to greater shielding.",
    "Fluorine forms multiple bonds more easily than chlorine.",
    "Fluorine is smaller and more electronegative, leading to shorter, stronger bonds.",
    "The \\( \\ce{C–Cl} \\) bond is stronger due to increased atomic radius of chlorine."
  ],
  correctAnswer: 2,
  hint: "Smaller atoms = shorter bonds.",
  explanation: "Fluorine is more electronegative and has a smaller atomic radius than chlorine, allowing for stronger orbital overlap and a shorter bond length. Shorter bonds are generally stronger. Therefore, the \\( \\ce{C–F} \\) bond in \\( \\ce{CF_4} \\) is stronger than the \\( \\ce{C–Cl} \\) bond in \\( \\ce{CCl_4} \\)."
},
{
  question: `<p>When two hydrogen atoms approach each other to form \\( \\ce{H_2} \\), there is a certain distance at which the potential energy of the system is at a minimum. Which of the following best explains what occurs at this distance?</p>`,
  choices: [
    "The atoms repel each other and potential energy is maximized.",
    "The attractive and repulsive forces balance, forming a stable covalent bond.",
    "Electrons are transferred from one atom to the other, forming an ionic bond.",
    "The atoms no longer interact and are at infinite separation."
  ],
  correctAnswer: 1,
  hint: "Think of the potential energy curve at equilibrium bond length.",
  explanation: "As two atoms approach, attractive forces lower potential energy until a minimum is reached. At this distance, the system is most stable: the attractive forces (nucleus-electron) and repulsive forces (nucleus-nucleus, electron-electron) are balanced. This is the bond length of the \\( \\ce{H_2} \\) molecule."
},
{
  question: `<p>Which of the following best explains why graphite, a form of carbon, conducts electricity while diamond, another form of carbon, does not?</p>`,
  choices: [
    "Diamond has free electrons, but they are too tightly bound.",
    "Graphite has delocalized electrons within its layers that can move freely.",
    "Graphite contains ionic bonds that facilitate electron movement.",
    "Diamond has alternating single and double bonds that block electron flow."
  ],
  correctAnswer: 1,
  hint: "Focus on electron mobility in each structure.",
  explanation: "In graphite, each carbon atom forms three sigma bonds and has one delocalized electron that can move across layers, allowing electrical conductivity. Diamond has each carbon bonded to four others in a tetrahedral structure with no delocalized electrons, so it cannot conduct electricity."
},
{
  question: `<p>The molecular geometry of \\( \\ce{SF_6} \\) is often described as octahedral. Which of the following best explains this geometry in terms of hybridization and electron domain theory?</p>`,
  choices: [
    "Six electron domains require \\( sp^3 \\) hybridization and lead to a planar shape.",
    "\\( sp^3d^2 \\) hybridization results in six equivalent bonding orbitals arranged octahedrally.",
    "Four bonding pairs and two lone pairs form an octahedral geometry using \\( sp^3d \\) orbitals.",
    "The shape is determined solely by the number of atoms, not electron domains."
  ],
  correctAnswer: 1,
  hint: "How many orbitals do you need to hybridize for six domains?",
  explanation: "\\( \\ce{SF_6} \\) has six bonding pairs and no lone pairs on sulfur, giving it six electron domains. To accommodate these, sulfur undergoes \\( sp^3d^2 \\) hybridization, forming six equivalent hybrid orbitals that arrange themselves octahedrally to minimize repulsion."
},
  {
    question: `<p>Which of the following correctly ranks the strength of interactions in order from strongest to weakest: covalent bond, hydrogen bond, ion-dipole interaction, London dispersion force?</p>`,
    choices: [
      "Covalent > Ion-dipole > Hydrogen > London dispersion",
      "Hydrogen > Covalent > London dispersion > Ion-dipole",
      "Ion-dipole > Covalent > London dispersion > Hydrogen",
      "London dispersion > Hydrogen > Covalent > Ion-dipole"
    ],
    correctAnswer: 0,
    hint: "Compare intramolecular and intermolecular interactions by relative bond energies.",
    explanation: "Covalent bonds are intramolecular forces and are much stronger than all intermolecular forces. Ion-dipole interactions are the strongest intermolecular forces due to charge-dipole attraction. Hydrogen bonding is weaker than ion-dipole but stronger than London dispersion, which is the weakest and caused by temporary induced dipoles."
  },
{
  question: `<p>A chemist compares the bond lengths and bond energies of three diatomic molecules: \\( \\text{F}_2 \\), \\( \\text{O}_2 \\), and \\( \\text{N}_2 \\). The measured bond energies are 159 kJ/mol, 498 kJ/mol, and 945 kJ/mol, respectively. Which of the following correctly explains the differences in their bond lengths and strengths?</p>`,
  choices: [
    "The bond energy increases and bond length decreases as the bond order increases from single to triple.",
    "The bond energy decreases and bond length increases as electronegativity increases from nitrogen to fluorine.",
    "Bond energy is unrelated to bond length, and instead depends solely on molecular mass.",
    "Fluorine has the highest electronegativity, so it forms the strongest and shortest bond."
  ],
  correctAnswer: 0,
  hint: "Think about the bond order in each molecule and how that relates to bond strength and distance.",
  explanation: "Bond order increases from \\( \\text{F}_2 \\) (single bond), to \\( \\text{O}_2 \\) (double bond), to \\( \\text{N}_2 \\) (triple bond). As bond order increases, the atoms are held together more tightly, leading to higher bond energy and shorter bond length. Therefore, \\( \\text{N}_2 \\) has the shortest and strongest bond, while \\( \\text{F}_2 \\) has the longest and weakest."
},
{
  question: `<p>In a metallic solid, such as copper, atoms are arranged in a closely packed lattice structure. Which of the following best explains why metallic solids can conduct electricity even when deformed?</p>`,
  choices: [
    "The atoms in a metallic solid are held together by strong directional covalent bonds that do not break upon deformation.",
    "The delocalized electrons in a metallic lattice can move freely, allowing conduction even if the structure is compressed or bent.",
    "Metallic atoms possess lone pairs that are responsible for conduction of charge through resonance.",
    "The atoms are bonded ionically and the ions themselves carry the charge through the lattice."
  ],
  correctAnswer: 1,
  hint: "What makes metals flexible and conductive simultaneously?",
  explanation: "Metals are characterized by a 'sea of electrons' — delocalized valence electrons that are free to move throughout the structure. This explains why metals conduct electricity and can be deformed without losing conductivity. These delocalized electrons are not bound to specific atoms and thus allow for charge mobility regardless of lattice shape."
},
{
  question: `<p>Which of the following correctly explains the difference in boiling points between hydrogen fluoride (HF) and hydrogen chloride (HCl)? The boiling point of HF is significantly higher.</p>`,
  choices: [
    "HF has a larger molar mass, which increases London dispersion forces significantly.",
    "HF forms hydrogen bonds due to the high electronegativity of fluorine, whereas HCl cannot form hydrogen bonds.",
    "HCl has stronger dipole-dipole forces than HF, leading to a lower boiling point.",
    "Both HF and HCl form hydrogen bonds, but HF is more polar and therefore boils at a higher temperature."
  ],
  correctAnswer: 1,
  hint: "Which molecule forms the strongest kind of intermolecular force?",
  explanation: "Hydrogen bonding occurs when hydrogen is directly bonded to a highly electronegative atom such as fluorine, oxygen, or nitrogen. HF forms strong hydrogen bonds, significantly raising its boiling point. HCl, while polar, does not have hydrogen bonding since chlorine is less electronegative and larger, so it only experiences dipole-dipole interactions and weaker dispersion forces."
},
{
  question: `<p>Which of the following best accounts for the high melting point of sodium chloride (\\( \\text{NaCl} \\))?</p>`,
  choices: [
    "Strong dipole-dipole interactions between \\( \\text{Na}^+ \\) and \\( \\text{Cl}^- \\) ions in solution.",
    "London dispersion forces between neutral \\( \\text{NaCl} \\) molecules in the lattice.",
    "Electrostatic attractions between oppositely charged ions arranged in a rigid crystalline structure.",
    "Hydrogen bonding between the sodium and chloride ions in the solid state."
  ],
  correctAnswer: 2,
  hint: "Think about the type of bonding in an ionic lattice and how ions interact.",
  explanation: "The high melting point of \\( \\text{NaCl} \\) arises from the strong electrostatic forces between \\( \\text{Na}^+ \\) and \\( \\text{Cl}^- \\) ions in the crystalline lattice. These ionic bonds require a large amount of energy to overcome, resulting in a high melting point. Dipole interactions and London dispersion forces are much weaker and do not explain such thermal stability."
},
{
  question: `<p>Which of the following statements correctly compares the bonding in graphite and diamond, both allotropes of carbon?</p>`,
  choices: [
    "Both graphite and diamond are made entirely of \\( \\text{sp}^3 \\) hybridized carbon atoms forming tetrahedral networks.",
    "Diamond is a good conductor of electricity due to delocalized electrons, whereas graphite is an insulator.",
    "Graphite contains layers of \\( \\text{sp}^2 \\) hybridized carbons with delocalized electrons, making it conductive, while diamond has \\( \\text{sp}^3 \\) tetrahedral bonding and is insulating.",
    "Both structures contain ionic bonding due to resonance between carbon atoms in a crystal lattice."
  ],
  correctAnswer: 2,
  hint: "What makes graphite conduct electricity while diamond does not?",
  explanation: "Graphite has a layered structure in which each carbon is \\( \\text{sp}^2 \\) hybridized and forms three sigma bonds with one unhybridized p-orbital. These p-orbitals overlap to form delocalized \\( \\pi \\)-bonds that allow electron mobility, making graphite a conductor. Diamond, on the other hand, is composed entirely of \\( \\text{sp}^3 \\) hybridized carbons in a 3D tetrahedral structure without delocalized electrons, making it an insulator."
},
{
  question: `<p>Consider the following Lewis structures. Which of the following molecules has a central atom that violates the octet rule and why?</p>`,
  choices: [
    "\\( \\text{PCl}_5 \\), because phosphorus has 10 valence electrons due to expanded octet.",
    "\\( \\text{CH}_4 \\), because carbon only has four bonds and thus incomplete octet.",
    "\\( \\text{BF}_3 \\), because boron has more than eight electrons around it.",
    "\\( \\text{CO}_2 \\), because oxygen exceeds its octet with double bonds."
  ],
  correctAnswer: 0,
  hint: "Which atoms are allowed to have more than 8 valence electrons?",
  explanation: "Phosphorus in \\( \\text{PCl}_5 \\) has five bonds, meaning it holds 10 valence electrons. This is allowed for elements in Period 3 or higher because they have accessible d orbitals that allow an expanded octet. In contrast, carbon and boron are in Period 2 and cannot exceed 8 electrons."
},
{
  question: `<p>The formal charge on the central atom in \\( \\text{NO}_3^- \\) can be minimized by using resonance structures. What is the most accurate description of the bonding in \\( \\text{NO}_3^- \\)?</p>`,
  choices: [
    "One double bond and two single bonds between nitrogen and oxygen atoms, where the double bond location is fixed.",
    "Three N–O bonds of equal length, as a result of resonance among structures with alternating double and single bonds.",
    "Two double bonds and one single bond, where the single bond is between nitrogen and the negatively charged oxygen.",
    "Three separate N=O double bonds that delocalize charge onto nitrogen."
  ],
  correctAnswer: 1,
  hint: "Draw all the possible resonance structures and think about what they imply.",
  explanation: "The nitrate ion has three resonance structures where the double bond shifts between the three oxygen atoms. As a result, all three N–O bonds are equivalent in length and character. The bonding is best described as delocalized, and formal charges are distributed to minimize charge separation across the structure."
},
{
  question: `<p>A compound has the molecular formula \\( \\text{C}_2\\text{H}_2\\text{Cl}_2 \\). Two isomers are possible: one with both Cl atoms on the same side of the carbon–carbon double bond, and another with them on opposite sides. Which of the following statements is true regarding the bonding and geometry of this compound?</p>`,
  choices: [
    "The compound exhibits free rotation around the C=C bond, allowing interconversion between the isomers.",
    "The geometry around each carbon is tetrahedral, allowing the two chlorine atoms to rotate freely.",
    "The presence of a \\( \\pi \\)-bond in the double bond restricts rotation, creating geometric (cis/trans) isomers.",
    "Both isomers exhibit identical physical properties due to identical molecular formulas and bonding patterns."
  ],
  correctAnswer: 2,
  hint: "What does a double bond do to the rotational freedom around the carbon-carbon axis?",
  explanation: "The compound contains a carbon-carbon double bond (\\( \\text{C} = \\text{C} \\)), which consists of a sigma bond and a \\( \\pi \\)-bond. The \\( \\pi \\)-bond locks the atoms in place, preventing free rotation. This gives rise to geometric isomerism (cis/trans), where the spatial arrangement affects physical properties even though the molecular formula is the same."
},
{
  question: `<p>Which of the following correctly describes the bonding and geometry of \\( \\text{XeF}_4 \\)?</p>`,
  choices: [
    "It has four bonding pairs and two lone pairs around xenon, resulting in a tetrahedral geometry.",
    "It has four bonding domains and one lone pair, leading to trigonal bipyramidal geometry.",
    "It has six electron domains with a square planar molecular geometry due to lone pairs on opposite sides.",
    "It contains only single bonds and no lone pairs, giving it a see-saw shape."
  ],
  correctAnswer: 2,
  hint: "Count all electron regions around the central atom, not just bonds.",
  explanation: "\\( \\text{XeF}_4 \\) has four bonded fluorine atoms and two lone pairs on the xenon atom. This gives it six regions of electron density, implying an octahedral electron domain geometry. The two lone pairs are placed opposite each other to minimize repulsion, resulting in a square planar molecular geometry."
},
{
  question: `<p>Which of the following molecules has a molecular geometry that leads to a net dipole moment despite having polar bonds?</p>`,
  choices: [
    "\\( \\text{BF}_3 \\)",
    "\\( \\text{CCl}_4 \\)",
    "\\( \\text{CHCl}_3 \\)",
    "\\( \\text{CO}_2 \\)"
  ],
  correctAnswer: 2,
  hint: "Which molecule has asymmetrical geometry despite its polar bonds?",
  explanation: "\\( \\text{CHCl}_3 \\) (chloroform) has a tetrahedral shape, but the substitution of a hydrogen atom by a chlorine atom creates an asymmetric distribution of charge. Although all four bonds are polar, the molecule is not symmetrical like \\( \\text{CCl}_4 \\), and thus has a net dipole moment. \\( \\text{BF}_3 \\) and \\( \\text{CO}_2 \\) are symmetric and their bond dipoles cancel out."
},
{
  question: `<p>Which of the following statements about the bonding in \\( \\text{SO}_2 \\) is correct?</p>`,
  choices: [
    "The sulfur atom forms two single bonds with oxygen atoms and carries a formal charge of +2.",
    "There are two equivalent \\( \\text{S=O} \\) double bonds due to resonance, and sulfur obeys the octet rule.",
    "The molecule exhibits resonance with one double bond and one single bond that alternate, resulting in delocalized bonding.",
    "Sulfur forms coordinate covalent bonds with both oxygens using its lone pair electrons."
  ],
  correctAnswer: 2,
  hint: "Draw all resonance structures and evaluate bond lengths and character.",
  explanation: "In \\( \\text{SO}_2 \\), sulfur forms a double bond with one oxygen and a single bond with the other, but resonance allows these bonds to alternate. As a result, the actual bonding is a hybrid structure with delocalized electrons and equivalent S–O bonds. Sulfur exceeds the octet rule, which is permitted for Period 3 elements."
},
{
  question: `<p>Which of the following best explains why magnesium forms \\( \\text{Mg}^{2+} \\) and not \\( \\text{Mg}^+ \\) in ionic compounds?</p>`,
  choices: [
    "Removing one electron results in an unstable half-filled s-orbital configuration.",
    "The first ionization energy is much greater than the second, making \\( \\text{Mg}^+ \\) favorable.",
    "The noble gas configuration is achieved after the removal of two valence electrons from the 3s orbital.",
    "Magnesium can only form bonds with oxygen when in the +2 oxidation state."
  ],
  correctAnswer: 2,
  hint: "Think about the electron configuration of Mg before and after ionization.",
  explanation: "Magnesium has an electron configuration of [Ne]3s². By removing two electrons, it achieves the noble gas configuration of [Ne], which is particularly stable. This stability drives the formation of \\( \\text{Mg}^{2+} \\) in most ionic compounds rather than \\( \\text{Mg}^+ \\), which would have a partially filled s-orbital and be less favorable."
},
{
  question: `<p>Which of the following best explains why beryllium chloride (\\( \\text{BeCl}_2 \\)) exists as a linear molecule in the gas phase but forms a polymeric chain in the solid state?</p>`,
  choices: [
    "In the solid state, \\( \\text{BeCl}_2 \\) undergoes hybridization to adopt a bent shape.",
    "Beryllium expands its octet in the solid state, leading to increased molecular complexity.",
    "In the gas phase, \\( \\text{BeCl}_2 \\) has only two bonding regions, while in the solid, bridging chlorines form coordinate bonds between adjacent Be atoms.",
    "In the solid state, dispersion forces bend the geometry from linear to cyclic."
  ],
  correctAnswer: 2,
  hint: "Think about how solid-state structures often include coordinate bonding that differs from gas-phase behavior.",
  explanation: "In the gas phase, \\( \\text{BeCl}_2 \\) is linear due to two electron domains around beryllium and no lone pairs (\\( \\text{sp} \\) hybridization). In the solid state, each Be atom becomes connected to two Cl atoms and also shares Cl atoms with neighboring Be atoms via coordinate covalent bonds. This leads to a polymeric chain with bridging Cl atoms, changing the structure from discrete linear molecules to an extended solid."
},
{
  question: `<p>Which of the following molecules contains a central atom that is \\( \\text{sp}^3 \\) hybridized and has exactly one lone pair of electrons?</p>`,
  choices: [
    "\\( \\text{CH}_4 \\)",
    "\\( \\text{NH}_3 \\)",
    "\\( \\text{H}_2\\text{O} \\)",
    "\\( \\text{CO}_2 \\)"
  ],
  correctAnswer: 1,
  hint: "Look for a molecule with four electron domains but only three bonding pairs.",
  explanation: "In \\( \\text{NH}_3 \\), nitrogen has three bonded hydrogen atoms and one lone pair, giving it four electron domains. This corresponds to \\( \\text{sp}^3 \\) hybridization. The presence of one lone pair makes the geometry trigonal pyramidal. \\( \\text{CH}_4 \\) has four bonding pairs, \\( \\text{H}_2\\text{O} \\) has two lone pairs, and \\( \\text{CO}_2 \\) is \\( \\text{sp} \\) hybridized."
},
{
  question: `<p>Which of the following correctly explains why \\( \\text{AlCl}_3 \\) is often described as electron-deficient and tends to dimerize to form \\( \\text{Al}_2\\text{Cl}_6 \\)?</p>`,
  choices: [
    "Aluminum has a high electronegativity and pulls electron density away from chlorine atoms, destabilizing the structure.",
    "Aluminum forms three bonds and does not complete an octet, so it accepts electron pairs from chlorine atoms in another \\( \\text{AlCl}_3 \\) molecule.",
    "Chlorine is electron-deficient and forms extra bonds with aluminum to reach a full octet.",
    "Dimerization occurs due to hydrogen bonding between the molecules in the gas phase."
  ],
  correctAnswer: 1,
  hint: "Look at how many valence electrons aluminum has around it in \\( \\text{AlCl}_3 \\).",
  explanation: "Aluminum in \\( \\text{AlCl}_3 \\) forms only three bonds, resulting in just six valence electrons — two short of a full octet. Because aluminum has an empty p-orbital, it can accept a lone pair from a chlorine atom in a neighboring \\( \\text{AlCl}_3 \\) molecule, forming a dative bond. This leads to the dimer \\( \\text{Al}_2\\text{Cl}_6 \\), where two aluminum centers share bridging chlorines to alleviate electron deficiency."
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