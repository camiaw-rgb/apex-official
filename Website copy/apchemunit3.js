const questions = [
{
  question: `<p>Which particle diagram shown above best represents the strongest intermolecular force between two ethanol, C₂H₆O, molecules?</p><img src="https://i.ibb.co/PZdrt6LQ/Screen-Shot-2025-06-27-at-9-35-16-PM.png" width="300">`,
  choices: [
    "Diagram 1, because it shows hydrogen bonds forming between hydrogen atoms from different ethanol molecules.",
    "Diagram 1, because it shows strong, directional dipole-dipole forces between two polar ethanol molecules.",
    "Diagram 2, because it shows the formation of a hydrogen bond between an H atom bonded to an O atom with an O atom from another molecule.",
    "Diagram 2, because it shows the dipole from an ethanol molecule inducing a dipole in another ethanol molecule."
  ],
  correctAnswer: 2,
  hint: "Consider which atoms must be involved in hydrogen bonding.",
  explanation: "Hydrogen bonding occurs when a hydrogen atom that is covalently bonded to a highly electronegative atom (like O, N, or F) interacts with a lone pair on another electronegative atom. In Diagram 2, the hydrogen on the –OH group of one ethanol molecule is interacting with the oxygen atom of another ethanol molecule. This meets the criteria for hydrogen bonding. Diagram 1 incorrectly shows hydrogen atoms interacting with each other, which cannot result in hydrogen bonding since hydrogen atoms do not have lone pairs to donate."
},
{
  question: `<p>The diagrams above represent two allotropes of solid phosphorus. Which of the following correctly identifies the allotrope with the higher melting point and explains why?</p><img src="https://i.ibb.co/gL8Hdjf8/Screen-Shot-2025-06-27-at-9-37-22-PM.png" width="300">`,
  choices: [
    "Allotrope I, because it has P₄ molecules with covalent bonds that are stronger than dispersion forces between individual P atoms in allotrope II.",
    "Allotrope II, because it has covalent bonds between the phosphorous atoms that are stronger than the dispersion forces between the P₄ molecules in allotrope I.",
    "Allotrope II, because it has metallic bonding that is stronger than the covalent bonding found in the P₄ molecules in allotrope I.",
    "Both allotropes have the same melting point because they both contain phosphorous atoms."
  ],
  correctAnswer: 1,
  hint: "Think about the type of bonding in molecular vs. network solids.",
  explanation: "Allotrope I consists of discrete P₄ molecules held together by weak dispersion forces. These intermolecular forces are easy to overcome, resulting in a low melting point. In contrast, Allotrope II features a network of covalently bonded phosphorus atoms, forming a continuous structure. Breaking apart this network requires disrupting covalent bonds, which requires significantly more energy. Therefore, Allotrope II has a higher melting point due to its extensive covalent bonding."
},
{
  question: `<p>The crystal structure of NaBr is represented in the diagram above. Which statement correctly compares crystalline NaBr(s) to molten NaBr(l) in terms of electrical conductivity?</p><img src="https://i.ibb.co/C5QCPMHL/Screen-Shot-2025-06-27-at-9-37-42-PM.png" width="300">`,
  choices: [
    "Crystalline NaBr contains no freely moving electrons that could conduct an electrical current, whereas electrons can flow freely in molten NaBr, which is a good conductor of electricity.",
    "Crystalline NaBr and molten NaBr both contain ions that are held in fixed positions due to strong electrostatic attractions among the ions, making neither a good electrical conductor.",
    "Crystalline NaBr and molten NaBr both contain Na atoms that transfer electrons to Br atoms in a chemical reaction, thus allowing them both to be good conductors of electricity.",
    "Crystalline NaBr contains no freely moving electrons to conduct electricity, but molten NaBr is composed of freely moving Na⁺ and Br⁻ ions, which allows it to be a good conductor of electricity."
  ],
  correctAnswer: 3,
  hint: "Which phase allows ions to move freely?",
  explanation: "In the solid state, Na⁺ and Br⁻ ions are locked in a rigid lattice and cannot move. Electrical conductivity requires mobile charged particles, so crystalline NaBr is not a conductor. When melted, the lattice breaks apart and the ions become free to move. These mobile ions can carry current, making molten NaBr a good conductor. It's important to note that it's the ions—not electrons—that move in ionic solutions."
},
{
  question: `<p>The structures of two allotropes of carbon are represented above. Which of the following statements best helps explain why diamond is much harder than graphite?</p><img src="https://i.ibb.co/tw8VpzFp/Screen-Shot-2025-06-27-at-9-38-06-PM.png" width="300">`,
  choices: [
    "Diamond contains covalent bonds, whereas graphite contains ionic bonds.",
    "Diamond contains ionic bonds, whereas graphite contains covalent bonds.",
    "Carbon atoms in diamond have four covalent bonds, whereas graphite is made of layers that are held together by relatively weak dispersion forces.",
    "Carbon atoms in diamond have a sea of mobile electrons that make the structure strong, whereas graphite does not contain delocalized electrons."
  ],
  correctAnswer: 2,
  hint: "Look closely at how the atoms are arranged and bonded.",
  explanation: "In diamond, each carbon atom is bonded to four other carbon atoms in a 3D tetrahedral network, creating a very strong, rigid structure due to these extensive covalent bonds. In contrast, graphite consists of layers of carbon atoms bonded in 2D hexagonal sheets. These layers are held together by weak dispersion (van der Waals) forces, making them easier to separate, which is why graphite is soft and slippery. The difference in hardness is due to the difference in dimensionality and strength of bonding."
},
{
  question: `<p>At 10°C, 20.0 g of oxygen gas exerts a pressure of 2.1 atm in a rigid, 7.0 L cylinder. Assuming ideal behavior, if the temperature of the gas was raised to 40.°C, which statement indicates the new pressure and explains why?</p>`,
  choices: [
    "1.9 atm, because the pressure P decreases by the proportion 283/313.",
    "2.3 atm, because the pressure P increases by the proportion 313/283.",
    "0.52 atm, because the pressure P decreases by the proportion 10./40.",
    "8.4 atm, because the pressure P increases by the proportion 40./10."
  ],
  correctAnswer: 1,
  hint: "Use the formula P₁/T₁ = P₂/T₂ (convert to Kelvin!).",
  explanation: "We use the ideal gas law relationship: \\( \\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\). Temperatures must be in Kelvin, so: 10°C = 283 K and 40°C = 313 K. Rearranging the formula: \\( P_2 = P_1 \\cdot \\frac{T_2}{T_1} = 2.1 \\cdot \\frac{313}{283} \\approx 2.32 \\text{ atm} \\). Thus, the pressure increases slightly due to the increase in temperature at constant volume and moles."
},
{
  question: `<p>Two sealed, rigid 5.0 L containers each contain a gas at the same temperature but at a different pressure, as shown above. Also shown are the results of transferring the entire contents of container 1 to container 2. No gases escape during the transfer. Assuming ideal behavior, which statement is correct regarding the total pressure of the gases after they are combined?</p><img src="https://i.ibb.co/5Xmf1KxW/Screen-Shot-2025-06-27-at-10-21-07-PM.png" width="300">`,
  choices: [
    "The total pressure of the gases in the mixture is the sum of the initial pressures of oxygen gas and nitrogen gas because pressure only depends on the total amount of gas when volume and temperature are held constant.",
    "The total pressure of the gases in the mixture is lower than the sum of the initial pressures of oxygen and nitrogen because some of the energy of the particles will be lost due to an increase in the number of collisions.",
    "The total pressure of the gases in the mixture is higher than the sum of the initial pressures of oxygen and nitrogen because of the intermolecular forces that develop between oxygen and nitrogen molecules.",
    "The total pressure of the gases in the mixture cannot be determined because the actual value of the temperature is not given."
  ],
  correctAnswer: 0,
  hint: "This is a direct application of Dalton’s Law of Partial Pressures.",
  explanation: "Dalton’s Law states that the total pressure of a gas mixture is the sum of the partial pressures of the individual gases, assuming ideal behavior. Since volume and temperature are constant, and no gas is lost during the transfer, the total pressure is simply 0.8 atm (O₂) + 1.0 atm (N₂) = 1.8 atm. Pressure depends on the total number of moles of gas, not the identity of the gas or the number of collisions."
},
{
  question: `<p>The diagrams above use arrows to represent the speed of a gas particle. Which of the diagrams best represents the speed of the particles of a gas at a fixed temperature, and why?</p>`,
  choices: [
    "Diagram 1, because all the particles have the same speed.",
    "Diagram 1, because the particles are moving in different directions.",
    "Diagram 2, because the particles have a net kinetic energy of zero.",
    "Diagram 2, because the particles have a variety of different speeds."
  ],
  correctAnswer: 3,
  hint: "Think about how kinetic energy is distributed in a real gas sample.",
  explanation: "At a given temperature, not all gas particles move at the same speed. Instead, they follow a distribution (Maxwell–Boltzmann) of speeds. Diagram 2 correctly shows a variety of arrow lengths, representing different speeds and kinetic energies. Diagram 1, which shows all particles with identical speed, is unrealistic for a real gas even under ideal conditions."
},
{
  question: `<p>The two gas samples represented in the graph above are at the same temperature. Which of the following statements about the gases is correct?</p><img src="https://i.ibb.co/jvM86gkS/Screen-Shot-2025-06-27-at-9-39-36-PM.png" width="300">`,
  choices: [
    "The molecules of gas Z have a higher average kinetic energy than the molecules of gas X.",
    "There are fewer molecules in the sample of gas Z than in the sample of gas X.",
    "Gas Z has a smaller molar mass than gas X.",
    "Gas Z has a greater molar mass than gas X."
  ],
  correctAnswer: 2,
  hint: "Compare peak positions on the distribution curve.",
  explanation: "At the same temperature, all gases have the same average kinetic energy. However, lighter gases (lower molar mass) move faster. On the graph, gas Z has a peak at a higher speed than gas X, indicating that Z is lighter. Therefore, gas Z has a smaller molar mass. The total number of particles and energy are not implied by the peak's height, just its shape and location."
},
{
  question: `<p>Equimolar samples of CH₄(g) and C₂H₆(g) are in identical containers at the same temperature. The C₂H₆(g) deviates much more from ideal behavior than the CH₄(g) does. Which of the following best helps explain this deviation?</p>`,
  choices: [
    "C₂H₆ molecules have more hydrogen bonding than CH₄ molecules do.",
    "C₂H₆ molecules have a larger, more polarizable electron cloud than CH₄ molecules do.",
    "The C₂H₆ molecules have a greater average kinetic energy than the CH₄ molecules have.",
    "The C₂H₆ molecules have a greater average speed than the CH₄ molecules have."
  ],
  correctAnswer: 1,
  hint: "Deviation from ideal behavior often comes from intermolecular forces.",
  explanation: "C₂H₆ is a larger molecule than CH₄ and has more electrons. This leads to a more polarizable electron cloud, which increases the strength of London dispersion forces. These intermolecular forces cause C₂H₆ to deviate more from ideal gas behavior, which assumes no interactions between particles. Neither CH₄ nor C₂H₆ undergo hydrogen bonding, and temperature is the same for both."
},
{
  question: `<p>What volume of a 0.100 M HCl stock solution should be used to prepare 250.00 mL of 0.0250 M HCl?</p>`,
  choices: [
    "1.00 mL",
    "16.0 mL",
    "62.5 mL",
    "100. mL"
  ],
  correctAnswer: 2,
  hint: "Use the dilution formula: \\( M_1V_1 = M_2V_2 \\).",
  explanation: "We apply the dilution equation: \\( M_1V_1 = M_2V_2 \\), where \\( M_1 = 0.100 \\) M, \\( V_1 = ? \\), \\( M_2 = 0.0250 \\) M, and \\( V_2 = 250.00 \\) mL. Solving: \\( (0.100)(V_1) = (0.0250)(250.00) \\Rightarrow V_1 = \\frac{6.25}{0.100} = 62.5 \\) mL. This is the volume of concentrated solution needed to prepare the dilute solution."
},
{
  question: `<p>How many grams of NaCl (molar mass = 58 g/mol) are needed to prepare 100. mL of a 0.25 M NaCl solution?</p>`,
  choices: ["0.23 g", "0.43 g", "0.67 g", "1.5 g"],
  correctAnswer: 3,
  hint: "Use the formula \\( \\, M = \\frac{\\text{mol}}{\\text{L}} \\, \\) to find the number of moles, then multiply by molar mass.",
  explanation: "Convert 100 mL to 0.100 L. Then, \\( 0.25 \\times 0.100 = 0.025 \\) mol. Multiply by 58 g/mol to get 1.45 g, which rounds to **1.5 g**."
},
{
  question: `<p><img src="https://i.ibb.co/RkcXwgJL/Screen-Shot-2025-06-27-at-9-42-50-PM.png" width="300"><br>The diagram above shows thin-layer chromatograms of the same mixture of two compounds. Based on the chromatograms, which solvent would be most effective at separating the two compounds if the same stationary phase is used for column chromatography?</p>`,
  choices: ["Solvent A", "Solvent B", "Solvent C", "Solvent D"],
  correctAnswer: 2,
  hint: "The best solvent separates the two compounds the most clearly on the chromatogram.",
  explanation: "Solvent C gives the greatest difference in Rf values between the two spots, showing the best separation. This makes it most suitable for column chromatography."
},
{
  question: `<p><img src="https://i.ibb.co/rPY8RNP/Screen-Shot-2025-06-27-at-10-30-17-PM.png" width="300"><br>Which of the diagrams above best represents the interactions that are responsible for the relatively large solubility of KCl crystals in water, and why?</p>`,
  choices: [
    "Diagram 1, because strong ion-dipole interactions between KCl and water help to dissociate the solute.",
    "Diagram 1, because strong London dispersion forces between the K⁺ and Cl⁻ ions and water replace the weak London dispersion forces between two water molecules.",
    "Diagram 2, because strong dipole-dipole forces between KCl and water help to separate the KCl units within the crystals.",
    "Diagram 2, because the hydrogen bonds between water molecules expand to accommodate the KCl particles and pull them into solution."
  ],
  correctAnswer: 0,
  hint: "What type of interaction exists between an ion and a polar molecule?",
  explanation: "Ion-dipole interactions between the ions and polar water molecules are responsible for dissolving KCl. Diagram 1 correctly shows these interactions."
},
{
  question: `<p>Which of the following best explains what happens as photons of visible light are absorbed by dye molecules?</p>`,
  choices: [
    "Certain electrons in the dye molecule move to a higher energy level, with the difference in energy between the lower and higher energy levels being the same as the energy of the absorbed photons.",
    "Certain chemical bonds in the dye molecules begin to bend and stretch, with the difference in energy between the lower and higher vibrational states being the same as the energy of the absorbed photons.",
    "The dye molecules begin to rotate faster in certain modes, with the difference in energy between the lower and higher rotational states being the same as the energy of the absorbed photons.",
    "Certain covalent bonds in the dye molecules begin to break and re-form, with the bond energies of the bonds being the same as the energy of the absorbed photons."
  ],
  correctAnswer: 0,
  hint: "Visible light has enough energy to excite electrons, but not to break bonds or cause vibrations.",
  explanation: "Photons of visible light promote electrons in dye molecules to higher electronic energy levels. This is what gives dyes their color."
},
{
  question: `<p><img src="https://i.ibb.co/HDRjHf1G/Screen-Shot-2025-06-27-at-9-44-05-PM.png" width="300"><br>The infrared spectrum above represents the absorption of certain wavelengths of radiation by molecules of CO₂. Which of the following best explains what occurs at the molecular level as the CO₂ molecules absorb photons of the infrared radiation?</p>`,
  choices: [
    "The atoms in the CO₂ molecules increase their vibration as the bonds between the atoms bend and stretch.",
    "The molecules of CO₂ increase the energy of their rotational motions.",
    "The electrons in the valence shells of the atoms in the CO₂ molecules are promoted to higher electronic energy levels.",
    "The bonds between the atoms in the CO₂ molecules are continuously broken and then re-form."
  ],
  correctAnswer: 0,
  hint: "What kind of energy changes occur in the infrared region?",
  explanation: "Infrared light excites molecular vibrations. For CO₂, this involves bond bending and stretching that corresponds to the peaks in the IR spectrum."
},
{
  question: `<p><img src="https://i.ibb.co/Dgty33m5/Screen-Shot-2025-06-27-at-10-31-21-PM.png" width="300"><br>One type of organic molecule can be converted to another type of organic molecule through an oxidation-reduction process, as represented in the diagram above. Which of the following best explains why infrared spectroscopy is an appropriate method to confirm that the product contains a carbonyl?</p>`,
  choices: [
    "The absorption of infrared radiation causes the nonbonding electrons on oxygen to transition into a higher electronic energy level.",
    "The absorption of infrared radiation leads to an increase in molecular vibrational level associated with the stretching of the carbonyl.",
    "The absorption of infrared radiation causes the electrons in the pi bond to transition to a higher bonding energy level.",
    "Infrared radiation leads to an increase in the molecular rotational level associated with the carbonyl as the axis of rotation."
  ],
  correctAnswer: 1,
  hint: "Infrared radiation causes vibrations in bonds. Which bond vibrates uniquely in a carbonyl?",
  explanation: "Carbonyl groups absorb IR radiation strongly due to the stretching of the C=O bond. This makes IR spectroscopy ideal for confirming their presence."
},
{
  question: `<p>In an experiment on the photoelectric effect, a photon with a frequency of \\( 7 \\times 10^{14} \\, \\text{s}^{-1} \\) was absorbed by a sample. What is the approximate energy of this photon?</p>`,
  choices: ["\\( 5 \\times 10^{-19} \\text{ J} \\)", "\\( 1 \\times 10^{-15} \\text{ J} \\)", "\\( 2 \\times 10^6 \\text{ J} \\)", "\\( 1 \\times 10^{48} \\text{ J} \\)"],
  correctAnswer: 0,
  hint: "Use \\( E = h f \\) where \\( h = 6.626 \\times 10^{-34} \\text{ J·s} \\).",
  explanation: "Multiplying \\( 6.626 \\times 10^{-34} \\) by \\( 7 \\times 10^{14} \\) gives \\( 4.64 \\times 10^{-19} \\) J, which rounds to \\( 5 \\times 10^{-19} \\) J."
},
{
  question: `<p>A student measures the absorbance of a solution containing FeSCN²⁺ ion using a spectrophotometer. The cuvette used by the student has two frosted walls and two transparent walls. The student properly orients the cuvette so that the path of the light goes through the transparent sides of the cuvette when calibrating the spectrophotometer. How will the measured absorbance of the FeSCN²⁺ be affected if the student incorrectly orients the cuvette so that the path of the light is through the frosted sides of the cuvette?</p>`,
  choices: [
    "The measured absorbance of the FeSCN²⁺ solution will not be affected.",
    "The measured absorbance of the FeSCN²⁺ solution will be higher than the actual absorbance.",
    "The measured absorbance of the FeSCN²⁺ solution will be lower than the actual absorbance.",
    "The effect on the measured absorbance of the FeSCN²⁺ solution depends on the concentration of the solution."
  ],
  correctAnswer: 1,
  hint: "Frosted glass scatters light. What does the detector interpret when less light is received?",
  explanation: "The frosted sides scatter light, so the detector receives less light and falsely interprets this as higher absorbance than it truly is."
},
{
    question: `<p>A sample of a volatile liquid is placed in a closed container. Over time, the rate of evaporation equals the rate of condensation. Which of the following best explains what has occurred at the molecular level?</p>`,
    choices: [
      "All the molecules have stopped moving, and the system has reached absolute zero.",
      "All of the liquid has turned into vapor, and no molecules return to the liquid phase.",
      "The average kinetic energy of the molecules in both the liquid and vapor phases becomes equal, so molecular motion stops.",
      "The dynamic equilibrium between evaporation and condensation is established, where molecules continue moving between phases at equal rates."
    ],
    correctAnswer: 3,
    hint: "Think about what 'dynamic equilibrium' means in the context of evaporation and condensation.",
    explanation: "At the molecular level, evaporation and condensation involve molecules transferring between the liquid and gas phases. Evaporation occurs when surface molecules gain enough kinetic energy to escape into the vapor phase, while condensation happens when vapor molecules lose energy and return to the liquid. When the rate of these opposing processes becomes equal, a dynamic equilibrium is established. The system is not static — molecules still move — but there is no net change in the amount of liquid or vapor. Therefore, the correct answer is that a dynamic equilibrium has been reached."
  },
  {
    question: `<p>Which of the following substances would exhibit the highest boiling point?</p>
    <ul>
      <li>CH₄ (methane)</li>
      <li>CH₃OH (methanol)</li>
      <li>CH₃CH₃ (ethane)</li>
      <li>CO₂ (carbon dioxide)</li>
    </ul>`,
    choices: [
      "CH₄",
      "CH₃OH",
      "CH₃CH₃",
      "CO₂"
    ],
    correctAnswer: 1,
    hint: "Boiling point is closely tied to the strength of intermolecular forces.",
    explanation: "CH₃OH (methanol) contains a hydroxyl group (-OH), allowing it to form hydrogen bonds, which are the strongest type of intermolecular force present among these compounds. CH₄, CH₃CH₃, and CO₂ are all nonpolar and primarily exhibit weak London dispersion forces. While CO₂ has a higher molecular weight, it lacks polarity and hydrogen bonding. Therefore, CH₃OH has the strongest intermolecular forces and thus the highest boiling point."
  },
  {
    question: `<p>Which of the following best explains why ionic solids like NaCl have high melting points?</p>`,
    choices: [
      "The individual molecules in NaCl are very stable due to nonpolar covalent bonds.",
      "The ions in NaCl experience weak van der Waals attractions that require a lot of energy to overcome.",
      "Strong electrostatic forces between oppositely charged ions in a crystal lattice require large amounts of energy to disrupt.",
      "Each NaCl molecule contains hydrogen bonds between Na⁺ and Cl⁻ ions."
    ],
    correctAnswer: 2,
    hint: "Think about the type of bonding and structure found in an ionic solid.",
    explanation: "Ionic compounds such as NaCl consist of a lattice of positive (Na⁺) and negative (Cl⁻) ions held together by strong electrostatic attractions, also known as ionic bonds. These forces are much stronger than typical intermolecular forces like dipole-dipole interactions or dispersion forces. Breaking these attractions to melt the substance requires significant energy input, which accounts for the high melting points observed in ionic solids. The idea of hydrogen bonding does not apply to ionic compounds like NaCl."
  },
  {
    question: `<p>According to the kinetic molecular theory of gases, which of the following statements is FALSE for an ideal gas?</p>`,
    choices: [
      "Gas particles undergo elastic collisions with no net loss of kinetic energy.",
      "Gas particles occupy no volume compared to the container they are in.",
      "Gas particles exert attractive forces on one another at low temperatures.",
      "The average kinetic energy of gas particles is directly proportional to the absolute temperature."
    ],
    correctAnswer: 2,
    hint: "Recall that ideal gases are simplified theoretical models that ignore certain real behaviors.",
    explanation: "According to the kinetic molecular theory, ideal gas particles are assumed to have no volume (they are point particles) and do not exert attractive or repulsive forces on each other. However, statement 3 is incorrect because it claims gas particles do exert attractive forces at low temperatures. While this happens in real gases, the assumption for ideal gases is that there are no intermolecular attractions at all — even at low temperatures. So the statement is false under the assumptions of the ideal gas law."
  },
  {
    question: `<p>Which of the following correctly ranks the substances CH₄, NH₃, and H₂O in order of increasing boiling point, and explains why?</p>`,
    choices: [
      "CH₄ < NH₃ < H₂O, because London dispersion forces are stronger than hydrogen bonding.",
      "NH₃ < CH₄ < H₂O, because of increasing molecular mass.",
      "CH₄ < NH₃ < H₂O, because the extent of hydrogen bonding increases from NH₃ to H₂O.",
      "H₂O < CH₄ < NH₃, because water is a polar molecule and has the lowest molecular mass."
    ],
    correctAnswer: 2,
    hint: "Think about hydrogen bonding and how many sites are available for it in each molecule.",
    explanation: "Boiling point depends on the strength of intermolecular forces. CH₄ is nonpolar and only exhibits London dispersion forces, which are the weakest. NH₃ and H₂O are both capable of hydrogen bonding, but H₂O can form more hydrogen bonds per molecule because each water molecule has two hydrogen atoms and two lone pairs on the oxygen, allowing it to both donate and accept multiple hydrogen bonds. In contrast, NH₃ has only one lone pair and three hydrogen atoms. Therefore, the correct order is CH₄ < NH₃ < H₂O."
  },
  {
    question: `<p>A student prepares a solution by dissolving 1.00 mol of NaCl in 1.00 L of water. Compared to pure water, which of the following changes is expected in the solution and why?</p>`,
    choices: [
      "The solution will have a higher vapor pressure because of increased ion-ion interactions.",
      "The solution will have a lower freezing point because of colligative effects.",
      "The solution will have a higher boiling point because of stronger hydrogen bonding.",
      "The solution will conduct electricity less effectively due to ion pairing."
    ],
    correctAnswer: 1,
    hint: "Colligative properties depend on the number of dissolved particles.",
    explanation: "When NaCl dissolves in water, it dissociates into Na⁺ and Cl⁻ ions, increasing the number of solute particles in solution. Colligative properties such as freezing point depression and boiling point elevation are affected by the number of dissolved particles, not their identity. Because the number of particles in solution increases, the freezing point decreases (i.e., the solution freezes at a lower temperature) due to disruption of the water's crystal lattice. The boiling point also increases, but the best direct and accurate answer in this case is about freezing point depression."
  },
  {
    question: `<p>A sample of water is placed in a sealed container and heated. Eventually, the liquid and gas phases become indistinguishable. What is this point called, and what happens at the molecular level?</p>`,
    choices: [
      "The triple point; the molecules freeze and melt simultaneously.",
      "The boiling point; the vapor pressure equals the atmospheric pressure.",
      "The supercritical point; molecules exist in a state with properties of both gas and liquid.",
      "The equilibrium point; molecules are at rest in all phases."
    ],
    correctAnswer: 2,
    hint: "Think about what happens when you go beyond the critical temperature and pressure on a phase diagram.",
    explanation: "At high enough temperature and pressure, a substance reaches a **supercritical point**, where the liquid and gas phases merge into one phase called a supercritical fluid. In this state, molecules are densely packed like a liquid but move freely like a gas. The interface between liquid and vapor disappears. This is not the boiling point, nor the triple point, and molecular motion does not stop. The supercritical fluid exhibits unique properties useful in processes like supercritical CO₂ extraction."
  },
{
    question: `<p>Which of the following best explains why HF has a much higher boiling point than HCl, even though HCl has a greater molar mass?</p>`,
    choices: [
      "HF has stronger dipole-dipole interactions due to a larger molecular size.",
      "HF molecules form extensive hydrogen bonds, which are much stronger than the dipole-dipole forces in HCl.",
      "HF has stronger London dispersion forces than HCl due to more electrons.",
      "HF molecules are more polarizable than HCl molecules."
    ],
    correctAnswer: 1,
    hint: "Consider the nature and strength of the intermolecular forces each molecule can form.",
    explanation: "HF can form hydrogen bonds due to the highly electronegative fluorine atom and the hydrogen directly bonded to it. Hydrogen bonding is significantly stronger than the dipole-dipole interactions present in HCl. Even though HCl has a higher molar mass (and potentially stronger dispersion forces), the strength of the hydrogen bonding in HF dominates and results in a much higher boiling point."
  },
  {
    question: `<p>Which of the following changes will cause the vapor pressure of a liquid to increase?</p>`,
    choices: [
      "Decreasing the temperature of the liquid",
      "Increasing the external pressure on the liquid",
      "Decreasing the strength of intermolecular forces in the liquid",
      "Increasing the surface area of the liquid"
    ],
    correctAnswer: 2,
    hint: "Vapor pressure is related to how easily molecules can escape from the surface of a liquid.",
    explanation: "Vapor pressure increases when it is easier for molecules to escape the liquid phase and enter the gas phase. If the intermolecular forces are weaker, less energy is needed for molecules to evaporate, which leads to higher vapor pressure. Temperature does affect vapor pressure (higher temperature = higher vapor pressure), but in this question, the only correct direct cause from the choices listed is weaker intermolecular forces."
  },
  {
    question: `<p>Which of the following is true regarding the properties of solids and liquids?</p>`,
    choices: [
      "Solids have fixed shapes because their particles are free to rotate and translate.",
      "Liquids are more compressible than solids due to weaker intermolecular forces.",
      "Solids and liquids both have fixed volumes, but only solids maintain a fixed shape.",
      "Liquids and solids both expand significantly when heated due to increased kinetic energy."
    ],
    correctAnswer: 2,
    hint: "Think about the degree of particle movement and arrangement in solids vs. liquids.",
    explanation: "Solids and liquids both have fixed volume, but only solids maintain a fixed shape because their particles are in a rigid lattice and do not flow. Liquids, while incompressible like solids, take the shape of their container due to greater particle mobility. The statement about compressibility is false—gases are compressible, but liquids and solids are not significantly so."
  },
  {
    question: `<p>A student has two solutions: one contains NaCl(aq) and the other contains sugar (C₁₂H₂₂O₁₁)(aq). Which solution will conduct electricity, and why?</p>`,
    choices: [
      "Both will conduct electricity equally because both are polar.",
      "Only the NaCl solution will conduct electricity because it contains ions.",
      "Only the sugar solution will conduct electricity because sugar is more massive.",
      "Neither solution will conduct electricity because both are diluted in water."
    ],
    correctAnswer: 1,
    hint: "What happens to ionic vs. covalent compounds when they dissolve in water?",
    explanation: "NaCl is an ionic compound and dissociates into Na⁺ and Cl⁻ ions when dissolved in water, which can carry electric current. Sugar is a covalent compound that dissolves without forming ions; therefore, it does not conduct electricity. The presence of free ions is what allows solutions to conduct electricity."
  },
  {
    question: `<p>When an ideal gas is compressed in a container from 2.00 L to 1.00 L at constant temperature, what happens to the frequency of collisions between gas molecules and the container walls, and why?</p>`,
    choices: [
      "The collision frequency decreases because the temperature is held constant.",
      "The collision frequency increases because the gas particles now move faster.",
      "The collision frequency increases because there is less volume and more frequent interactions with the container walls.",
      "The collision frequency remains constant because temperature and particle speed do not change."
    ],
    correctAnswer: 2,
    hint: "What happens when the same number of gas particles is forced into a smaller volume?",
    explanation: "When volume decreases while keeping temperature constant (Boyle’s Law), the particles remain at the same average kinetic energy (since T is constant), but they now occupy a smaller space. This means the particles will collide with the walls more frequently, increasing pressure. The particles don’t move faster, but they have less distance to travel between collisions, so the frequency of collisions increases."
  },
  {
    question: `<p>A sample of substance X has a boiling point significantly higher than other substances of similar molar mass. It is known that X contains hydrogen, carbon, and oxygen, and its molecules are capable of both accepting and donating hydrogen bonds. Which of the following best explains this unusually high boiling point?</p>`,
    choices: [
      "Substance X must be an ionic compound, which explains the strong electrostatic interactions and high boiling point.",
      "The high boiling point is a result of extensive London dispersion forces due to the large number of electrons in the molecule.",
      "Substance X forms a network of hydrogen bonds that significantly increases the amount of energy required to separate the molecules.",
      "The molecular structure of substance X contains multiple polar bonds that cancel out, leading to high dipole-dipole attractions."
    ],
    correctAnswer: 2,
    hint: "Consider both the capability of hydrogen bonding and how that affects boiling point compared to dipole and dispersion forces.",
    explanation: "Although London dispersion and dipole-dipole interactions affect boiling point, the most significant factor for a small molecule with H, O, and C that both donates and accepts H-bonds is **hydrogen bonding**. This suggests it may be something like glycerol or a polyalcohol. These compounds form **extensive hydrogen bonding networks**. Hydrogen bonding requires more energy to overcome than dispersion or dipole-dipole forces, explaining the abnormally high boiling point. It's not ionic, and cancellation of dipoles reduces attractions, not increases them."
  },

  {
    question: `<p>A container holds 1.00 mol of helium gas and 1.00 mol of sulfur hexafluoride (SF₆) gas at the same temperature and pressure. Which of the following statements is true regarding the kinetic energies and molecular speeds of the two gases?</p>`,
    choices: [
      "Both gases have the same average molecular speed because they are at the same temperature.",
      "Helium atoms have higher average kinetic energy than SF₆ molecules because they are lighter.",
      "Both gases have the same average kinetic energy, but helium atoms move significantly faster.",
      "SF₆ molecules move faster because they are heavier and collide more frequently with the container walls."
    ],
    correctAnswer: 2,
    hint: "Temperature determines kinetic energy. Mass affects speed. Apply both concepts together.",
    explanation: "At the same temperature, **all ideal gases have the same average kinetic energy**, regardless of molar mass. However, kinetic energy is related to mass and velocity by the equation \\( KE = \\frac{1}{2}mv^2 \\). Since helium is much lighter than SF₆, its particles must move significantly faster to have the same kinetic energy. So, while average KE is the same, helium has **much higher average speed**."
  },

  {
    question: `<p>A mixture contains equal masses of ethanol (C₂H₅OH) and hexane (C₆H₁₄). When the liquid is placed in an open container, it is observed that the ethanol evaporates more slowly than the hexane. Which of the following most accurately explains this observation?</p>`,
    choices: [
      "Ethanol is more volatile because of its greater molar mass.",
      "Hexane is less polar than ethanol, so it evaporates slower due to reduced intermolecular forces.",
      "Ethanol experiences hydrogen bonding which significantly raises its boiling point and lowers its vapor pressure.",
      "Hexane has ionic bonds, causing it to evaporate quickly under normal conditions."
    ],
    correctAnswer: 2,
    hint: "Volatility and evaporation rate are directly related to vapor pressure, which depends on IMF.",
    explanation: "Ethanol forms hydrogen bonds due to the hydroxyl (–OH) group, leading to strong intermolecular forces. These forces require more energy to overcome, meaning fewer molecules escape to the gas phase at a given temperature. Hexane only experiences London dispersion forces, which are much weaker. Therefore, **hexane evaporates faster**, while ethanol has **lower vapor pressure** and evaporates more slowly. Ionic bonding does not apply to hexane, a molecular compound."
  },
  {
    question: `<p>(Calculation) A container holds 0.500 mol of oxygen gas at 25°C and 1.00 atm. What is the approximate volume of the container? (R = 0.0821 L·atm/mol·K)</p>`,
    choices: [
      "12.3 L",
      "10.2 L",
      "14.6 L",
      "11.5 L"
    ],
    correctAnswer: 0,
    hint: "Use the ideal gas law: \\( PV = nRT \\).",
    explanation: `Given:
    - \\( n = 0.500 \\) mol
    - \\( T = 25°C = 298 \\text{ K} \\)
    - \\( P = 1.00 \\text{ atm} \\)
Use the ideal gas law:
    \\[
    V = \\frac{nRT}{P} = \\frac{(0.500)(0.0821)(298)}{1.00} \\approx 12.3 \\text{ L}
    \\]
    So the volume is approximately 12.3 L.`
  },
  {
    question: `<p>Which of the following best explains why iodine (I₂) is a solid at room temperature while chlorine (Cl₂) is a gas, even though both are diatomic and nonpolar?</p>`,
    choices: [
      "Iodine molecules are more polar than chlorine molecules.",
      "Chlorine has more hydrogen bonding than iodine.",
      "Iodine has more electrons and larger surface area, leading to stronger London dispersion forces.",
      "Chlorine has stronger dipole-dipole forces than iodine, keeping it in the gas phase."
    ],
    correctAnswer: 2,
    hint: "What kind of intermolecular force is present in both I₂ and Cl₂?",
    explanation: "Both iodine and chlorine are nonpolar molecules, so they interact through London dispersion forces only. Iodine has more electrons and a larger molecular size, which increases polarizability and leads to stronger dispersion forces. These stronger attractions between I₂ molecules allow them to stick together in the solid phase at room temperature, whereas Cl₂ remains a gas."
  },
  {
    question: `<p>When NaCl is dissolved in water, the solution’s freezing point decreases. Which of the following best explains this colligative property on the molecular level?</p>`,
    choices: [
      "NaCl introduces heat into the solution, lowering its freezing point.",
      "NaCl interferes with water's hydrogen bonding network, preventing crystal formation.",
      "Na⁺ and Cl⁻ ions form stronger bonds with water molecules, which pull heat from the solution.",
      "The solution becomes more dense, reducing the freezing point due to pressure changes."
    ],
    correctAnswer: 1,
    hint: "Focus on how solute particles affect the ability of the solvent to organize into a solid phase.",
    explanation: "Colligative properties such as freezing point depression are due to the **number of solute particles** disrupting the **orderly arrangement of solvent molecules** into a solid. When NaCl dissolves, it dissociates into Na⁺ and Cl⁻. These ions interfere with water's ability to form hydrogen bonds in a crystalline lattice (ice), requiring **a lower temperature** to freeze. This is why salt is used to melt ice on roads—it **lowers the freezing point** of water."
  },
  {
    question: `<p>Which of the following most accurately describes the movement of molecules in a sample of gas at a given temperature?</p>`,
    choices: [
      "All molecules move at the same speed because they are at the same temperature.",
      "Molecular speeds vary, with most around an average speed; this is described by the Maxwell-Boltzmann distribution.",
      "Heavier molecules move faster than lighter ones due to greater inertia at constant temperature.",
      "Only the fastest molecules contribute to pressure because slower ones do not hit the container walls."
    ],
    correctAnswer: 1,
    hint: "Look up the shape of the Maxwell-Boltzmann curve and what it shows about molecular motion.",
    explanation: "At a given temperature, not all gas molecules move at the same speed. The Maxwell-Boltzmann distribution shows that molecular speeds follow a curve: some particles move slowly, some move quickly, and most are around a certain average. Heavier molecules move more slowly at the same temperature due to kinetic energy being dependent on both mass and velocity. All molecules contribute to pressure because all collide with the container walls."
  },
  {
    question: `<p>Which of the following observations provides the strongest evidence that gas particles experience negligible intermolecular forces under ideal conditions?</p>`,
    choices: [
      "Gases can be compressed much more than liquids or solids.",
      "Gases expand to fill any container regardless of shape or volume.",
      "Gases at low pressures and high temperatures closely follow the ideal gas law.",
      "Gases condense into liquids at low temperatures."
    ],
    correctAnswer: 2,
    hint: "Which observation shows the gas behaves in accordance with kinetic molecular theory?",
    explanation: "Under ideal conditions (high T, low P), gases behave according to the assumptions of kinetic molecular theory — including no intermolecular forces. The fact that gases follow the ideal gas law under such conditions supports this assumption. The other options are true about gases but do not directly relate to the absence of attractive forces."
  },
  {
    question: `<p>(Calculation) A 3.00 L sample of helium gas at 2.00 atm and 300 K is compressed to 1.00 L at constant temperature. What is the final pressure of the gas?</p>`,
    choices: [
      "0.67 atm",
      "6.00 atm",
      "3.00 atm",
      "1.50 atm"
    ],
    correctAnswer: 1,
    hint: "Use Boyle’s Law: \\( P_1V_1 = P_2V_2 \\) since temperature and moles are constant.",
    explanation: `Given: \\( P_1 = 2.00 \\) atm, \\( V_1 = 3.00 \\) L, \\( V_2 = 1.00 \\) L  
Use Boyle's Law: \\( P_1V_1 = P_2V_2 \\)  
\\[
2.00 \\cdot 3.00 = P_2 \\cdot 1.00 \\\\
6.00 = P_2 \\\\
P_2 = 6.00 \\text{ atm}
\\]  
Therefore, the final pressure is 6.00 atm when the volume is compressed to one-third its original size at constant temperature.`
  },
  {
    question: `<p>A student places 100. mL of water and 100. mL of ethanol in an open beaker and notices that the liquid level decreases over time. Which of the following best explains this observation?</p>`,
    choices: [
      "The water and ethanol form an azeotrope that decomposes in air.",
      "Only the ethanol is evaporating because it is more volatile.",
      "Both liquids are evaporating, but ethanol evaporates faster due to weaker intermolecular forces.",
      "The mixture is undergoing a chemical reaction that releases vapor."
    ],
    correctAnswer: 2,
    hint: "Think about volatility and strength of intermolecular forces in each liquid.",
    explanation: "Ethanol is more volatile than water because it has weaker hydrogen bonding and a lower boiling point. Both ethanol and water evaporate in open air, but ethanol does so more readily. This results in a faster decrease in volume due to the higher vapor pressure of ethanol. The evaporation is a physical change, not a chemical reaction or decomposition."
  },
  {
    question: `<p>Which of the following best explains why salt (NaCl) increases the boiling point of water when dissolved in it?</p>`,
    choices: [
      "The presence of ions raises the vapor pressure of the solution, allowing it to boil faster.",
      "Salt increases the kinetic energy of the water molecules, making them escape the surface more easily.",
      "Dissolved ions disrupt hydrogen bonding between water molecules, making boiling easier.",
      "The dissolved ions lower the vapor pressure, requiring a higher temperature for boiling to occur."
    ],
    correctAnswer: 3,
    hint: "How do solute particles affect vapor pressure and phase changes?",
    explanation: "This is an example of a colligative property: boiling point elevation. When NaCl dissolves in water, it dissociates into Na⁺ and Cl⁻ ions, increasing the number of particles in solution. These ions reduce the number of water molecules at the surface that can escape as vapor, thereby lowering vapor pressure. As a result, a higher temperature is needed for the vapor pressure to match atmospheric pressure, raising the boiling point."
  },
  {
    question: `<p>A student is analyzing two different samples: one is pure CO₂ gas, and the other is a mixture of air and water vapor. Which of the following statements best compares the behaviors of these substances with respect to intermolecular forces and physical states at room temperature?</p>`,
    choices: [
      "CO₂ is a solid due to strong dipole-dipole forces; water vapor is a gas due to weak ionic interactions.",
      "Both substances are gases, but CO₂ is polar and undergoes hydrogen bonding while water vapor does not.",
      "CO₂ is nonpolar and only experiences dispersion forces; water vapor is polar and experiences hydrogen bonding.",
      "Air is composed of covalent bonds and therefore must be a solid while CO₂ remains gaseous."
    ],
    correctAnswer: 2,
    hint: "Start by identifying polarity and then link that to IMF.",
    explanation: "CO₂ is a **nonpolar** linear molecule and experiences only **London dispersion forces**, which are weak. Water vapor, though a gas, is highly **polar** and experiences **hydrogen bonding** in liquid or solid phase, but the molecules can still interact via dipole-dipole attractions in vapor form. Both are gases at room temperature, but water has much **stronger IMFs** than CO₂, explaining its higher boiling point and different physical behavior."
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