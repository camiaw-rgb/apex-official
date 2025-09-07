const questions = [
  {
    question: `<p>A certain type of specialized cell contains an unusually large amount of rough endoplasmic reticulum (ER).</p>
    <p>Which of the following functions is this cell type most likely specialized to perform?</p>`,
    choices: [
      "The production and secretion of steroids",
      "The destruction of toxic materials produced in other cells of the organism",
      "The synthesis of polysaccharides for energy storage",
      "The production and secretion of proteins"
    ],
    correctAnswer: 3,
    hint: "Think about the role of the ribosomes attached to the rough ER.",
    explanation: `Step 1: The rough ER is covered in ribosomes, which are the sites of protein synthesis.
Step 2: Cells with a lot of rough ER typically produce large amounts of protein for export or membrane insertion.
Step 3: Among the answer choices, only the production and secretion of proteins directly depends on abundant rough ER.
Step 4: Steroid production (A) occurs in the smooth ER, not the rough ER. Toxic material breakdown (B) is a lysosome function. Polysaccharide synthesis (C) is primarily a function of the Golgi apparatus or cytosol.
Step 5: Therefore, the correct answer is D: The production and secretion of proteins.`
  },
  {
    question: `<p>A group of mutations, known as MT-ND1, have been identified in mitochondrial DNA. These mutations are associated with a number of debilitating diseases stemming from the production of nonfunctional proteins in the mitochondria.</p>
    <p>Which of the following cellular deficiencies would most likely be related to these MT-ND1 mutations?</p>`,
    choices: [
      "The cell is unable to synthesize most proteins required for normal cell functions.",
      "The cell is unable to break down toxic materials and would accumulate large volumes of these materials.",
      "The cell is able to synthesize proteins, but the proteins would not fold properly and would not contain the correct molecular tags for export from the cell.",
      "The cell is unable to complete reactions related to electron transport and ATP production."
    ],
    correctAnswer: 3,
    hint: "Think about what process mitochondria are most known for.",
    explanation: `Step 1: MT-ND1 is a gene located in the mitochondrial genome that codes for part of Complex I of the electron transport chain (ETC).
Step 2: If this gene is mutated, the ETC cannot function efficiently.
Step 3: The electron transport chain is the primary way mitochondria generate ATP, the energy currency of the cell.
Step 4: If the ETC is impaired, ATP production drops, affecting every energy-requiring process in the cell.
Step 5: Therefore, the best answer is D: The cell is unable to complete reactions related to electron transport and ATP production.`
  },
  {
    question: `<p>A scientist is studying the various prokaryotic and eukaryotic species found floating in a sample of water taken from a marine ecosystem.</p>
    <p>Which cellular component will be found in the widest range of organisms in the sample?</p>`,
    choices: [
      "The chloroplast, since all organisms need a source of energy.",
      "The ribosome, since all organisms need to synthesize proteins.",
      "The mitochondrion, since all organisms need to break down glucose.",
      "The cell wall, since all marine organisms need them for support."
    ],
    correctAnswer: 1,
    hint: "Think about the most universal organelle in all cells.",
    explanation: `Step 1: Both prokaryotic and eukaryotic cells need to synthesize proteins.
Step 2: Ribosomes are responsible for translating mRNA into proteins and are found in all living cells.
Step 3: Not all organisms in the sample (especially prokaryotes) will have chloroplasts or mitochondria, which are membrane-bound organelles.
Step 4: Some organisms (like animals) lack a cell wall, and some bacteria may have different cell wall compositions.
Step 5: Therefore, the only organelle common to all organisms in the sample is the ribosome. The correct answer is B.`
  },
 {
    question: `<p>Researchers conducted an experiment to investigate the effects of a valinomycin treatment on skeletal muscle cells. Valinomycin is a naturally occurring substance that can be used as a drug. The results of the experiment are presented in the table.</p><img src="https://i.ibb.co/GfVzsp6f/Screen-Shot-2025-07-02-at-5-29-34-AM.png" width="500"><p>Which of the following claims about the effects of the valinomycin treatment is best supported by the data presented in the table?</p>`,
    choices: [
      "The valinomycin treatment caused an increase in the activity of the rough endoplasmic reticulum.",
      "The valinomycin treatment caused an increase in the activity of the Golgi complex.",
      "The valinomycin treatment caused a decrease in the activity of the lysosome.",
      "The valinomycin treatment caused a decrease in the activity of the mitochondria."
    ],
    correctAnswer: 3,
    hint: "Consider which organelle is responsible for ATP production and how valinomycin might affect its function.",
    explanation: `Step 1: Identify the purpose of the experiment. Researchers are studying how valinomycin affects skeletal muscle cells. The data provided shows how ATP production changes after treatment.<br><br>
    Step 2: Interpret the table. The table compares ATP production in untreated vs. valinomycin-treated cells after 5 and 10 minutes. Untreated cells increase ATP from 1.0 to 7.7. Treated cells increase from only 0.3 to 2.7.<br><br>
    Step 3: Link ATP production to the responsible organelle. Mitochondria are the primary organelles responsible for producing ATP through cellular respiration. A sharp decrease in ATP production strongly suggests impaired mitochondrial function.<br><br>
    Step 4: Eliminate incorrect options. The rough ER, Golgi complex, and lysosomes are not directly responsible for ATP production.<br><br>
    Final Answer: The valinomycin treatment caused a decrease in the activity of the mitochondria.`
  },
  {
    question: `<p>In an experiment, researchers compared the growth of two different plants, plant X and plant Y. The researchers maintained the plants under nearly identical conditions and observed that plant X grew faster than plant Y. The researchers also observed that the inner mitochondrial membranes of plant X had more folds than did those of plant Y.</p><p>Which of the following conclusions about increasing the number of folds in the inner mitochondrial membrane is best supported by the results of the experiment?</p>`,
    choices: [
      "It increases the efficiency of photosynthesis, which results in faster cell growth.",
      "It increases the surface area available for ATP production, which results in faster cell growth.",
      "It increases the amount of space available for storing cellular wastes, which results in faster cell growth.",
      "It increases the rate of protein transport to the plasma membrane, which results in faster cell growth."
    ],
    correctAnswer: 1,
    hint: "Think about what the folds in the mitochondria (cristae) are for and how they relate to ATP production.",
    explanation: `Step 1: Understand the structure of the mitochondria. Mitochondria have a highly folded inner membrane called the cristae. The more folds = more surface area for the electron transport chain.<br><br>
    Step 2: Know the function of cristae. The folds allow for more proteins and enzymes involved in the electron transport chain to fit, increasing ATP production.<br><br>
    Step 3: Connect increased ATP to faster growth. ATP is the cell’s energy currency. If plant X has more mitochondrial folds, it can produce more ATP, supporting higher energy demands and faster growth.<br><br>
    Step 4: Eliminate wrong choices. Photosynthesis happens in chloroplasts, not mitochondria. The cristae are not for waste or transport.<br><br>
    Final Answer: It increases the surface area available for ATP production, which results in faster cell growth.`
  },
  {
    question: `<p>Some cells, such as intestinal cells, exchange a lot of material with their surroundings. The surface-to-volume ratio of these cells affects the efficiency of material exchange.</p><p>The table provides measurements of four different eukaryotic cells.</p><img src="https://i.ibb.co/QZGF24R/Screen-Shot-2025-07-02-at-5-30-41-AM.png" width="300"><p>Based on the data, which cell is likely to be most effective in the exchange of materials?</p>`,
    choices: [
      "Cell 1",
      "Cell 2",
      "Cell 3",
      "Cell 4"
    ],
    correctAnswer: 1,
    hint: "A higher surface-area-to-volume ratio means better efficiency for exchanging substances like gases and nutrients.",
    explanation: `Step 1: Calculate surface-area-to-volume ratios for all cells. Cell 1: 40/20 = 2; Cell 2: 60/10 = 6; Cell 3: 80/30 ≈ 2.67; Cell 4: 100/20 = 5.<br><br>
    Step 2: Compare the ratios. Cell 2 has the highest SA:V ratio (6), which allows it to exchange more substances relative to its volume.<br><br>
    Step 3: Understand why this matters. A high ratio improves diffusion of oxygen, nutrients, and waste materials, especially important for cells exchanging a lot of material.<br><br>
    Final Answer: Cell 2.`
  },
  {
    question: `<p>Hereditary spherocytosis (HS) is a disorder of red blood cells that causes the cells to be smaller and spherical instead of having the usual flattened, biconcave shape. The average diameter of normal red blood cells is 7.2 μm, and the average diameter of red blood cells in a person with HS was found to be 6.7 μm. The normal red blood cell has an average surface area of 136 μm² and an average volume of 91 μm³.</p><p>Which of the following provides an accurate calculation of the surface area to volume ratio of an HS red blood cell, as well as a prediction of its effect on the efficient transferring of oxygen compared to a normal red blood cell?</p>`,
    choices: [
      "The ratio is 0.45, and the cells are more efficient at transferring oxygen.",
      "The ratio is 1.12, and the cells are less efficient at transferring oxygen.",
      "The ratio is 0.89, and the cells are less efficient at transferring oxygen.",
      "The ratio is 1.41, and the cells are more efficient at transferring oxygen."
    ],
    correctAnswer: 2,
    hint: "Use the formula: surface area ÷ volume. Then compare it to the normal red blood cell ratio: 136 ÷ 91 ≈ 1.49.",
    explanation: `Step 1: Recall that SA:V ratio is calculated by dividing surface area by volume. A lower ratio means less efficient gas exchange.<br><br>
    Step 2: The normal red blood cell has SA:V = 136 ÷ 91 ≈ 1.49.<br><br>
    Step 3: HS cells are more spherical and slightly smaller. This results in a lower SA:V ratio.<br><br>
    Step 4: Among the options, only (C) has a lower value (0.89) and correctly concludes less efficient oxygen transfer.<br><br>
    Final Answer: The ratio is 0.89, and the cells are less efficient at transferring oxygen.`
  },
{
  question: `<p>Stomata are pores on the surfaces of the leaves and stems of plants that regulate gas exchange between the plants and the atmosphere.</p>
<p>Researchers found that the stomata density on the leaves of a species of plant change as the concentration of CO<sub>2</sub> in the atmosphere changes. When grown at 350 ppm CO<sub>2</sub> the plant has an average density of 300 stomata per mm<sup>2</sup>, but when grown at 400 ppm CO<sub>2</sub> the plant has an average density of 250 stomata per mm<sup>2</sup>.</p>
<p>Which of the following best describes how the ratio of the density of stomata (stomata per mm<sup>2</sup>) per CO<sub>2</sub> concentration (ppm CO<sub>2</sub>) changes as the CO<sub>2</sub> concentration increases?</p>`,
  choices: [
    "The ratio decreases from 0.86 to 0.63, because fewer stomata are needed at higher CO₂ concentrations.",
    "The ratio decreases from 1.6 to 1.2, because fewer stomata are needed at higher CO₂ concentrations.",
    "The ratio increases from 0.63 to 0.86, because more stomata are needed at higher CO₂ concentrations.",
    "The ratio increases from 1.2 to 1.6, because more stomata are needed at higher CO₂ concentrations."
  ],
  correctAnswer: 0,
  hint: "Think about what happens to the number of stomata per CO₂ as CO₂ concentration rises.",
  explanation: `Step 1: Identify the given values from the question.
- At 350 ppm CO₂, stomata density = 300 stomata/mm².
- At 400 ppm CO₂, stomata density = 250 stomata/mm².

Step 2: Calculate the ratio of stomata/mm² per CO₂ ppm for each condition.
- At 350 ppm: 300 / 350 ≈ 0.86.
- At 400 ppm: 250 / 400 = 0.625 → approximately 0.63.

Step 3: Analyze what happens to this ratio.
- The ratio drops from 0.86 to 0.63 as CO₂ concentration increases.

Step 4: Evaluate the biological interpretation.
- Fewer stomata are needed at higher CO₂ concentrations because plants can absorb sufficient CO₂ without needing as many pores.

Therefore, the correct interpretation is: "The ratio decreases from 0.86 to 0.63, because fewer stomata are needed at higher CO₂ concentrations."`
},
{
  question: `<p>The figure shows a representation of a protein embedded in a cell membrane. The numbers indicate different structural regions of the protein.</p><img src="https://i.ibb.co/JwTyMzcc/Screen-Shot-2025-07-02-at-5-31-28-AM.png" width="300">
<p>Based on the figure, which of the following statements best describes the relationship between regions 1 and 2 of the protein?</p>`,
  choices: [
    "Region 1 is hydrophilic because it interacts with the interior of the membrane, whereas region 2 is hydrophobic because it interacts with an aqueous environment.",
    "Region 1 is hydrophilic because it interacts with an aqueous environment, whereas region 2 is hydrophobic because it interacts with the interior of the membrane.",
    "Region 1 is hydrophobic because it interacts with the interior of the membrane, whereas region 2 is hydrophilic because it interacts with an aqueous environment.",
    "Region 1 is hydrophobic because it interacts with an aqueous environment, whereas region 2 is hydrophilic because it interacts with the interior of the membrane."
  ],
  correctAnswer: 1,
  hint: "Which part of the membrane is aqueous and which is lipid? Think about how proteins behave in each environment.",
  explanation: `Step 1: Understand the membrane environment.
- The outer and inner surfaces of the membrane are aqueous due to cytosol and extracellular fluid.
- The interior of the membrane is hydrophobic because of the fatty acid tails.

Step 2: Interpret region positions.
- Region 1 is in the aqueous region (outside the membrane), so it must be hydrophilic.
- Region 2 is embedded in the membrane interior, so it must be hydrophobic.

Step 3: Match this understanding to the answer choices.
- Choice (B) matches perfectly: Region 1 is hydrophilic (aqueous), and region 2 is hydrophobic (membrane interior).`
},
{
  question: `<p>Intravenous (IV) therapy is used for fluid replacement in instances of dehydration in humans and other animals. One type of IV fluid is essentially a saltwater solution. To determine the best concentration for therapy in people, a team of students is researching the effects of solutions of different salt concentrations on red blood cells. The following observations were made from three different red blood cell samples viewed under a microscope.</p><img src="https://i.ibb.co/1fMynRH7/Screen-Shot-2025-07-02-at-5-32-01-AM-1.png" width="400">
<p>The team wants to extend the research project. What should the team of students do next to obtain data that are more conclusive?</p>`,
  choices: [
    "Repeat the process with other salt concentrations.",
    "Develop a model to explain why the cells react differently to different salt concentrations.",
    "Repeat the process using red blood cells from other animals.",
    "Develop an experimental procedure that uses a stain that makes the organelles of red blood cells more visible."
  ],
  correctAnswer: 0,
  hint: "Think about what kind of data would help refine the range of concentrations that produce ideal results.",
  explanation: `Step 1: Understand the current data.
- Three salt concentrations were tested (0.3%, 0.9%, 1.5%).
- 0.3% caused cells to swell, 0.9% left them unchanged, and 1.5% caused shrinkage.

Step 2: Identify the limitation.
- The data is too sparse to determine the best concentration range or any thresholds between isotonic, hypotonic, and hypertonic effects.

Step 3: Determine what would provide more precise results.
- More trials with intermediate salt concentrations (e.g., 0.6%, 1.2%, etc.) would allow more detailed conclusions about how red blood cells behave across a spectrum.

Step 4: Choose the best next step.
- Repeating the experiment with more salt concentrations adds useful data and is more scientifically conclusive.

So, the correct choice is: "Repeat the process with other salt concentrations."`
},
{
  question: `<p>Certain bacteria can use both ethyl alcohol and acetate as sources of nutrients. In an experiment where both nutrients are available to a bacterial population, the following results were obtained and graphed.</p><img src="https://i.ibb.co/prK7XFmK/Screen-Shot-2025-07-02-at-5-32-29-AM.png" width="300"><p>What additional procedure would best help determine whether these movements are due to active transport or to passive transport?</p>`,
  choices: [
    "Repeat the original experiment, but at three different temperatures. Compare the transport rates among the three temperatures.",
    "Repeat the original experiment, but add a substance known to block movement of molecules across aquaporins. Compare the rates on the two graphs.",
    "Use two additional treatments, one containing only ethyl alcohol and one containing only acetate. Compare the graphs of these two treatments with the original graph.",
    "Include a substance known to block ATP use by the plasma membrane. Compare the graphs of these two treatments to the original graph."
  ],
  correctAnswer: 3,
  hint: "How could you tell whether energy (ATP) is required for transport?",
  explanation: `Step 1: Understand the difference between passive and active transport.
- Passive transport occurs without cellular energy and relies on diffusion down a concentration gradient.
- Active transport requires ATP to move substances against their concentration gradient.

Step 2: Examine the purpose of each choice.
- (A): Temperature might affect rate, but doesn’t directly indicate energy dependence.
- (B): Blocking aquaporins may only affect water or specific small solutes—not helpful here.
- (C): Using only one solute at a time helps isolate their transport behavior, but doesn’t test energy dependence.
- (D): Blocking ATP directly tests whether energy is needed. If transport drops or stops when ATP is blocked, it’s likely active transport.

Step 3: Analyze the correct answer.
- (D) is correct. If acetate or ethyl alcohol entry significantly decreases when ATP is blocked, it’s strong evidence that one or both are actively transported.

So the best way to distinguish between active and passive transport is to block ATP use and observe whether the transport still occurs.`
},
{
    question: `<p>Researchers investigate the transport of a certain protein into cells by endocytosis. In an experiment, the researchers incubate the cells in the presence of the protein and measure the amount of the protein that is absorbed into the cells over a five-minute period.</p><p>Based on their observations, what should the researchers do to further clarify how the availability of the protein outside the cells affects the rate of endocytosis of the protein?</p>`,
    choices: [
      "Incubate the cells in the absence of the protein.",
      "Incubate the cells in the presence of several different proteins.",
      "Incubate the cells in the presence of several different concentrations of the protein.",
      "Incubate the cells in the presence of the protein for several different lengths of time."
    ],
    correctAnswer: 2,
    hint: "Think about how concentration gradients might influence the rate of endocytosis.",
    explanation: `Step 1: Understand that endocytosis involves cellular uptake of molecules, and that the rate of this process can be affected by how much of the molecule is available.<br>
    Step 2: To determine whether the availability of the protein influences the rate of endocytosis, one would need to test how different amounts of the protein outside the cell affect how much gets absorbed.<br>
    Step 3: Option (C), incubating the cells with several different concentrations of the protein, directly tests the effect of protein availability on the rate of uptake. This makes it the most appropriate method to clarify the relationship.<br>
    Step 4: Other options test unrelated variables (presence/absence of protein, type of protein, time), but not the gradient itself.`
  },
  {
    question: `<p>Lysosomes digest food particles brought into a cell by endocytosis. After a vesicle containing food particles fuses with a lysosome, H<sup>+</sup> ions are transported into the lysosome from the cytosol. This significantly lowers the pH of the lysosome relative to the cytosol and activates the enzymes that digest the particles.</p><p>Which of the following best predicts what will happen to the lysosomal enzymes if the proteins that transport H<sup>+</sup> ions from the cytosol into the lysosome are damaged?</p>`,
    choices: [
      "The lysosomal enzymes will not become active, since there will be no active transport of H<sup>+</sup> ions.",
      "The lysosomal enzymes will not become active, since H<sup>+</sup> ions will diffuse out of the lysosome.",
      "The lysosomal enzymes will become active, since facilitated diffusion will move H<sup>+</sup> ions into the lysosome.",
      "The lysosomal enzymes will become active, since passive diffusion will move H<sup>+</sup> ions into the lysosome."
    ],
    correctAnswer: 0,
    hint: "Focus on the transport mechanism and the need for a low pH inside the lysosome.",
    explanation: `Step 1: Lysosomes require an acidic environment to activate their enzymes. This acidity is maintained by actively transporting H<sup>+</sup> ions into the lysosome.<br>
    Step 2: If the transport proteins that move H<sup>+</sup> ions into the lysosome are damaged, active transport cannot occur.<br>
    Step 3: Without active transport, the lysosome cannot lower its internal pH, and the enzymes inside remain inactive.<br>
    Step 4: Options involving passive or facilitated diffusion do not apply here because creating a concentration gradient in this case requires energy input, which only active transport can provide.`
  },
  {
    question: `<p>Which of the following transport mechanisms will be affected most directly by a temporary shortage of ATP molecules inside the cell?</p>`,
    choices: [
      "The movement of water molecules through aquaporins",
      "The diffusion of oxygen molecules across the plasma membrane",
      "The transport of glucose molecules against a concentration gradient",
      "The facilitated diffusion of Ca<sup>2+</sup> ions into the cell"
    ],
    correctAnswer: 2,
    hint: "Which of the listed processes requires energy input?",
    explanation: `Step 1: Recall that ATP is required for active transport processes that move substances against their concentration gradient.<br>
    Step 2: Glucose transport against a concentration gradient involves carrier proteins and ATP, typically via pumps or co-transporters.<br>
    Step 3: In contrast, diffusion (B) and facilitated diffusion (D) do not require ATP. Aquaporins (A) simply facilitate passive water movement.<br>
    Step 4: A shortage of ATP would impair active transport first, making (C) the correct and most directly affected process.`
  },
 {
    question: `<p>A study was conducted to understand the factors controlling the rate at which molecules or ions travel across cell membranes. An artificial membrane was created that was composed of a phospholipid bilayer only. The speed at which various substances crossed this membrane was measured.</p>
<p>Some substances can pass through an actual cell membrane much faster than they passed through the artificial membrane in this study. Which of the following statements best explains this finding?</p>`,
    choices: [
      "Actual cell membranes have a much thicker phospholipid bilayer than the artificial membrane does.",
      "Actual cell membranes have a variety of proteins embedded in the membrane that are absent in the artificial membrane.",
      "Hydrophobic substances spend more time between the two layers of phospholipid in the artificial membrane than they do between the layers in an actual membrane.",
      "Hydrophilic substances spend more time attached to the polar region of the phospholipids in the artificial membrane than they do attached to the polar region of the phospholipids in an actual membrane."
    ],
    correctAnswer: 1,
    hint: "What else exists in a real cell membrane besides phospholipids?",
    explanation: `
      <p><strong>Step 1:</strong> Understand what the artificial membrane lacks.</p>
      <p>The artificial membrane in the study only had phospholipids. In contrast, actual biological membranes contain proteins, cholesterol, and carbohydrates in addition to phospholipids.</p>
      <p><strong>Step 2:</strong> Determine how this affects molecular movement.</p>
      <p>Proteins in actual membranes serve as channels, carriers, or pumps that facilitate the passage of specific molecules across the membrane—especially those that cannot pass through the lipid bilayer on their own (like ions and polar substances).</p>
      <p><strong>Step 3:</strong> Evaluate each answer choice.</p>
      <ul>
        <li>(A) Incorrect — the thickness of the bilayer is not the primary factor here.</li>
        <li>(B) Correct — actual cell membranes have proteins that help substances move more quickly.</li>
        <li>(C) and (D) Incorrect — these focus on time spent in the membrane but don’t explain the key difference: protein transporters.</li>
      </ul>
      <p><strong>Final Answer:</strong> B. Actual cell membranes have a variety of proteins embedded in the membrane that are absent in the artificial membrane.</p>
    `
  },
  {
    question: `<p>A magnesium sulfate solution taken orally can cause a net movement of water into the large intestine, which results from water molecules diffusing through aquaporins embedded in the cells of the intestinal lining.</p>
<p>By which of the following mechanisms do the water molecules most likely move into the large intestine?</p>`,
    choices: [
      "By passive transport from an area of low osmolarity to an area of high osmolarity",
      "By passive transport from an area of high osmolarity to an area of low osmolarity",
      "By active transport from an area of low osmolarity to an area of high osmolarity",
      "By active transport from an area of high osmolarity to an area of low osmolarity"
    ],
    correctAnswer: 0,
    hint: "Is energy required to move water? Think osmosis.",
    explanation: `
      <p><strong>Step 1:</strong> Recognize that water moves by osmosis.</p>
      <p>Osmosis is a type of passive transport where water moves from an area of low solute concentration (low osmolarity) to an area of high solute concentration (high osmolarity).</p>
      <p><strong>Step 2:</strong> Note the role of aquaporins.</p>
      <p>Aquaporins are channel proteins that facilitate the rapid movement of water across membranes without using energy, which confirms it's passive.</p>
      <p><strong>Step 3:</strong> Match the correct direction of movement.</p>
      <p>Water moves from low to high osmolarity areas to balance solute concentrations.</p>
      <p><strong>Final Answer:</strong> A. By passive transport from an area of low osmolarity to an area of high osmolarity.</p>
    `
  },
  {
    question: `<p>Aldosterone (a steroid hormone) is a small, nonpolar, hydrophobic molecule that enters a target cell by moving across the plasma membrane, down a concentration gradient.</p>
<p>Based on the information presented, how does aldosterone most likely enter target cells?</p>`,
    choices: [
      "By simple diffusion",
      "By facilitated diffusion",
      "By active transport",
      "By endocytosis"
    ],
    correctAnswer: 0,
    hint: "How do small, nonpolar molecules usually cross membranes?",
    explanation: `
      <p><strong>Step 1:</strong> Identify aldosterone’s chemical characteristics.</p>
      <p>Aldosterone is nonpolar and hydrophobic, so it can move directly through the lipid bilayer of the cell membrane.</p>
      <p><strong>Step 2:</strong> Understand how nonpolar molecules cross membranes.</p>
      <p>These molecules do not require membrane proteins and can move along their concentration gradient via simple diffusion — no energy is required.</p>
      <p><strong>Step 3:</strong> Eliminate incorrect options.</p>
      <ul>
        <li>(B) Facilitated diffusion is used for polar molecules or ions, not hydrophobic ones.</li>
        <li>(C) Active transport requires energy and is used for movement against gradients.</li>
        <li>(D) Endocytosis is used for large particles, not small hormones like aldosterone.</li>
      </ul>
      <p><strong>Final Answer:</strong> A. By simple diffusion.</p>
    `
  },
 {
    question: `<p>A study was conducted to understand the factors controlling the rate at which molecules or ions travel across cell membranes. An artificial membrane was created that was composed of a phospholipid bilayer only. The speed at which various substances crossed this membrane was measured.</p>
<p>Some substances can pass through an actual cell membrane much faster than they passed through the artificial membrane in this study. Which of the following statements best explains this finding?</p>`,
    choices: [
      "Actual cell membranes have a much thicker phospholipid bilayer than the artificial membrane does.",
      "Actual cell membranes have a variety of proteins embedded in the membrane that are absent in the artificial membrane.",
      "Hydrophobic substances spend more time between the two layers of phospholipid in the artificial membrane than they do between the layers in an actual membrane.",
      "Hydrophilic substances spend more time attached to the polar region of the phospholipids in the artificial membrane than they do attached to the polar region of the phospholipids in an actual membrane."
    ],
    correctAnswer: 1,
    hint: "What else exists in a real cell membrane besides phospholipids?",
    explanation: `
      <p><strong>Step 1:</strong> Understand what the artificial membrane lacks.</p>
      <p>The artificial membrane in the study only had phospholipids. In contrast, actual biological membranes contain proteins, cholesterol, and carbohydrates in addition to phospholipids.</p>
      <p><strong>Step 2:</strong> Determine how this affects molecular movement.</p>
      <p>Proteins in actual membranes serve as channels, carriers, or pumps that facilitate the passage of specific molecules across the membrane—especially those that cannot pass through the lipid bilayer on their own (like ions and polar substances).</p>
      <p><strong>Step 3:</strong> Evaluate each answer choice.</p>
      <ul>
        <li>(A) Incorrect — the thickness of the bilayer is not the primary factor here.</li>
        <li>(B) Correct — actual cell membranes have proteins that help substances move more quickly.</li>
        <li>(C) and (D) Incorrect — these focus on time spent in the membrane but don’t explain the key difference: protein transporters.</li>
      </ul>
      <p><strong>Final Answer:</strong> B. Actual cell membranes have a variety of proteins embedded in the membrane that are absent in the artificial membrane.</p>
    `
  },
  {
    question: `<p>A magnesium sulfate solution taken orally can cause a net movement of water into the large intestine, which results from water molecules diffusing through aquaporins embedded in the cells of the intestinal lining.</p>
<p>By which of the following mechanisms do the water molecules most likely move into the large intestine?</p>`,
    choices: [
      "By passive transport from an area of low osmolarity to an area of high osmolarity",
      "By passive transport from an area of high osmolarity to an area of low osmolarity",
      "By active transport from an area of low osmolarity to an area of high osmolarity",
      "By active transport from an area of high osmolarity to an area of low osmolarity"
    ],
    correctAnswer: 0,
    hint: "Is energy required to move water? Think osmosis.",
    explanation: `
      <p><strong>Step 1:</strong> Recognize that water moves by osmosis.</p>
      <p>Osmosis is a type of passive transport where water moves from an area of low solute concentration (low osmolarity) to an area of high solute concentration (high osmolarity).</p>
      <p><strong>Step 2:</strong> Note the role of aquaporins.</p>
      <p>Aquaporins are channel proteins that facilitate the rapid movement of water across membranes without using energy, which confirms it's passive.</p>
      <p><strong>Step 3:</strong> Match the correct direction of movement.</p>
      <p>Water moves from low to high osmolarity areas to balance solute concentrations.</p>
      <p><strong>Final Answer:</strong> A. By passive transport from an area of low osmolarity to an area of high osmolarity.</p>
    `
  },
  {
    question: `<p>Aldosterone (a steroid hormone) is a small, nonpolar, hydrophobic molecule that enters a target cell by moving across the plasma membrane, down a concentration gradient.</p>
<p>Based on the information presented, how does aldosterone most likely enter target cells?</p>`,
    choices: [
      "By simple diffusion",
      "By facilitated diffusion",
      "By active transport",
      "By endocytosis"
    ],
    correctAnswer: 0,
    hint: "How do small, nonpolar molecules usually cross membranes?",
    explanation: `
      <p><strong>Step 1:</strong> Identify aldosterone’s chemical characteristics.</p>
      <p>Aldosterone is nonpolar and hydrophobic, so it can move directly through the lipid bilayer of the cell membrane.</p>
      <p><strong>Step 2:</strong> Understand how nonpolar molecules cross membranes.</p>
      <p>These molecules do not require membrane proteins and can move along their concentration gradient via simple diffusion — no energy is required.</p>
      <p><strong>Step 3:</strong> Eliminate incorrect options.</p>
      <ul>
        <li>(B) Facilitated diffusion is used for polar molecules or ions, not hydrophobic ones.</li>
        <li>(C) Active transport requires energy and is used for movement against gradients.</li>
        <li>(D) Endocytosis is used for large particles, not small hormones like aldosterone.</li>
      </ul>
      <p><strong>Final Answer:</strong> A. By simple diffusion.</p>
    `
  },
{
  question: `<p>Euglenids are single-cell eukaryotes that live in aquatic environments. The chloroplasts found inside euglenids are enveloped by three membranes, as represented in Figure 1. The inner membrane of euglenid chloroplasts resembles the thylakoid membrane.</p><img src="https://i.ibb.co/SXwbRC00/Screen-Shot-2025-07-02-at-5-34-17-AM.png" width="300"><p>Which of the following claims about the origin of the euglenid chloroplast is best supported by the three-membrane structure of the envelope?</p>`,
  choices: [
    "It originated from the spontaneous assembly of organic molecules into a lipid bilayer inside a free-living prokaryote.",
    "It originated from the fusion of the plasma membranes of two different free-living photosynthetic prokaryotes.",
    "It originated from the incorporation of a photosynthetic prokaryote into a eukaryotic cell by a single endosymbiotic event.",
    "It originated from the incorporation of a photosynthetic prokaryote into a eukaryotic cell by two endosymbiotic events."
  ],
  correctAnswer: 3,
  hint: "Think about what each membrane might represent in terms of cell engulfment and evolutionary events.",
  explanation: `Step 1: The question refers to chloroplasts with three membranes, unlike the typical two found in most plant chloroplasts.
  
Step 2: A single endosymbiotic event typically leads to two membranes: one from the engulfed prokaryote and one from the engulfing eukaryote.

Step 3: The presence of a third membrane suggests a more complex origin—likely a secondary endosymbiosis event, where a eukaryotic host engulfs another eukaryotic cell that already contains a chloroplast.

Step 4: Therefore, the answer that best explains this evidence is: “It originated from the incorporation of a photosynthetic prokaryote into a eukaryotic cell by two endosymbiotic events.”`
},

{
  question: `<p>Beetroot cells contain a family of dark red pigments called betalains. The selectively permeable nature of the beetroot cells keeps the internal environment of the cell separate from the external environment of the cell. Researchers are interested in determining whether the selective permeability of beetroot cells is due to the cell membrane or if it is due to the cell wall.</p><p>Exposure to cellulase is known to damage the structure of the cell wall. An experiment is set up in which beetroot cells are placed in an aqueous solution with cellulase and in one without cellulase.</p><p>Which of the following results best refutes the alternative hypothesis that selective permeability is a consequence of the cell wall?</p>`,
  choices: [
    "When beetroot cells are placed in a solution with cellulase, the solution turns dark red.",
    "When beetroot cells are placed in a solution with cellulase, the solution remains clear.",
    "When beetroot cells are placed in a solution, it turns dark red with or without cellulase present.",
    "Since plant cells contain cell membranes, not cell walls, the alternate hypothesis cannot be tested."
  ],
  correctAnswer: 1,
  hint: "If the cell wall were responsible, damaging it would compromise selective permeability.",
  explanation: `Step 1: The hypothesis being tested is whether the cell wall is responsible for selective permeability.

Step 2: Cellulase damages the cell wall. If the wall is responsible for selective permeability, damaging it should allow the pigment to leak out (solution turns red).

Step 3: However, if the solution remains clear after cellulase treatment, it means that selective permeability is intact, even when the cell wall is compromised.

Step 4: This supports the idea that the membrane (not the wall) controls permeability. Thus, choice (B) refutes the cell wall hypothesis.`
},

{
  question: `<p>The cell membrane is selectively permeable due to its structure. Thus, the internal environment of the cell is distinct from the external environment of the cell. One biologist hypothesizes that small nonpolar molecules readily pass through the membrane. Another biologist alternatively hypothesizes that these types of molecules require channel and transport proteins that are embedded in the membrane in order to move across the membrane.</p><p>Which of the following data would best refute this alternative hypothesis?</p>`,
  choices: [
    "Ethanol is found in the cytosol of cells when they are briefly exposed to a ten percent ethanol solution.",
    "Cells become oxygen deficient when membrane protein activity is blocked.",
    "CO₂ and N₂ movement in and out of cells is unaffected when membrane protein activity is blocked.",
    "Sodium ions cannot move across the cell membrane when membrane protein activity is blocked."
  ],
  correctAnswer: 2,
  hint: "Look for evidence that these gases move freely even when protein channels are not functioning.",
  explanation: `Step 1: The alternative hypothesis says that nonpolar molecules need proteins to cross the membrane.

Step 2: To refute this, we need proof that small nonpolar molecules (like CO₂ and N₂) still cross even when protein function is blocked.

Step 3: If movement of CO₂ and N₂ is unaffected by protein inhibition, that means they move via simple diffusion—not via protein channels.

Step 4: That directly contradicts the alternative hypothesis, so (C) is the best answer.`
},
 {
    question: `<p>A group of scientists is studying how pancreatic cells regulate the synthesis and secretion of insulin, a protein hormone. During the study, they inhibit ribosomal activity in the cytosol and observe a marked decrease in insulin production. However, when ribosomal activity on the rough endoplasmic reticulum (RER) is inhibited instead, insulin is not detected in the extracellular fluid, although intracellular insulin levels remain relatively high. Based on this, which of the following conclusions is most strongly supported?</p>`,
    choices: [
      "Insulin is synthesized by cytosolic ribosomes and transported to the nucleus for secretion.",
      "Insulin is synthesized in the smooth ER and transported via exocytosis.",
      "Insulin is synthesized by ribosomes on the RER and requires the endomembrane system for secretion.",
      "Insulin is synthesized directly in the Golgi apparatus and released through osmosis."
    ],
    correctAnswer: 2,
    hint: "Consider which organelles are involved in protein synthesis and export for proteins that are secreted.",
    explanation: `Step 1: Insulin is a secreted protein, so it must be processed and exported through the endomembrane system.<br>
    Step 2: Cytosolic ribosomes typically synthesize proteins used within the cytosol, while ribosomes bound to the RER synthesize proteins destined for secretion.<br>
    Step 3: The observation that inhibiting RER ribosomes prevents secretion, but not production, indicates that insulin is made in the RER and relies on vesicular transport for export.<br>
    Step 4: Therefore, the correct conclusion is that insulin is synthesized on RER ribosomes and must pass through the endomembrane system to be secreted.`
  },
  {
    question: `<p>Researchers investigating osmoregulation in freshwater protists observe that under hypotonic conditions, cells increase their contractile vacuole activity. When placed in isotonic media, contractile vacuole pulsation slows significantly, and the volume of the vacuole remains stable. Which of the following best explains the role of the contractile vacuole and the effect of surrounding solute concentration on this organelle?</p>`,
    choices: [
      "The contractile vacuole actively pumps water into the cell during hypotonic conditions to prevent plasmolysis.",
      "The contractile vacuole is a passive organelle that stores water during isotonic conditions.",
      "The contractile vacuole uses active transport to expel excess water that enters by osmosis in hypotonic environments.",
      "The contractile vacuole facilitates endocytosis of solutes to maintain cytoplasmic osmolarity."
    ],
    correctAnswer: 2,
    hint: "Think about the direction of water movement across a membrane when a cell is in a hypotonic environment.",
    explanation: `Step 1: In hypotonic solutions, water enters the cell by osmosis because the internal solute concentration is higher.<br>
    Step 2: To prevent bursting, the contractile vacuole actively expels this excess water using ATP.<br>
    Step 3: In isotonic environments, water enters and leaves at equal rates, reducing the need for contractile vacuole activity.<br>
    Step 4: Therefore, the best explanation is that the vacuole uses active transport to expel water in hypotonic settings, preventing lysis.`
  },
  {
    question: `<p>A team of scientists genetically modifies a mammalian cell line to lack peroxisomes. Over time, they observe abnormal accumulation of very long-chain fatty acids and signs of oxidative stress within the cytoplasm. Despite functional mitochondria and endoplasmic reticulum, the cells show declining viability. What conclusion is best supported by these observations?</p>`,
    choices: [
      "The ER is responsible for breaking down fatty acids and compensates for the lack of peroxisomes.",
      "Mitochondria store fatty acids in the absence of peroxisomes, leading to cellular stress.",
      "Peroxisomes are critical for both fatty acid breakdown and detoxification of harmful byproducts.",
      "Lysosomes perform the same role as peroxisomes and their activity increases in modified cells."
    ],
    correctAnswer: 2,
    hint: "Consider the distinct metabolic roles peroxisomes play in a eukaryotic cell.",
    explanation: `Step 1: Peroxisomes specialize in breaking down very long-chain fatty acids and neutralizing toxic hydrogen peroxide (via catalase).<br>
    Step 2: Mitochondria primarily metabolize shorter fatty acids and generate ATP.<br>
    Step 3: Without peroxisomes, harmful byproducts accumulate and cannot be neutralized, leading to oxidative stress.<br>
    Step 4: Thus, peroxisomes are essential for both lipid metabolism and cellular detox, and their absence severely impairs cellular health.`
  },
  {
    question: `<p>In an experiment analyzing cell membrane permeability, researchers introduce a fluorescent dye into the extracellular environment of epithelial cells. Initially, fluorescence is detected only outside the cell, but over time, the interior of the cell begins to fluoresce. When ATP synthesis is inhibited, no fluorescence is detected inside cells, even after extended exposure. What conclusion is most consistent with these findings?</p>`,
    choices: [
      "The dye enters cells via facilitated diffusion through membrane channels.",
      "The dye is transported into the cell by active transport mechanisms requiring ATP.",
      "The dye diffuses passively across the lipid bilayer due to its nonpolar nature.",
      "The dye triggers vesicle formation via phagocytosis to enter the cytoplasm."
    ],
    correctAnswer: 1,
    hint: "Think about what happens to molecular movement when ATP is depleted.",
    explanation: `Step 1: The fact that the dye does not enter the cell when ATP is inhibited suggests the process is energy-dependent.<br>
    Step 2: Passive or facilitated diffusion does not require ATP, so those mechanisms are ruled out.<br>
    Step 3: Active transport moves molecules against a concentration gradient using ATP.<br>
    Step 4: Since the dye only enters when ATP is available, it likely uses a protein pump or similar active transporter.`
  },
  {
    question: `<p>A scientist creates two cell cultures: Culture A contains liver cells with functional Golgi apparatus, while Culture B has cells with chemically inhibited Golgi bodies. Both cultures are stimulated to produce digestive enzymes. Over time, Culture A secretes enzymes into the extracellular space, but Culture B accumulates undegraded vesicles within the cytoplasm. What is the most likely explanation for the accumulation of undegraded vesicles in Culture B?</p>`,
    choices: [
      "The vesicles are not synthesized properly due to lack of endoplasmic reticulum activity.",
      "The enzymes are not folded correctly because the ribosomes are dysfunctional.",
      "The vesicles are not modified and directed correctly due to a non-functional Golgi apparatus.",
      "The lysosomes are digesting the vesicles before they reach the cell membrane."
    ],
    correctAnswer: 2,
    hint: "Consider the role of the Golgi in packaging and directing protein-containing vesicles.",
    explanation: `Step 1: The Golgi apparatus modifies, sorts, and directs vesicles to their correct destinations.<br>
    Step 2: Without a functional Golgi, vesicles cannot be properly labeled or routed for exocytosis.<br>
    Step 3: As a result, vesicles build up in the cytoplasm rather than being secreted.<br>
    Step 4: This explains the accumulation seen in Culture B and confirms the central role of the Golgi in vesicular trafficking.`
  },
  {
    question: `<p>Researchers are studying the rough endoplasmic reticulum (RER) in pancreatic cells to understand how the organelle supports insulin production and secretion. These cells are highly active in synthesizing and exporting large quantities of insulin, a protein hormone. Which of the following best explains the role of the RER in this process?</p>`,
    choices: [
      "The RER stores genetic information used to transcribe insulin genes.",
      "The RER provides the site for ATP production needed for insulin synthesis.",
      "The RER contains ribosomes that synthesize insulin directly into the lumen for processing and transport.",
      "The RER packages insulin into vesicles and directs it to the lysosomes for degradation."
    ],
    correctAnswer: 2,
    hint: "Focus on the association between ribosomes and protein synthesis for export.",
    explanation: `The rough endoplasmic reticulum (RER) is studded with ribosomes, which are the sites of protein synthesis. In pancreatic cells, the ribosomes on the RER synthesize insulin, a protein hormone, directly into the lumen of the RER. This allows for proper folding and post-translational modifications before the insulin is packaged into vesicles and sent to the Golgi apparatus. From there, it is transported to the plasma membrane for secretion. The RER does not produce ATP (that is the role of mitochondria), nor does it store genetic information or degrade proteins. Therefore, the correct answer is that the RER contains ribosomes that synthesize insulin directly into the lumen for processing and transport.`
  },
  {
    question: `<p>A mutation causes a defect in a eukaryotic cell's lysosomal enzymes, rendering them unable to function in acidic conditions. Over time, cellular debris accumulates inside the lysosomes. Which of the following outcomes is most likely to occur as a result of this defect?</p>`,
    choices: [
      "The cell will increase protein synthesis to compensate for lost enzymes.",
      "The cell will lose the ability to perform endocytosis.",
      "The lysosomes will fail to degrade macromolecules, leading to buildup of waste and possible cellular dysfunction.",
      "The plasma membrane will become more permeable to ions."
    ],
    correctAnswer: 2,
    hint: "Lysosomes degrade cellular waste through hydrolytic enzymes that require an acidic environment.",
    explanation: `Lysosomes contain hydrolytic enzymes that break down macromolecules, cellular waste, and damaged organelles. These enzymes require an acidic environment (low pH) to function. If a mutation renders the enzymes ineffective under acidic conditions, they cannot degrade these materials, leading to accumulation of cellular waste. This buildup can disrupt cellular function and even trigger cell death if it becomes severe. The other options describe unrelated processes like protein synthesis or membrane permeability, which are not directly impacted by lysosomal malfunction.`
  },
  {
    question: `<p>In an experiment, scientists expose plant cells to a hypertonic salt solution. After several minutes, the plasma membrane of the plant cells is observed to pull away from the cell wall. Which of the following best explains this observation?</p>`,
    choices: [
      "Water entered the cell due to osmosis, increasing turgor pressure.",
      "Water exited the cell due to osmosis, causing plasmolysis.",
      "Salt ions diffused into the cell, rupturing the vacuole.",
      "The nucleus moved away from the cell wall due to cytoplasmic streaming."
    ],
    correctAnswer: 1,
    hint: "What happens to water movement when cells are in a hypertonic solution?",
    explanation: `When plant cells are placed in a hypertonic solution, the concentration of solutes is higher outside the cell than inside. Water moves out of the cell by osmosis, resulting in a loss of internal pressure. This causes the plasma membrane to shrink away from the cell wall in a process known as plasmolysis. It is not due to salt entering the cell or movement of the nucleus. Rather, it is the movement of water out of the cell that causes this visual separation.`
  },
  {
    question: `<p>A scientist blocks the transport of all vesicles from the Golgi apparatus to the plasma membrane in a sample of animal cells. Which of the following is the most likely consequence of this manipulation?</p>`,
    choices: [
      "The synthesis of proteins in the nucleus will increase.",
      "Lipid production in the smooth endoplasmic reticulum will accelerate.",
      "Proteins that are meant for secretion will accumulate in the Golgi apparatus.",
      "DNA replication will slow down due to reduced protein expression."
    ],
    correctAnswer: 2,
    hint: "Think about where secretory proteins travel after the Golgi apparatus.",
    explanation: `The Golgi apparatus modifies, sorts, and packages proteins received from the rough ER. Proteins destined for secretion or for use in the plasma membrane are sent in vesicles from the Golgi to the plasma membrane. If this transport is blocked, the proteins accumulate in the Golgi. This bottleneck disrupts secretion but does not directly impact protein synthesis in the nucleus or lipid production in the ER. The slowdown of DNA replication due to reduced protein expression is unrelated to this particular mechanism.`
  },
  {
    question: `<p>Researchers genetically engineer a yeast cell so that all of its internal membranes, including those of the ER, Golgi, and lysosomes, are removed. Which of the following most accurately predicts how the loss of internal membranes will affect the cell’s ability to function?</p>`,
    choices: [
      "The cell will increase its surface area for photosynthesis.",
      "The cell will no longer be able to compartmentalize processes, leading to enzymatic interference and reduced efficiency.",
      "The cell will grow larger due to unrestricted protein production.",
      "The cell will be able to divide more rapidly because fewer organelles need to be replicated."
    ],
    correctAnswer: 1,
    hint: "Internal membranes create separate compartments for specialized processes in eukaryotic cells.",
    explanation: `The internal membranes in eukaryotic cells create compartments that allow for specialization of different cellular functions. For example, the ER is involved in protein and lipid synthesis, the Golgi processes and packages macromolecules, and lysosomes degrade waste. Without internal membranes, enzymes and substrates that should be separated will mix, leading to unwanted reactions and reduced efficiency. This lack of compartmentalization is a major reason why prokaryotic cells are less efficient at handling complex tasks compared to eukaryotes. The correct answer is that loss of internal membranes reduces compartmentalization, disrupting efficiency.`
  },
 {
    question: `<p>A mutation results in a eukaryotic cell producing a non-functional version of a nuclear pore complex protein. Which of the following cellular outcomes is most likely to result from this mutation?</p>`,
    choices: [
      "Proteins synthesized in the cytoplasm will be secreted without modification.",
      "DNA replication in the nucleus will cease entirely due to lack of enzymes.",
      "RNA transcripts produced in the nucleus will not reach the cytoplasm for translation.",
      "The nucleolus will be unable to produce ribosomal RNA, halting protein synthesis."
    ],
    correctAnswer: 2,
    hint: "Consider the role of the nuclear pore complex in transport between the nucleus and cytoplasm.",
    explanation: `\
Step 1: Understand what the nuclear pore complex does.
The nuclear pore complex controls the movement of molecules between the nucleus and the cytoplasm. This includes allowing mRNA to exit the nucleus and proteins needed for replication and transcription to enter.

Step 2: Analyze the result of a defective pore.
If the pore complex is non-functional, RNA produced during transcription cannot exit the nucleus to be translated in the cytoplasm.

Step 3: Rule out incorrect choices.
- Choice A is unrelated to nuclear pores.
- Choice B is incorrect because DNA replication enzymes already reside in the nucleus.
- Choice D is incorrect; the nucleolus makes rRNA, but that process doesn’t depend on the nuclear pores directly.

Correct Answer: RNA transcripts produced in the nucleus will not reach the cytoplasm for translation.`
  },
  {
    question: `<p>Which of the following best explains how the structure of the endoplasmic reticulum (ER) contributes to its function in the cell?</p>`,
    choices: [
      "The rough ER is studded with ribosomes, which allows it to perform cellular respiration efficiently.",
      "The smooth ER’s lipid membrane contains embedded DNA, enabling genetic storage.",
      "The folding of the ER membrane increases surface area, allowing for more protein and lipid synthesis.",
      "The ER’s thick cell wall prevents transport of proteins out of the cell, maintaining homeostasis."
    ],
    correctAnswer: 2,
    hint: "Think about how surface area relates to function in organelles like the ER.",
    explanation: `\
Step 1: Recall the structural features of the ER.
The ER is a highly folded membrane system. The rough ER has ribosomes attached, while the smooth ER lacks them.

Step 2: Understand the function of these folds.
Increased surface area from membrane folding provides more space for ribosomes and enzymes to function, thereby increasing efficiency in synthesizing proteins (rough ER) and lipids (smooth ER).

Step 3: Eliminate incorrect options.
- Choice A misattributes cellular respiration (a mitochondrial function) to the ER.
- Choice B is incorrect because the ER doesn’t store DNA.
- Choice D is false; cells don’t have cell walls around organelles.

Correct Answer: The folding of the ER membrane increases surface area, allowing for more protein and lipid synthesis.`
  },
  {
    question: `<p>A freshwater single-celled organism is placed into a solution that is hypertonic relative to its internal environment. Which of the following is most likely to occur as a direct result?</p>`,
    choices: [
      "Water will move into the cell, causing it to swell and potentially lyse.",
      "Water will move out of the cell, causing it to shrink and possibly die.",
      "Ions will diffuse rapidly into the cell to balance osmotic pressure.",
      "No change will occur due to selective permeability of the membrane."
    ],
    correctAnswer: 1,
    hint: "Remember how water moves across membranes in response to solute concentration differences.",
    explanation: `\
Step 1: Define a hypertonic solution.
A hypertonic solution has a higher concentration of solutes than the cytoplasm of the cell, meaning it has lower water potential.

Step 2: Determine the water movement.
Water will move from an area of higher water potential (inside the cell) to lower water potential (outside), i.e., water moves out of the cell.

Step 3: Predict the outcome.
As water leaves the cell, it shrinks — this is plasmolysis. If enough water is lost, the cell may no longer function properly.

Correct Answer: Water will move out of the cell, causing it to shrink and possibly die.`
  },
  {
    question: `<p>Which of the following best describes the function of cholesterol in the plasma membrane of animal cells?</p>`,
    choices: [
      "It allows large, charged molecules to pass directly through the lipid bilayer.",
      "It maintains membrane fluidity across a range of temperatures by preventing tight packing of phospholipids.",
      "It facilitates the transport of genetic material into and out of the nucleus.",
      "It stores energy by forming a barrier between cytosol and organelles."
    ],
    correctAnswer: 1,
    hint: "Think about how membranes need to remain fluid and functional in both hot and cold conditions.",
    explanation: `\
Step 1: Consider the physical structure of cholesterol.
Cholesterol is a rigid lipid molecule that inserts between phospholipids in the membrane.

Step 2: Evaluate its function.
At low temperatures, cholesterol prevents tight packing of phospholipids, keeping the membrane fluid. At high temperatures, it restrains movement to prevent too much fluidity.

Step 3: Rule out incorrect answers.
- Choice A describes facilitated diffusion, not cholesterol.
- Choice C confuses membrane proteins with cholesterol.
- Choice D misunderstands cholesterol’s role; it does not store energy.

Correct Answer: It maintains membrane fluidity across a range of temperatures by preventing tight packing of phospholipids.`
  },
  {
    question: `<p>Cells that are specialized for absorption, such as those in the small intestine, often have many microvilli on their surface. Which of the following statements best explains the advantage of this adaptation?</p>`,
    choices: [
      "Microvilli provide motility to help cells move along the digestive tract.",
      "The increased surface area from microvilli enhances nutrient absorption across the membrane.",
      "Microvilli act as selective pores that only allow glucose and amino acids to enter.",
      "They assist in the replication of DNA during cell division in the small intestine lining."
    ],
    correctAnswer: 1,
    hint: "Think about why small projections on a membrane might help with absorption.",
    explanation: `\
Step 1: Define microvilli.
Microvilli are small, finger-like projections from the plasma membrane, especially abundant in absorptive cells.

Step 2: Understand their function.
By increasing surface area, microvilli provide more area for membrane proteins to absorb nutrients through active and passive transport.

Step 3: Eliminate incorrect answers.
- Choice A incorrectly suggests movement.
- Choice C misrepresents microvilli as selective filters.
- Choice D confuses microvilli with genetic material or mitotic structures.

Correct Answer: The increased surface area from microvilli enhances nutrient absorption across the membrane.`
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