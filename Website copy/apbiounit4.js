const questions = [
{
question: `<p>The relative amount of DNA in a cell at various stages of the cell cycle is shown in Figure 1. <br><img src="https://i.ibb.co/G4JCNDyD/Screen-Shot-2025-07-04-at-7-21-44-PM.png" width="400"><br>Which of the following best describes how the amount of DNA in the cell changes during M phase?"</p>`, 
choices: [
"The amount of DNA doubles as the DNA is replicated",
"The amount of DNA slightly increases as a result of new organelle synthesis",
"The amount of DNA does not change while the cell grows",
"The amount of DNA is halved as the cell divides into two daughter cells"
],
correctAnswer: 3,
hint: "Consider what happens at the end of mitosis in terms of DNA distribution.",
explanation: `Step 1: During M phase (mitosis), the cell divides into two daughter cells.<br>
  Step 2: This reduction occurs because DNA is distributed equally to both cells.<br>
  Step 3: The graph shows a drop in DNA amount during the M phase, confirming this change.<br>
  Final Answer: Thus, the amount of DNA is halved as the cell divides — choice D.`
},
 {
    question: `<p>Researchers performed an experiment to determibe the effect of certain genetic mutations on mitosis in tropical fruit fly embryos. They determined the percentage of cells in each of four phases of mitosis as shown in Figure 1. <br><img src="https://i.ibb.co/mrHtCKHT/Screen-Shot-2025-07-04-at-7-22-10-PM.png" width="500"><br>Which of the following patterns is shown by the data?</p>`,
    choices: [
      "Mutant 1 cells are more similar to mutant 3 cells than to wild-type cells.",
      "In wild-type cells, the percent of cells in anaphase is twice the amount of those in telophase.",
      "In mutant 3 cells, more time is spent in prophase/prometaphase than in the later stages of mitosis.",
      "The percent of mutant 2 cells in anaphase is higher than that of mutant 1 cells."
    ],
    correctAnswer: 2,
    hint: "Focus on the bars for mutant 3 and the phase labeled prophase/prometaphase.",
    explanation: `Step 1: Examine the bar heights for mutant 3 across all mitotic phases.<br>
    Step 2: The bar for prophase/prometaphase in mutant 3 is significantly taller than the bars for metaphase, anaphase, and telophase.<br>
    Step 3: This suggests that a greater percentage of mutant 3 cells are in the prophase/prometaphase stage, meaning that cells spend more time in that stage.<br>
    Step 4: Mitosis phase duration is directly related to the percent of cells observed in each stage in a population.<br>
    Final Answer: Therefore, the correct pattern is that more time is spent in prophase/prometaphase than in later stages — choice C.`
  },
  {
    question: `<p>What is the expected percent change in the DNA content of a typical eukaryotic cell as it progresses through the cell cycle from the start of the G<sub>1</sub> phase to the end of the G<sub>2</sub> phase?</p>`,
    choices: [
      "−100%",
      "−50%",
      "+50%",
      "+100%"
    ],
    correctAnswer: 3,
    hint: "Think about what happens to DNA during the S phase of the cell cycle.",
    explanation: `Step 1: In the G₁ phase, a cell has its normal diploid amount of DNA.<br>
    Step 2: During the S phase, DNA replication occurs, doubling the amount of DNA in the nucleus.<br>
    Step 3: By the end of G₂, the DNA content has increased by 100%, although the number of chromosomes remains the same — each chromosome now consists of two sister chromatids.<br>
    Final Answer: Therefore, the percent change from G₁ to G₂ is +100% — choice D.`
  },
{
    question: `<p>The epinephrine signaling pathway plays a role in regulating glucose homeostasis in muscle cells. The signaling pathway is activated by the binding of epinephrine to the beta-2 adrenergic receptor. A simplified model of the epinephrine signaling pathway is represented in Figure 1.<br><img src="https://i.ibb.co/bjRZBDG3/Screen-Shot-2025-07-04-at-7-23-37-PM.png" width="400"><br>Which of the following statements best describes the role of adenylyl cyclase in the epinephrine signaling pathway?</p>`,
    choices: [
      "It converts a polymer to its monomer subunits.",
      "It moves substances across the plasma membrane.",
      "It accelerates the production of a second messenger.",
      "It transfers phosphate groups from ATP to protein substrates."
    ],
    correctAnswer: 2,
    hint: "What is the first thing adenylyl cyclase produces after being activated by the G protein?",
    explanation: `Step 1: In the pathway shown, adenylyl cyclase is activated after the G protein binds GTP.<br>
    Step 2: The role of adenylyl cyclase is to convert ATP into cyclic AMP (cAMP), which acts as a second messenger inside the cell.<br>
    Step 3: cAMP activates other enzymes, such as protein kinase A, that trigger downstream effects.<br>
    Final Answer: Therefore, adenylyl cyclase's primary role is to accelerate production of the second messenger — choice C.`
  },
{
    question: `<p>The epinephrine signaling pathway plays a role in regulating glucose homeostasis in muscle cells. The signaling pathway is activated by the binding of epinephrine to the beta-2 adrenergic receptor. A simplified model of the epinephrine signaling pathway is represented in Figure 1.<br><img src="https://i.ibb.co/bjRZBDG3/Screen-Shot-2025-07-04-at-7-23-37-PM.png" width="400"><br>Based on Figure 1, which of the following statements best describes the epinephrine signaling pathway?</p>`,
choices: [
"It involves the opening and closing of ion channels",
"It involves enzymes activating other enzymes",
"It involves changes in the expression of target genes",
"It involves protons moving down a concentration gradient"
],
correctAnswer: 1,
hint: "Look closely at how one enzyme activates another in a cascade-like manner.",
  explanation: `Step 1: The pathway begins when epinephrine binds to the beta-2 adrenergic receptor on the cell membrane.<br>
  Step 2: This activates a G protein, which in turn activates adenylyl cyclase — an enzyme that produces cAMP, a second messenger.<br>
  Step 3: cAMP then activates protein kinase A (PKA), which is another enzyme.<br>
  Step 4: PKA activates phosphorylase kinase, which then activates glycogen phosphorylase — leading to glycogen breakdown.<br>
  Step 5: This chain of events shows that one enzyme activates another, which is characteristic of signal amplification in enzyme cascades.<br>
  Final Answer: The signaling pathway is best described as involving enzymes activating other enzymes — choice B.`
},
{
    question: `<p><p>The epinephrine signaling pathway plays a role in regulating glucose homeostasis in muscle cells. The signaling pathway is activated by the binding of epinephrine to the beta-2 adrenergic receptor. A simplified model of the epinephrine signaling pathway is represented in Figure 1.<br><img src="https://i.ibb.co/bjRZBDG3/Screen-Shot-2025-07-04-at-7-23-37-PM.png" width="400"><br>A researcher claims that the epinephrine signaling pathway controls a catabolic process in muscle cells. Which of the following statements best helps justify the researcher’s claim?</p>`,
    choices: [
      "Epinephrine is a signaling molecule that binds to a transmembrane protein.",
      "The G protein in the epinephrine signaling pathway consists of three different subunits.",
      "Phosphorylase kinase catalyzes the hydrolysis of ATP.",
      "Glycogen phosphorylase catalyzes the conversion of glycogen to glucose-1-phosphate."
    ],
    correctAnswer: 3,
    hint: "Which step breaks down a large molecule into a smaller one that can be used for energy?",
    explanation: `Step 1: The question is asking for a catabolic process — breakdown of large molecules into smaller, energy-releasing ones.<br>
    Step 2: The diagram shows that glycogen phosphorylase converts glycogen into glucose-1-phosphate.<br>
    Step 3: This process breaks down a polysaccharide (glycogen) into a usable form of sugar for glycolysis.<br>
    Final Answer: Therefore, this is a catabolic process, supporting the claim — choice D.`
  },
  {
    question: `<p>Figure 1 is a proposed model of the feedback system controlling erythrocyte (red blood cell) production.<br><img src="https://i.ibb.co/0j37p9c9/Screen-Shot-2025-07-04-at-7-24-02-PM.png" width="400"><br>Based on the model in Figure 1, if a person travels from sea level to a high elevation location, which of the following correctly predicts the response to the decreased blood oxygen level?</p>`,
    choices: [
      "More erythropoietin will be secreted from the kidneys, decreasing production of erythrocytes.",
      "More erythropoietin will be secreted from the kidneys, increasing production of erythrocytes.",
      "Less erythropoietin will be secreted from the kidneys, decreasing production of erythrocytes.",
      "Less erythropoietin will be secreted from the kidneys, increasing production of erythrocytes."
    ],
    correctAnswer: 1,
    hint: "Follow the arrows from 'Low Oxygen Levels in Blood' in the diagram.",
    explanation: `Step 1: At high elevations, blood oxygen levels decrease due to thinner air.<br>
    Step 2: The diagram shows that low oxygen levels stimulate the secretion of erythropoietin by the kidneys.<br>
    Step 3: Erythropoietin then stimulates erythrocyte production in bone marrow.<br>
    Final Answer: Therefore, more erythropoietin leads to increased red blood cell production — choice B.`
  },
  {
    question: `<p>Glucocorticoids are steroid hormones that control cellular respones through several different signaling pathways. One of the signaling pathways involves the glucocorticoid receptor, an intracellular protein that is activated by binding to a glucocorticoid molecule. A simplified model of the glucocorticoid receptor signaling pathway is represented in Figure 1.<br><img src="https://i.ibb.co/39sfJ5KL/Screen-Shot-2025-07-04-at-7-24-23-PM.png" width="400"><br>Which of the following statements best predicts the effect of a mutation that results in a loss of the glucocorticoid receptor’s ligand binding function?</p>`,
    choices: [
      "The transduction of the glucocorticoid signal across the plasma membrane will be blocked.",
      "The glucocorticoid receptor will remain associated with the accessory proteins.",
      "The rate of diffusion of glucocorticoid molecules into the cell will increase.",
      "The concentration of glucocorticoid receptors inside the nucleus will increase."
    ],
    correctAnswer: 1,
    hint: "What happens to the receptor before it can enter the nucleus?",
    explanation: `Step 1: The glucocorticoid receptor is located in the cytosol, bound to accessory proteins.<br>
    Step 2: Binding of the hormone to the receptor causes the receptor to dissociate from accessory proteins and move into the nucleus.<br>
    Step 3: A mutation that prevents ligand binding would prevent this dissociation and translocation.<br>
    Final Answer: Therefore, the receptor would remain bound to accessory proteins — choice B.`
  },
  {
    question: `<p>Vertebrae immune responses involve communication over short and long distances. Which of the following statements best helps explain how cell surface proteins, such as MHC proteins and T cell receptors, mediate cell communication over short distances?</p>`,
    choices: [
      "The proteins receive electrical signals from nerve cells.",
      "The proteins leave the cell and travel in the bloodstream to other cells.",
      "The proteins interact directly with proteins on the surfaces of other cells.",
      "The proteins bind to molecules secreted by cells located in other parts of the body."
    ],
    correctAnswer: 2,
    hint: "Short-distance communication often involves direct contact between neighboring cells.",
    explanation: `Step 1: MHC and T cell receptors are membrane-bound proteins that participate in immune cell signaling.<br>
    Step 2: These proteins do not travel through the bloodstream; they remain anchored in the membrane.<br>
    Step 3: Cell-to-cell communication is achieved when two cells come into close proximity, and their surface proteins bind.<br>
    Final Answer: This explains why direct interaction enables short-distance signaling — choice C.`
  },
  {
    question: `<p>Cancer cells behave differently than normal body cells. For example, they ignore signals that tell them to stop dividing. Which of the following conditions will most likely cause a normal body cell to become a cancer cell?</p>`,
    choices: [
      "The environment already contains cancer cells.",
      "The environment has an abundance of nutrients.",
      "The environment lacks signals that would otherwise tell the cell to stop dividing.",
      "The environment contains mutagens that induce mutations that affect cell-cycle regulator proteins."
    ],
    correctAnswer: 3,
    hint: "Think about how a normal cell can acquire mutations over time.",
    explanation: `Step 1: Normal cells follow tightly regulated cycles of growth and division.<br>
    Step 2: Exposure to mutagens (e.g., radiation, carcinogenic chemicals) can damage DNA.<br>
    Step 3: If the damage affects genes that regulate the cell cycle (like proto-oncogenes or tumor suppressors), the cell may divide uncontrollably.<br>
    Final Answer: Therefore, mutagens that affect cell-cycle regulators are most likely to cause cancer — choice D.`
  },
  {
    question: `<p>In flowering plants, plasmadesmata are narrow channels through cell walls that connect the cytoplasm of adjacent cells. An explanation of how plant cells communicate across cell walls will most likely refer to the diffusion through plasmodesmata of which of the following?</p>`,
    choices: [
      "Membrane-bound organelles",
      "Condensed, duplicated chromosomes",
      "Branched polysaccharides",
      "Small, water-soluble molecules"
    ],
    correctAnswer: 3,
    hint: "Consider the size of molecules that can fit through narrow cytoplasmic channels.",
    explanation: `Step 1: Plasmodesmata are small channels that connect adjacent plant cells through the cell wall.<br>
    Step 2: Large structures like organelles or chromosomes cannot pass through these channels.<br>
    Step 3: Only small, water-soluble molecules like ions, sugars, or signaling compounds can diffuse.<br>
    Final Answer: Therefore, communication likely involves diffusion of small, water-soluble molecules — choice D.`
  },
  {
    question: `<p>A student claims that the Y chromosome contains the sex-determining region gene, known as the SRY gene, which causes male fetuses to develop testes. Which of the following provides correct information about cell signaling that supports the claim?</p>`,
    choices: [
      "The SRY gene produces a protein that binds to specific regions of DNA in certain tissues, which affects the development of these tissues.",
      "The SRY gene produces a protein that deletes portions of the X chromosome in males so that male characteristics can develop.",
      "The SRY gene produces an RNA segment that is exported from specific cells and targets the developing gonads.",
      "The SRY gene is found only in tissues of the developing gonads."
    ],
    correctAnswer: 0,
    hint: "Think about how gene expression affects development and how proteins control this process.",
    explanation: `Step 1: The SRY gene is located on the Y chromosome and is essential for male development.<br>
    Step 2: It produces a transcription factor — a protein that binds DNA and activates expression of other genes.<br>
    Step 3: These downstream genes direct the development of male-specific tissues, such as testes.<br>
    Final Answer: This matches the correct mechanism of gene regulation — choice A.`
  },
{
    question: `<p>The coagulation cascade controls blood clot formation in response to blood vessel injury. Thrombin is an enzyme that plays a key role in regulating the coagulation cascade. A simplified model of thrombin's role in regulating the coagulation cascade is represented in Figure 1.<br><img src="https://i.ibb.co/1fd28Wd2/Screen-Shot-2025-07-04-at-7-25-09-PM.png" width="400"><br>Argatroban is a competitive inhibitor of thrombin's role in regulating the coagulation cascade. Which of the following effects on the coagulation cascade is most likely to result from inhibiting thrombin activity with argatroban?</p>`,
    choices: [
      "The activation of clotting factors will be blocked",
      "The rate of fibrin formation will decrease",
      "Thrombin will be converted to prothrombin",
      "The rate of blood clot formation will increase"
    ],
    correctAnswer: 1, 
    hint: "Focus on thrombin’s role in producing fibrin from fibrinogen in the diagram.",
  explanation: `Step 1: According to the diagram, thrombin converts fibrinogen into fibrin, which is essential for forming the mesh that stabilizes blood clots.<br>
  Step 2: Argatroban is a competitive inhibitor, which means it binds to thrombin's active site and prevents thrombin from acting on fibrinogen.<br>
  Step 3: If thrombin is inhibited, the conversion of fibrinogen to fibrin will slow down or stop.<br>
  Step 4: Without sufficient fibrin, the clotting process is impaired because fibrin is the protein that forms the structural framework of a blood clot.<br>
  Step 5: The other choices are incorrect: thrombin is made from prothrombin (not the other way around), and inhibition would decrease clot formation, not increase it.<br>
  Final Answer: The most likely result is a decreased rate of fibrin formation — choice B.`
},
{
  question: `<p>A cell is found to contain an abnormally high concentration of active CDK-cyclin complexes during the S and G<sub>2</sub> phases. As a result, the cell divides uncontrollably and bypasses mitotic checkpoints. Which of the following would best help explain the molecular cause of this uncontrolled division?</p>`,
  choices: [
    "The cell expresses a mutated cyclin that cannot bind to CDKs.",
    "The cell has a defect in a tumor suppressor gene that normally degrades cyclin.",
    "The cell lacks a functional nuclear membrane and cannot complete S phase.",
    "The cell overproduces histone proteins, which inhibit DNA synthesis enzymes."
  ],
  correctAnswer: 1,
  hint: "What happens if cyclin levels are not regulated properly during the cycle?",
  explanation: `Step 1: Cyclin-CDK complexes drive progression through different cell cycle phases.<br>
  Step 2: These complexes must be regulated — cyclins are normally degraded after their role is complete.<br>
  Step 3: Tumor suppressor proteins (like p53) can trigger cyclin degradation or halt the cycle if errors are detected.<br>
  Step 4: A mutation in a tumor suppressor gene can prevent cyclin degradation, allowing the cell to bypass important checkpoints.<br>
  Final Answer: A defect in tumor suppressor regulation leads to unregulated cyclin-CDK activity — choice B.`
},
{
question: `<p>Researchers studying cell cycle regulation in budding yeast have observed that a mutationin the CDC15 gene causes cell cycle arrest in telophase when the yeast cells are incubated at an elevated temperature. Which of the following statements best predicts the effect of the cell cycle arrest on proliferating yeast cells?</p>`,
    choices: [
      "The yeast cells will transition out of G<sub>0</sub>, but will fail to complete the G<sub>1</sub> phase",
      "The yeast cells will initiate mitosis but will fail to complete the G<sub>2</sub> phase",
      "The yeast cells will replicate their chromosomes but will fail to complete cytokinesis",
      "The yeast cells will replicate their organelles but will fail to complete the S phase"
    ],
    correctAnswer: 2, 
   hint: "Consider what happens immediately before and after telophase in mitosis.",
  explanation: `Step 1: The question states that yeast cells arrest in <b>telophase</b>, which is one of the final stages of mitosis.<br>
  Step 2: By telophase, the chromosomes have already been replicated (during S phase) and separated into two groups (during anaphase).<br>
  Step 3: Telophase involves the reformation of nuclear envelopes around the two sets of chromosomes, but division of the cytoplasm (cytokinesis) has not yet occurred.<br>
  Step 4: A cell that arrests in telophase has successfully completed DNA replication and mitosis, but cannot proceed through cytokinesis.<br>
  Final Answer: Therefore, the yeast cells will have replicated their chromosomes but will fail to complete cytokinesis — choice C.`
},
{
question: `<p>A group of researchers cultured yeast cells in a nutrient-rich environment and a nutrient-poor environment and observed the duration of the stages of their cell cycles. The results of their study are summarized in Table 1.<br><img src="https://i.ibb.co/GvxP6d7h/Screen-Shot-2025-07-04-at-7-26-40-PM.png" width="500"><br>The cell cycle of yeast cells grown in the nutrient-poor environment is approximately what percent of the cell cycle of yeast cells grown in the nutrient-rich environment?</p>`,
    choices: [
      "168",
      "127",
      "179",
      "160"
    ],
    correctAnswer: 0, 
  hint: "Use the total cell cycle times from both environments and calculate the ratio as a percentage.",
  explanation: `Step 1: From the table, determine the total cell cycle time for both environments.<br>
  Nutrient-rich: $30 + 20 + 10 + 10 = 70$ minutes<br>
  Nutrient-poor: $60 + 30 + 10 + 18 = 118$ minutes<br><br>

  Step 2: Use the formula:<br>
  $$\\text{Percent} = \\left(\\frac{\\text{Poor Environment Time}}{\\text{Rich Environment Time}}\\right) \\times 100$$<br>
  $$\\text{Percent} = \\left(\\frac{118}{70}\\right) \\times 100 = 168.57\\%$$<br><br>

  Step 3: Approximate to 168%.<br><br>

  Final Answer: The cell cycle of yeast in the nutrient-poor environment is approximately 168% of that in the nutrient-rich environment — choice A.`
},
{
question: `<p>Notch is a receptor protein displayed on the surface of certain cells in developing fruit fly embryos. Notch's ligand is a membrane-bound protein called Delta that is displayed on the surface of adjacent cells. When Notch is activated by its ligand, the intracellular tail of the Notch protein becomes separated from the rest of the protein. This allows the intracellular tail to move to the cell's nucleus and alter the expression of specific genes.<br>Which of the following statements best explains Delta's role in regulating cell communication through the Notch signaling pathway?</p>`,
    choices: [
      "Delta transmits a chemical signal to all the cells of a developing embryo",
      "Delta allows the cells of a developing embryo to communicate without making direct contact",
      "Delta restricts cell communication to short distances within a developing embryo",
      "Delta determines which cells in a developing embryo express the gene that encodes the Notch protein"
    ],
    correctAnswer: 2, 
  hint: "Focus on the fact that both Delta and Notch are membrane-bound proteins.",
  explanation: `Step 1: According to the question, Delta is a membrane-bound ligand displayed on the surface of a cell.<br>
  Step 2: Notch is also a membrane-bound receptor on an adjacent cell. For signaling to occur, Delta and Notch must come into physical contact.<br>
  Step 3: Because both components are embedded in the membrane, this form of signaling requires cells to be directly adjacent — meaning it only works over short distances.<br>
  Step 4: Therefore, Delta plays a role in restricting signaling to local, nearby cells rather than long-range or global communication.<br>
  Final Answer: Delta restricts cell communication to short distances within a developing embryo — choice C.`
},
{
question: `<p>In a certain signal transduction pathway, the binding of an extracellular molecule to a cell surface protein results in a rapid increase in the concentration of cyclic AMP inside the cell. The cyclic AMP binds to and activates cytosolic enzymes that then activate other enzymes in the cell.<br>Which of the following statements best describes the role of cyclic AMP in the signal transduction pathway?</p>`,
    choices: [
      "It acts as a signaling molecule that passes the signal from the cell to other cells",
      "It acts as a receptor that carries the signal from outside the cell to inside the cell",
      "It acts as a second messenger that helps relay and amplify the signal within the cell",
      "It acts as a channel protein that transmits the signal across the cell's nuclear membrane"
    ],
    correctAnswer: 2, 
 hint: "Cyclic AMP is not the first signal; it is produced inside the cell after the receptor is activated.",
  explanation: `Step 1: The question describes a pathway where an extracellular signal binds to a membrane receptor, which leads to the production of cyclic AMP (cAMP) inside the cell.<br>
  Step 2: cAMP is produced by adenylyl cyclase and remains inside the cytoplasm.<br>
  Step 3: Its function is to bind to and activate other cytosolic enzymes (like protein kinase A), which then continue to propagate and amplify the signal.<br>
  Step 4: This fits the definition of a <b>second messenger</b> — a small molecule inside the cell that relays the original signal from the receptor to downstream components.<br>
  Final Answer: Therefore, cyclic AMP acts as a second messenger — choice C.`
},
{
  question: `<p>In a particular cell type, binding of a signaling molecule to a transmembrane receptor initiates a cascade in which a G protein activates adenylyl cyclase, leading to production of cyclic AMP (cAMP). This second messenger activates protein kinase A, which phosphorylates transcription factors that alter gene expression. Which of the following best describes the role of cAMP in this signaling pathway?</p>`,
  choices: [
    "It acts as a ligand that binds directly to transcription factors in the nucleus.",
    "It acts as a second messenger that amplifies the signal from the receptor.",
    "It acts as a kinase that directly phosphorylates enzymes and other proteins.",
    "It acts as a hormone that activates the receptor on neighboring cells."
  ],
  correctAnswer: 1,
  hint: "Second messengers are molecules that help relay signals inside the cell after the receptor is activated.",
  explanation: `Step 1: The signaling pathway described involves a G protein, adenylyl cyclase, cAMP, and protein kinase A.<br>
  Step 2: Adenylyl cyclase converts ATP to cAMP after being activated by the G protein.<br>
  Step 3: cAMP is a classic example of a second messenger — a small molecule that helps amplify and transmit the signal inside the cytoplasm.<br>
  Step 4: It activates protein kinase A, which leads to phosphorylation of other proteins.<br>
  Final Answer: Therefore, cAMP functions as a second messenger — choice B.`
},
{
  question: `<p>In response to a bacterial infection, immune cells release interleukin-1 (IL-1), a signaling molecule that binds to receptors on neighboring cells and activates a transcriptional response. IL-1 is released only when cells detect lipopolysaccharide (LPS), a component of bacterial membranes. In an experiment, researchers expose two groups of cultured epithelial cells to LPS: Group A cells have IL-1 receptors blocked, and Group B cells are untreated. After 24 hours, Group B shows increased expression of inflammatory genes, while Group A shows no such increase. What does this experiment demonstrate about cell communication?</p>`,
  choices: [
    "Cells can undergo changes in gene expression without the presence of external signals.",
    "The IL-1 signaling pathway represents long-distance endocrine signaling between cells.",
    "Blocking receptors prevents cells from responding to local signals in a paracrine pathway.",
    "LPS directly binds nuclear receptors to activate gene transcription in epithelial cells."
  ],
  correctAnswer: 2,
  hint: "Think about the kind of signaling involved when adjacent cells respond to secreted molecules.",
  explanation: `Step 1: IL-1 is a signaling molecule released in response to bacterial components (LPS).<br>
  Step 2: It diffuses locally to neighboring cells, which is characteristic of <i>paracrine</i> signaling.<br>
  Step 3: The experiment blocks IL-1 receptors in Group A, which prevents the transcriptional response.<br>
  Step 4: This shows that receptor function is necessary for signal detection and response.<br>
  Final Answer: Blocking receptors prevents communication via local paracrine signaling — choice C.`
},
{
  question: `<p>During the G<sub>1</sub> phase of the cell cycle, cells evaluate whether to proceed to DNA synthesis (S phase) based on internal and external signals. A researcher uses RNA interference to reduce expression of a specific cyclin protein known to bind cyclin-dependent kinase (CDK) at the G<sub>1</sub> checkpoint. In cells lacking this cyclin, DNA replication does not occur. Which of the following best explains why these cells fail to enter S phase?</p>`,
  choices: [
    "CDK activity remains constant throughout the cell cycle and is not regulated by cyclins.",
    "The checkpoint between S and G<sub>2</sub> is skipped, and mitosis begins prematurely.",
    "Without the cyclin, CDK cannot be activated to phosphorylate target proteins needed for DNA replication.",
    "Cells lacking this cyclin bypass G<sub>1</sub> entirely and progress directly into M phase."
  ],
  correctAnswer: 2,
  hint: "CDKs require binding partners to function.",
  explanation: `Step 1: Cyclin-CDK complexes regulate the progression through specific checkpoints in the cell cycle.<br>
  Step 2: At the G<sub>1</sub> checkpoint, a specific cyclin must accumulate and bind to its CDK partner to drive the transition to S phase.<br>
  Step 3: This complex phosphorylates proteins involved in DNA synthesis.<br>
  Step 4: Without the cyclin, CDK remains inactive and cannot promote DNA replication.<br>
  Final Answer: The absence of cyclin prevents CDK activation and blocks entry into S phase — choice C.`
},
{
  question: `<p>A mutation in a fruit fly gene causes cells to divide uncontrollably and form abnormal tissue masses. Molecular analysis reveals that the mutant gene encodes a protein that prevents the degradation of cyclin B, a protein normally degraded during the transition from metaphase to anaphase. Which of the following best explains how failure to degrade cyclin B could contribute to uncontrolled cell division?</p>`,
  choices: [
    "Cyclin B degradation is necessary to complete cytokinesis after mitosis.",
    "Persistent cyclin B levels cause continuous activation of CDKs, preventing exit from mitosis.",
    "Cyclin B binds directly to DNA and prevents expression of tumor suppressor genes.",
    "Cyclin B forms gap junctions that allow uncontrolled communication between cells."
  ],
  correctAnswer: 1,
  hint: "Consider what cyclin B–CDK complexes normally do during mitosis.",
  explanation: `Step 1: Cyclin B binds CDK1 to form a complex that drives progression through mitosis.<br>
  Step 2: To exit mitosis and complete cell division, cyclin B must be degraded to inactivate CDK1.<br>
  Step 3: If cyclin B is not degraded, CDK1 remains active, and the cell cannot properly exit mitosis.<br>
  Step 4: This may lead to repeated or faulty divisions and contribute to tumor formation.<br>
  Final Answer: Continuous CDK activation due to non-degraded cyclin B disrupts normal cell cycle control — choice B.`
},
{
  question: `<p>A signaling molecule binds to a transmembrane receptor, triggering a phosphorylation cascade that activates a transcription factor. This transcription factor enters the nucleus and increases the transcription of a gene that produces an inhibitor of the original receptor's signaling pathway. Which of the following best describes the type of regulation being demonstrated in this pathway?</p>`,
  choices: [
    "Negative feedback, which reduces pathway activity once the response is initiated",
    "Positive feedback, which amplifies pathway activity in response to the signal",
    "Feedforward signaling, which transmits the response before a signal is received",
    "Direct enzymatic inhibition, which degrades the transcription factor before it enters the nucleus"
  ],
  correctAnswer: 0,
  hint: "Is the pathway being slowed down or reinforced by the final product?",
  explanation: `Step 1: A signal initiates a cascade that results in the production of an inhibitory molecule.<br>
  Step 2: This inhibitor downregulates the very pathway that produced it.<br>
  Step 3: This type of self-limiting loop is characteristic of <i>negative feedback</i>.<br>
  Step 4: Negative feedback helps maintain homeostasis and prevents overactivation of pathways.<br>
  Final Answer: The pathway demonstrates negative feedback — choice A.`
},
{
  question: `<p>During early development in animals, cells communicate using direct cell-to-cell contact. In the fruit fly embryo, membrane-bound proteins on one cell surface interact with receptors on adjacent cells to determine cell fate. Which of the following best explains why this type of signaling is limited to neighboring cells?</p>`,
  choices: [
    "The receptor proteins only bind ligands that are secreted into the bloodstream.",
    "The ligands are membrane-bound and cannot diffuse through extracellular space.",
    "The ligands are transported to distant cells through synaptic vesicles.",
    "The receptors only function if ligand concentration is low throughout the organism."
  ],
  correctAnswer: 1,
  hint: "Direct contact communication occurs when signaling molecules remain attached to the cell membrane.",
  explanation: `Step 1: In direct cell-to-cell communication, the signaling molecule (ligand) is not secreted.<br>
  Step 2: It remains embedded in the plasma membrane of one cell.<br>
  Step 3: This means only adjacent cells can receive the signal by direct contact between their membranes.<br>
  Final Answer: Since the ligand is membrane-bound, only neighboring cells are affected — choice B.`
},
{
  question: `<p>In a plant, a mutation causes the receptor protein for a specific growth hormone to become nonfunctional. As a result, the plant shows little to no response when treated with that hormone. Which of the following best explains why this mutation leads to a failure in signal transduction?</p>`,
  choices: [
    "The hormone cannot diffuse through the plant cell wall.",
    "The hormone is destroyed by enzymes before it reaches the cell.",
    "The intracellular signaling cascade is not activated because the receptor is defective.",
    "The hormone causes the cell to enter G<sub>0</sub> and stop dividing."
  ],
  correctAnswer: 2,
  hint: "A defective receptor blocks the first step in signal transduction.",
  explanation: `Step 1: Signal transduction begins with a ligand binding to a receptor protein on the target cell.<br>
  Step 2: If the receptor is nonfunctional, the signal is not detected and no cascade is initiated.<br>
  Step 3: As a result, no transcriptional or cellular changes occur.<br>
  Final Answer: Because the receptor cannot respond to the hormone, the intracellular pathway fails — choice C.`
},
{
  question: `<p>A team of researchers discovers a small molecule that inhibits CDK activity in dividing human cells. When cells are treated with the molecule, DNA replication is blocked and the cells accumulate in G<sub>1</sub>. Which of the following best explains the mechanism of action of the molecule?</p>`,
  choices: [
    "The molecule prevents DNA polymerase from entering the nucleus during mitosis.",
    "The molecule inhibits synthesis of histone proteins, stopping chromosome condensation.",
    "The molecule prevents activation of the cyclin-CDK complex required to pass the G<sub>1</sub> checkpoint.",
    "The molecule destroys spindle fibers, preventing proper chromosome alignment."
  ],
  correctAnswer: 2,
  hint: "What must happen at the G<sub>1</sub> checkpoint in order for DNA synthesis to begin?",
  explanation: `Step 1: The transition from G<sub>1</sub> to S phase is tightly regulated by cyclin-CDK complexes.<br>
  Step 2: These complexes phosphorylate proteins required for DNA synthesis.<br>
  Step 3: If CDK is inhibited, the checkpoint cannot be passed, and DNA replication cannot begin.<br>
  Final Answer: The drug prevents checkpoint progression by inhibiting CDK — choice C.`
},
{
  question: `<p>Two different cell types, A and B, are exposed to the same water-soluble signaling molecule. In Cell A, the signal leads to increased expression of genes involved in glucose uptake. In Cell B, the same signal causes a release of calcium ions from internal stores. Which of the following best explains how one signaling molecule can produce two different responses in different cell types?</p>`,
  choices: [
    "The signaling molecule enters only Cell A, but not Cell B.",
    "Cell A and Cell B have different plasma membrane lipid compositions.",
    "Cell A and Cell B express different receptor proteins or different intracellular pathways.",
    "The signal is an ion channel in Cell A but a hormone in Cell B."
  ],
  correctAnswer: 2,
  hint: "Different cells can have different receptor types or use different second messengers.",
  explanation: `Step 1: The signaling molecule is the same in both cells, but their responses are different.<br>
  Step 2: This suggests that either the receptors or the intracellular signaling proteins differ between Cell A and Cell B.<br>
  Step 3: A common concept in cell signaling is that specificity comes from the receptor and the signaling components used by each cell.<br>
  Final Answer: Different receptors or transduction pathways in each cell explain the distinct responses — choice C.`
},
{
  question: `<p>In an experiment, researchers introduce a mutation into cells that results in a nonfunctional adenylyl cyclase enzyme. When these cells are treated with a ligand that normally activates a G protein–coupled receptor (GPCR), no transcriptional changes are observed. Which of the following best explains why the cells fail to respond to the ligand?</p>`,
  choices: [
    "The mutated cells cannot synthesize membrane receptors.",
    "The mutation prevents the ligand from entering the cell nucleus.",
    "The mutation disrupts the production of the second messenger needed for signal relay.",
    "The mutation increases production of ribosomes that block signal reception."
  ],
  correctAnswer: 2,
  hint: "What role does adenylyl cyclase play in second messenger production?",
  explanation: `Step 1: Adenylyl cyclase converts ATP into cyclic AMP (cAMP), a critical second messenger.<br>
  Step 2: Without this enzyme, the cell cannot generate cAMP even if the GPCR and G protein are functional.<br>
  Step 3: No cAMP means no activation of protein kinase A, so the signal cannot be relayed to transcription factors.<br>
  Final Answer: Signal transduction is interrupted due to lack of second messenger — choice C.`
},
{
  question: `<p>A neurotransmitter is released into the synaptic cleft and binds to a receptor on the postsynaptic membrane. This receptor is a ligand-gated ion channel that opens and allows Na<sup>+</sup> ions to enter the cell. Which of the following best describes the role of the receptor in this signal transduction pathway?</p>`,
  choices: [
    "It converts ATP to cyclic AMP in response to the neurotransmitter.",
    "It allows direct movement of ions into the cell as the immediate cellular response.",
    "It phosphorylates transcription factors that regulate gene expression.",
    "It causes the production of hormones that activate other receptors."
  ],
  correctAnswer: 1,
  hint: "What is the immediate function of a ligand-gated ion channel once the ligand binds?",
  explanation: `Step 1: The receptor is a ligand-gated ion channel, meaning it opens in response to a ligand (in this case, a neurotransmitter).<br>
  Step 2: Once open, the channel allows Na<sup>+</sup> to flow down its concentration gradient into the cell.<br>
  Step 3: This ion movement changes the membrane potential and is the immediate response to ligand binding.<br>
  Final Answer: The receptor facilitates ion entry as the direct response — choice B.`
},
{
  question: `<p>In a liver cell, the binding of glucagon to its membrane receptor leads to the activation of a G protein, which stimulates adenylyl cyclase to produce cAMP. This second messenger then activates protein kinase A (PKA), which phosphorylates several downstream enzymes involved in glucose metabolism. Which of the following statements best describes a key advantage of this signaling cascade?</p>`,
  choices: [
    "The cascade allows the cell to avoid energy use until gene expression is required.",
    "The cascade enables signal amplification, where one ligand activates many enzymes.",
    "The cascade allows the ligand to bypass the receptor and directly enter the nucleus.",
    "The cascade reduces transcription of proteins that regulate glucose metabolism."
  ],
  correctAnswer: 1,
  hint: "Does this pathway allow a small signal to trigger a big response?",
  explanation: `Step 1: Signal transduction pathways often include multiple steps that allow amplification of the signal.<br>
  Step 2: In this example, one glucagon molecule activates a single receptor, which activates a G protein.<br>
  Step 3: The G protein activates adenylyl cyclase, which produces many cAMP molecules, each of which can activate a protein kinase.<br>
  Step 4: Protein kinase A then activates several enzymes — greatly magnifying the response.<br>
  Final Answer: This is a classic case of signal amplification — choice B.`
},
{
  question: `<p>A student investigates how a mutation in a G protein–coupled receptor (GPCR) gene affects cellular responses. In cells with the mutation, the GPCR is permanently activated even without ligand binding. Which of the following best predicts the effect of this mutation on the cell?</p>`,
  choices: [
    "The cell will be unresponsive to all external signals and enter G<sub>0</sub>.",
    "The cell will continuously activate downstream pathways, possibly leading to unregulated growth.",
    "The cell will lose all second messenger molecules and initiate apoptosis.",
    "The receptor will be internalized and degraded, preventing any future communication."
  ],
  correctAnswer: 1,
  hint: "Think about what happens when a signal transduction pathway is stuck 'on.'",
  explanation: `Step 1: Normally, GPCRs require ligand binding to activate G proteins and initiate a signal cascade.<br>
  Step 2: A constitutively active GPCR behaves as though it's constantly receiving a signal.<br>
  Step 3: This could result in continuous production of second messengers like cAMP and constant activation of kinases.<br>
  Step 4: Chronic activation of such pathways can lead to abnormal cellular responses — including unregulated growth.<br>
  Final Answer: The cell would keep signaling without control — choice B.`
},
{
  question: `<p>During the cell cycle, cyclin-dependent kinases (CDKs) require binding to specific cyclins to be activated. Researchers inhibit the production of mitotic cyclin in a population of cells. Which of the following best describes the consequence of this inhibition?</p>`,
  choices: [
    "Cells will continue mitosis but be unable to replicate DNA in the next cycle.",
    "Cells will replicate their DNA but fail to enter mitosis due to lack of CDK activation.",
    "Cells will degrade all existing cyclins and exit the cell cycle permanently.",
    "Cells will produce excess spindle fibers and prematurely divide."
  ],
  correctAnswer: 1,
  hint: "CDKs are only active when bound to their specific cyclins.",
  explanation: `Step 1: CDKs are always present in the cell but are inactive unless bound to a cyclin.<br>
  Step 2: Mitotic cyclin binds CDK to form the complex that promotes transition into M phase.<br>
  Step 3: If mitotic cyclin is absent, the CDK cannot be activated.<br>
  Step 4: Without the active complex, cells cannot enter mitosis, even if DNA replication in S phase is complete.<br>
  Final Answer: The cell is arrested after DNA replication — choice B.`
},
{
  question: `<p>In a pregnant mammal, the hormone oxytocin is released during labor and binds to receptors in the uterus, stimulating muscle contractions. These contractions cause further release of oxytocin until the baby is delivered. Which of the following best describes the regulatory mechanism shown?</p>`,
  choices: [
    "Positive feedback, because the response amplifies until a specific event stops it",
    "Negative feedback, because hormone levels drop when labor starts",
    "Cell-mediated immunity, because immune cells stimulate hormone release",
    "Homeostasis, because the loop returns the system to normal temperature"
  ],
  correctAnswer: 0,
  hint: "Is this a loop that amplifies or a loop that stabilizes?",
  explanation: `Step 1: In a positive feedback loop, the product of a process intensifies the process itself.<br>
  Step 2: Oxytocin stimulates uterine contractions, which lead to even more oxytocin release.<br>
  Step 3: This cycle continues until the baby is delivered, at which point oxytocin release ceases.<br>
  Step 4: Positive feedback is rare and typically occurs during childbirth or lactation.<br>
  Final Answer: This is a textbook example of positive feedback — choice A.`
},
{
  question: `<p>A cell line is discovered in which the G<sub>1</sub> checkpoint of the cell cycle is nonfunctional due to a mutation in the p53 tumor suppressor gene. These cells proceed into S phase even if DNA damage is present. Which of the following outcomes is most likely?</p>`,
  choices: [
    "The cells will permanently enter G<sub>0</sub> to avoid replication errors.",
    "The cells will die immediately due to checkpoint activation.",
    "The cells will accumulate mutations over time, potentially leading to cancer.",
    "The cells will repair their DNA more efficiently than normal cells."
  ],
  correctAnswer: 2,
  hint: "What is p53's main role in the cell cycle?",
  explanation: `Step 1: The G<sub>1</sub> checkpoint ensures that damaged DNA is repaired before replication begins.<br>
  Step 2: p53 is a tumor suppressor that halts the cycle and initiates repair or apoptosis if damage is detected.<br>
  Step 3: Without p53, the cell continues into S phase regardless of DNA integrity.<br>
  Step 4: This leads to mutation accumulation, increasing the likelihood of tumor formation.<br>
  Final Answer: Loss of checkpoint control enables mutations and cancer risk — choice C.`
},
{
  question: `<p>In developing vertebrate embryos, gap junctions between adjacent cells allow the passage of ions and small molecules directly from one cell to another. In contrast, endocrine signaling involves hormones traveling through the bloodstream to reach distant target cells. Which of the following statements best compares these two types of signaling?</p>`,
  choices: [
    "Gap junctions provide long-lasting effects, while endocrine signals are short-term.",
    "Endocrine signaling provides faster responses than direct contact signaling.",
    "Gap junctions allow rapid local communication, while endocrine signaling coordinates systemic responses.",
    "Endocrine signaling requires direct cell-to-cell contact, while gap junctions do not."
  ],
  correctAnswer: 2,
  hint: "Think about speed vs. distance of signal delivery in each case.",
  explanation: `Step 1: Gap junctions connect cytoplasm between neighboring cells, allowing ions and molecules to flow directly.<br>
  Step 2: This results in fast, localized signaling — useful in embryonic patterning and heart tissue coordination.<br>
  Step 3: Endocrine signaling relies on hormones moving through the circulatory system to reach distant cells.<br>
  Step 4: These signals are slower to arrive but can coordinate whole-body responses like metabolism or growth.<br>
  Final Answer: Gap junctions are fast and local; endocrine signals are slower but widespread — choice C.`
},
{
  question: `<p>A cell biologist treats dividing cells with a drug that prevents the spindle microtubules from attaching to the kinetochores of chromosomes during metaphase. As a result, the cell arrests in metaphase and does not proceed to anaphase. Which of the following best explains why this metaphase arrest occurs?</p>`,
  choices: [
    "The chromosomes are damaged and require repair before being duplicated.",
    "The cell cannot pass the spindle checkpoint because proper chromosome alignment is not detected.",
    "The nuclear envelope has not fully dissolved, preventing chromosome movement.",
    "The mitotic cyclin is degraded too early, halting kinase activity."
  ],
  correctAnswer: 1,
  hint: "What checkpoint ensures chromosomes are aligned before anaphase?",
  explanation: `Step 1: The metaphase-to-anaphase transition is regulated by the spindle checkpoint.<br>
  Step 2: This checkpoint ensures all chromosomes are properly attached to spindle fibers via kinetochores.<br>
  Step 3: If any chromosome is unattached, the anaphase-promoting complex (APC) is inhibited, delaying division.<br>
  Step 4: The drug prevents attachment, so the cell cannot proceed — it stays arrested in metaphase.<br>
  Final Answer: Failure to pass the spindle checkpoint halts division — choice B.`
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