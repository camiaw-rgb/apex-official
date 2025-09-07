const questions = [
  {
    question: `<p>The diagram below shows how water can adhere to the xylem in the stems of plants, which contributes to water movement in the plant.</p><img src="https://i.ibb.co/3m1nLz0d/Screen-Shot-2025-07-02-at-3-21-16-AM.png" width="300"><p>Which of the following best explains how water is able to move upward from the roots of a plant, through its xylem in the stem, and out to the leaves?</p>`,
    choices: [
      "Water is polar, and the walls of the xylem are nonpolar. Water molecules have the ability to form hydrogen bonds with one another but not with the xylem walls.",
      "Water is nonpolar, and the walls of the xylem are polar. Water molecules are able to form hydrogen bonds with the xylem walls, and they are pulled up the xylem.",
      "Water and the xylem are both nonpolar. Water molecules have the ability to form hydrogen bonds with one another but not with the xylem walls.",
      "Water and the xylem are both polar. Water molecules have the ability to form hydrogen bonds with each other and with the walls of the xylem."
    ],
    correctAnswer: 3,
    hint: "Think about the polarity of water and how hydrogen bonding allows it to interact with other polar substances.",
    explanation: "Step 1: Water is a polar molecule due to its bent shape and electronegativity difference between oxygen and hydrogen.\nStep 2: The cell walls of xylem are composed of cellulose, which is also polar.\nStep 3: Because both water and xylem walls are polar, water can adhere to the walls through hydrogen bonding.\nStep 4: This adhesion helps water resist gravity and move upward through capillary action in the xylem.\nTherefore, both water and the xylem are polar, and water is able to form hydrogen bonds with both itself and the xylem walls."
  },
  {
    question: `<p>Humans produce sweat as a cooling mechanism to maintain a stable internal temperature. Which of the following best explains how the properties of water contribute to this physiological process?</p>`,
    choices: [
      "The high specific heat capacity of water allows the body to absorb a large amount of excess heat energy.",
      "The high heat of vaporization of water allows the body to remove excess heat through a phase change of water from liquid to gas.",
      "The high surface tension of water contributes to the physical process by which water leaves the body.",
      "The high melting temperature of water allows the body to remove excess heat through a phase change of water from solid to liquid."
    ],
    correctAnswer: 1,
    hint: "Focus on what happens to water when you sweat and it evaporates from your skin.",
    explanation: "Step 1: When the body heats up, it releases sweat to the surface of the skin.\nStep 2: The sweat (liquid water) absorbs heat energy from the body in order to evaporate.\nStep 3: Water has a high heat of vaporization, meaning it takes a lot of energy to convert it from liquid to gas.\nStep 4: As water evaporates, it removes that heat from the body, resulting in cooling.\nThis process is why sweating is such an effective way to regulate body temperature."
  },
  {
    question: `<p>Water and ammonia interact to form hydrogen bonds, as represented in Figure 1 below.</p><img src="https://i.ibb.co/G3HLQTH7/Screen-Shot-2025-07-02-at-3-21-54-AM.png" width="300"><p>Which statement best helps explain the formation of the hydrogen bond represented in the figure?</p>`,
    choices: [
      "The oxygen has a partial positive charge, and the nitrogen has a partial negative charge",
      "The nitrogen has a partial negative charge, and the hydrogen attached to the oxygen has a partial positive charge",
      "The hydrogen attached to the oxygen has a partial negative charge, and the nitrogen also has a partial negative charge",
      "The nitrogen has a partial positive charge, and the hydrogen attached to the oxygen also has a partial positive charge"
    ],
    correctAnswer: 1,
    hint: "Hydrogen bonds occur when a hydrogen atom is covalently bonded to a highly electronegative atom and is attracted to another electronegative atom.",
    explanation: "In water, oxygen is more electronegative than hydrogen, creating a partial negative charge on the oxygen and a partial positive charge on the hydrogen. In ammonia, nitrogen is more electronegative than hydrogen, resulting in a partial negative charge on nitrogen and a partial positive charge on the hydrogen attached to it. The partial positive charge is attracted to the partial negative charge on the nitrogen in ammonia, forming a hydrogen bond."
  },
{
  question: `<p>Figure 1 below shows water molecules at the air-water interface at the surface of a pond.</p><img src="https://i.ibb.co/xtBqZQLP/Screen-Shot-2025-07-02-at-3-22-20-AM.png" width="500"><p>Based on Figure 1, which of the following best describes how the properties of water at an air-water interface enable an insect to walk on the water's surface?</p>`,
  choices: [
    "Covalent bonds between water molecules and the air above provide cohesion, which causes tiny bubbles to form under the feet of the insect.",
    "Ionic bonds between molecules at the surface of the water provide an electric charge, which attracts the feet of the insect, keeping it on the surface.",
    "Polar covalent bonds between molecules at the surface of the water provide adhesion, which supports the weight of the insect.",
    "Hydrogen bonds between molecules at the surface of the water provide surface tension, which allows the water surface to deform but not break under the insect."
  ],
  correctAnswer: 3,
  hint: "Think about what kind of intermolecular force allows water to hold itself together at the surface.",
  explanation: "Step 1: Water molecules are polar, meaning they have partial positive and negative charges.\nStep 2: This polarity allows them to form hydrogen bonds with neighboring water molecules.\nStep 3: At the air-water interface, these hydrogen bonds create a cohesive force known as surface tension.\nStep 4: Surface tension allows the water surface to behave like a stretched membrane.\nStep 5: This surface tension can support light objects, like the legs of an insect, without breaking.\nTherefore, the hydrogen bonds at the surface allow insects to walk on water."
},
{
  question: `<p>As shown in the diagram below, when environmental temperatures drop below freezing, a layer of ice typically forms on the surface of bodies of freshwater such as lakes and rivers.</p><img src="https://i.ibb.co/XZCQsFJj/Screen-Shot-2025-07-02-at-3-22-49-AM.png" width="300"><p>Which of the following best describes how the structure of ice benefits the organisms that live in the water below?</p>`,
  choices: [
    "The water molecules in ice are closer together than those in liquid water, so the ice prevents the passage of air to the water, maintaining a constant gas mixture in the water.",
    "The water molecules in ice are closer together than those in liquid water, so the ice forms a barrier that protects the organisms in the water from the freezing air temperatures.",
    "The water molecules in ice are farther apart than those in liquid water, so the ice floats, maintaining the warmer, denser water at the lake bottom.",
    "The water molecules in ice are farther apart than those in liquid water, so the ice floats, preventing the escape of gases from the liquid water."
  ],
  correctAnswer: 2,
  hint: "Think about the density of ice compared to liquid water and why ice floats.",
  explanation: "Step 1: Water molecules arrange themselves in a crystalline structure when frozen, due to hydrogen bonding.\nStep 2: This structure forces the molecules to be farther apart than in liquid water, making ice less dense.\nStep 3: Because of this lower density, ice floats on the surface.\nStep 4: The floating ice insulates the water beneath, preventing the entire body of water from freezing solid.\nStep 5: This helps aquatic organisms survive cold temperatures by preserving liquid water below the ice layer."
},
{
  question: `<p>Which of the following is most directly responsible for water’s unique properties?</p>`,
  choices: [
    "It contains oxygen atoms",
    "It contains hydrogen atoms",
    "It is an ionic compound",
    "It forms hydrogen bonds"
  ],
  correctAnswer: 3,
  hint: "Think about what type of interaction allows water to have high cohesion, adhesion, and high heat capacity.",
  explanation: "Step 1: Water is made of hydrogen and oxygen, but it is not an ionic compound — it is a polar covalent molecule.\nStep 2: The polarity of the water molecule causes partial charges on the hydrogen and oxygen atoms.\nStep 3: These partial charges allow water molecules to attract each other via hydrogen bonds.\nStep 4: Hydrogen bonding is responsible for water’s high surface tension, boiling point, heat of vaporization, and cohesion.\nTherefore, hydrogen bonding is the key factor behind water’s unique properties."
},
{
  question: `<p>Which of the following is responsible for the cohesive property of water?</p>`,
  choices: [
    "Hydrogen bonds between the oxygen atoms of two adjacent water molecules",
    "Covalent bonds between the hydrogen atoms of two adjacent water molecules",
    "Hydrogen bonds between the oxygen atom of one water molecule and a hydrogen atom of another water molecule",
    "Covalent bonds between the oxygen atom of one water molecule and a hydrogen atom of another water molecule"
  ],
  correctAnswer: 2,
  hint: "Cohesion refers to water sticking to itself. Think about which weak intermolecular force allows this to happen.",
  explanation: "Step 1: Each water molecule is polar, with a partial negative charge on the oxygen and a partial positive charge on the hydrogens.\nStep 2: The partial charges allow water molecules to form hydrogen bonds with neighboring water molecules.\nStep 3: Specifically, the hydrogen bond forms between the oxygen of one molecule and the hydrogen of another.\nStep 4: This hydrogen bonding is what causes cohesion — water molecules sticking to each other.\nThus, hydrogen bonds between the oxygen of one and the hydrogen of another are responsible for water’s cohesive property."
},
{
  question: `<p>A feature of organic compounds NOT found in inorganic compounds is the presence of</p>`,
  choices: [
    "ionizing chemical groups",
    "electrons",
    "carbon atoms covalently bonded to each other",
    "oxygen"
  ],
  correctAnswer: 2,
  hint: "What is the defining structural backbone of organic molecules?",
  explanation: "Step 1: Organic compounds are defined as molecules that contain carbon.\nStep 2: In particular, organic molecules often have chains or rings of carbon atoms covalently bonded to each other.\nStep 3: While inorganic compounds may contain carbon or oxygen, they do not contain chains of covalently bonded carbon atoms.\nStep 4: Electrons, ionizing groups, and oxygen are all found in both organic and inorganic compounds.\nTherefore, the presence of covalently bonded carbon atoms is the defining difference."
},
{
  question: `<p>Amylase is an enzyme that converts carbohydrate polymers into monomers. Glycogen synthase is one of the enzymes involved in converting carbohydrate monomers into polymers.</p><p>Which of the following best explains the reactions of these enzymes?</p>`,
  choices: [
    "Amylase aids in the removal of a water molecule to break covalent bonds whereas glycogen synthase aids in the addition of a water molecule to form covalent bonds.",
    "Amylase aids in the addition of a water molecule to break covalent bonds whereas glycogen synthase aids in the removal of a water molecule to form covalent bonds.",
    "Amylase aids in the addition of a water molecule to form covalent bonds whereas glycogen synthase aids in the removal of a water molecule to break covalent bonds.",
    "Amylase aids in the removal of a water molecule to form covalent bonds whereas glycogen synthase aids in the addition of a water molecule to break covalent bonds."
  ],
  correctAnswer: 1,
  hint: "Think about which reaction involves hydrolysis and which involves dehydration synthesis.",
  explanation: "Step 1: Amylase is involved in breaking down complex carbohydrates (polymers) into simple sugars (monomers).\nStep 2: This breakdown involves hydrolysis — the addition of water to break covalent bonds.\nStep 3: Glycogen synthase builds carbohydrate polymers, which is a dehydration synthesis reaction.\nStep 4: In dehydration synthesis, water is removed to allow covalent bonds to form between monomers.\nTherefore, amylase uses water to break bonds and glycogen synthase removes water to form bonds."
},
{
  question: `<p>Figure 1 below represents a common process that occurs in organisms.</p><img src="https://i.ibb.co/35g2NtkX/Screen-Shot-2025-07-02-at-3-23-39-AM.png" width="300"><p>Which of the following is an accurate description of the process shown in Figure 1?</p>`,
  choices: [
    "The linking of amino acids with an ionic bond as an initial step in the protein synthesis process",
    "The formation of a more complex carbohydrate with the covalent bonding of two simple sugars",
    "The hydrolysis of amino acids with the breaking of covalent bonds with the release of water",
    "The formation of a covalent peptide bond in a dehydration synthesis reaction"
  ],
  correctAnswer: 3,
  hint: "Pay attention to whether water is released or consumed and what type of bond is formed.",
  explanation: "Step 1: The diagram shows two amino acids combining to form a larger molecule and water is released in the process.\nStep 2: This indicates a dehydration synthesis reaction, since a water molecule is removed.\nStep 3: The bond that forms between the nitrogen of one amino acid and the carbon of another is a covalent peptide bond.\nStep 4: This peptide bond is the type of linkage found in proteins.\nSo, the correct description is the formation of a covalent peptide bond during dehydration synthesis."
},
{
  question: `<p>Figure 1. Formation of a bond</p><img src="https://i.ibb.co/CpqrT6Nx/Screen-Shot-2025-07-02-at-3-24-57-AM.png" width="300"><p>Which of the following best describes the formation of the bond shown above in Figure 1?</p>`,
  choices: [
    "An ionic bond is formed between a carbon atom of one amino acid and the nitrogen atom of the other amino acid.",
    "An ionic bond is formed when the negative charge of a group is balanced by the positive charge of a hydrogen ion.",
    "A covalent bond is formed between a carbon atom and a nitrogen atom along with the formation of H<sub>2</sub>O",
    "A covalent bond is formed that replaces the hydrogen bond between the group and the atom."
  ],
  correctAnswer: 2,
  hint: "Look at which atoms are joining together and whether water is removed or not.",
  explanation: "Step 1: The figure shows two amino acids linking together to form a peptide bond.\nStep 2: A covalent bond forms between the carbon of the carboxyl group and the nitrogen of the amino group.\nStep 3: A molecule of water (H<sub>2</sub>O) is released in this reaction — this confirms it is dehydration synthesis.\nStep 4: The resulting bond is a covalent peptide bond, not ionic.\nThus, the bond shown is a covalent bond between C and N with the release of H<sub>2</sub>O."
},
{
  question: `<p><img src="https://i.ibb.co/MD85gC2X/Screen-Shot-2025-07-02-at-3-25-51-AM.png" width="300"></p><p>Which of the following statements best describes how organisms such as rabbits obtain the carbon necessary for building biological molecules?</p>`,
  choices: [
    "Rabbits eat plants and use energy absorbed from the plants to make carbon atoms from electrons, protons, and neutrons in the air.",
    "Rabbits eat plants and break down plant molecules to obtain carbon and other atoms that they rearrange into new carbon-containing molecules.",
    "Rabbits eat plants and use water absorbed from the plants to hydrolyze , which the rabbits breathe in from the air and use as a carbon source.",
    "Rabbits eat plants and make carbon-containing molecules by using carbon atoms that the plants absorbed from the soil and stored in the cells of their leaves."
  ],
  correctAnswer: 1,
  hint: "Think about where carbon comes from in the food chain and how consumers use it.",
  explanation: "Step 1: Plants use carbon dioxide from the air to make carbohydrates during photosynthesis.\nStep 2: When rabbits eat plants, they consume these carbohydrates.\nStep 3: The rabbit digests and breaks down these plant molecules into smaller parts.\nStep 4: The carbon in the digested plant matter is then used by the rabbit to build its own biological molecules.\nTherefore, rabbits get carbon by breaking down carbon-rich plant molecules and using the atoms to synthesize new molecules."
},
{
  question: `<p><img src="https://i.ibb.co/S4jBmGSz/Screen-Shot-2025-07-02-at-3-26-15-AM.png" width="300"></p><p>Which of the following best describes the effect of a greater number of cysteine amino acids on the stability of the proteins?</p>`,
  choices: [
    "The change has no effect on the stability of the protein because only one type of amino acid is involved.",
    "The change leads to increased protein stability because of an increased number of S–S bonds in the tertiary structure of the proteins.",
    "The change leads to decreased protein stability because of an increased number of S–S bonds in the tertiary structure of the proteins.",
    "The change leads to increased protein stability only when the added cysteine amino acids are next to other cysteine amino acids in the primary structure."
  ],
  correctAnswer: 1,
  hint: "Consider the type of bonds that cysteine forms and how they influence the protein’s tertiary structure.",
  explanation: "Step 1: Cysteine amino acids contain sulfur atoms in their R-groups.\nStep 2: When two cysteine residues are in proximity, they can form disulfide bonds (S–S).\nStep 3: These disulfide bonds stabilize the tertiary structure of the protein by forming covalent cross-links.\nStep 4: The more cysteines present, the more potential disulfide bonds can form, increasing the protein’s structural stability.\nThus, more cysteine leads to more S–S bonds and greater protein stability."
},
{
  question: `<p>The molecular structures of linoleic acid and palmitic acid, two naturally occurring substances, are shown in the figure.</p><img src="https://i.ibb.co/rRJXhnst/Screen-Shot-2025-07-02-at-3-26-48-AM.png" width="600"><p>Based on the molecular structures shown in the figure, which molecule is likely to be solid at room temperature?</p>`,
  choices: [
    "Linoleic acid, because the absence of carbon–carbon double bonds allows the molecules to pack closely together.",
    "Linoleic acid, because the presence of carbon–carbon double bonds prevents the molecules from packing closely together.",
    "Palmitic acid, because the absence of carbon–carbon double bonds allows the molecules to pack closely together.",
    "Palmitic acid, because the presence of carbon–carbon double bonds prevents the molecules from packing closely together."
  ],
  correctAnswer: 2,
  hint: "Think about how double bonds in a fatty acid chain affect its shape and how well it packs together.",
  explanation: "Step 1: Saturated fatty acids, like palmitic acid, have only single carbon–carbon bonds.\nStep 2: This allows them to remain straight and pack closely together, forming solids at room temperature.\nStep 3: Unsaturated fatty acids, like linoleic acid, contain carbon–carbon double bonds which introduce kinks in the molecule.\nStep 4: These kinks prevent close packing, making them more likely to be liquids at room temperature.\nThus, palmitic acid is solid at room temperature because it lacks double bonds and can pack tightly."
},
{
  question: `<p>The figure below shows a model of the exchange of matter between the organisms that live together in an aquarium. The model includes matter exchange between plants, fish, and bacteria. The bacteria are represented by rod-shaped organisms living in the gravel at the bottom of the aquarium. <br> <img src="https://i.ibb.co/bgSkYWyZ/Screen-Shot-2025-07-02-at-3-27-09-AM.png" width="300"></p><p>Which of the following statements best describes how molecules released by the fish become nutrients for the plants?</p>`,
  choices: [
    "The carbon dioxide molecules released by the fish are converted by the bacteria to oxygen atoms, which are used by the plants to make water molecules.",
    "The oxygen molecules released by the fish are converted by the bacteria to ammonia molecules, which are used by the plants to make lipids and fatty acids.",
    "The nitrites released by the fish are converted by the bacteria to carbon dioxide molecules, which are used by the plants to make carbohydrates.",
    "The ammonia molecules released by the fish are converted by the bacteria to nitrates, which are used by the plants to make proteins and nucleic acids."
  ],
  correctAnswer: 3,
  hint: "Think about the nitrogen cycle in aquatic systems and which form of nitrogen plants absorb.",
  explanation: "Step 1: Fish excrete nitrogen waste in the form of ammonia (NH₃).\nStep 2: Nitrifying bacteria in the gravel first convert ammonia to nitrites (NO₂⁻).\nStep 3: Other bacteria then convert the nitrites to nitrates (NO₃⁻).\nStep 4: Plants can absorb these nitrates and use the nitrogen to synthesize important biomolecules like proteins and nucleic acids.\nSo, the ammonia from the fish is processed by bacteria into plant-usable nitrates."
},
{
  question: `<p><img src="https://i.ibb.co/60dxNntD/Screen-Shot-2025-07-02-at-3-28-51-AM.png" width="300"></p><p>Which of the following conclusions is most clearly supported by the representations of nucleic acid #1 and nucleic acid #2?</p>`,
  choices: [
    "Nucleic acid #1 contains only purines, whereas nucleic acid #2 contains only pyrimidines.",
    "Nucleic acid #1 contains the sugar ribose, whereas nucleic acid #2 contains the sugar deoxyribose.",
    "Nucleic acid #1 contains positively charged phosphate groups, whereas nucleic acid #2 does not.",
    "Nucleic acid #1 contains adenine–thymine base pairs, whereas nucleic acid #2 does not."
  ],
  correctAnswer: 3,
  hint: "Look at the base pairings in the diagrams and compare them to the bases found in DNA versus RNA.",
  explanation: "Step 1: Nucleic acid #1 shows a double helix with paired bases.\nStep 2: It includes thymine, which is only found in DNA — not RNA.\nStep 3: Nucleic acid #2 lacks base pairing entirely, suggesting it may be a single-stranded molecule like RNA.\nStep 4: Because RNA contains uracil instead of thymine, and #2 shows no thymine, it's not DNA.\nSo, the best-supported conclusion is that nucleic acid #1 has adenine–thymine base pairs, while nucleic acid #2 does not."
},
{
  question: `<p>A mutation in the gene coding, for a single-polypeptide enzyme results in the substitution of the amino acid serine, which has a polar R group, by the amino acid phenylalanine, which has a non-polar R group. When researchers test the catalysis of the normal enzyme and the mutated enzyme, they find that the mutated enzyme has a much lower activity than the normal enzyme does.</p><p>Which of the following most likely explains how the amino acid substitution has resulted in decrease catalytic activity by the mutated enzyme?</p>`,
  choices: [
    "The substitution decreased the mass of the enzyme so that the mutated enzyme binds more weakly to the substrate than the normal enzyme does.",
    "The substitution altered the secondary and tertiary structure of the enzyme so that the mutated enzyme folds into a different shape than the normal enzyme does.",
    "The substitution caused many copied of the mutated enzyme to cluster together and compete for substrate to bind.",
    "The substitution caused the directionality of the enzyme to change such that the amino terminus of the normal enzyme has become the carboxyl terminus of the mutated enzyme."
  ],
  correctAnswer: 1,
  hint: "Focus on how a change in polarity might affect the protein’s folding and function.",
  explanation: "Step 1: Serine has a polar R-group and can form hydrogen bonds and interact with polar environments.\nStep 2: Replacing serine with phenylalanine introduces a non-polar, bulky side chain.\nStep 3: This change can disrupt hydrogen bonding and alter the enzyme's secondary and tertiary structure.\nStep 4: If the enzyme folds differently, its active site may change shape and no longer bind the substrate effectively.\nSo, the loss of catalytic activity likely results from the enzyme folding into a less functional shape."
},
{
  question: `<p>A mutation in the gene coding, for a single-polypeptide enzyme results in the substitution of the amino acid serine, which has a polar R group, by the amino acid phenylalanine, which has a non-polar R group. When researchers test the catalysis of the normal enzyme and the mutated enzyme, they find that the mutated enzyme has a much lower activity than the normal enzyme does.</p><p>Which of the following most likely explains how the amino acid substitution has resulted in decrease catalytic activity by the mutated enzyme?</p>`,
  choices: [
    "The substitution decreased the mass of the enzyme so that the mutated enzyme binds more weakly to the substrate than the normal enzyme does.",
    "The substitution altered the secondary and tertiary structure of the enzyme so that the mutated enzyme folds into a different shape than the normal enzyme does.",
    "The substitution caused many copied of the mutated enzyme to cluster together and compete for substrate to bind.",
    "The substitution caused the directionality of the enzyme to change such that the amino terminus of the normal enzyme has become the carboxyl terminus of the mutated enzyme."
  ],
  correctAnswer: 1,
  hint: "Consider how changing a polar residue to a non-polar one might affect the enzyme’s 3D structure.",
  explanation: "Step 1: Serine is polar and hydrophilic, allowing it to form hydrogen bonds and stabilize the enzyme’s structure.\nStep 2: Phenylalanine is nonpolar and hydrophobic, which could disrupt existing interactions in the protein’s structure.\nStep 3: This change can lead to misfolding of the enzyme, altering its active site.\nStep 4: A misfolded active site may not recognize or bind the substrate effectively, reducing catalytic activity.\nSo, the enzyme’s decreased activity likely results from misfolding due to the polarity change."
},
{
  question: `<p><img src="https://i.ibb.co/DgQnG2xv/Screen-Shot-2025-07-02-at-4-33-18-AM.png" width="600"></p><p>The sequences for two short fragments of DNA are shown above. Which of the following is one way in which these two segments would differ?</p>`,
  choices: [
    "Segment 1 would not code for mRNA because both strands have T, a base not found in RNA.",
    "Segment 1 would be more soluble in water than segment 2 because it has more phosphate groups.",
    "Segment 1 would become denatured at a lower temperature than would segment 2 because A–T base pairs have two hydrogen bonds whereas G–C base pairs have three.",
    "Segment 1 must be from a prokaryote because it has predominantly A–T base pairs."
  ],
  correctAnswer: 2,
  hint: "Think about which base pairs are stronger and how that affects DNA stability.",
  explanation: "Step 1: A–T pairs are held together by 2 hydrogen bonds; G–C pairs have 3.\nStep 2: More G–C content means stronger bonding and higher melting temperature.\nStep 3: Segment 1 has mostly A–T base pairs, while Segment 2 has mostly G–C base pairs.\nStep 4: This means Segment 1 would denature (or melt) at a lower temperature.\nThus, Segment 1 is less thermally stable than Segment 2 due to fewer hydrogen bonds."
},
{
  question: `<p>Which of the following best describes how amino acids affect the tertiary structure of a protein?</p>`,
  choices: [
    "The number of amino acids determines the tertiary structure of the protein.",
    "The interactions of the different R-groups with other R-groups and with their environment determine the tertiary structure of the protein.",
    "The R-group of the last amino acid that is added to a growing polypeptide chain determines the next amino acid that is added to the chain.",
    "The sequence of the amino acids in the polypeptide chain determines the protein’s primary structure but has no effect on its tertiary structure."
  ],
  correctAnswer: 1,
  hint: "Think about the role of R-groups (side chains) in forming bonds and interactions within a folded protein.",
  explanation: "Step 1: The tertiary structure of a protein refers to the overall 3D folding of a single polypeptide chain.\nStep 2: This folding is largely determined by interactions between the side chains (R-groups) of the amino acids.\nStep 3: These interactions can include hydrogen bonds, ionic bonds, hydrophobic interactions, and disulfide bridges.\nStep 4: Therefore, the specific identity and position of each R-group influences how the protein folds.\nSo, it’s the interactions among R-groups that determine the tertiary structure."
},
{
  question: `<p>A student analyzed a viral genome and found that the genome had the following nucleotide composition:</p><p>• 28% adenine<br>• 20% thymine<br>• 35% cytosine<br>• 17% guanine</p><p>Which of the following best describes the structure of the viral genome?</p>`,
  choices: [
    "Double-stranded DNA",
    "Single-stranded DNA",
    "Double-stranded RNA",
    "Single-stranded RNA"
  ],
  correctAnswer: 1,
  hint: "Recall base-pairing rules and what unequal base percentages might indicate.",
  explanation: "Step 1: In double-stranded DNA, the amount of A should equal T, and C should equal G.\nStep 2: The composition here does not follow that rule: A ≠ T and C ≠ G.\nStep 3: This suggests that the genome is not double-stranded, since complementary base-pairing is absent.\nStep 4: Because thymine is present, the genome is DNA, not RNA.\nSo, the correct structure must be single-stranded DNA (ssDNA)."
},
{
  question: `<p>In a laboratory investigation, a student placed 10 mL of a 15% solution of a protein-digesting enzyme into a test tube. The student then added 1 cm of boiled egg white (which is primarily protein) to the test tube. The student recorded the initial temperature and pH of the mixture. At 2-minute intervals, the student recorded the height of the egg white in the test tube and gently stirred the solution. After 10 minutes, the student noted that the height of the egg white had decreased by 3 mm.</p><p>Which of the following is the most appropriate control for this investigation?</p>`,
  choices: [
    "A test tube containing 10 mL of water and a 1-cm piece of boiled egg white",
    "A test tube containing 10 mL of a 15% solution of a carbohydrate-digesting enzyme and a 1-cm piece of boiled egg white",
    "A test tube containing 10 mL of a 15% solution of a protein-digesting enzyme and a 1-cm piece of raw egg white",
    "A test tube containing 10 mL of a 30% solution of a protein-digesting enzyme and a 1-cm piece of boiled egg white"
  ],
  correctAnswer: 0,
  hint: "A good control removes the variable being tested so you can measure its effect.",
  explanation: "Step 1: The experimental setup involves a protein-digesting enzyme acting on boiled egg white.\nStep 2: A control setup should include all the same conditions except the active component being tested — the enzyme.\nStep 3: Removing the enzyme and using water instead allows us to see whether the protein breaks down on its own.\nStep 4: If no digestion occurs in the control, it supports the conclusion that the enzyme caused the change in the experiment.\nSo, a test tube with water and egg white is the best control."
},
{
  question: `<p>A researcher is studying the effects of temperature on enzyme activity. She adds the same amount of enzyme and substrate to five different test tubes and places each test tube in a water bath at a different temperature. She measures the reaction rate in each test tube and finds that it increases from 10°C to 37°C, but then decreases at 50°C and is almost zero at 80°C.</p><p>Which of the following best explains the decrease in reaction rate at 80°C?</p>`,
  choices: [
    "The substrate is used up faster at higher temperatures, reducing the amount available for reaction.",
    "The enzyme becomes denatured at high temperatures, causing a change in the shape of its active site.",
    "The reaction is inhibited by the accumulation of products at higher temperatures.",
    "The enzyme is more stable at lower temperatures and functions best in cold environments."
  ],
  correctAnswer: 1,
  hint: "Enzymes have an optimal temperature. Too much heat affects their structure.",
  explanation: "Step 1: Enzymes are proteins, and their function depends on the shape of the active site.\nStep 2: High temperatures can cause the protein to unfold or change shape — this is called denaturation.\nStep 3: A denatured enzyme cannot bind its substrate effectively, so the reaction rate drops.\nStep 4: At 80°C, the enzyme’s structure is likely disrupted, so little to no activity occurs.\nThus, the drop in rate at 80°C is due to enzyme denaturation and loss of proper structure."
},
{
  question: `<p>A scientist is studying an enzyme-catalyzed reaction in the laboratory. The scientist performs two trials of the reaction, one at pH 4 and one at pH 7. In the trial at pH 4, the enzyme activity is very low. In the trial at pH 7, the enzyme activity is much higher.</p><p>Which of the following most likely explains the difference in activity at pH 4 and pH 7?</p>`,
  choices: [
    "Enzymes are made of amino acids that are broken down at low pH.",
    "The reaction is endothermic at low pH and exothermic at neutral pH.",
    "Changes in pH affect the shape of the enzyme, which affects its ability to bind the substrate.",
    "There is more substrate available at pH 7 than at pH 4."
  ],
  correctAnswer: 2,
  hint: "The 3D structure of an enzyme depends on chemical interactions that pH can disrupt.",
  explanation: "Step 1: pH influences the charge on amino acid side chains, which can alter hydrogen bonding and ionic interactions.\nStep 2: These interactions are crucial for maintaining the enzyme's shape and active site configuration.\nStep 3: At extreme pH levels (like pH 4), the enzyme may change shape and no longer fit the substrate.\nStep 4: At pH 7, the enzyme maintains its proper structure and functions optimally.\nSo, enzyme activity is higher at pH 7 because the enzyme retains the correct shape."
},
{
  question: `<p>Figure 1 below represents a nucleic acid fragment that is made up of four nucleotides linked up together in a chain.<br><img src="https://i.ibb.co/3y6xtQ3b/Screen-Shot-2025-07-02-at-4-34-55-AM.png" width="300"><br><strong>Figure 1.</strong> Nucleic acid fragment</p><p>Which of the following characteristics of Figure 1 best shows that the fragment is RNA and not DNA?</p>`,
  choices: [
    "The 5′ to 3′ orientation of the nucleotide chain",
    "The identity of each nitrogenous base",
    "The charges on the phosphate groups",
    "The type of bond linking the nucleotides together"
  ],
  correctAnswer: 1,
  hint: "Focus on the structural difference between ribose and deoxyribose sugars.",
  explanation: `Step 1: To determine whether a nucleic acid is RNA or DNA, we need to examine its structural components.

Step 2: One of the main differences between DNA and RNA is the sugar in the nucleotide. DNA contains deoxyribose, which lacks an -OH group on the 2′ carbon of the sugar. RNA contains ribose, which has an -OH group on the 2′ carbon.

Step 3: In the figure, each sugar unit has two hydroxyl (-OH) groups visible: one on the 3′ carbon and one on the 2′ carbon. This indicates that the sugar is ribose.

Step 4: DNA would only show one -OH group (on the 3′ carbon), with just a hydrogen on the 2′ carbon.

Step 5: Therefore, the identity of the sugar — ribose — confirms that this is RNA.

So, the feature that best shows the molecule is RNA is the identity of the nitrogenous base sugar (ribose), which confirms it is RNA and not DNA.`
},
{
  question: `<p>DNA and RNA are nucleic acids that can store biological information based on the sequence of their nucleotide monomers. Figure 1 below shows a short segment of each of the two types of nucleic acids.<br><img src="https://i.ibb.co/tT1zgR6Y/Screen-Shot-2025-07-02-at-3-30-29-AM.png" width="300"><br><p>Which of the following best describes a structural difference between DNA and RNA?</p>`,
  choices: [
    "DNA contains four types of nitrogenous bases, whereas RNA contains only two types of nitrogenous bases.",
    "The backbone of DNA contains deoxyribose, whereas the backbone of RNA contains ribose.",
    "A DNA molecule is composed of two parallel strands with the same 5′ to 3′ directionality, whereas an RNA molecule is composed of only one 5′ to 3′ strand.",
    "Phosphate groups provide rigidity to DNA, but RNA is flexible and contains no phosphate groups."
  ],
  correctAnswer: 1,
  hint: "Think about the sugar molecule in the nucleic acid backbone — what does DNA have versus RNA?",
  explanation: `Step 1: DNA and RNA are both nucleic acids composed of a sugar-phosphate backbone and nitrogenous bases, but they differ in their sugar component.

Step 2: DNA (deoxyribonucleic acid) contains the sugar deoxyribose. Deoxyribose is a five-carbon sugar that lacks a hydroxyl (-OH) group on the 2′ carbon — it has only a hydrogen.

Step 3: RNA (ribonucleic acid), on the other hand, contains ribose. Ribose has a hydroxyl (-OH) group on both the 2′ and 3′ carbons.

Step 4: This structural difference makes RNA more reactive and less stable than DNA. The presence of the 2′-OH group in ribose makes RNA susceptible to hydrolysis.

Step 5: In the image, Nucleic Acid 1 is RNA (likely single-stranded), and Nucleic Acid 2 is DNA (double-stranded). The figure visually supports that the sugar type — deoxyribose vs. ribose — is a major difference.

Therefore, the correct answer is that the backbone of DNA contains deoxyribose, while the backbone of RNA contains ribose.`
},
 {
    question: `<p>Water’s cohesive and adhesive properties are critical for transporting water against gravity in tall plants. During transpiration, water evaporates from leaf stomata, creating a negative pressure that pulls water upward through the xylem. Which of the following best explains how water’s molecular characteristics support this process?</p>`,
    choices: [
      "Water’s high specific heat allows it to store energy and vaporize slowly from stomata.",
      "Water molecules form ionic bonds with xylem walls, which generates upward force.",
      "Cohesion between water molecules and adhesion to xylem walls allow water to resist gravity.",
      "Water’s nonpolar structure prevents disruption from air bubbles in the xylem."
    ],
    correctAnswer: 2,
    hint: "Think about the roles of hydrogen bonding and capillary action.",
    explanation: `Step 1: Water is a polar molecule that forms hydrogen bonds between neighboring molecules.
Step 2: Cohesion refers to water sticking to other water molecules.
Step 3: Adhesion refers to water sticking to other surfaces, such as the cellulose walls of xylem vessels.
Step 4: As water evaporates from leaves during transpiration, it pulls the column of water upward because the water molecules are cohesively bonded.
Step 5: Adhesion to xylem walls helps the water column resist gravity and prevents it from falling back down.
So, cohesion and adhesion allow for upward water transport in plants.`
  },
  {
    question: `<p>When a protein is placed in an aqueous solution, its folded tertiary structure is stabilized by a combination of interactions, including hydrogen bonds, ionic bonds, disulfide bridges, and hydrophobic interactions. Suppose a scientist mutates a gene so that a nonpolar amino acid is replaced by a polar one in the protein’s core. Which of the following outcomes is most likely?</p>`,
    choices: [
      "The protein becomes more hydrophobic and less soluble in water.",
      "The protein denatures due to increased hydrogen bonding at its surface.",
      "The protein misfolds because the polar amino acid is unstable in the hydrophobic core.",
      "The protein gains a new function by folding into a more compact shape."
    ],
    correctAnswer: 2,
    hint: "Nonpolar regions are usually buried in the core of proteins.",
    explanation: `Step 1: In an aqueous (watery) environment, proteins fold so that hydrophobic (nonpolar) residues are buried in the interior.
Step 2: Hydrophilic (polar) residues are typically exposed on the outside to interact with water.
Step 3: Replacing a nonpolar residue in the protein core with a polar one introduces a molecule that prefers to interact with water — which is absent in the core.
Step 4: This creates instability in the core and may cause the protein to misfold or lose function.
Thus, the protein misfolds due to the polar residue being energetically unfavorable in the hydrophobic core.`
  },
  {
    question: `<p>Starch and cellulose are both polymers of glucose, yet they serve very different functions in organisms and have very different properties. For example, humans can digest starch but not cellulose. Which structural difference most directly accounts for this difference in digestibility?</p>`,
    choices: [
      "Starch has 1–4 glycosidic linkages, while cellulose has 1–6 glycosidic linkages.",
      "Starch is composed of glucose monomers with α-linkages, whereas cellulose has β-linkages.",
      "Cellulose contains nitrogen-containing bases that are not found in starch.",
      "Cellulose is formed by dehydration reactions, while starch is formed by hydrolysis reactions."
    ],
    correctAnswer: 1,
    hint: "Pay attention to α vs. β glycosidic bonds.",
    explanation: `Step 1: Both starch and cellulose are polysaccharides made from glucose.
Step 2: The key difference lies in the type of glycosidic linkage between glucose monomers.
Step 3: In starch, glucose is connected by α(1→4) linkages, which create a helical structure that digestive enzymes can break down.
Step 4: In cellulose, glucose units are connected by β(1→4) linkages, forming long straight chains with hydrogen bonding between them.
Step 5: Humans lack the enzymes needed to break β-linkages, so we cannot digest cellulose.
Thus, the difference in α- vs. β-linkages determines digestibility.`
  },
  {
    question: `<p>During DNA replication, hydrogen bonding plays a key role in base pairing between nucleotides. If cytosine (C) pairs with guanine (G), and adenine (A) pairs with thymine (T) in DNA, which of the following best explains why G–C base pairs are more stable than A–T base pairs?</p>`,
    choices: [
      "Guanine and cytosine pair through more hydrogen bonds than adenine and thymine.",
      "Guanine and cytosine form covalent bonds, while adenine and thymine form ionic bonds.",
      "Cytosine has a methyl group that increases its binding affinity.",
      "Adenine–thymine pairs lack a phosphate group, making them less stable."
    ],
    correctAnswer: 0,
    hint: "Count the number of hydrogen bonds in each base pair.",
    explanation: `Step 1: DNA base pairs are held together by hydrogen bonds.
Step 2: A–T pairs form 2 hydrogen bonds, while G–C pairs form 3 hydrogen bonds.
Step 3: More hydrogen bonds mean greater stability, especially in high temperatures or harsh conditions.
Step 4: This explains why DNA with high G–C content is harder to denature.
Thus, the additional hydrogen bond in G–C pairs gives them greater stability.`
  },
  {
    question: `<p>Which of the following characteristics of water molecules is most responsible for water’s ability to moderate temperature changes and resist rapid heating or cooling, such as in the stabilization of body temperature in homeothermic organisms?</p>`,
    choices: [
      "Water’s strong ionic bonds require high energy to break.",
      "The hydrogen bonds between water molecules absorb heat without a rapid change in temperature.",
      "Water’s covalent bonds cause it to repel hydrophobic substances.",
      "Water ionizes easily, forming buffers that neutralize pH fluctuations."
    ],
    correctAnswer: 1,
    hint: "Think about how water stores and absorbs energy at the molecular level.",
    explanation: `Step 1: Water is polar and forms hydrogen bonds between molecules.
Step 2: These hydrogen bonds require a lot of energy to break, giving water a high specific heat.
Step 3: This allows water to absorb and store large amounts of heat with only a small change in temperature.
Step 4: This property is crucial in regulating internal temperature in organisms and buffering environmental changes.
So, hydrogen bonding enables water to resist rapid temperature changes.`
  },
  {
    question: `<p>A dehydration reaction is used to build biological polymers such as proteins and nucleic acids. During this process, monomers are joined by covalent bonds with the release of water. Which of the following best illustrates the importance of dehydration reactions in living cells?</p>`,
    choices: [
      "They produce water that can be used in cellular respiration.",
      "They increase the rate of hydrolysis reactions to recycle macromolecules.",
      "They allow cells to store information and catalyze reactions through large biomolecules.",
      "They break down ATP to provide energy for growth and repair."
    ],
    correctAnswer: 2,
    hint: "Think about what biological macromolecules are used for.",
    explanation: `Step 1: Dehydration reactions are used to build large molecules (polymers) from smaller ones (monomers).
Step 2: Examples: linking amino acids to form proteins, and nucleotides to form DNA/RNA.
Step 3: These large molecules are essential for life — proteins catalyze reactions, DNA stores genetic info, etc.
Step 4: Without dehydration synthesis, cells couldn’t form these essential polymers.
So, dehydration reactions are crucial for constructing molecules needed for function and heredity.`
  },
 {
    question: `<p>Biological macromolecules are synthesized through the removal of water and broken down through its addition. Which of the following statements best explains why hydrolysis is essential in human digestion?</p>`,
    choices: [
      "Hydrolysis adds energy to monomers by breaking their covalent bonds.",
      "Hydrolysis releases water molecules from food to maintain cellular hydration.",
      "Hydrolysis reactions cleave polymers into monomers that can be absorbed by the body.",
      "Hydrolysis prevents harmful macromolecules from forming toxic aggregates."
    ],
    correctAnswer: 2,
    hint: "Consider how digestion transforms complex food into absorbable subunits.",
    explanation: `Step 1: The food we eat contains macromolecules like proteins, carbohydrates, and nucleic acids.
Step 2: These macromolecules are too large to be absorbed directly by cells.
Step 3: Hydrolysis reactions break the covalent bonds between monomers by adding a molecule of water.
Step 4: This process converts polymers into smaller units — amino acids, monosaccharides, nucleotides — that can enter the bloodstream.
Therefore, hydrolysis is essential for digestion and nutrient absorption.`
  },
  {
    question: `<p>The DNA double helix is stabilized by interactions between nitrogenous bases, the sugar-phosphate backbone, and the surrounding aqueous environment. Which of the following most directly contributes to the uniform width and helical shape of DNA?</p>`,
    choices: [
      "The purine and pyrimidine bases always pair together in a consistent manner.",
      "The phosphate groups twist around to repel each other evenly.",
      "Hydrophobic interactions between base pairs cause random coiling.",
      "Sugar rings alternate between ribose and deoxyribose across strands."
    ],
    correctAnswer: 0,
    hint: "Think about which bases pair and their relative sizes.",
    explanation: `Step 1: DNA is composed of two strands held together by hydrogen bonds between nitrogenous bases.
Step 2: Purines (adenine and guanine) are larger double-ring structures, while pyrimidines (thymine and cytosine) are smaller single-ring structures.
Step 3: Pairing one purine with one pyrimidine ensures consistent width across the helix.
Step 4: This base pairing pattern — A with T, G with C — helps stabilize the uniform helical structure.
So, purine–pyrimidine pairing directly maintains DNA's width and shape.`
  },
  {
    question: `<p>A researcher isolates a biomolecule that contains carbon, hydrogen, and oxygen in a roughly 1:2:1 ratio. The molecule consists of multiple hydroxyl groups and can form rings in aqueous solutions. It is quickly metabolized by cells for energy. Which macromolecule type does this description best fit?</p>`,
    choices: [
      "A protein used for cellular structure",
      "A nucleic acid used for genetic storage",
      "A polysaccharide composed of monosaccharide monomers",
      "A phospholipid used in membrane formation"
    ],
    correctAnswer: 2,
    hint: "Think about energy-yielding macromolecules with hydroxyl-rich ring structures.",
    explanation: `Step 1: The elemental ratio 1:2:1 is characteristic of carbohydrates (e.g., C₆H₁₂O₆).
Step 2: The presence of hydroxyl groups and the ability to form rings in solution suggest monosaccharides like glucose.
Step 3: These simple sugars can polymerize into polysaccharides such as starch and glycogen.
Step 4: Polysaccharides store energy and are broken down rapidly to release ATP.
Thus, the molecule is a polysaccharide built from monosaccharide monomers.`
  },
  {
    question: `<p>A protein contains a region with several acidic (negatively charged) amino acids. This region folds into a groove that binds tightly to metal ions such as Ca²⁺. Which of the following types of interactions most likely stabilizes the binding of the metal ion to the protein?</p>`,
    choices: [
      "Covalent bonding between calcium and sulfur atoms in the protein",
      "Hydrogen bonding between water and the amino acid side chains",
      "Ionic interactions between negatively charged residues and the Ca²⁺ ion",
      "Van der Waals forces between the ion and the hydrophobic core"
    ],
    correctAnswer: 2,
    hint: "Calcium is positively charged. What stabilizes attraction to positive ions?",
    explanation: `Step 1: Ca²⁺ is a positively charged metal ion.
Step 2: Proteins can contain amino acid side chains with negative charges — such as aspartic acid or glutamic acid.
Step 3: These negative charges attract and stabilize positively charged ions through electrostatic interactions.
Step 4: This is an example of ionic bonding (opposite charges attracting).
Thus, the metal ion binds via ionic interactions with the protein's acidic residues.`
  },
  {
    question: `<p>Compared to saturated fatty acids, unsaturated fatty acids tend to increase membrane fluidity in phospholipid bilayers. Which structural feature of unsaturated fatty acids best explains this effect?</p>`,
    choices: [
      "They contain hydroxyl groups that form hydrogen bonds with cholesterol.",
      "They have double bonds that introduce kinks in the hydrocarbon chain.",
      "They have more polar bonds that attract water into the membrane.",
      "They contain fewer carbon atoms than saturated fatty acids."
    ],
    correctAnswer: 1,
    hint: "Focus on how hydrocarbon tail shape affects lipid packing.",
    explanation: `Step 1: Unsaturated fatty acids have one or more carbon–carbon double bonds.
Step 2: These double bonds cause bends or “kinks” in the hydrocarbon chain.
Step 3: Kinks prevent tight packing of phospholipids, increasing space between molecules.
Step 4: As a result, the bilayer becomes more fluid and less rigid.
Thus, membrane fluidity increases due to the kinks caused by double bonds.`
  },
  {
    question: `<p>Which of the following best explains how water’s polarity contributes to its role as the “universal solvent” in biological systems?</p>`,
    choices: [
      "Water contains nonpolar bonds that disperse all solutes evenly.",
      "Water molecules form covalent bonds with all solutes, dissolving them quickly.",
      "The partial charges on water molecules surround charged and polar solutes, allowing them to disperse.",
      "Water repels other water molecules, creating gaps for solutes to occupy."
    ],
    correctAnswer: 2,
    hint: "Think about how polarity leads to hydration shells around solutes.",
    explanation: `Step 1: Water is a polar molecule with partial negative charge on the oxygen and partial positive charges on the hydrogens.
Step 2: This allows water molecules to form electrostatic interactions with ions and polar molecules.
Step 3: Water surrounds these solutes, forming hydration shells that isolate and disperse them in solution.
Step 4: This is why salts and polar biomolecules dissolve readily in water.
So, water’s polarity enables it to act as a universal solvent by surrounding solutes.`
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