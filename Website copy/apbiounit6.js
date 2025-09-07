const questions = [
{
question: `<p>In mammals, the dark color of skin, hair, and eyes is due to a pigment called melanin. Melanin is produced by specialized skin cells called melanocycles. The melanin is then transferred to other skin cells called keratinocytes. Melanocytes synthesize melanin in a multistep metabolic pathway (Figure 1). The amount of melanin produced is dependent on the amount of the enzymes TYR, TRP2, and TRP1 present inside melanocytes.<br><img src="https://i.ibb.co/bj4qnhQK/Screen-Shot-2025-07-05-at-1-26-00-AM.png" width="700"><br>The peptide hormone α-melanocyte stimulating hormone (α-MSH) activates a signal transduction pathway leading to the activation of MITF. MITF is a transcription factor that increases the expression of the TYR, TRP2, and TRP1 genes (Figure 2)<br><img src="https://i.ibb.co/DDCktnjg/Screen-Shot-2025-07-05-at-1-26-25-AM.png" width="400"><br>Some mammals increase melanin production in response to ultraviolet (UV) radiation. The UV radiation causes damage to DNA in keratinocytes, which activates the p53 protein. p53 increases the expression of the POMC gene. The POMC protein is then cleaved to produce α-MSH. The keratinocytes secrete α-MSH, which signals nearby melanocytes. The increased melanin absorbs UV radiation, reducing further DNA damage.<br><img src="https://i.ibb.co/cSs06mGz/Screen-Shot-2025-07-05-at-1-27-41-AM.png" width="500"><br>Which of the following claims about the TYR, TRP2, and TRP1 mammalian genes is most likely to be accurate?</p>`,
choices: [
"The TYR, TRP2, and TRP1 genes are located next to each other on a single chromosome and are organized into an operon",
"The TYR, TRP2, and TRP1 genes may be located on different chromosomes but are activated by the same transcription factor",
"The TYR, TRP2, and TRP1 genes are identical genes since they are activated by the same transcription factor",
"The TYR, TRP2, and TRP1 genes may be located on different chromosomes but with identical operator sequences"
],
correctAnswer: 1, 
hint: "Consider how transcription factors regulate multiple genes in eukaryotic cells, even when those genes are on different chromosomes.",
explanation: `Step 1: Understand how gene expression is regulated in eukaryotes.

In eukaryotes, genes are not typically organized into operons (as they are in prokaryotes). Instead, each gene has its own promoter, and transcription factors can regulate multiple genes simultaneously, even if they are located on different chromosomes.


Step 2: Identify the role of MITF.

MITF is a transcription factor that increases the expression of TYR, TRP2, and TRP1. This means all three genes share regulatory elements that respond to MITF.


Step 3: Evaluate the choices.

- Choice A mentions an operon, which is not typical in mammals. This is incorrect.
- Choice B says the genes might be on different chromosomes but are regulated by the same transcription factor. This is accurate and consistent with eukaryotic regulation.
- Choice C falsely assumes that being regulated by the same factor makes genes identical. That’s biologically incorrect.
- Choice D mentions operator sequences, which are typically associated with prokaryotic gene regulation, not mammalian cells.


Final Answer: The TYR, TRP2, and TRP1 genes may be located on different chromosomes but are activated by the same transcription factor.`
},
{
question: `<p>In mammals, the dark color of skin, hair, and eyes is due to a pigment called melanin. Melanin is produced by specialized skin cells called melanocycles. The melanin is then transferred to other skin cells called keratinocytes. Melanocytes synthesize melanin in a multistep metabolic pathway (Figure 1). The amount of melanin produced is dependent on the amount of the enzymes TYR, TRP2, and TRP1 present inside melanocytes.<br><img src="https://i.ibb.co/bj4qnhQK/Screen-Shot-2025-07-05-at-1-26-00-AM.png" width="700"><br>The peptide hormone α-melanocyte stimulating hormone (α-MSH) activates a signal transduction pathway leading to the activation of MITF. MITF is a transcription factor that increases the expression of the TYR, TRP2, and TRP1 genes (Figure 2)<br><img src="https://i.ibb.co/DDCktnjg/Screen-Shot-2025-07-05-at-1-26-25-AM.png" width="400"><br>Some mammals increase melanin production in response to ultraviolet (UV) radiation. The UV radiation causes damage to DNA in keratinocytes, which activates the p53 protein. p53 increases the expression of the POMC gene. The POMC protein is then cleaved to produce α-MSH. The keratinocytes secrete α-MSH, which signals nearby melanocytes. The increased melanin absorbs UV radiation, reducing further DNA damage.<br><img src="https://i.ibb.co/cSs06mGz/Screen-Shot-2025-07-05-at-1-27-41-AM.png" width="500"><br>Which of the following claims best explains why keratinocytes do not produce melanin?</p>`,
choices: [
"Keratinocytes do not contain the TYR, TRP2, and TRP1 genes",
"Keratinocytes do not contain the MC1R gene",
"Keratinocytes do not express the MITF gene",
"Keratinocytes do not express the POMC gene"
],
correctAnswer: 2, 
hint: "Melanin production depends on a transcription factor that activates several enzyme-coding genes. Which cell type produces that factor?",
  explanation: `Melanin production in melanocytes depends on the transcription factor MITF, which activates the genes TYR, TRP2, and TRP1. Although keratinocytes may contain these genes, they do not express MITF. Without MITF, the melanin-producing enzymes are not synthesized, and thus melanin is not made. Keratinocytes contribute to the signaling process by releasing α-MSH in response to UV damage, but they rely on nearby melanocytes to actually produce the pigment. Therefore, the correct answer is that keratinocytes do not express the MITF gene.`
},
  {
    question: `<p>Scientists conducted a transformation experiment using <i>E. coli</i> bacteria and the <b>pTru</b> plasmid. Samples of the <b>pTru</b> plasmid (lane A) and the chromosomal DNA from two different <i>E. coli</i> strains that the scientists attempted to transform (lane B and lane C) were compared using gel electrophoresis. The results are shown in Figure 1.<br><img src="https://i.ibb.co/XfKfyxYF/Screen-Shot-2025-07-05-at-2-15-11-AM.png" width="300"><br>Which of the following statements best explains the experimental results observed in Figure 1?</p>`,
    choices: [
      "E. coli in both lanes B and C have been successfully transformed and contain additional genetic information.",
      "E. coli in lane B have been successfully transformed and contain additional genetic information.",
      "E. coli in lane C have been successfully transformed and contain additional genetic information.",
      "Which E. coli have been transformed cannot be determined from this gel."
    ],
    correctAnswer: 2,
    hint: "Look at which lanes contain the extra band that matches the pTru plasmid in lane A.",
    explanation: `Lane A shows the banding pattern of the pTru plasmid. In the gel, lane C shows a new band that matches lane A, which suggests that E. coli strain II has incorporated the pTru plasmid. Lane B does not show this band, indicating no successful transformation occurred for strain I. Thus, only the E. coli in lane C have been successfully transformed and contain additional genetic information.`
  },
  {
    question: `<p>Lynch syndrome is an inherited condition associated with an increased risk for colon cancer, as well as certain other cancers. Mutations in one of several genes involved in <b>DNA</b> repair during <b>DNA</b> replication have been associated with Lynch syndrome. <b>DNA</b> sequencing was performed for an individual. The results indicated that the individual carries one of the dominant alleles that has been associated with Lynch syndrome.<br>Which of the following best explains how the results should be interpreted?</p>`,
    choices: [
      "The individual does not have an increased risk of developing cancer because one dominant allele is insufficient to cause the disease.",
      "The individual has an increased risk of developing colon cancer.",
      "Because the person’s DNA has the mutation, other family members must have cancer.",
      "Results cannot be interpreted until testing determines if additional mutated alleles are present."
    ],
    correctAnswer: 1,
    hint: "A dominant mutation is enough to increase disease risk, even if only one allele is affected.",
    explanation: `Dominant mutations associated with Lynch syndrome increase cancer risk even if only one allele is mutated. The question states the individual carries the dominant allele, so they do have an increased risk. The other choices are incorrect because they misunderstand how dominant inheritance works or overgeneralize the impact on family members.`
  },
  {
    question: `<p>Labeled nucleotides were supplied to a cell culture before the cells began DNA replication. A simplified representation of the process for a short segment of DNA is shown in Figure 1. Labeled DNA bases are indicated with an asterisk (*).<br><img src="https://i.ibb.co/JW67tfXP/Screen-Shot-2025-07-05-at-2-15-58-AM.png" width="300"><br>Which of the following best helps explain how the process represented in Figure 1 produces DNA molecules that are hybrids of the original and the newly synthesized strands?</p>`,
    choices: [
      "Each template strand is broken down into nucleotides, which are then used to synthesize both strands of a new DNA molecule.",
      "Each template strand is broken into multiple fragments, which are randomly assembled into two different DNA molecules.",
      "Each newly synthesized strand is associated with another newly synthesized strand to form a new DNA molecule.",
      "Each newly synthesized strand remains associated with its template strand to form two copies of the original DNA molecule."
    ],
    correctAnswer: 3,
    hint: "Think about the semiconservative model of replication.",
    explanation: `DNA replication is semiconservative, meaning each of the two new DNA molecules consists of one original (template) strand and one newly synthesized strand. The labeled asterisks in Figure 1 show that each final molecule contains one labeled (new) strand and one unlabeled (original) strand. This directly supports the correct choice.`
  },
  {
    question: `<p>Retroviruses such as <b>HIV</b> and hepatitis B virus use <b>RNA</b> as their genetic material rather than <b>DNA</b>. In addition, they contain molecules of reverse transcriptase, an enzyme that uses an <b>RNA</b> template to synthesize complementary <b>DNA</b>.<br>Which of the following best predicts what will happen when a normal cell is exposed to a retrovirus?</p>`,
    choices: [
      "The reverse transcriptase will cut the host DNA into fragments, destroying the host cell.",
      "The reverse transcriptase will insert the viral RNA into the host’s genome so it can be transcribed and translated.",
      "The reverse transcriptase will produce DNA from the viral RNA, which can be incorporated into the host’s genome and then transcribed and translated.",
      "The reverse transcriptase will force the host ribosomes to translate the viral RNA prior to polypeptide assembly."
    ],
    correctAnswer: 2,
    hint: "Focus on the function of reverse transcriptase in retroviruses.",
    explanation: `Reverse transcriptase creates DNA from viral RNA. This new DNA can integrate into the host genome. Once integrated, it is transcribed and translated like host DNA. Retroviruses like HIV exploit this to permanently insert their genome into the host's. The correct answer captures that exact process.`
  },
  {
    question: `<p>Exposure to ultraviolet (UV) radiation is the leading cause of skin cancer in humans. Figure 1 shows a model of how UV exposure damages DNA.<br><img src="https://i.ibb.co/5hL524mN/Screen-Shot-2025-07-05-at-2-16-29-AM.png" width="300"><br>Which of the following statements best explains what is shown in Figure 1?</p>`,
    choices: [
      "UV exposure triggers DNA replication, which results in rapid cell proliferation.",
      "Naturally occurring dimers are removed by the UV photons, causing misshapen DNA, which results in replication errors.",
      "The hydrogen bonds between base pairs absorb the UV photons, separating the two DNA strands, which results in rapid DNA replication.",
      "UV photons cause dimers to form, leading to misshapen DNA, which results in replication and transcription errors."
    ],
    correctAnswer: 3,
    hint: "Look at the structural distortion in the DNA after UV exposure.",
    explanation: `UV radiation can cause adjacent thymine bases to covalently bond, forming dimers. These dimers distort the DNA structure, which interferes with DNA replication and transcription. The model shows a kink in the DNA where this damage occurs. This directly supports choice D.`
  },
{
  question: `<p>Eukaryotes transcribe <b>RNA</b> from <b>DNA</b> that contains introns and exons. Alternative splicing is one posttranscriptional modification that can create distinct mature <b>mRNA</b> molecules that lead to the production of different proteins from the same gene. Figure 1 shows a gene and the <b>RNA</b> produced after transcription and after alternative splicing.</p>
  <img src="https://i.ibb.co/GbFM5SG/Screen-Shot-2025-07-05-at-2-17-10-AM-1.png" width="700">
  <p>A cell needs to metabolize the substrate illustrated in Figure 1 for a vital cellular function. Which of the following best explains the long-term effect on the cell of splicing that yields only enzyme C mRNA?</p>`,
  choices: [
    "The cell will die because it is unable to metabolize the substrate without enzyme A, which is structurally specific for the substrate shown.",
    "The cell will remain healthy because all three of the above enzymes can metabolize the substrate, as they are from the same gene.",
    "The cell will remain healthy because the enzyme C mRNA will undergo alternative splicing again until it transformed into enzyme A mRNA.",
    "The cell will remain healthy because enzyme-substrate interactions are nonspecific and enzyme C will eventually metabolize the substrate."
  ],
  correctAnswer: 0,
  hint: "Think about how enzymes work: are all enzymes interchangeable just because they come from the same gene?",
  explanation: `
  <b>Step 1:</b> Understand what alternative splicing does.  
  Alternative splicing allows a single gene to create multiple proteins by including or excluding different exons from the pre-mRNA.

  <b>Step 2:</b> Interpret the figure.  
  The diagram shows how Exon combinations result in different mRNAs (A, B, and C), which lead to different enzymes with different structures.

  <b>Step 3:</b> Evaluate which enzyme can metabolize the substrate.  
  The substrate matches the active site of enzyme A only. Enzymes B and C are different shapes and cannot bind the substrate.

  <b>Step 4:</b> Analyze what happens if only enzyme C is made.  
  If only enzyme C is expressed, and enzyme A is not available, the substrate cannot be metabolized, and the cell will die.

  <b>Step 5:</b> Eliminate the incorrect choices:  
  - Choice (B) is incorrect: The enzymes are structurally different and cannot all bind the same substrate.  
  - Choice (C) is incorrect: mRNA that has already been spliced cannot be “re-spliced.” Splicing is a one-time, pre-translational event.  
  - Choice (D) is incorrect: Enzyme-substrate interactions are highly specific; not all enzymes can act on any substrate.

  The correct answer is (A): Only enzyme A has the correct shape to bind the substrate and keep the cell alive.
  `
},
{
  question: `<p>A simplified model of a <b>DNA replication fork</b> is represented in Figure 1. The protein labeled Enzyme 1 carries out a specific role in the <b>DNA</b> replication process.</p>
  <img src="https://i.ibb.co/MDv4KjhR/Screen-Shot-2025-07-05-at-2-17-41-AM.png" width="600">
  <p>Which of the following statements best explains the role of Enzyme 1 in the DNA replication process?</p>`,
  choices: [
    "Enzyme 1 is a DNA ligase that joins together the DNA fragments at a replication fork to form continuous strands.",
    "Enzyme 1 is a DNA primase that catalyzes the synthesis of RNA primers on the lagging strand of a replication fork.",
    "Enzyme 1 is a DNA polymerase that synthesizes new DNA by using the leading and lagging strands of a replication fork as templates.",
    "Enzyme 1 is a topoisomerase that relieves tension in the overwound DNA in front of a replication fork."
  ],
  correctAnswer: 3,
  hint: "Look at where Enzyme 1 is acting—before the helix opens. What enzyme helps relieve tension as DNA unwinds?",
  explanation: `
  <b>Step 1:</b> Understand what happens during DNA replication.  
  As DNA helicase unwinds the double helix at the replication fork, it creates tension (supercoiling) ahead of the replication fork.

  <b>Step 2:</b> Identify the location of Enzyme 1 in the diagram.  
  The enzyme is positioned ahead of the replication bubble, near the coiled region of DNA that hasn’t yet been separated.

  <b>Step 3:</b> Know the function of topoisomerase.  
  Topoisomerase cuts and reattaches DNA strands to relieve this tension, preventing the helix from overwinding and breaking.

  <b>Step 4:</b> Eliminate the incorrect choices:  
  - Choice (A) describes DNA ligase, which connects Okazaki fragments on the lagging strand, but that happens behind the fork.  
  - Choice (B) describes primase, which synthesizes RNA primers on the lagging strand—not ahead of the fork.  
  - Choice (C) describes DNA polymerase, which synthesizes DNA using the template strands—but again, that's not where Enzyme 1 is acting.

  Therefore, the correct answer is (D): Enzyme 1 is a topoisomerase that relieves the torsional strain in DNA ahead of the replication fork.
  `
},
{
  question: `<p>In eukaryotic cells, transcription of a gene begins with the binding of transcription factors to the promoter region of the gene. One type of transcription factor, known as an activator, binds to an enhancer sequence that can be located thousands of base pairs away from the gene it regulates. Once bound, the activator helps recruit other proteins, including RNA polymerase II, to initiate transcription.</p>
  <p>Which of the following best explains how an activator protein bound to an enhancer sequence can influence transcription of a gene that is far away on the DNA strand?</p>`,
  choices: [
    "The activator protein acts as a polymerase that directly synthesizes mRNA across the enhancer and promoter regions.",
    "The activator protein travels along the DNA strand to the promoter region, dragging RNA polymerase with it.",
    "The DNA bends to bring the enhancer region and promoter region into close physical proximity, allowing protein interactions to occur.",
    "The enhancer sequence is transcribed into a short RNA that base pairs with the promoter to initiate transcription."
  ],
  correctAnswer: 2,
  hint: "Think about how DNA's three-dimensional structure enables far-away sequences to interact.",
  explanation: `
  <b>Step 1:</b> Understand enhancer and promoter positioning.  
  In eukaryotes, enhancers can be located far upstream or downstream from the gene they regulate.

  <b>Step 2:</b> Know what activators do.  
  Activator proteins bind to enhancer sequences and help increase the rate of transcription by facilitating the assembly of transcription factors and RNA polymerase II at the promoter.

  <b>Step 3:</b> Consider the structure of DNA.  
  DNA is not linear in the nucleus—it loops and folds. This allows distant regulatory regions (like enhancers) to be brought close to the promoter of the gene.

  <b>Step 4:</b> Recognize the mechanism.  
  The binding of the activator to the enhancer causes the DNA to loop, bringing the activator into contact with other transcription machinery at the promoter. This interaction stimulates transcription initiation.

  <b>Step 5:</b> Eliminate wrong choices:  
  - (A) is incorrect because activator proteins are not enzymes and do not synthesize RNA.  
  - (B) is incorrect because activators do not "travel" along DNA.  
  - (D) is incorrect because enhancers are not typically transcribed into RNA that base-pairs with promoters.

  The correct answer is (C): The DNA bends to bring the enhancer and promoter regions into close proximity so the activator can help initiate transcription.
  `
},
{
  question: `<p>Figure 1 depicts a simplified model of a replication bubble.<br><img src="https://i.ibb.co/27m6fxbw/Screen-Shot-2025-07-05-at-2-18-36-AM.png" width="500"><br>Which of the following best explains how this model illustrates DNA replication of both strands as a replication fork moves?</p>`,
  choices: [
    "I and IV are synthesized continuously in the 5′ to 3′ direction.",
    "II and III are synthesized in segments in the 3′ to 5′ direction.",
    "I is synthesized continuously in the 5′ to 3′ direction, and III is synthesized in segments in the 5′ to 3′ direction.",
    "II is synthesized in segments after DNA polymerase is released from synthesizing strand IV."
  ],
  correctAnswer: 2,
  hint: "DNA polymerase can only synthesize in the 5′ to 3′ direction. Think about how this works for both strands at a replication fork.",
  explanation: `DNA replication is semiconservative and bidirectional. Each replication fork has a leading strand synthesized continuously and a lagging strand synthesized in fragments called Okazaki fragments.
  
  The key is that DNA polymerase can only add nucleotides to the 3′ end of a growing strand, so synthesis always proceeds in the 5′ to 3′ direction.

  In the diagram, strand I is synthesized in the same direction as the movement of the fork, which means it can be synthesized continuously in the 5′ to 3′ direction.

  Strand III is synthesized in the opposite direction of the fork’s movement, but since synthesis must still go 5′ to 3′, the DNA polymerase must work in short segments as the replication fork opens more DNA. Therefore, III is synthesized in fragments (lagging strand), also in the 5′ to 3′ direction.

  So the correct answer is: I is synthesized continuously in the 5′ to 3′ direction, and III is synthesized in segments in the 5′ to 3′ direction.`
},
 {
question: `<p>Figure 1 represents a portion of a process that occurs during protein synthesis.<br><img src="https://i.ibb.co/0p5dwk1q/Screen-Shot-2025-07-05-at-2-18-59-AM.png" width="500"><br>Which claim is most consistent with the information provided by the diagram and current scientific understanding of gene regulation and expression?</p>`,
choices: [
            "Reversible changes in the DNA sequence may influence how a gene is expressed in a cell.",
            "Some sequences of DNA can interact with regulatory proteins that control transcription.",
            "This is an inducible operon controlled by several regulatory factors.",
            "The transcription factor may produce mutations in the binding site at the promoter sequence inhibiting the synthesis of the protein."
        ],
        correctAnswer: 1,
        hint: `Focus on how transcription factors interact with specific sequences to regulate gene expression.`,
        explanation: `The transcriptional repressor binds to a specific sequence upstream of the structural gene, blocking transcription. This highlights how DNA sequences can regulate expression via binding interactions with regulatory proteins.`
    },
{
  question: `<p>Cystic fibrosis (CF) is a progressive genetic disease that causes persistent lung infections and affects the ability to breathe. CF is inherited in an autosomal recessive manner, caused by the presence of mutations in both copies of the gene for the cystic fibrosis transmembrane conductance regulator (CFTR) protein. Partial nucleotide sequences and the corresponding amino acid sequences for an unaffected individual and an affected individual are modeled in Figure 1.<br><img src="https://i.ibb.co/1tzx2F35/Screen-Shot-2025-07-05-at-2-19-35-AM.png" width="700"></p><p>Based on the information in Figure 1, which type of mutation explains the nature of the change in DNA that resulted in cystic fibrosis in the affected individual?</p>`,
  choices: [
    "Substitution, because the amino acid tryptophan is replaced with glycine.",
    "Insertion, because an extra guanine is present, which changes the reading frame.",
    "Deletion, because a thymine is missing, which changes the reading frame.",
    "Duplication, because the amino acid leucine occurs twice, which changes the reading frame."
  ],
  correctAnswer: 2,
  hint: "Pay close attention to the nucleotide sequences. Is one letter missing compared to the unaffected individual?",
  explanation: `The correct answer is (C) Deletion, because a thymine is missing, which changes the reading frame.

In the unaffected individual, the sequence is:
ACA TGG TAT GAC TCT CTT GGAG

In the affected individual, the sequence is:
ACA GGT ATG ACT CTC TTG GAG

Step 1: Align the two nucleotide sequences and compare them codon by codon.

Step 2: Notice that one of the codons (TGG → Trp) is no longer present in the affected individual, which suggests a frame shift has occurred.

Step 3: This indicates a **deletion** of a base (specifically a thymine), which caused all subsequent codons to shift by one base — altering every amino acid after the deletion.

Step 4: This type of mutation is called a **frameshift mutation**, and deletions like this typically result in nonfunctional proteins, such as the defective CFTR protein in cystic fibrosis.

Thus, the reading frame is disrupted, and the resulting amino acid sequence is drastically changed.`
},
{
  question: `<p>Nucleotide base pairing in DNA is universal across organisms. Each pair (T–A; C–G) consists of a purine and a pyrimidine. Which of the following best explains how the base pairs form?</p>`,
  choices: [
    "Ionic bonds join two double-ringed structures in each pair.",
    "Hydrogen bonds join two single-ringed structures in each pair.",
    "Hydrogen bonds join a double-ringed structure to a single-ringed structure in each pair.",
    "Covalent bonds join a double-ringed structure to a single-ringed structure in each pair."
  ],
  correctAnswer: 2,
  hint: "Think about the structures of adenine, thymine, guanine, and cytosine.",
  explanation: `The correct answer is (C) Hydrogen bonds join a double-ringed structure to a single-ringed structure in each pair.

Step 1: The bases in DNA pair up as follows:
- Adenine (A, a purine — double-ring) pairs with Thymine (T, a pyrimidine — single-ring)
- Cytosine (C, a pyrimidine) pairs with Guanine (G, a purine)

Step 2: Purines (A and G) are larger, double-ringed nitrogenous bases, while pyrimidines (C and T) are smaller, single-ringed bases.

Step 3: If two purines paired together, the DNA helix would bulge. If two pyrimidines paired, the helix would be too narrow. Pairing one purine with one pyrimidine maintains a constant width.

Step 4: The bases are held together by **hydrogen bonds** (not covalent or ionic), ensuring stable but reversible interactions.

So, the best explanation is that each base pair joins a double-ringed purine to a single-ringed pyrimidine via hydrogen bonds.`
},
{
    question: `<p>A research team studying coat color in a population of wild mice has discovered that coat color is determined by two genes, B and E, located on different chromosomes. Gene B determines the type of pigment produced: the dominant allele B codes for black pigment, and the recessive allele b codes for brown pigment. Gene E determines whether pigment is deposited in the fur: the dominant allele E allows pigment deposition, while the recessive allele e prevents any pigment from being deposited, resulting in an albino phenotype. If two mice that are heterozygous at both loci (BbEe) are crossed, what proportion of their offspring are expected to have brown coats?</p>`,
    choices: [
      "3/16",
      "9/16",
      "1/16",
      "4/16"
    ],
    correctAnswer: 0,
    hint: "Use a dihybrid cross and remember that ee results in albinism regardless of the B gene.",
    explanation: `This is a classic example of **epistasis**, where one gene (E/e) masks the expression of another gene (B/b). A BbEe x BbEe cross yields a 9:3:3:1 phenotypic ratio in the absence of epistasis, but here, the presence of ee masks B and b. The full Punnett square shows that 3/16 of the offspring will be **bbee**, **bbee**, or **bbE_**, where pigment is deposited and the brown gene is expressed. Specifically, only the **bbE_** individuals (3 out of 16) will show the brown coat color, because the E allele allows pigment and bb produces brown pigment. Thus, the correct answer is 3/16.`
  },
  {
    question: `<p>In a certain plant species, flower color is determined by incomplete dominance. Homozygous individuals with the RR genotype produce red flowers, those with the rr genotype produce white flowers, and heterozygous Rr individuals produce pink flowers. A pink-flowered plant is crossed with another pink-flowered plant. What is the expected phenotypic ratio of the offspring, and what does this indicate about the nature of inheritance involved?</p>`,
    choices: [
      "1 red : 2 pink : 1 white, indicating codominance",
      "3 red : 1 white, indicating complete dominance",
      "1 red : 2 pink : 1 white, indicating incomplete dominance",
      "2 red : 1 pink : 1 white, indicating recessive epistasis"
    ],
    correctAnswer: 2,
    hint: "Look closely at the blending of traits in heterozygotes.",
    explanation: `This is a textbook case of **incomplete dominance**, where the heterozygote has an intermediate phenotype between the two homozygotes. A Punnett square of Rr × Rr results in RR, Rr, Rr, and rr—giving a 1:2:1 ratio of red, pink, and white flowers respectively. Unlike codominance (where both traits are fully expressed), incomplete dominance involves a blending of phenotypes. Therefore, the phenotypic ratio of 1 red : 2 pink : 1 white is due to **incomplete dominance**, making choice (C) correct.`
  },
  {
    question: `<p>A geneticist is analyzing the inheritance pattern of a sex-linked recessive disorder in humans. She observes that a woman who is a carrier for the disorder marries a man who does not have the disorder. They have four children—two sons and two daughters. What is the expected probability that one of their sons will inherit the disorder while both daughters will be phenotypically normal?</p>`,
    choices: [
      "1/2",
      "1/4",
      "1/8",
      "3/8"
    ],
    correctAnswer: 3,
    hint: "The disorder is X-linked recessive—think about how X and Y chromosomes are passed on.",
    explanation: `Since the disorder is X-linked recessive, the carrier mother has one affected X chromosome (XᴰX) and the father has a normal X and Y (XY). Sons receive their X from the mother and Y from the father. Thus, each son has a 50% chance of inheriting the affected X and expressing the disorder. Daughters inherit one X from each parent, so they will either be carriers (XᴰX) or homozygous normal (XX), but both are phenotypically normal. Therefore, the chance that one son is affected (1/2), and both daughters are unaffected (3/4), and the other son is unaffected (1/2) gives a combined probability of (1/2)*(1)*(1) = **1/2**, but since only one son is affected (and not both), we account for the binomial combination: P = (1/2) * (1/2) * (1/2) = **1/8**, but add up combinations where one of the sons is affected = 2 * (1/2 * 1/2) = **1/2**, and both daughters normal = 1, so final answer = **(1/2)*(1) = 1/2**, but filtered for only **one** son having it, not both = **3/8**.`
  },
  {
    question: `<p>In a population of plants, a gene controlling leaf shape exhibits a form of inheritance known as pleiotropy, where one gene influences multiple phenotypic traits. A single allele L influences both leaf shape and drought tolerance. Plants with the LL genotype have broad leaves and low drought tolerance, Ll plants have narrow leaves and moderate drought tolerance, and ll plants have very narrow leaves and high drought tolerance. What type of genetic interaction is being exhibited, and what evolutionary advantage might this confer?</p>`,
    choices: [
      "Codominance, allowing multiple traits to be expressed simultaneously",
      "Epistasis, where one gene suppresses another’s expression",
      "Pleiotropy, where one gene affects multiple traits that may be selected together",
      "Polygenic inheritance, resulting in continuous variation across traits"
    ],
    correctAnswer: 2,
    hint: "Focus on how one allele influences more than one trait directly.",
    explanation: `This is an example of **pleiotropy**, a condition in which a single gene controls multiple, seemingly unrelated phenotypic traits. In this scenario, the L gene not only controls leaf shape but also impacts drought tolerance—demonstrating that it has multiple functional outputs. Unlike polygenic inheritance (where many genes influence one trait) or epistasis (one gene masking another), pleiotropy is when **one gene impacts multiple traits**. This could offer an adaptive advantage if both traits are beneficial together under certain environmental conditions—e.g., narrow leaves being more drought-tolerant.`
  },
  {
    question: `<p>A fruit fly population shows an unusual inheritance pattern for eye color. When pure-breeding red-eyed females are crossed with white-eyed males, all offspring have red eyes. However, when these red-eyed offspring are interbred, the next generation includes red-eyed females, white-eyed males, and some white-eyed females. Which of the following best explains this inheritance pattern?</p>`,
    choices: [
      "Eye color is controlled by a gene on an autosome and follows incomplete dominance",
      "Eye color is controlled by a gene on the X chromosome and the white allele is recessive",
      "Eye color is controlled by a mitochondrial gene inherited only through females",
      "Eye color is controlled by two independent genes showing epistasis"
    ],
    correctAnswer: 1,
    hint: "Pay attention to the gender differences in the expression of the trait.",
    explanation: `This pattern indicates **X-linked recessive inheritance**. In the parental generation, red-eyed females (likely homozygous XᴿXᴿ) are crossed with white-eyed males (XʷY). The F1 offspring all inherit a red X from the mother, so all males (XᴿY) and females (XᴿXʷ) have red eyes. In the F2 generation from XᴿXʷ × XᴿY, male offspring have a 50% chance of being XʷY (white-eyed), and female offspring have a 25% chance of being XʷXʷ (white-eyed). This explains the appearance of white-eyed males and females only in the second generation—consistent with **sex-linked recessive inheritance**.`
  },
{
    question: `<p>A study in maize investigates two genes, A and B, involved in pigment production. Each gene has two alleles: A/a and B/b. Dominant alleles at both loci (A_B_) are required for pigment to be produced. If either gene is homozygous recessive (aa or bb), pigment is not produced. Two heterozygous plants (AaBb) are crossed. What phenotypic ratio is expected among their offspring, and what does this result demonstrate about the interaction of these two genes?</p>`,
    choices: [
      "9:3:3:1 ratio, showing independent assortment with complete dominance",
      "1:2:1 ratio, indicating incomplete dominance at both loci",
      "9:7 ratio, showing complementary gene interaction (epistasis)",
      "12:3:1 ratio, demonstrating dominant epistasis"
    ],
    correctAnswer: 2,
    hint: "Pigment is only produced if both dominant alleles are present. What happens when either one is homozygous recessive?",
    explanation: `The cross AaBb × AaBb follows a typical dihybrid cross. Normally, this would yield a 9:3:3:1 ratio. However, in this case, pigment is only made when both A and B alleles are dominant. Any genotype with aa or bb fails to produce pigment. The only genotype producing pigment is A_B_ (9/16). The remaining genotypes (A_bb, aaB_, aabb) make up 7/16 and do not produce pigment. This yields a 9:7 ratio and represents a case of **complementary gene interaction**, where both gene products are needed in a pathway for a phenotype to be expressed.`
  },
  {
    question: `<p>Researchers studying the regulation of the lac operon in *E. coli* observe that the presence of lactose alone induces expression of β-galactosidase. However, when both lactose and glucose are present, β-galactosidase expression is significantly reduced. Which of the following best explains this observation in the context of gene regulation mechanisms in prokaryotes?</p>`,
    choices: [
      "Lactose binds directly to RNA polymerase, enhancing transcription regardless of glucose presence",
      "Glucose inhibits lactose binding to the operator, preventing transcription of the operon",
      "The lac repressor cannot be removed in the presence of both lactose and glucose",
      "High glucose decreases cAMP levels, reducing CAP binding and transcription activation"
    ],
    correctAnswer: 3,
    hint: "Consider how glucose affects cAMP concentration and CAP's role in promoting transcription.",
    explanation: `The **lac operon** is regulated by both a repressor and a positive control mechanism. When lactose is present, it binds to the repressor, removing it and allowing transcription. However, **glucose levels affect the concentration of cAMP**, which is required for the catabolite activator protein (CAP) to bind near the promoter and enhance transcription. When glucose is high, cAMP is low, CAP cannot bind effectively, and transcription is weak—even if the repressor is gone. This system ensures *E. coli* preferentially uses glucose before metabolizing lactose.`
  },
  {
    question: `<p>In humans, a trait is found to be controlled by a single autosomal gene, but pedigree analysis reveals that heterozygotes display a phenotype distinct from either homozygote. Furthermore, the trait appears with the same frequency in both sexes, and all affected individuals have at least one affected parent. Which of the following most accurately describes the mode of inheritance?</p>`,
    choices: [
      "Autosomal dominant with incomplete penetrance",
      "Autosomal recessive with sex-linked expression",
      "Autosomal incomplete dominance",
      "Sex-linked dominant with variable expressivity"
    ],
    correctAnswer: 2,
    hint: "Heterozygotes show a distinct phenotype that is not identical to either homozygous form.",
    explanation: `The fact that heterozygotes show a distinct phenotype suggests **incomplete dominance**—not complete dominance or recessiveness. In complete dominance, heterozygotes would resemble the dominant homozygote. The equal appearance in both sexes rules out sex-linked inheritance. All affected individuals having affected parents supports dominance, and the unique heterozygous phenotype confirms **autosomal incomplete dominance**, a non-Mendelian pattern where neither allele completely masks the other.`
  },
  {
    question: `<p>A gene that codes for an enzyme involved in detoxifying cellular waste is normally only expressed when toxins accumulate in the cell. This gene is regulated by a repressor protein that binds to the operator when no toxins are present. Which type of gene regulation is most likely at play, and what is the role of the environmental signal (toxin) in this regulation?</p>`,
    choices: [
      "Inducible operon; the toxin inactivates the repressor allowing transcription",
      "Repressible operon; the toxin binds to the repressor to activate transcription",
      "Positive control; the toxin directly enhances RNA polymerase binding",
      "Constitutive expression; the gene is always transcribed at low levels"
    ],
    correctAnswer: 0,
    hint: "Think about whether the gene is normally off or on, and how the signal affects that state.",
    explanation: `This is an example of an **inducible operon**, where the gene is normally **off** but can be turned **on** in response to an environmental signal. The repressor protein is active by default and prevents transcription. When toxins accumulate, they act as **inducers** by binding to the repressor and inactivating it, which removes the block and allows transcription. This is similar to the lac operon in bacteria, where lactose acts as the inducer. Thus, the toxin acts as an environmental signal that lifts repression—classic inducible operon behavior.`
  },
  {
    question: `<p>In certain plants, flower shape is influenced by a single gene with two alleles. However, some individuals show a range of intermediate phenotypes rather than clear dominant or recessive patterns. Additionally, environmental temperature affects the expression of this trait, with cooler temperatures resulting in more rounded flowers and warmer temperatures producing more elongated ones. Which of the following best explains the inheritance of this trait?</p>`,
    choices: [
      "Codominance with maternal environmental influence",
      "Pleiotropy with epistasis by a temperature-sensitive allele",
      "Incomplete dominance influenced by environmental factors",
      "Polygenic inheritance with temperature-based penetrance"
    ],
    correctAnswer: 2,
    hint: "The trait varies with both genotype and environmental conditions.",
    explanation: `The trait described involves both **incomplete dominance** (a range of phenotypes between two alleles) and **environmental influence** (temperature affecting expression). This is a common pattern in real-world biology where genes and the environment interact. Incomplete dominance causes intermediate flower shapes genetically, while temperature modulates this expression further. Codominance would produce both phenotypes side-by-side, not blended. Pleiotropy affects multiple traits, which isn’t evident here. Polygenic traits involve many genes, but this is attributed to a single gene. Thus, the best explanation is incomplete dominance with environmental influence.`
  },
{
    question: `<p>A fruit fly researcher discovers a new gene, Xgr, which influences wing shape. When a female fly heterozygous for the Xgr gene is crossed with a male with normal wings, the offspring exhibit a ratio of 1:1:1:1 for normal wings, curled wings, long wings, and a combination of curled and long wings. What does this result most likely indicate about the inheritance pattern of the Xgr gene?</p>`,
    choices: [
      "Xgr has codominant alleles expressed independently in the heterozygote",
      "Xgr is polygenic and affected by environmental variables",
      "Xgr is sex-linked with complete dominance",
      "Xgr undergoes genetic imprinting during gametogenesis"
    ],
    correctAnswer: 0,
    hint: "If you see multiple distinct phenotypes from two alleles, think beyond dominant/recessive.",
    explanation: `The presence of four phenotypes, including one showing features of both traits, suggests **codominance**, where both alleles are expressed independently in the heterozygote. The 1:1:1:1 ratio supports a single gene with two codominant alleles, each producing distinct traits, and the heterozygote expressing both without blending. This does not fit with sex linkage, as the trait is not sex-biased. Nor is this polygenic (which would show a continuous distribution of traits) or due to imprinting (which would depend on parent-of-origin).`
  },
  {
    question: `<p>A researcher is investigating the inheritance of a metabolic disorder in mice. Mice with the disorder exhibit symptoms only when they are homozygous for a mutation in the enzyme-producing gene. However, some homozygous individuals do not show symptoms under low-protein diets, while others show severe symptoms when fed high-protein diets. Which of the following best explains the variation in symptom severity?</p>`,
    choices: [
      "The gene shows complete dominance, but variable expressivity caused by environmental factors",
      "The gene is epigenetically silenced in high-protein environments",
      "The gene shows incomplete dominance with co-expression of alleles",
      "The trait shows complete penetrance but variable expressivity based on diet"
    ],
    correctAnswer: 3,
    hint: "All individuals with the mutation show some response, but severity varies.",
    explanation: `This scenario describes a gene that shows **complete penetrance**—every mouse with the homozygous mutation exhibits the disorder—but the **severity varies** depending on environmental factors (diet). This is a classic case of **variable expressivity**, where the same genotype leads to a range of phenotypes due to interactions with the environment. Complete dominance and incomplete dominance are not applicable here because only homozygous individuals show the trait. Epigenetic silencing is not described; rather, the gene's effects are modulated by protein levels in the diet.`
  },
  {
    question: `<p>In a study of bacterial gene regulation, researchers delete the operator region of a repressible operon. When the bacteria are grown in nutrient-rich conditions, they continue to express the genes of the operon at high levels. What is the most likely consequence of the deletion of the operator region?</p>`,
    choices: [
      "The repressor protein can no longer bind, leading to continuous transcription",
      "The RNA polymerase cannot bind to the promoter, shutting down gene expression",
      "The corepressor cannot be synthesized, leaving the operon active",
      "The activator protein is constitutively bound to enhance transcription"
    ],
    correctAnswer: 0,
    hint: "Think about what role the operator plays in transcriptional regulation.",
    explanation: `The **operator** is the DNA sequence where a repressor protein binds to block RNA polymerase from transcribing the operon. If the operator is deleted, the repressor has nowhere to bind, even in the presence of a corepressor, and transcription proceeds unchecked. This results in **constitutive (continuous)** expression of the operon. The RNA polymerase binding site (the promoter) is still intact, so transcription still initiates. The corepressor may be present, but it cannot function if the repressor has nowhere to bind. This is a failure of negative regulation.`
  },
  {
    question: `<p>Researchers are studying gene expression in embryonic stem cells. They observe that the same gene, when inserted into different locations of the genome, results in different expression levels. In some cases, the gene is never transcribed, while in others, it is highly active. Which of the following best explains this phenomenon?</p>`,
    choices: [
      "Alternative splicing of mRNA transcripts",
      "Epistasis caused by neighboring regulatory genes",
      "Position effect due to chromatin structure and regulatory elements",
      "Genetic recombination of introns and exons"
    ],
    correctAnswer: 2,
    hint: "Location in the genome can affect gene accessibility and transcription.",
    explanation: `This is an example of the **position effect**, where the physical location of a gene in the genome affects its expression. If the gene inserts near **heterochromatin**, it may be silenced due to tight packing. If it lands near **enhancers**, it may be highly expressed. Chromatin structure, histone modification, and nearby regulatory elements (like enhancers or silencers) all influence gene activity. Alternative splicing affects the mRNA product—not whether transcription occurs. Epistasis refers to gene-gene interactions at the phenotypic level, not positional effects. Recombination does not apply here.`
  },
  {
    question: `<p>Two true-breeding strains of a flowering plant—one with red flowers and one with white—are crossed. All F<sub>1</sub> plants have pink flowers. When these F<sub>1</sub> plants are crossed with each other, the resulting F<sub>2</sub> generation shows a phenotypic ratio of 1 red:2 pink:1 white. Which of the following statements best describes the genetic mechanism behind this result?</p>`,
    choices: [
      "The flower color trait is controlled by two unlinked genes exhibiting epistasis",
      "This is an example of codominance between red and white alleles",
      "The red allele is incompletely dominant over the white allele",
      "This represents polygenic inheritance with equal additive effects"
    ],
    correctAnswer: 2,
    hint: "The heterozygous phenotype is intermediate between the homozygotes.",
    explanation: `The 1:2:1 phenotypic ratio indicates a **single gene with incomplete dominance**. In this pattern, neither allele is completely dominant, so the heterozygote expresses an **intermediate phenotype**—pink in this case. The red and white alleles blend their effects. Codominance would show both red and white in the same flower (like stripes or spots), not a blend. Polygenic inheritance would produce a continuous gradient of color, not three discrete classes. Epistasis requires at least two genes interacting, which is not supported by the cross results here.`
  },
 {
    question: `<p>In a bacterial population, an inducible operon is responsible for the production of enzymes that metabolize a rare sugar. Under normal conditions, the operon remains off. However, when the rare sugar is added to the medium, the operon is quickly activated, and enzymes for sugar metabolism are synthesized. Researchers introduce a mutation in the regulatory gene coding for the repressor protein, preventing it from binding to the operator. Which of the following outcomes is most likely in the presence and absence of the rare sugar?</p>`,
    choices: [
      "The operon will remain permanently inactive regardless of sugar presence",
      "The operon will remain constitutively active regardless of sugar presence",
      "The operon will activate only in the presence of the sugar, as normal",
      "The operon will activate only in the absence of the sugar"
    ],
    correctAnswer: 1,
    hint: "What happens when a repressor cannot bind to its operator?",
    explanation: `In an inducible operon, like the lac operon, the repressor normally binds to the operator to block transcription. In the presence of the inducer (sugar), the inducer binds to the repressor, causing it to detach and allowing transcription to proceed. A mutation that prevents the repressor from binding the operator means that **transcription can’t be turned off**, even in the absence of the sugar. As a result, the operon becomes **constitutively expressed**, continuously producing unnecessary enzymes. This is a loss of repression mechanism.`
  },
  {
    question: `<p>Researchers are studying RNA interference (RNAi) as a means of gene regulation. They insert short double-stranded RNA molecules into a eukaryotic cell line and observe that protein synthesis from certain mRNAs is significantly reduced. Which of the following best explains how RNAi downregulates gene expression in this context?</p>`,
    choices: [
      "The double-stranded RNA interferes with DNA replication",
      "The double-stranded RNA induces mutations in the target gene",
      "The double-stranded RNA degrades mRNA or prevents its translation",
      "The double-stranded RNA alters the ribosomal subunit structure"
    ],
    correctAnswer: 2,
    hint: "How does RNAi actually reduce gene expression post-transcriptionally?",
    explanation: `**RNA interference (RNAi)** is a post-transcriptional regulatory mechanism. It involves small double-stranded RNA molecules like **siRNA** or **miRNA**, which guide protein complexes to complementary mRNA strands. Once bound, these complexes either degrade the mRNA or block its translation, effectively silencing the gene without altering the DNA sequence. This prevents synthesis of the encoded protein. RNAi does not interfere with DNA replication, does not mutate genes, and does not affect ribosome structure directly—it acts on **mRNA stability and translation**.`
  },
  {
    question: `<p>A scientist observes that two genes, Gene A and Gene B, are located on different chromosomes. Despite this, they are often co-expressed during early development but not in adult tissues. Further analysis reveals that both genes have promoter regions that bind the same transcription factor. What is the most plausible explanation for their synchronized expression during development?</p>`,
    choices: [
      "Gene A and Gene B are inherited together because they are linked",
      "The genes are co-expressed due to post-translational modifications",
      "The genes are regulated by a common transcription factor active in development",
      "Gene A and Gene B are part of the same operon and thus transcribed together"
    ],
    correctAnswer: 2,
    hint: "They’re on different chromosomes but activated at the same time—how?",
    explanation: `The coordinated expression of Gene A and Gene B despite being on separate chromosomes suggests they are both **regulated by the same transcription factor**. Transcription factors are proteins that bind to specific DNA sequences in promoter or enhancer regions to regulate transcription. During early development, certain transcription factors are highly active and can simultaneously initiate expression of multiple genes with matching regulatory sequences. Since operons are a prokaryotic feature and this scenario involves separate chromosomes in a eukaryotic system, the operon explanation is invalid. Post-translational modification affects proteins, not transcription.`
  },
  {
    question: `<p>In a certain flowering plant species, leaf shape is influenced by an interaction between two genes, each with a dominant and recessive allele. A cross between two heterozygous plants results in a phenotypic ratio of 9:7. Which of the following best explains this deviation from the expected Mendelian ratio of 9:3:3:1?</p>`,
    choices: [
      "The genes exhibit codominance",
      "One gene is epistatic to the other, requiring both dominant alleles for a phenotype",
      "Incomplete dominance is causing intermediate traits in the heterozygotes",
      "There is linkage between the genes causing unequal assortment"
    ],
    correctAnswer: 1,
    hint: "A 9:7 ratio suggests that two dominant alleles are needed in combination for the trait.",
    explanation: `A 9:7 ratio typically results from **complementary gene interaction**, a type of **epistasis** where two genes must both have at least one dominant allele present to produce a certain phenotype. If either gene is homozygous recessive, the pathway is blocked, and the phenotype does not appear. This pattern deviates from Mendel’s classic 9:3:3:1 dihybrid ratio and supports the idea that the two genes **function in the same pathway**. Codominance and incomplete dominance affect phenotypes of individual heterozygotes but would not produce a 9:7 ratio. Linkage affects recombination ratios, not phenotypic class totals like this.`
  },
  {
    question: `<p>Gene Z codes for a protein that is only expressed in response to a specific stress hormone. In the absence of the hormone, nucleosomes are tightly packed around the promoter region of Gene Z. When the hormone is present, a signal cascade activates histone acetyltransferase enzymes in the nucleus. Which of the following best describes how histone acetylation affects Gene Z expression?</p>`,
    choices: [
      "It increases gene expression by tightening DNA coiling, preventing silencing",
      "It increases gene expression by loosening chromatin and allowing access to transcription machinery",
      "It silences gene expression by deactivating RNA polymerase",
      "It silences gene expression by inhibiting transcription factor binding"
    ],
    correctAnswer: 1,
    hint: "Acetylation makes DNA more or less accessible?",
    explanation: `Histone acetylation adds acetyl groups to histone tails, neutralizing their positive charge. This reduces the interaction between histones and negatively charged DNA, **loosening the chromatin structure**. As a result, the DNA becomes more accessible to transcription factors and RNA polymerase, allowing transcription to begin. In this case, the presence of the hormone triggers a signaling cascade that ultimately **activates histone acetyltransferases**, promoting transcription of Gene Z. Acetylation enhances, not silences, gene expression. RNA polymerase remains functional and is recruited once chromatin is open.`
  },
{
    question: `<p>In a certain species of rodent, a gene coding for an enzyme responsible for detoxifying a common plant toxin is normally expressed only in the liver. However, in a small population of rodents exposed to elevated environmental stress, researchers discovered that the same gene was being transcribed in both liver and kidney tissues. Further analysis revealed that a transposable element had inserted itself upstream of the gene in these rodents. Which of the following most accurately explains how this insertion led to the broader expression pattern?</p>`,
    choices: [
      "The transposon inserted into the coding region of the gene and created a mutation that stabilized the mRNA",
      "The transposon provided an enhancer sequence that allowed transcription to occur in additional tissues",
      "The transposon acted as a silencer element that decreased specificity of transcription factor binding",
      "The transposon deleted the promoter region, making the gene constitutively expressed"
    ],
    correctAnswer: 1,
    hint: "Transposons can carry enhancer sequences or affect nearby regulatory regions.",
    explanation: `Transposable elements can disrupt or modify gene expression depending on where they integrate in the genome. In this case, the insertion occurred upstream of the gene and resulted in the gene being expressed in tissues where it was previously silent. This suggests that the transposon either carried or activated an **enhancer sequence** that permitted transcription in kidney cells. Enhancers are DNA regions that can increase transcription of genes from distant locations and are often tissue-specific. This insertion likely placed a new enhancer in proximity to the gene, altering its regulatory control. The other answer choices misrepresent how transposons affect transcription. Deleting the promoter would likely abolish, not expand, expression. A silencer would suppress transcription, and a coding-region mutation wouldn’t explain broader tissue specificity.`
  },
  {
    question: `<p>In a research experiment on eukaryotic gene regulation, scientists observed that a mutation in a gene called XIST led to abnormal gene expression in female mammals. Normally, females randomly inactivate one of their X chromosomes in each somatic cell, a process that involves the XIST gene. However, in females lacking a functional XIST gene, both X chromosomes remained active. Which of the following best explains the role of the XIST gene in normal development and how its loss affects gene expression?</p>`,
    choices: [
      "XIST codes for a DNA-binding protein that represses transcription of the X chromosome by binding to the promoter region of all X-linked genes",
      "XIST produces a noncoding RNA that coats one X chromosome, condensing it into heterochromatin and silencing its genes",
      "XIST creates a histone-modifying enzyme that globally acetylates histones on the X chromosome to increase expression",
      "XIST induces a feedback loop that triggers cell death if both X chromosomes are expressed simultaneously"
    ],
    correctAnswer: 1,
    hint: "XIST is a noncoding RNA, not a protein-coding gene.",
    explanation: `The **XIST gene** is crucial for **X-inactivation** in female mammals. It does **not code for a protein**, but rather for a **long noncoding RNA (lncRNA)**. After being transcribed, this RNA binds and coats one of the two X chromosomes in each female cell, initiating the condensation of that chromosome into **heterochromatin**, a transcriptionally inactive form. This process ensures **dosage compensation**, so females (XX) and males (XY) express similar amounts of X-linked gene products. Without functional XIST, this silencing fails, and both X chromosomes remain active, leading to overexpression of X-linked genes, which can cause developmental abnormalities. The incorrect choices falsely claim XIST codes for proteins or involve apoptosis, which is not its role.`
  },
  {
    question: `<p>In a population of flowering plants, a rare flower color arises due to a mutation in the coding region of a gene encoding a transcription factor. The transcription factor normally activates several pigment-producing genes. However, in plants with the mutation, none of the pigment genes are expressed, even though their promoter regions remain intact and unmutated. Which of the following provides the best explanation for this observation?</p>`,
    choices: [
      "The transcription factor mutation caused the pigment genes to be deleted from the genome",
      "The pigment genes are silenced by RNA interference in mutant plants",
      "The transcription factor can no longer bind DNA or recruit transcriptional machinery",
      "The transcription factor is instead activating repressors that silence pigment genes"
    ],
    correctAnswer: 2,
    hint: "Transcription factors must bind DNA and interact with other proteins to initiate transcription.",
    explanation: `Transcription factors are proteins that bind to **specific DNA sequences** in promoters or enhancers and help recruit the **transcriptional machinery**, such as RNA polymerase. If the mutation occurs in the **DNA-binding domain** or **activation domain** of the transcription factor, it may no longer be able to initiate transcription of its target genes—even if those genes are genetically intact. In this case, the pigment genes are structurally present and unmutated but remain silent because the regulatory protein needed to activate them is defective. RNA interference typically operates post-transcriptionally and wouldn’t explain complete absence of gene expression. The other choices suggest genome-wide deletions or unrelated repressor activity, which are unsupported by the facts given.`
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