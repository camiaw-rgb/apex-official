const questions = [
 {
    question: `<p>Researchers investigated the influence of environmental pH on the activity of peroxidase, an enzyme that catalyzes the conversion of hydrogen peroxide to water and oxygen gas. In an experiment, the researchers added a hydrogen peroxide solution containing guaiacol because it caused the solutions to change color as the reactions proceeded, which the researchers relied on for measuring reaction rates. Finally, the researchers added the same amount of peroxidase to each test tube and measured the rate of each reaction at 23 degrees celsius. The results of the experiment are represented in Figure 1. <br><img src="https://i.ibb.co/yFcKqRwD/Screen-Shot-2025-07-04-at-3-34-41-PM.png" width="400"><br>Based on Figure 1, which of the following statements best predicts the effect that a change from a moderately acidic environment (pH near 6) to a basic environment will have on peroxidase activity?</p>`,
    choices: [
      "Peroxidase activity will decrease.",
      "Peroxidase activity will increase.",
      "Peroxidase activity will stay the same.",
      "Peroxidase activity will increase at first and then decrease."
    ],
    correctAnswer: 0,
    hint: "Consider how enzymes have an optimal pH range for activity.",
    explanation: `Step 1: Peroxidase is an enzyme that has an optimal pH range, typically slightly acidic.<br>
    Step 2: Moving to a basic environment from this optimal range can disrupt the enzyme’s structure (denature it).<br>
    Step 3: This denaturation alters the shape of the active site and reduces enzyme-substrate interactions.<br>
    Step 4: Thus, the enzyme activity is expected to decrease in a basic environment.<br>
    <b>Therefore, the correct answer is A.</b>`
  },
  {
    question: `<p>Researchers investigated the influence of environmental pH on the activity of peroxidase, an enzyme that catalyzes the conversion of hydrogen peroxide to water and oxygen gas. In an experiment, the researchers added a hydrogen peroxide solution containing guaiacol because it caused the solutions to change color as the reactions proceeded, which the researchers relied on for measuring reaction rates. Finally, the researchers added the same amount of peroxidase to each test tube and measured the rate of each reaction at 23 degrees celsius. The results of the experiment are represented in Figure 1. <br><img src="https://i.ibb.co/yFcKqRwD/Screen-Shot-2025-07-04-at-3-34-41-PM.png" width="400"><br>Which of the following actions will provide a negative control for the investigation?</p>`,
    choices: [
      "Repeating the experiment at 25°C",
      "Repeating the experiment using twice the amount of hydrogen peroxide",
      "Repeating the experiment using twice the amount of peroxidase",
      "Repeating the experiment using heat-denatured peroxidase"
    ],
    correctAnswer: 3,
    hint: "Negative controls are expected to show no effect.",
    explanation: `Step 1: A negative control helps confirm that any observed activity is due to the tested condition.<br>
    Step 2: Heat-denatured peroxidase has lost its shape and thus cannot catalyze a reaction.<br>
    Step 3: If no activity is observed with heat-denatured peroxidase, it confirms that the reaction requires an active enzyme.<br>
    <b>Therefore, the correct answer is D.</b>`
  },
  {
    question: `<p>Researchers investigated the influence of environmental pH on the activity of peroxidase, an enzyme that catalyzes the conversion of hydrogen peroxide to water and oxygen gas. In an experiment, the researchers added a hydrogen peroxide solution containing guaiacol because it caused the solutions to change color as the reactions proceeded, which the researchers relied on for measuring reaction rates. Finally, the researchers added the same amount of peroxidase to each test tube and measured the rate of each reaction at 23 degrees celsius. The results of the experiment are represented in Figure 1. <br><img src="https://i.ibb.co/yFcKqRwD/Screen-Shot-2025-07-04-at-3-34-41-PM.png" width="400"><br>One of the researchers proposes using oxygen gas production to measure reaction rates. Which of the following statements best justifies the use of the proposed modification as a way of creating an appropriate control for the investigation?</p>`,
    choices: [
      "The experiment can be repeated without hydrogen peroxide, which will help eliminate an uncontrolled variable.",
      "The experiment can be repeated without peroxidase, which will introduce a second independent variable.",
      "The experiment can be repeated without guaiacol, which will reveal the effect of guaiacol on the reaction rates.",
      "The experiment can be repeated without water, which will reveal whether the reaction can occur inside a living cell."
    ],
    correctAnswer: 2,
    hint: "Focus on isolating a single variable to test its effect.",
    explanation: `Step 1: In a controlled experiment, researchers test the effect of one variable at a time.<br>
    Step 2: Guaiacol is a dye used to visually indicate peroxidase activity.<br>
    Step 3: Removing guaiacol allows researchers to determine whether it has any effect on reaction rate beyond visualization.<br>
    Step 4: This establishes a control to confirm guaiacol’s impact.<br>
    <b>Therefore, the correct answer is C.</b>`
  },
{
    question: `<p>Aminolevulinate dehydratase (ALAD) is an enzyme that relies on zinc as a cofactor. A zinc ion binds to the <i>ALAD</i> active site, where it forms favorable interactions with the side chains of three amino acids. Researchers have found that substituting a lead ion for a zinc ion in the <i>ALAD</i> active site causes inhibition of <i>ALAD</i>.</p><p>Which of the following statements best helps explain how the lead ion causes inhibition of <i>ALAD</i>?</p>`,
    choices: [
      "It changes the shape and charge of the substrate so that it becomes more compatible with ALAD’s active site.",
      "It changes the amino acid sequence of the ALAD protein so that the enzyme catalyzes a different reaction.",
      "It changes the three-dimensional structure of the active site so that ALAD is no longer compatible with its substrate.",
      "It changes the enzyme-substrate complex so that the transition state is more stable and the reaction proceeds at a faster rate."
    ],
    correctAnswer: 2,
    hint: "Think about how a different metal ion might affect the active site’s shape.",
    explanation: `Step 1: The active site of an enzyme has a very specific 3D shape determined by its structure and cofactors like zinc.<br>
    Step 2: Substituting a lead ion in place of zinc can distort this shape because lead has different chemical and physical properties.<br>
    Step 3: If the shape of the active site is changed, the enzyme can no longer bind to its specific substrate.<br>
    Step 4: As a result, enzyme function is inhibited because the reaction can no longer proceed.<br>
    <b>Therefore, the correct answer is C.</b>`
  },
  {
    question: `<p>Acetylcholinesterase (<i>AChE</i>) is a protein that catalyzes the conversion of acetylcholine to acetate and choline. When the concentration of <i>AChE</i> in an aqueous solution is held constant, the rate of the reaction catalyzed by <i>AChE</i> increases with increasing concentrations of substrate. At low concentrations of acetylcholine, a small increase in the substrate concentration results in a large increase in the reaction rate. At high concentrations of acetylcholine, however, a large increase in the substrate concentration results in only a small increase in the reaction rate.</p><p>Which of the following statements correctly explains the observed effect of the acetylcholine concentration on the rate of the enzyme-catalyzed reaction?</p>`,
    choices: [
      "The active site of AChE is specific for acetylcholine, and only one substrate molecule can occupy the active site at a time.",
      "AChE begins converting product into substrate as the acetylcholine concentration changes from low to high.",
      "The AChE protein becomes denatured as the acetylcholine concentration changes from low to high.",
      "The substrate specificity of AChE changes as the acetylcholine concentration changes from low to high."
    ],
    correctAnswer: 0,
    hint: "Think about what happens when all enzyme active sites are occupied.",
    explanation: `Step 1: At low substrate concentrations, many active sites are free, so the reaction rate increases rapidly with more substrate.<br>
    Step 2: As substrate concentration increases, more active sites become occupied until all are in use (saturation point).<br>
    Step 3: Beyond this point, adding more substrate doesn’t increase the rate because only one substrate can bind at a time.<br>
    Step 4: This shows the specificity of the active site and the concept of saturation kinetics.<br>
    <b>Therefore, the correct answer is A.</b>`
  },
  {
    question: `<p>A researcher proposes a model to explain how enzyme-substrate interactions determine enzyme specificity. The model is based on the idea that substrate molecules form favorable interactions with the amino acid side chains in an enzyme’s active site.</p><p>Based on the model, which of the following statements best explains an enzyme’s specificity for a particular substrate molecule?</p>`,
    choices: [
      "A hydrophilic molecule interacts with nonpolar side chains in the enzyme’s active site.",
      "A hydrophobic molecule interacts with polar side chains in the enzyme’s active site.",
      "A molecule with positive charges interacts with positively charged side chains in the enzyme’s active site.",
      "A molecule with negative charges interacts with positively charged side chains in the enzyme’s active site."
    ],
    correctAnswer: 3,
    hint: "Enzyme specificity often involves charge-based attraction.",
    explanation: `Step 1: Substrates and active sites must be chemically compatible for effective binding.<br>
    Step 2: Opposite charges attract, so negatively charged groups on the substrate are drawn to positively charged side chains in the enzyme.<br>
    Step 3: This interaction stabilizes the enzyme-substrate complex and increases specificity.<br>
    Step 4: If charges were the same (e.g., both negative or both positive), repulsion would prevent binding.<br>
    <b>Therefore, the correct answer is D.</b>`
  },
  {
    question: `<p>A student designs an experiment to investigate the influence of temperature on enzyme function. The student’s plan is presented in Table 1.</p><img src="https://i.ibb.co/dwVSDn8b/Screen-Shot-2025-07-04-at-3-35-51-PM.png" width="300"><p>Which test tubes are controls in the experiment?</p>`,
    choices: [
      "Test tubes 1 and 2 only",
      "Test tubes 5 and 6 only",
      "Test tubes 1, 3, 5, and 7",
      "Test tubes 2, 4, 6, and 8"
    ],
    correctAnswer: 2,
    hint: "Controls typically lack the experimental variable — in this case, the enzyme.",
    explanation: `Step 1: The variable being tested is the presence of the enzyme at different temperatures.<br>
    Step 2: A control setup must include all components except the independent variable — here, that's enzyme presence.<br>
    Step 3: Test tubes 1, 3, 5, and 7 all have substrate but no enzyme added.<br>
    Step 4: These serve as negative controls to ensure that any reaction observed is due to the presence of enzyme.<br>
    <b>Therefore, the correct answer is C.</b>`
  },
  {
    question: `<p>A researcher designs an experiment to investigate whether soil bacteria trigger the synthesis of defense enzymes in plant roots. The design of the experiment is presented in Table 1. For each group in the experiment, the researcher will determine the average rate of change in the amount of defense enzymes in the roots of the seedlings.</p><img src="https://i.ibb.co/5h1yJnvB/Screen-Shot-2025-07-04-at-3-36-18-PM.png" width="600"><p>Which of the following statements best helps justify the inclusion of group 2 as one of the controls in the experiment?</p>`,
    choices: [
      "It will show whether the changes observed in group 1 depend on the metabolic activity of soil bacteria.",
      "It will show whether the changes observed in group 1 depend on the type of plants used in the experiment.",
      "It will show the average growth rate of seedlings that are maintained in a nonsterile environment.",
      "It will show the changes that occur in the roots of seedlings following an infection by soil bacteria."
    ],
    correctAnswer: 0,
    hint: "Group 2 has heat-killed bacteria. Think about what that allows the researchers to isolate.",
    explanation: `Step 1: The main experimental question is whether *living* soil bacteria induce enzyme production.<br>
    Step 2: Group 1 uses living, reproducing bacteria, while Group 2 uses heat-killed (non-metabolically active) bacteria.<br>
    Step 3: If Group 1 shows enzyme activity and Group 2 does not, it supports that bacterial metabolism — not just presence — is required.<br>
    Step 4: This confirms that enzyme production depends on the metabolic activity of the bacteria.<br>
    <b>Therefore, the correct answer is A.</b>`
  },
  {
    question: `<p>Pectinase is a protein that catalyzes the breakdown of pectic polysaccharides in plant cell walls. A researcher designs an experiment to investigate the effect of salinity on the ability of pectinase to lower the activation energy of the reaction involved. The design of the experiment is presented in Table 1. For each test tube, the researcher will measure the amount of product formed over 20 minutes.<br><img src="https://i.ibb.co/TqnvFSdX/Screen-Shot-2025-07-04-at-3-36-39-PM.png" width="600"><br>Which of the following statements best helps justify the inclusion of test tube 5 in the experiment?</p>`,
    choices: [
      "It will act as a control for test tube 4 by showing the effect of the presence or absence of the substrate.",
      "It will act as a control for test tube 4 by showing the effect of a change in environmental temperature.",
      "It will act as a control for test tube 6 by showing the effect of the presence or absence of the enzyme.",
      "It will act as a control for test tube 6 by showing the effect of a change in sodium chloride concentration."
    ],
    correctAnswer: 2,
    hint: "Compare test tube 5 with test tube 6 — what's the one difference?",
    explanation: `Step 1: In a controlled experiment, we want to isolate the effect of one variable at a time.<br>
    Step 2: Both test tubes 5 and 6 have substrate and sodium chloride at 1.0 M.<br>
    Step 3: Test tube 5 lacks enzyme, while test tube 6 includes pectinase.<br>
    Step 4: By comparing these two, we can see whether the enzyme itself is responsible for the observed reaction.<br>
    <b>Therefore, the correct answer is C.</b>`
  },
  {
    question: `<p>Researchers investigated the effect of urea on the three-dimensional structure of a certain enzyme. The researchers dissolved the enzyme in an aqueous buffer solution and added urea to the solution. The enzyme did not appear to have a secondary or tertiary structure. The researchers carefully removed the urea from the solution and determined that the enzyme had the original secondary and tertiary structure again.</p><p>Based on the results of the experiment, which of the following statements best predicts the effect of urea on the enzyme’s function?</p>`,
    choices: [
      "Function will be disrupted by adding the urea and regained by removing the urea.",
      "Function will be disrupted by adding the urea, but it will not be regained by removing the urea.",
      "Function will be gained by adding the urea and disrupted by removing the urea.",
      "Function will be unaffected by the addition and removal of the urea."
    ],
    correctAnswer: 0,
    hint: "Think about how enzyme structure relates to function.",
    explanation: `Step 1: Urea is known to disrupt hydrogen bonding and protein folding.<br>
    Step 2: When urea is added, the enzyme’s secondary and tertiary structure are lost — meaning it becomes denatured.<br>
    Step 3: Without proper structure, the enzyme loses its active site and thus cannot function.<br>
    Step 4: When urea is removed, the enzyme refolds and regains function.<br>
    <b>Therefore, the correct answer is A.</b>`
  },
  {
    question: `<p>In an experiment, a researcher prepares a reaction mixture by dissolving a substance in a buffered solution. The substance is the substrate of a certain enzyme. The researcher adds a small amount of the enzyme to the reaction mixture and measures the amount of product that is formed over time. The data are represented in Figure 1.<br><img src="https://i.ibb.co/Y7PyDpwd/Screen-Shot-2025-07-04-at-3-37-01-PM.png" width="300"><br>Figure 1. The amount of product formed by an enzyme-catalyzed reaction over time<br>Which of the following best predicts the immediate result of adding more substrate to the reaction mixture at the point indicated by the arrow in Figure 1?</p>`,
    choices: [
      "The amount of product will decrease until the reaction rate goes to zero.",
      "The amount of product will decrease until the reaction reaches its equilibrium point or until the enzyme is been used up by the reaction.",
      "The amount of product will increase until the reaction reaches its equilibrium point or until the substrate is used up by the reaction.",
      "The amount of product will increase without stopping because the enzyme will be unchanged by the reaction."
    ],
    correctAnswer: 2,
    hint: "Look at what happens in the curve when substrate is added. Will more product form?",
    explanation: `Step 1: The curve in Figure 1 plateaus, indicating that all enzyme active sites are saturated with substrate.<br>
    Step 2: When more substrate is added, those extra substrate molecules can now participate in reactions — but only if enzyme is available.<br>
    Step 3: Since enzyme concentration remains constant, only a limited increase in product can occur.<br>
    Step 4: Eventually, the rate reaches a new plateau when substrate is once again limiting or enzyme sites are fully used.<br>
    <b>Therefore, the correct answer is C.</b>`
  },
  {
    question: `<p>European flycatchers feed caterpillars to their hatchings. Graph 1 shows the average dates of hatching and fledging (leaving the nest), and the biomass of the caterpillar between early May (when flycatcher young hatch) and June (when fledging of young occurs). <br><img src="https://i.ibb.co/bj4MQYPd/Screen-Shot-2025-07-04-at-3-37-23-PM.png" width="300"><br>Based on the data, scientists claim that the reproductive behavior of European flycatchers is influenced by the availability of energy sources. Which of the following statements best justifies this claim?</p>`,
    choices: [
      "Young European flycatchers hatch from eggs when caterpillar biomass is available for the young birds to consume and convert into energy for growth.",
      "European flycatcher hatchlings begin to need energy to leave the nest only after the caterpillars have turned into pupae.",
      "Female European flycatchers require energy to lay eggs, so they lay their eggs when the caterpillar biomass is maximal.",
      "The energy requirements for hatching European flycatchers and caterpillars are proportional to each other."
    ],
    correctAnswer: 0,
    hint: "Look at how the timing of the hatch aligns with the peak of caterpillar biomass.",
    explanation: `Step 1: The graph shows the hatching period of European flycatchers alongside the biomass curve of caterpillars.<br>
    Step 2: Hatching begins slightly before and peaks around the same time as peak caterpillar biomass.<br>
    Step 3: This overlap ensures that hatchlings have enough food — the caterpillars — available when they emerge.<br>
    Step 4: This alignment supports the claim that the flycatchers’ reproductive timing is influenced by food availability for growth.<br>
    <b>Therefore, the correct answer is A.</b>`
  },
{
    question: `<p>A researcher claims that the incorporation of carbon dioxide into organic molecules during photosynthesis does not violate the second law of thermodynamics.</p><p>Which of the following statements best helps justify the researcher’s claim?</p>`,
    choices: [
      "Organisms contain enzymes that lower the activation energies of specific chemical reactions.",
      "An ecosystem is formed by the interaction of a community of organisms with their surrounding environment.",
      "Photosynthetic organisms use the organic molecules produced during photosynthesis for growth and repair.",
      "The total system that includes photosynthetic organisms and the Sun becomes less ordered over time."
    ],
    correctAnswer: 3,
    hint: "Think about how entropy applies to the entire system — not just the plant.",
    explanation: `Step 1: The second law of thermodynamics states that entropy (disorder) of a system tends to increase over time.<br>
    Step 2: Photosynthesis involves converting low-entropy carbon dioxide into higher-order sugars — which seems to decrease disorder.<br>
    Step 3: However, the process is powered by energy from the Sun, which increases the overall entropy of the system as solar energy is spread and dissipated.<br>
    Step 4: Therefore, while the plant becomes more ordered, the entire system (Sun + Earth) becomes less ordered, maintaining compliance with the second law.<br>
    <b>Therefore, the correct answer is D.</b>`
  },
  {
    question: `<p>Brown fat is a type of fat tissue found in hibernating mammals. Inside the mitochondria of these fat tissue cells, these mammals have an uncoupling protein embedded in the inner mitochondrial membrane. This uncoupling protein allows hydrogen ions to leak from the intermembrane space back into the mitochondrial matrix. Figure 1 shows details of the processes in the inner mitochondrial membrane.<br><img src="https://i.ibb.co/4g2BzTtJ/Screen-Shot-2025-07-04-at-3-37-56-PM.png" width="500"><br>Which of the following statements provides reasoning that supports the claim that brown fatty tissue keeps an animal warm?</p>`,
    choices: [
      "The uncoupling protein in this tissue increases the production of ATP and causes more body heat to be produced to warm the animal.",
      "The uncoupling protein in this tissue reduces the proton gradient across the membrane and thus produces heat to warm the animal without ATP production.",
      "The uncoupling protein in this tissue causes an increase in the proton gradient, which causes more ATP to be produced that helps to warm the animal.",
      "The uncoupling protein in this tissue reduces the production of ATP and creates an increase in the proton gradient that allows more heat energy to be produced to warm the animal."
    ],
    correctAnswer: 1,
    hint: "Focus on how uncoupling proteins affect the proton gradient and heat release.",
    explanation: `Step 1: Normally, protons flow back across the mitochondrial membrane via ATP synthase to make ATP.<br>
    Step 2: Uncoupling proteins allow protons to leak back without passing through ATP synthase.<br>
    Step 3: This means the energy from the gradient is not used to make ATP, but is instead released as heat.<br>
    Step 4: This is especially important in brown fat, where heat production is prioritized over ATP.<br>
    <b>Therefore, the correct answer is B.</b>`
  },
  {
    question: `<p>A researcher claims that the initial rise of oxygen in Earth's early atmosphere, which occurred approximately 2.4 billion years ago, resulted from the metabolic activity of prokaryotic organisms. The claim is based on an interpretation of the geochemical and fossil evidence represented in Figure 1.<br><img src="https://i.ibb.co/qMtD88Sk/Screen-Shot-2025-07-04-at-3-38-24-PM.png" width="600"><br>A researcher claims that the initial rise of oxygen in Earth’s early atmosphere, which occurred approximately 2.3 billion years ago, resulted from the metabolic activity of prokaryotic organisms. The claim is based on an interpretation of the geochemical and fossil evidence represented in Figure 1.<br>Which of the following types of evidence will best support the researcher’s claim?</p>`,
    choices: [
      "Evidence that some of the earliest eukaryotes used oxygen to produce ATP by cellular respiration",
      "Evidence that the earliest plants produced oxygen as a by-product of photosynthesis",
      "Evidence that some of the earliest organisms carried out photosynthesis without producing oxygen",
      "Evidence that the cyanobacteria produced oxygen as a by-product of photosynthesis"
    ],
    correctAnswer: 3,
    hint: "Which organisms predate eukaryotes and plants and are capable of producing oxygen?",
    explanation: `Step 1: The timeline in the diagram shows atmospheric oxygen rising before the appearance of plants or eukaryotes.<br>
    Step 2: Cyanobacteria appear before that rise and are prokaryotic organisms.<br>
    Step 3: Cyanobacteria are known to carry out oxygenic photosynthesis, producing oxygen as a by-product.<br>
    Step 4: Their activity is thus the most likely source of Earth’s early oxygen increase.<br>
    <b>Therefore, the correct answer is D.</b>`
  },
  {
    question: `<p>A researcher claims that a certain herbicide suppresses plant growth by inhibiting chloroplast function. To test the claim, the researcher treats isolated chloroplasts with increasting concentrations of the herbicide. The data from the experiment are presented in Table 1. <br><img src="https://i.ibb.co/Vc5311m1/Screen-Shot-2025-07-04-at-3-38-48-PM.png" width="600"><br>Which of the following statements best clarifies how the data support the researcher’s claim?</p>`,
    choices: [
      "The thylakoid membrane is more permeable to carbon dioxide than to polar molecules.",
      "<b>ATP</b> synthase activity depends on a proton gradient across the thylakoid membrane.",
      "Some enzymes embedded in the thylakoid membrane catalyze the hydrolysis of <b>ATP</b>.",
      "Carbon fixation in the Calvin-Benson cycle takes place in the stroma of chloroplasts."
    ],
    correctAnswer: 1,
    hint: "What enables ATP synthase to function during photosynthesis?",
    explanation: `Step 1: In the light reactions, light energy is used to pump protons into the thylakoid lumen, creating a proton gradient.<br>
    Step 2: This gradient stores potential energy that drives protons back into the stroma via ATP synthase.<br>
    Step 3: This flow of protons powers ATP synthase to convert ADP into ATP.<br>
    Step 4: Without the proton gradient, ATP would not be synthesized — so it is essential.<br>
    <b>Therefore, the correct answer is B.</b>`
  },
  {
    question: `<p>A researcher claims that genetic variation provides organisms with the ability to survive and reproduce in different environments. To support the claim, the researcher makes the following observation: bacteria that contain plasmids (small <b>DNA</b> molecules) are resistant to a wider range of antibiotics than are bacteria that contain no plasmids.</p><p>Which of the following statements best establishes a connection between the observation and the researcher’s claim?</p>`,
    choices: [
      "Some antibiotics inhibit the synthesis of bacterial cell walls.",
      "Some antibiotics inhibit protein synthesis in bacteria cells.",
      "Some plasmids cannot exist in a bacterial cell with certain other plasmids.",
      "Some plasmids contain antibiotic resistance genes."
    ],
    correctAnswer: 3,
    hint: "Which statement explains why plasmid-containing bacteria survive better in antibiotics?",
    explanation: `Step 1: Plasmids are small, circular DNA molecules that can carry useful genes — including resistance genes.<br>
    Step 2: If a plasmid carries a gene for antibiotic resistance, bacteria with that plasmid can survive in antibiotic environments.<br>
    Step 3: This creates a genetic advantage, linking plasmid content to survival and reproduction.<br>
    Step 4: Thus, genetic variation in plasmid DNA enables adaptation to harsh environments.<br>
    <b>Therefore, the correct answer is D.</b>`
  },
{
    question: `<p>Phycobiliproteins are a complex of accessory pigments and proteins found in cyanobacteria but not in green algae. A researcher claims that the phycobiliprotein pigments in cyanobacteria allow the cyanobacteria to survive in certain aquatic niches better than green algae can.</p><p>Which of the following statements best justifies the researcher’s claim?</p>`,
    choices: [
      "The additional pigments allow the cyanobacteria to store light energy so that it can be used at night to continue photosynthesis.",
      "The additional pigments block light and prevent it from reaching photosynthetic organisms at greater depths, so no photosynthetic organisms can live below the surface waters containing cyanobacteria.",
      "The additional pigments require energy and cellular resources to produce, so they can be used as an energy source during times of insufficient light.",
      "The additional pigments absorb light at wavelengths that green algae cannot absorb; this may allow cyanobacteria to capture more light energy for photosynthesis than green algae can in certain areas."
    ],
    correctAnswer: 3,
    hint: "Focus on how pigments improve light absorption in different light environments.",
    explanation: `Step 1: In deep or shaded aquatic environments, available light is limited and shifts in wavelength.<br>
    Step 2: Green algae lack pigments that absorb many of these non-visible or low-wavelength light frequencies.<br>
    Step 3: Phycobiliproteins in cyanobacteria absorb wavelengths that green algae cannot, expanding the range of usable light.<br>
    Step 4: This allows cyanobacteria to photosynthesize more efficiently than green algae in those environments.<br>
    <b>Therefore, the correct answer is D.</b>`
  },
  {
    question: `<p>A researcher claims that budding yeast are able to survive in different environments because they produce enzymes that allow them to use different molecules as sources of matter and energy.</p><p>Which of the following statements best helps justify the researcher’s claim by providing a relevant example?</p>`,
    choices: [
      "Yeast cells produce protein kinases, which are enzymes that catalyze the transfer of phosphate groups from ATP to protein substrates.",
      "Yeast cells produce DNA polymerases, which are enzymes that catalyze the conversion of free nucleotides into strands of DNA.",
      "Yeast cells produce invertase, which is an enzyme that catalyzes the conversion of the disaccharide sucrose into glucose and fructose.",
      "Yeast cells produce catalase, which is an enzyme that catalyzes the conversion of hydrogen peroxide into water and oxygen gas."
    ],
    correctAnswer: 2,
    hint: "Which example demonstrates yeast’s ability to metabolize different food sources?",
    explanation: `Step 1: The claim is about using diverse molecules as sources of energy or matter.<br>
    Step 2: Invertase is an enzyme that breaks down sucrose — a complex sugar — into two simple sugars: glucose and fructose.<br>
    Step 3: These monosaccharides can then be metabolized via glycolysis to produce energy.<br>
    Step 4: This capability allows yeast to adapt to environments where different sugars are available.<br>
    <b>Therefore, the correct answer is C.</b>`
  },
{
question: `<p>Catalase is an enzyme found in yeast cells that facilitates the chemical breakdown of hydrogen peroxide to water and oxygen gas. An experiment was conducted to determine the effect of pH on catalase function. Five buffer solutions of varying pH (2, 4, 6, 8, and 10) were prepared and added to separate test tubes. Hydrogen peroxide (H₂O₂) was added to each test tube. Yeast was added, and the reactions were timed. After 1 minute the amount of oxygen gas released was determined by measuring the foam layer produced in each test tube. Figure 1 illustrates the experimental setup.<br><img src="https://i.ibb.co/6cjwBZHL/Screen-Shot-2025-07-04-at-3-35-22-PM.png" width="400"><br>A set of five additional test tubes were prepared and used as controls. Which of the following best describes the contents expected to be contained in one of the five control test tubes?</p>`,
choices: [
"pH 4 buffer solution and hydrogen peroxide only",
"All five pH buffer solutions combined and hydrogen peroxide only",
"Water, hydrogen peroxide, and yeast",
"Water and yeast only"
],
correctAnswer: 0,
hint: "A good control will lack the enzyme (yeast) to measure the background reaction rate.",
    explanation: `Step 1: The experiment measures catalase activity by observing how much foam is produced when yeast breaks down \\( \\text{H}_2\\text{O}_2 \\).<br>
    Step 2: A proper control should isolate the chemical effects of buffer + hydrogen peroxide without enzymatic activity.<br>
    Step 3: That means the control test tubes should not contain yeast, because yeast contains the catalase enzyme.<br>
    Step 4: Including just a buffer solution (like pH 4) and \\( \\text{H}_2\\text{O}_2 \\) allows you to see if any reaction happens spontaneously (without enzyme).<br>
    <b>Therefore, the correct answer is A: pH 4 buffer solution and hydrogen peroxide only.</b>`
  },
{
  question: `<p>A student is studying the effect of temperature on the catalytic efficiency of two structurally different enzymes: Enzyme A (from a thermophilic bacterium) and Enzyme B (from a mesophilic plant). The student performs a series of experiments measuring the rate of product formation at increasing temperatures ranging from 10°C to 80°C. The results show that Enzyme A’s activity increases steadily from 40°C to 75°C, while Enzyme B’s activity increases until 35°C and then rapidly declines.</p>
  <p>Which of the following statements best explains the difference in enzyme activity observed between Enzyme A and Enzyme B at higher temperatures?</p>`,
  choices: [
    "Enzyme A is more efficient because it forms more hydrogen bonds with its substrate at high temperatures.",
    "Enzyme B denatures at high temperatures due to the disruption of intramolecular interactions maintaining its three-dimensional structure.",
    "Enzyme A has a higher substrate concentration at elevated temperatures, which prevents it from denaturing.",
    "Enzyme B is less effective because it lacks a quaternary structure, making it unstable at all temperatures."
  ],
  correctAnswer: 1,
  hint: "Think about how protein structure is maintained and how heat affects it.",
  explanation: `Step 1: Enzymes function properly only when their tertiary (and sometimes quaternary) structure remains intact.<br>
  Step 2: At high temperatures, hydrogen bonds and other non-covalent interactions in proteins are disrupted.<br>
  Step 3: Enzyme B’s sharp decline in activity indicates denaturation due to heat disrupting its structure.<br>
  Step 4: Enzyme A, from a thermophile, is adapted to maintain structure at high temperatures.<br>
  <b>Therefore, the correct answer is B.</b>`
},
{
  question: `<p>ATP is widely referred to as the “energy currency” of the cell. A group of researchers hypothesizes that cellular energy transfer can occur through substrate-level phosphorylation or oxidative phosphorylation depending on environmental conditions. To test this, they measure ATP levels in yeast cells grown under aerobic and anaerobic conditions. The cells grown anaerobically exhibit significantly lower ATP levels but continue to survive for several hours.</p>
  <p>Which of the following best explains why the yeast cells grown anaerobically produce less ATP than those grown aerobically?</p>`,
  choices: [
    "Anaerobic conditions increase the rate of glycolysis, which consumes ATP instead of producing it.",
    "Anaerobic respiration only involves glycolysis, which generates far less ATP than oxidative phosphorylation in the presence of oxygen.",
    "ATP cannot be synthesized at all without the electron transport chain, even if glycolysis occurs.",
    "Fermentation requires the breakdown of ATP into ADP, consuming energy rather than generating it."
  ],
  correctAnswer: 1,
  hint: "How many ATP are produced in glycolysis versus full aerobic respiration?",
  explanation: `Step 1: Aerobic respiration includes glycolysis, Krebs cycle, and oxidative phosphorylation — producing up to 36–38 ATP per glucose.<br>
  Step 2: Anaerobic respiration (fermentation) includes only glycolysis — generating just 2 ATP per glucose.<br>
  Step 3: Without oxygen, electron carriers (NADH) can't donate electrons to the ETC, so oxidative phosphorylation stops.<br>
  Step 4: The yeast cells survive using low-efficiency ATP production through glycolysis alone.<br>
  <b>Therefore, the correct answer is B.</b>`
},
{
  question: `<p>Researchers expose two groups of spinach plants to different light conditions: Group 1 receives continuous red light (wavelength = 680 nm), while Group 2 receives continuous blue light (wavelength = 430 nm). After 48 hours, they measure ATP and NADPH levels in both groups. Group 2 shows higher levels of both ATP and NADPH than Group 1, even though both groups received the same light intensity.</p>
  <p>Which of the following provides the best explanation for these results?</p>`,
  choices: [
    "Red light is absorbed less efficiently by chlorophyll and results in lower excitation of electrons in the photosystems.",
    "Blue light damages chloroplast membranes, which triggers excess ATP and NADPH production.",
    "Red light inhibits the Calvin cycle, leading to reduced NADPH and ATP consumption.",
    "Blue light increases the temperature of the leaf, which enhances ATP production by fermentation."
  ],
  correctAnswer: 0,
  hint: "Think about the absorption spectrum of chlorophyll a and b.",
  explanation: `Step 1: Chlorophyll a and b absorb light most efficiently in the blue and red regions — but blue light is absorbed with more energy.<br>
  Step 2: Blue light (430 nm) has higher energy photons than red light (680 nm), enhancing excitation of electrons in the photosystems.<br>
  Step 3: Greater electron excitation in Group 2 means more photolysis, more electron transport, and more ATP/NADPH synthesis.<br>
  Step 4: Red light can drive photosynthesis but less efficiently than blue light at the same intensity.<br>
  <b>Therefore, the correct answer is A.</b>`
},
{
  question: `<p>During prolonged fasting, human liver cells increase expression of genes encoding enzymes that catalyze the conversion of stored triglycerides into molecules that enter the citric acid cycle. One such intermediate is acetyl-CoA. However, during the fast, ATP levels in liver cells do not rise significantly even though acetyl-CoA concentration increases.</p>
  <p>Which of the following best explains this observation?</p>`,
  choices: [
    "The citric acid cycle is inhibited in the absence of glycolytic intermediates that prime it for ATP production.",
    "High levels of acetyl-CoA inhibit ATP synthase from producing ATP.",
    "ATP production ceases during fasting due to downregulation of the electron transport chain enzymes.",
    "Triglycerides can only be used for gluconeogenesis, not for ATP synthesis."
  ],
  correctAnswer: 0,
  hint: "What is needed to combine with acetyl-CoA for the citric acid cycle to proceed?",
  explanation: `Step 1: Acetyl-CoA enters the citric acid cycle by combining with oxaloacetate to form citrate.<br>
  Step 2: Oxaloacetate is derived from glycolysis — which is minimal during fasting because glucose is low.<br>
  Step 3: Even with abundant acetyl-CoA from lipids, the citric acid cycle slows if oxaloacetate is scarce.<br>
  Step 4: This explains why ATP levels do not significantly increase despite lipid breakdown.<br>
  <b>Therefore, the correct answer is A.</b>`
},
{
  question: `<p>A group of scientists investigates how coral reef symbiosis is affected by environmental stress. They expose coral polyps containing symbiotic algae (zooxanthellae) to elevated water temperatures for 10 days. They observe that the algae reduce their rate of photosynthesis, and reactive oxygen species (ROS) accumulate inside both algae and coral host cells. Over time, the coral ejects the algae, resulting in bleaching.</p>
  <p>Which of the following best explains the cellular response of the coral to environmental stress?</p>`,
  choices: [
    "ROS accumulation decreases light-dependent reactions, forcing the coral to rely on fermentation for energy.",
    "Photosynthetic enzymes in the algae become hyperactive, overproducing ATP and disrupting coral respiration.",
    "ROS are toxic molecules that damage DNA, proteins, and membranes, prompting the coral to expel its symbionts to prevent further cellular damage.",
    "High temperatures activate coral lysosomes, which digest the algae for nutrients during nutrient-limited conditions."
  ],
  correctAnswer: 2,
  hint: "Think about what ROS (reactive oxygen species) do at the molecular level.",
  explanation: `Step 1: High temperatures stress photosynthetic organisms, leading to overexcitation of chlorophyll and electron leakage.<br>
  Step 2: This leakage forms reactive oxygen species (ROS), which can damage proteins, lipids, and DNA.<br>
  Step 3: To prevent self-damage, the coral host expels the algae generating the ROS — leading to bleaching.<br>
  Step 4: This is a short-term protective response but harms the coral long-term by removing its main energy source.<br>
  <b>Therefore, the correct answer is C.</b>`
},
{
  question: `<p>A scientist studies the effect of pH on the activity of amylase, an enzyme that catalyzes the breakdown of starch into simple sugars. She prepares identical starch solutions and adds amylase to each, adjusting the pH of the solutions to 3, 5, 7, 9, and 11. After incubating the mixtures for 30 minutes at a constant temperature, she measures the amount of glucose produced in each solution.</p>
  <p>Which of the following statements best explains why glucose production is lowest at pH 3 and pH 11?</p>`,
  choices: [
    "At extreme pH values, the enzyme's active site is blocked by excess substrate molecules.",
    "Amylase becomes saturated with substrate at high and low pH, reducing its ability to function.",
    "Extreme pH levels disrupt ionic bonds and hydrogen bonding in the enzyme, altering the shape of its active site.",
    "At very acidic or basic pH levels, amylase is completely degraded by hydrolysis reactions."
  ],
  correctAnswer: 2,
  hint: "How does pH affect an enzyme’s shape and charge?",
  explanation: `Step 1: Enzyme function depends on the precise shape of its active site, maintained by ionic bonds and hydrogen bonds.<br>
  Step 2: pH changes can add or remove hydrogen ions (\\( \\text{H}^+ \\)), disrupting ionic interactions in the enzyme’s tertiary structure.<br>
  Step 3: When the active site shape is altered, the enzyme can't bind its substrate effectively — this is denaturation.<br>
  Step 4: That’s why both acidic (pH 3) and basic (pH 11) conditions result in low glucose production.<br>
  <b>Correct answer: C.</b>`
},
{
  question: `<p>A scientist studies the effect of pH on the activity of amylase, an enzyme that catalyzes the breakdown of starch into simple sugars. She prepares identical starch solutions and adds amylase to each, adjusting the pH of the solutions to 3, 5, 7, 9, and 11. After incubating the mixtures for 30 minutes at a constant temperature, she measures the amount of glucose produced in each solution.</p>
  <p>Which of the following statements best explains why glucose production is lowest at pH 3 and pH 11?</p>`,
  choices: [
    "At extreme pH values, the enzyme's active site is blocked by excess substrate molecules.",
    "Amylase becomes saturated with substrate at high and low pH, reducing its ability to function.",
    "Extreme pH levels disrupt ionic bonds and hydrogen bonding in the enzyme, altering the shape of its active site.",
    "At very acidic or basic pH levels, amylase is completely degraded by hydrolysis reactions."
  ],
  correctAnswer: 2,
  hint: "How does pH affect an enzyme’s shape and charge?",
  explanation: `Step 1: Enzyme function depends on the precise shape of its active site, maintained by ionic bonds and hydrogen bonds.<br>
  Step 2: pH changes can add or remove hydrogen ions (\\( \\text{H}^+ \\)), disrupting ionic interactions in the enzyme’s tertiary structure.<br>
  Step 3: When the active site shape is altered, the enzyme can't bind its substrate effectively — this is denaturation.<br>
  Step 4: That’s why both acidic (pH 3) and basic (pH 11) conditions result in low glucose production.<br>
  <b>Correct answer: C.</b>`
},
{
  question: `<p>In an experiment, isolated chloroplasts are exposed to light in a solution containing ADP, inorganic phosphate (\\( \\text{P}_i \\)), and NADP\\( ^+ \\), but no carbon dioxide. After several minutes, the solution is tested and found to contain ATP and NADPH, but no sugars.</p>
  <p>Which of the following best explains the presence of ATP and NADPH but the absence of sugar in the solution?</p>`,
  choices: [
    "The Calvin cycle requires light directly to function, and the light reactions were inactive.",
    "The carbon source necessary for fixing sugars in the Calvin cycle was missing from the experimental setup.",
    "The absence of oxygen in the system prevented the light reactions from producing sugar.",
    "The isolated chloroplasts degraded all glucose via cellular respiration immediately after it was produced."
  ],
  correctAnswer: 1,
  hint: "What molecule is needed for carbon fixation to occur?",
  explanation: `Step 1: Light reactions produce ATP and NADPH by exciting electrons in chlorophyll and splitting water.<br>
  Step 2: The Calvin cycle (light-independent reactions) uses ATP and NADPH to convert \\( \\text{CO}_2 \\) into sugars.<br>
  Step 3: In this setup, ATP and NADPH are made, but \\( \\text{CO}_2 \\) — the carbon source — is missing.<br>
  Step 4: Without \\( \\text{CO}_2 \\), the Calvin cycle cannot proceed, and no sugar is synthesized.<br>
  <b>Correct answer: B.</b>`
},
{
  question: `<p>Phosphofructokinase (PFK) is a regulatory enzyme in glycolysis that catalyzes the phosphorylation of fructose-6-phosphate. Its activity is inhibited by high concentrations of ATP. A student proposes that ATP acts as an allosteric inhibitor of PFK in muscle cells.</p>
  <p>Which of the following experimental observations would best support the student’s proposal?</p>`,
  choices: [
    "When ATP levels are high, the rate of glycolysis increases significantly to produce more energy.",
    "When ATP is added to isolated PFK in vitro, its activity decreases even when substrate levels are unchanged.",
    "PFK continues to function even when ATP is completely removed from the system.",
    "In the presence of high levels of glucose, PFK activity increases even when ATP is present."
  ],
  correctAnswer: 1,
  hint: "Think about what happens to enzyme activity when ATP binds somewhere other than the active site.",
  explanation: `Step 1: Allosteric inhibition occurs when a molecule binds to a site other than the enzyme’s active site.<br>
  Step 2: High ATP levels indicate the cell already has enough energy, so glycolysis slows to conserve resources.<br>
  Step 3: If adding ATP to purified PFK reduces its activity without changing substrate concentration, ATP must be acting allosterically.<br>
  Step 4: This regulation maintains cellular energy balance.<br>
  <b>Correct answer: B.</b>`
},
{
  question: `<p>A marine bacterium produces a cold-adapted enzyme that functions optimally at 4°C. When the enzyme is used in biotechnology applications at 37°C, its activity drops sharply after just a few minutes, even though it initially shows a high reaction rate.</p>
  <p>Which of the following best explains this pattern of enzymatic activity?</p>`,
  choices: [
    "The enzyme becomes saturated with substrate at high temperature and enters a resting state.",
    "The high temperature causes partial denaturation of the enzyme, rapidly decreasing its catalytic ability.",
    "At elevated temperatures, more ATP is required for the enzyme to function, depleting energy resources.",
    "Increased temperature causes the enzyme to use up all available substrate faster, ending the reaction."
  ],
  correctAnswer: 1,
  hint: "How do proteins adapted to cold respond to heat?",
  explanation: `Step 1: Enzymes adapted to cold environments have flexible structures to function in low kinetic energy conditions.<br>
  Step 2: These flexible structures are more sensitive to heat and denature easily at moderate temperatures.<br>
  Step 3: At 37°C, the enzyme may initially work rapidly, but it soon denatures and loses its shape.<br>
  Step 4: This causes a sharp decline in enzyme activity after a short time.<br>
  <b>Correct answer: B.</b>`
},
{
  question: `<p>In a metabolic pathway in muscle cells, glucose is converted to pyruvate via glycolysis. The energy released during this conversion is used to synthesize ATP from ADP and inorganic phosphate (\\( \\text{P}_i \\)). However, only a fraction of the total energy stored in glucose is captured in the form of ATP during glycolysis. The remaining energy is released as heat or stored in NADH and pyruvate.</p>
  <p>Which of the following best explains why glycolysis is considered a coupled reaction pathway?</p>`,
  choices: [
    "The conversion of glucose to pyruvate is exergonic and drives the phosphorylation of ADP through energy coupling.",
    "ATP is hydrolyzed to provide energy for glycolysis, making the pathway dependent on external energy sources.",
    "Glycolysis can only occur in the presence of oxygen, requiring both aerobic and anaerobic pathways to function.",
    "NADH donates electrons directly to oxygen, forming water and generating heat as a byproduct."
  ],
  correctAnswer: 0,
  hint: "Focus on how exergonic reactions can power endergonic ones.",
  explanation: `Step 1: Energy coupling allows cells to harness energy from exergonic reactions (e.g., glucose breakdown) to drive endergonic processes (e.g., ATP synthesis).<br>
  Step 2: In glycolysis, glucose is broken down in several exergonic steps that release energy.<br>
  Step 3: That energy is used to phosphorylate ADP to ATP — an endergonic reaction — making this a coupled process.<br>
  Step 4: Glycolysis is anaerobic and does not require oxygen; therefore, options C and D are incorrect.<br>
  <b>Correct answer: A.</b>`
},
{
  question: `<p>Plants can respond to changing environmental conditions by regulating the opening and closing of their stomata. In dry, high-light environments, many plants close their stomata to conserve water. A researcher studying drought-tolerant plants finds that stomatal closure leads to an increase in oxygen concentration inside the leaf, which decreases the efficiency of the Calvin cycle.</p>
  <p>Which of the following best explains the molecular reason for the decreased photosynthetic efficiency?</p>`,
  choices: [
    "With less light entering the leaf, the light-dependent reactions slow down and ATP is not produced.",
    "Stomatal closure limits carbon dioxide intake, increasing oxygen levels, which promotes photorespiration rather than carbon fixation.",
    "Without water entering the leaf, photosystem II cannot operate, so no NADPH is produced for the Calvin cycle.",
    "Rubisco becomes inactive in high oxygen environments, preventing the plant from synthesizing glucose."
  ],
  correctAnswer: 1,
  hint: "What process does rubisco catalyze in the presence of excess \\( \\text{O}_2 \\)?",
  explanation: `Step 1: Stomatal closure reduces \\( \\text{CO}_2 \\) intake while \\( \\text{O}_2 \\) continues to accumulate due to ongoing light reactions.<br>
  Step 2: Rubisco, the enzyme in the Calvin cycle, can bind \\( \\text{O}_2 \\) instead of \\( \\text{CO}_2 \\) — initiating photorespiration.<br>
  Step 3: Photorespiration consumes ATP and releases fixed carbon, decreasing photosynthetic efficiency.<br>
  Step 4: This shift is a tradeoff: conserve water, but lose some carbon fixation capability.<br>
  <b>Correct answer: B.</b>`
},
{
  question: `<p>A toxic compound, cyanide, is known to inhibit cytochrome c oxidase, a key protein in the mitochondrial electron transport chain (ETC). Cells exposed to cyanide show an immediate drop in oxygen consumption, buildup of NADH, and eventual cell death.</p>
  <p>Which of the following best explains how cyanide disrupts cellular respiration?</p>`,
  choices: [
    "Cyanide prevents glycolysis from generating pyruvate by depleting the cytosolic supply of oxygen.",
    "Cyanide blocks the transfer of electrons to oxygen, halting the proton gradient formation and ATP production.",
    "Cyanide increases the activity of ATP synthase, consuming excess oxygen and producing reactive oxygen species.",
    "Cyanide binds to NADH directly, preventing its oxidation and export from the mitochondria."
  ],
  correctAnswer: 1,
  hint: "What happens if the final electron acceptor in the ETC is blocked?",
  explanation: `Step 1: In the ETC, cytochrome c oxidase transfers electrons to \\( \\text{O}_2 \\), forming water.<br>
  Step 2: Cyanide binds to this enzyme, stopping electron flow and halting ATP production by oxidative phosphorylation.<br>
  Step 3: NADH builds up because it cannot donate electrons to the ETC, and \\( \\text{O}_2 \\) is no longer consumed.<br>
  Step 4: Without ATP, critical cellular processes fail, leading to death.<br>
  <b>Correct answer: B.</b>`
},
{
  question: `<p>A student designs an experiment to test the effect of the enzyme catalase on the decomposition of hydrogen peroxide (\\( \\text{H}_2\\text{O}_2 \\)) into water and oxygen gas. She conducts the reaction at constant temperature with and without catalase and records the time taken for visible bubble formation. She notes that the reaction proceeds much faster with catalase, even though the total amount of product is the same in both setups.</p>
  <p>Which of the following best explains the role of catalase in this reaction?</p>`,
  choices: [
    "Catalase increases the energy of the products, allowing the reaction to occur faster.",
    "Catalase increases the amount of hydrogen peroxide converted to water and oxygen.",
    "Catalase reduces the activation energy required for the reaction, increasing the reaction rate.",
    "Catalase changes the free energy change (\\( \\Delta G \\)) of the reaction, making it spontaneous."
  ],
  correctAnswer: 2,
  hint: "Enzymes affect reaction speed, not reaction outcome.",
  explanation: `Step 1: Enzymes lower the activation energy barrier — the energy required to initiate a chemical reaction.<br>
  Step 2: This allows more reactant molecules to reach the transition state and form products faster.<br>
  Step 3: Catalase speeds up the breakdown of \\( \\text{H}_2\\text{O}_2 \\) but does not change the final amount of product.<br>
  Step 4: Enzymes do not affect \\( \\Delta G \\) or make non-spontaneous reactions occur.<br>
  <b>Correct answer: C.</b>`
},
{
  question: `<p>In a laboratory culture of E. coli, scientists increase glucose concentration in the medium. Over time, they observe a sharp rise in glycolytic activity followed by a plateau in ATP levels and a decreased production of pyruvate. They hypothesize that this is due to a feedback inhibition mechanism.</p>
  <p>Which of the following best supports the scientists’ hypothesis?</p>`,
  choices: [
    "Excess ATP binds to a regulatory site on phosphofructokinase, slowing the glycolytic pathway.",
    "Glucose acts as a competitive inhibitor of pyruvate dehydrogenase, preventing ATP production.",
    "Low pyruvate concentrations stimulate transcription of glycolytic genes, enhancing enzyme production.",
    "Excess NADH increases the activity of enzymes in the Krebs cycle, bypassing glycolysis entirely."
  ],
  correctAnswer: 0,
  hint: "What glycolytic enzyme is regulated allosterically by ATP?",
  explanation: `Step 1: Phosphofructokinase (PFK) is the major regulatory enzyme in glycolysis.<br>
  Step 2: High ATP levels bind to PFK’s allosteric site, causing a conformational change that decreases its activity.<br>
  Step 3: This slows glycolysis when ATP is abundant — a classic example of negative feedback.<br>
  Step 4: The result is decreased production of pyruvate and stabilization of ATP levels.<br>
  <b>Correct answer: A.</b>`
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