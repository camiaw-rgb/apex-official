const questions = [
{
  question: `<p>A scientist studying phenotypic variation in a species of butterfly observed that genetically identical caterpillars grown in small cages but exposed to different colored lights developed into butterflies with differences in wing color and body size, as shown in Table 1.<br><img src="https://i.ibb.co/5xrPbgPM/Screen-Shot-2025-07-04-at-11-12-10-PM.png" width="800"><br>Which of the following best explains the cause of the phenotypic variation observed in the butterflies?</p>`,
  choices: [
    "Different mutations occurred in the caterpillars that were exposed to different colors of light",
    "The energy used to grow a larger body results in butterflies with lighter color wings",
    "Individual caterpillars evolved adaptations to survive in each of the light conditions they were exposed to",
    "There was different gene expression of wing color and body size in response to the colors of light the caterpillars were exposed to"
  ],
  correctAnswer: 3,
  hint: "The caterpillars are genetically identical, so the differences must result from environmental influence, not mutations.",
  explanation: `Step 1: The question states that all caterpillars are genetically identical, meaning their DNA is the same regardless of which light they were exposed to.<br>
  Step 2: Yet, the data in Table 1 show clear differences in **wing color** and **body size** depending on the color of light during development.<br>
  Step 3: Since their genomes are the same, the observed variation must be due to **environmental effects** on gene regulation, not changes in the DNA sequence.<br>
  Step 4: Environmental cues (like light) can influence **gene expression**, turning certain genes on or off. This explains why the butterflies developed different traits.<br>
  Step 5: This is a classic example of **phenotypic plasticity** — a single genotype producing multiple phenotypes depending on the environment.<br>
  Final Answer: The differences were caused by changes in gene expression due to light exposure — choice D.`
},
{
  question: `<p>An African violet grower observes that genetically identical African violet plants growing near the walls of the greenhouse have white flowers, that plants growing farther away from the walls have pale blue flowers, and that the plants growing nearest to the center of the whitehouse have dark blue flowers.<br>Which of the following best explains the differences in flower color of the African violets in the greenhouse?</p>`,
  choices: [
    "Warmer temperatures result in genotypic alterations, which result in color differences",
    "The plants along the walls of the greenhouse are homozygous recessuve and therefore have white flowers",
    "An enzyme responsible for flower color does not fold correctly in cooler temperatures, and the greenhouse is warmest in the center",
    "More light is available along the walls of the greenhouse, so the flowers need less pigment to absorb sunlight for photosynthesis"
  ],
   correctAnswer: 2,
  hint: "Think about how temperature can affect protein folding and enzyme function.",
  explanation: `Step 1: All the plants are genetically identical, so any variation in flower color cannot be due to genetic differences like homozygous recessive alleles — eliminate choice B.<br>
  Step 2: The pattern of flower color corresponds to the plants' location in the greenhouse — those closer to the center have darker pigment.<br>
  Step 3: Enzymes that control pigment production are sensitive to temperature. In cooler areas near the wall, the enzyme may misfold and fail to catalyze the reaction that produces blue pigment.<br>
  Step 4: Toward the warmer center, proper folding occurs, allowing full enzyme activity and dark blue pigment production.<br>
  Step 5: This is a clear case of **environmental regulation of gene expression via enzyme conformation**.<br>
  Final Answer: The enzyme folds properly only at warmer temperatures near the center — choice C.`
},
{
 question: `<p>Red-green color blindness in humans is caused by a recessive allele located on the X chromosome. Figure 1 shows the potential offspring of a female who is red-green color-blind and a male with full-color vision. All of the possible male offspring would be color-blind, and all of the female offspring would have full color vision.<br>If during the production of male gametes an error in meiosis occurred, sperm containing both an X and a Y chromosome could be produced<br><img src="https://i.ibb.co/yBBZqb99/Screen-Shot-2025-07-04-at-11-31-50-PM.png" width="800"><br>How would the extra chromosome affect the male offspring produced by the gamete?</p>`,
  choices: [
    "None of the potential offspring would be male, because the potential male zygote would have two X chromosomes, and the Y chromosome would be ignored",
    "The male offspring would all be red-green color-blind because of interference from alleles on the Y chromosome",
    "The male offspring would have full color-vision because of the presence of the extra X chromosome",
    "There would be no change to the phenotypes of the possible offspring because the extra X chromosome would not be active"
  ],
   correctAnswer: 2,
 hint: "Consider what happens when a male inherits two X chromosomes — one from each parent — along with a Y.",
  explanation: `Step 1: Red-green color blindness is caused by a recessive allele on the X chromosome.<br>
  Step 2: The mother is color-blind (X<sup>c</sup>X<sup>c</sup>), meaning she only carries the defective allele.<br>
  Step 3: Normally, sons get one X (from mom) and one Y (from dad), so they express color-blindness if the X is defective.<br>
  Step 4: However, this question involves an error in meiosis — the sperm carries **both an X and a Y chromosome**.<br>
  Step 5: That means the resulting zygote gets **two X chromosomes (one from each parent)** and **one Y** — genotype: **X<sup>c</sup>X<sup>+</sup>Y**.<br>
  Step 6: The male now has **one normal X chromosome from the father**, which has the dominant normal allele.<br>
  Step 7: This means the dominant allele masks the recessive one, and the male has **full color vision**, even though genetically abnormal (Klinefelter syndrome).<br>
  Final Answer: The presence of a normal dominant X allele from the father allows the male offspring to have full color vision — choice C.`
},
{
 question: `<p>Scientists have found that the DNA methylation suppresses crossing-over in the fungus Ascobolus immersus. Which of the following questions is most appropriately raised by this observation?</p>`,
  choices: [
    "Is the level of genetic variation in the gametes related to the amount of DNA methylation observed?",
    "Without crossing-over, will gametes be viable and be able to produce zygotes?",
    "Does DNA methylation result in shorter chromosomes?",
    "Is this species of fungus a diploid organism?"
  ],
   correctAnswer: 0,
  hint: "Crossing-over increases genetic diversity — think about what happens when it's suppressed.",
  explanation: `Step 1: DNA methylation is a known epigenetic modification that can silence genes or entire regions of DNA.<br>
  Step 2: The question notes that methylation suppresses crossing-over — the process in meiosis that shuffles alleles between homologous chromosomes.<br>
  Step 3: Crossing-over is critical for increasing genetic variation in sexually reproducing organisms.<br>
  Step 4: Therefore, the most relevant biological question is whether less crossing-over (caused by increased DNA methylation) leads to **reduced genetic variation** in gametes.<br>
  Step 5: This directly links the molecular mechanism (methylation) to an evolutionary and functional consequence (diversity in gametes).<br>
  Final Answer: The appropriate question to raise is whether variation in gametes is related to methylation — choice A.`
},
{
 question: `<p>The Russian blue is a rare breed of cat that is susceptible to developing cataracts on the eyes. Scientists hypothesize that this condition is inherited as a result of a mutation. Figure 1 shows a pedigree obtained in a study of cats owned by members of the Russian Blue Club in Sweden.<br><img src="https://i.ibb.co/DPmQdWzG/Screen-Shot-2025-07-04-at-11-58-59-PM.png" width="400"><br>Based on the inheritance pattern shown in Figure 1, which of the following best predicts the nature of the original mutation?</p>`,
  choices: [
    "A recessive mutation on the X chromosome",
    "A recessive mutation on a somatic chromosome",
    "A dominant mutation on the X chromosome",
    "A dominant mutation on a somatic chromosome"
  ],
   correctAnswer: 1,
 hint: "Look at how the trait skips generations and affects both males and females.",
  explanation: `Step 1: A pedigree is used to track the inheritance of traits across generations. This one tracks the occurrence of cataracts in a cat breed.<br>
  Step 2: The affected individuals in the pedigree appear in both male and female cats, which **rules out X-linked inheritance**, since X-linked traits often show sex-based bias.<br>
  Step 3: The trait seems to **skip generations**, as unaffected parents produce affected offspring — this is characteristic of a **recessive** trait.<br>
  Step 4: Since the trait affects both sexes equally and skips generations, and there's no evidence of sex-linkage, the mutation is most likely on an **autosome** (i.e., a non-sex chromosome, also called a somatic chromosome).<br>
  Step 5: Dominant traits tend to show up in every generation, which is not the case here.<br>
  Final Answer: The most consistent explanation is a **recessive mutation on a somatic chromosome** — choice B.`
},
{
question: `<p>In sweet pea plants, purple flower color is dominant over red flower color and long pollen grain shape is dominant over round pollen grain shape. Two sweet pea plants that are heterozygous for both flower color and pollen grain shape are crossed with one another. A geneticist is surprised to observe that there are fewer round, purple offspring than were predicted by the 9:3:3:1 expected phentypic ration.<br>Which of the following statements provides the most reasonable prediction to account for the deviation from the expected results?</p>`,
  choices: [
    "In sweet pea plants, the gene for flower color amd the gene for pollen grain shape are genetically linked",
    "In sweet pea plants, the genes for flower color and for pollen grain shape both exhibit codominance",
    "Several mutations occurred spontaneously producing a deviation from the expected phenotypic rations of the offspring",
    "The genes for flower color and pollen grain shape are inherited independently because of the law of independent assortment"
  ],
correctAnswer: 0, 
   hint: "If the offspring ratios don’t match the classic 9:3:3:1, consider the physical location of genes on the chromosome.",
  explanation: `Step 1: A 9:3:3:1 phenotypic ratio is expected when two traits are inherited independently — assuming the genes are located on separate chromosomes or far apart on the same chromosome.<br>
  Step 2: In this case, the two traits are flower color and pollen grain shape, and both parents are dihybrid (heterozygous for both traits).<br>
  Step 3: The observed results **deviate from the expected 9:3:3:1 ratio**, particularly with fewer round, purple offspring than expected.<br>
  Step 4: This suggests that the alleles for flower color and pollen grain shape are not assorting independently. Instead, they may be **inherited together more often than expected**.<br>
  Step 5: This happens when genes are **genetically linked** — located close together on the same chromosome — and tend to be inherited as a unit unless crossing-over separates them.<br>
  Final Answer: The most reasonable explanation is that the two genes are genetically linked — choice A.`
},
{
question: `<p>Both mitosis and meiosis begin with a parent that is diploid. Which of the following best describes how mitosis and meiosis result in daughter cells with different numbers of chromosomes?</p>`,
  choices: [
    "In mitosis, the chromosomes consist of a single chromatid, which is passed to two haploid daughter cells. In meiosis, the chromosomes consist of two chromatids during the first round of division and one chromatid during the second round of division, resulting in two haploid daughter cells",
    "In mitosis, synapsis of homologous chromosomes results in four haploid daughter cells after one division. In meiosis, synapsis of homologous chromosomes occurs during the second division and results in four diploid daughter cells",
    "Mitosis produces one identical daughter cell after one round of division. Meiosis has two rounds of division and doubles the number of chromosomes in the second round of division, producing four diploid cells",
    "Mitosis produces two identical diploid daughter cells after one round of division. Meiosis produced four haploid cells after two rounds of division"
  ],
correctAnswer: 3, 
  hint: "Consider how many divisions occur in each process and how chromosome number changes between diploid and haploid.",
  explanation: `Step 1: Mitosis and meiosis both begin with a **diploid** parent cell (2n), meaning there are two sets of chromosomes — one from each parent.<br>
  Step 2: In **mitosis**, the parent cell undergoes one round of division, producing **two genetically identical diploid daughter cells** (2n each). Chromosomes are duplicated (sister chromatids), but the daughter cells receive full sets of chromosomes.<br>
  Step 3: In **meiosis**, the parent cell undergoes **two rounds of division**. During Meiosis I, homologous chromosomes are separated. During Meiosis II, sister chromatids are separated. The result is **four haploid (n) cells**, each with half the number of chromosomes.<br>
  Step 4: The correct distinction is that mitosis creates two identical diploid cells and meiosis produces four haploid cells, each genetically unique.<br>
  Final Answer: The only answer that correctly states both the number of rounds and chromosome outcomes is choice D.`
},
{
  question: `<p>An experiment was performed to determine the mode of inheritance of two mouse genes, one for fur color and one for fur length. It is known that black fur ( <i>B</i>) is dominant over white fur ( <i>b</i>) and that long fur ( <i>L</i>) is dominant over short fur ( <i>l</i>). To determine how the genes are inherited, a cross was performed between two true-breeding mice, one with long black fur and one with short white fur. Their progeny, the <b>F<sub>1</sub></b> generation, all had long black fur. Five <b>F<sub>1</sub></b> male-female pairs were then crossed with one another. The <b>F<sub>2</sub></b> generation phenotypes for each cross are shown in Table 1.<br><br><img src="https://i.ibb.co/YFpkScVJ/Screen-Shot-2025-07-04-at-11-13-34-PM.png" width="500"><br>Which of the following is the mean number per cross of <b>F<sub>2</sub></b> generation offspring that are the result of crossing over?</p>`,
  choices: [
    "1",
    "2.2",
    "2.4",
    "5.8"
  ],
  correctAnswer: 1,
  hint: "Focus on the offspring that show recombinant phenotypes — combinations not seen in either parent.",
  explanation: `Step 1: The parental phenotypes are long black fur (dominant-dominant) and short white fur (recessive-recessive).<br>
  Step 2: Recombinant phenotypes are those not inherited as full dominant or full recessive. In this case, those are:<br>
  – Long white fur<br>
  – Short black fur<br>
  Step 3: Add up all the recombinant offspring across all crosses:<br>
  Cross 1: 1 (long white) + 0 (short black) = 1<br>
  Cross 2: 1 + 2 = 3<br>
  Cross 3: 0 + 1 = 1<br>
  Cross 4: 2 + 1 = 3<br>
  Cross 5: 2 + 1 = 3<br>
  Total recombinants = 1 + 3 + 1 + 3 + 3 = 11<br>
  Step 4: Divide total recombinants by number of crosses (5):<br>
  11 ÷ 5 = 2.2<br>
  Final Answer: 2.2 is the average number of recombinant offspring per cross.`
},
{
  question: `<p>Pigeons demonstrate <b>ZW</b> sex determination, such that a <b>ZZ</b> genotype produces a male and a <b>ZW</b> genotype produces a female. The gene for feather color is located on the <b>Z</b> chromosome, and the red allele is dominant over the brown allele. Three crosses between brown male pigeons and red female pigeons were performed, and the results are shown below.<br><br>Table 1. Offspring from three separate crosses of a brown male pigeon and a red female pigeon<br><img src="https://i.ibb.co/dsPb3p3Z/Screen-Shot-2025-07-04-at-11-14-11-PM.png" width="500"><br>Which of the following is the mean number of male offspring produced by the three crosses?</p>`,
  choices: [
    "27",
    "20",
    "11",
    "9"
  ],
  correctAnswer: 3,
  hint: "Remember that only male pigeons have two Z chromosomes (ZZ), so check how the sex-linked color inheritance could help you count male offspring.",
  explanation: `Step 1: Understand ZW sex determination.<br>
  - Males are ZZ<br>
  - Females are ZW<br><br>
  Step 2: The gene for feather color is on the Z chromosome. Males will inherit one Z from each parent.<br><br>
  Step 3: Brown males are homozygous recessive (Z<sup>b</sup>Z<sup>b</sup>), and red females are Z<sup>R</sup>W.<br>
  Crosses will yield: Z<sup>b</sup> (from male) and Z<sup>R</sup> or W (from female).<br><br>
  Offspring genotypes:<br>
  - Z<sup>b</sup>Z<sup>R</sup> (male, red)<br>
  - Z<sup>b</sup>W (female, brown)<br><br>
  Step 4: Use the table to identify red offspring (males).<br>
  - Cross 1: 11 red (male)<br>
  - Cross 2: 9 red (male)<br>
  - Cross 3: 7 red (male)<br>
  Total males = 11 + 9 + 7 = 27<br>
  Step 5: Mean = 27 ÷ 3 = 9<br>
  Final Answer: 9`
},
{
  question: `<p>In fruit flies, purple eyes and ebony body are traits that display autosomal recessive patterns of inheritance. In a genetics experiment, students cross wild-type flies with flies that have purple eyes and ebony bodies. The students observe that all the flies in the F<sub>1</sub> generation have normal eyes and a normal body color. The students then allow the F<sub>1</sub> flies to mate and produce an F<sub>2</sub> generation. The students record observations about the flies in the F<sub>2</sub> generation and use the data to perform a chi-square goodness-of-fit test for a model of independent assortment. The setup for the students’ chi-square goodness-of-fit test is presented in Table 1.<br><br>
  <b>Table 1. The students’ chi-square goodness-of-fit test for a model of independent assortment</b><br><img src="https://i.ibb.co/cS7ys55N/Screen-Shot-2025-07-04-at-11-14-38-PM.png" width="600"><br>
  The students choose a significance level of \( p = 0.01 \). Which of the following statements best completes the next step of the chi-square goodness-of-fit test?</p>`,
choices: [
"The calculated chi-square value is 2.11, and the critical value is 7.82.",
"The calculated chi-square value is 2.11, and the critical value is 11.35",
"The calculated chi-square value is 10.48, and the critical value is 7.82",
"The calculated chi-square value is 10.48, and the critical value is 11.35"
],
correctAnswer: 3, 
 hint: "Use the chi-square formula to compare observed vs. expected values. Degrees of freedom = number of categories - 1. Then check a chi-square table for the critical value.",
  explanation: `**Step 1: Understand the purpose of the chi-square test**  
  The chi-square goodness-of-fit test compares the observed phenotypic ratios to what would be expected under a hypothesis of independent assortment.  

  **Step 2: Recall the chi-square formula**  
  \\[
  \\chi^2 = \\sum \\frac{(O - E)^2}{E}
  \\]  
  where \\( O \\) = observed value, and \\( E \\) = expected value for each category.

  **Step 3: Apply the formula to each phenotype**  
  - Normal eyes, normal body:  
    \\[
    \\frac{(187 - 171)^2}{171} = \\frac{256}{171} \\approx 1.496
    \\]

  - Normal eyes, ebony body:  
    \\[
    \\frac{(49 - 57)^2}{57} = \\frac{64}{57} \\approx 1.123
    \\]

  - Purple eyes, normal body:  
    \\[
    \\frac{(41 - 57)^2}{57} = \\frac{256}{57} \\approx 4.491
    \\]

  - Purple eyes, ebony body:  
    \\[
    \\frac{(27 - 19)^2}{19} = \\frac{64}{19} \\approx 3.368
    \\]

  **Step 4: Add the components to find the chi-square value**  
  \\[
  \\chi^2 = 1.496 + 1.123 + 4.491 + 3.368 = 10.478 \\approx 10.48
  \\]

  **Step 5: Determine degrees of freedom**  
  There are 4 phenotypic categories, so:  
  \\[
  df = 4 - 1 = 3
  \\]

  **Step 6: Find the critical value for \\( df = 3 \\) at \\( p = 0.01 \\)**  
  From a chi-square distribution table, the critical value is **11.35**

  **Step 7: Make the comparison**  
  - Since 10.48 < 11.35, the chi-square value is **less** than the critical value.  
  - This means the deviation between observed and expected values is **not significant**, and the model of independent assortment **cannot be rejected** at the 0.01 level.

  **Final Answer:** The calculated chi-square value is 10.48, and the critical value is 11.35.  
  `
},
{
question: `<p>Australian dragon lizards have a <b>ZW</b> sex-determination system. The male genotype is homogametic (<b>ZZ</b>), and the female genotype is heterogametic (<b>ZW</b>). However, all eggs incubated at temperatures above 32°C tend to develop into females.<br><br>
  Which of the following best explains how the development of phenotypic female Australian dragon lizards with a <b>ZZ</b> genotype occurs when incubation temperatures are above 32°C?</p>`,
  choices: [
    "Lizard embryos with a ZZ genotype cannot develop at temperatures above 32°C.",
    "At incubation temperatures above 32°C, Z chromosomes are mutated into W chromosomes.",
    "At incubation temperatures above 32°C, crossing over transfers genes from the W chromosome to the Z chromosome, producing females.",
    "Incubation temperatures above 32°C inhibit the genes on the Z chromosome that produce proteins necessary for male development."
  ],
  correctAnswer: 3,
  hint: "Consider what high temperatures might do to gene expression rather than to chromosome structure or gene mutation.",
  explanation: `**Step 1: Understand the background**  
  In the ZW sex-determination system, males have a ZZ genotype and females have a ZW genotype. Unlike in mammals (XY), it's the *female* that has the heterogametic pair (ZW). Normally, a ZZ lizard develops as a male.

  **Step 2: Observe the effect of temperature**  
  The scenario states that eggs incubated above 32°C tend to develop into females—even those with the ZZ genotype. That means something about the high temperature is preventing typical male development, even though the genotype is still ZZ.

  **Step 3: Eliminate scientifically incorrect answers**  
  - **Choice A** is incorrect: ZZ embryos can clearly survive and develop—just with altered phenotype.
  - **Choice B** is biologically inaccurate: chromosomes are not mutated from Z to W.
  - **Choice C** is also incorrect: crossing over does not transfer entire gene sets from W to Z in this way during early embryonic development.

  **Step 4: Understand gene regulation under temperature**  
  High temperature can influence gene *expression*. Specifically, it may **inhibit genes on the Z chromosome** responsible for producing proteins required for male development. If those male-specific proteins are not made, the organism develops as female—even with a ZZ genotype.

  **Correct answer: D. Incubation temperatures above 32°C inhibit the genes on the Z chromosome that produce proteins necessary for male development.**`
},
     {
    question: `<p>In a certain species of flowering plant, flower color is determined by a single gene with two alleles: R (red) and r (white). However, heterozygotes (Rr) express a pink flower phenotype. A plant geneticist crosses two pink-flowered plants and grows 120 offspring. After counting the phenotypes, the scientist observes 25 red, 65 pink, and 30 white-flowered plants.<br>Which of the following best evaluates whether the observed phenotypic distribution aligns with the expected Mendelian ratio under incomplete dominance?</p>`,
    choices: [
      "Perform a chi-square test comparing observed and expected frequencies under a 1:2:1 phenotypic ratio.",
      "Determine whether any alleles have mutated in the parent plants by sequencing their DNA.",
      "Perform a chi-square test assuming a 3:1 phenotypic ratio of dominant to recessive traits.",
      "Repeat the experiment to increase the number of offspring, since the sample size is too small to draw any conclusions."
    ],
    correctAnswer: 0,
    hint: "Incomplete dominance results in a 1:2:1 phenotypic ratio in heterozygote crosses.",
    explanation: `**Step 1:** In incomplete dominance, heterozygous individuals express a phenotype intermediate to the two homozygotes. Thus, a cross of two pink (Rr) plants should yield 1 red (RR): 2 pink (Rr): 1 white (rr).

**Step 2:** The expected ratio is 1:2:1, so for 120 offspring:
- Red = 1/4 × 120 = 30
- Pink = 2/4 × 120 = 60
- White = 1/4 × 120 = 30

**Step 3:** Compare observed (25, 65, 30) to expected (30, 60, 30) using a chi-square test to assess whether deviation is due to chance.

**Step 4:** This statistical test evaluates whether the difference between observed and expected counts is significant.

Therefore, **A** is correct.`
  },
  {
    question: `<p>A fruit fly geneticist is studying a mutation that causes white eyes in *Drosophila melanogaster*. The gene for eye color is located on the X chromosome and the mutant white allele is recessive. The researcher crosses a homozygous red-eyed female (X<sup>R</sup>X<sup>R</sup>) with a white-eyed male (X<sup>r</sup>Y).<br>Which of the following best describes the expected genotypes and phenotypes of the offspring?</p>`,
    choices: [
      "All offspring will be white-eyed, because the white allele is dominant.",
      "All males will be red-eyed, and all females will be white-eyed.",
      "All males and females will have red eyes, but females will be carriers of the white allele.",
      "Half of the males will have white eyes and half will have red eyes, while all females will have red eyes."
    ],
    correctAnswer: 2,
    hint: "X-linked recessive traits are only expressed in males if inherited, but females can be carriers without expressing the phenotype.",
    explanation: `**Step 1:** Female parent: X<sup>R</sup>X<sup>R</sup>; Male parent: X<sup>r</sup>Y.

**Step 2:** Offspring combinations:
- Female offspring: X<sup>R</sup>X<sup>r</sup> (all red-eyed, heterozygous carriers)
- Male offspring: X<sup>R</sup>Y (all red-eyed, since they inherit X<sup>R</sup> from mother)

**Step 3:** None of the offspring will have white eyes. All males inherit red allele and have normal phenotype. All females are carriers but also red-eyed.

So, **C** is correct.`
  },
  {
    question: `<p>In a study of corn kernel color, two traits are observed: purple kernels (dominant) and yellow kernels (recessive). A dihybrid cross is performed between two heterozygous plants (PpYy × PpYy), and 320 offspring are produced. The expected Mendelian phenotypic ratio is 9:3:3:1 for dihybrid crosses.<br>Which of the following represents the expected number of yellow kernels showing the recessive phenotype for both traits, and which statistical test can verify if the data deviates significantly from expected values?</p>`,
    choices: [
      "80; a t-test should be performed to evaluate significance.",
      "20; a chi-square test should be used to compare observed to expected ratios.",
      "40; a p-value should be calculated to determine experimental error.",
      "72; an ANOVA should be used to compare groups with unequal variances."
    ],
    correctAnswer: 1,
    hint: "Multiply the total number of offspring by the fraction of the 9:3:3:1 ratio corresponding to double recessive phenotype.",
    explanation: `**Step 1:** In a PpYy × PpYy cross, expected phenotypic ratio is:
- 9/16 purple, dominant
- 3/16 purple, recessive
- 3/16 yellow, dominant
- 1/16 yellow, recessive (double recessive)

**Step 2:** Total offspring = 320
Expected double recessive = (1/16) × 320 = 20

**Step 3:** Chi-square test is the correct statistical method to determine whether observed results significantly deviate from expected Mendelian ratios.

Therefore, **B** is correct.`
  },
  {
    question: `<p>In humans, a genetic disorder is caused by a dominant allele. A woman who is heterozygous for the disorder (Dd) and a man who is homozygous recessive (dd) plan to have children. However, the disorder has only 60% penetrance, meaning that only 60% of individuals who carry the dominant allele actually show the disease phenotype.<br>Which of the following best predicts the probability that their child will have the disorder?</p>`,
    choices: [
      "0.5, because each child has a 50% chance of inheriting the dominant allele from the mother.",
      "0.3, because there's a 50% chance of inheritance and 60% chance of expression in those with the allele.",
      "0.6, because penetrance determines the entire probability of expressing the disorder.",
      "1.0, because the child will definitely have the disorder if they inherit the dominant allele."
    ],
    correctAnswer: 1,
    hint: "Multiply the chance of inheritance by the penetrance to find total probability of expression.",
    explanation: `**Step 1:** The mother is Dd; father is dd. So each child has a 50% (1/2) chance of inheriting the dominant D allele.

**Step 2:** Penetrance is 60%, so only 60% of those with D will express the disorder.

**Step 3:** Total probability = (1/2) × (0.6) = 0.3

Therefore, **B** is correct.`
  },
  {
    question: `<p>A researcher performs a test cross between a pea plant that exhibits dominant phenotypes for two traits (seed shape and color) and a homozygous recessive plant. The offspring phenotypes are as follows: 42 round yellow, 38 round green, 41 wrinkled yellow, and 39 wrinkled green.<br>Which of the following conclusions is best supported by the data?</p>`,
    choices: [
      "The two genes are on different chromosomes and assort independently during meiosis.",
      "The two genes are located close together on the same chromosome and undergo crossing over.",
      "There is an epistatic interaction between the two traits.",
      "The dominant parent is heterozygous for one gene and homozygous for the other."
    ],
    correctAnswer: 0,
    hint: "What pattern do you expect if two genes follow independent assortment in a test cross?",
    explanation: `**Step 1:** A test cross of a dihybrid (SsYy) with a double recessive (ssyy) should produce a 1:1:1:1 phenotypic ratio if the genes assort independently.

**Step 2:** The four observed phenotypes (42, 38, 41, 39) are very close in frequency, suggesting no linkage or epistasis.

**Step 3:** This pattern supports the idea that the two traits are governed by genes on different chromosomes or far apart on the same chromosome — supporting independent assortment.

So, **A** is correct.`
  },
{
question: `<p>Trisomy 21 is a condition in which a child is born with an extra chromosome in pair 21. Researchers assessed the frequency of children born with trisomy 21 by age of the mothers at birth (maternal age) and primary cause of the error leading to trisomy 21. The findings are presented in Figure 1.<br><img src="https://i.ibb.co/DgYV70QN/Screen-Shot-2025-07-05-at-12-28-53-AM.png" width="500"><br>Based on the data in Figure 1, which of the following is most likely the primary cause of the pattern of frequency of trisomy 21 births in the selected maternal age-groups?</p>`,
choices: [
"At older maternal ages, there is an increase in the number of errors during mitosis, which leads to an increase in nondisjunction during egg production",
"The incidence of nondisjunction errors in meiosis during sperm production is positively correlated with increasing maternal age",
"At older maternal ages, the incidence of errors in meiosis during egg production increases, which leads to an increase in nondisjunction",
"Errors in meiosis leading to nondisjunction are more likely to occur during meiosis I than during meiosis II"
],
correctAnswer: 2,
  hint: "Focus on how maternal age affects the process of meiosis in the egg, not mitosis or sperm production.",
  explanation: `**Step 1: Understand what Trisomy 21 is**  
  Trisomy 21, also known as Down syndrome, occurs when an individual has three copies of chromosome 21 instead of the normal two. This is caused by nondisjunction—when chromosomes fail to separate properly during meiosis.

  **Step 2: Interpret the figure**  
  The graph in Figure 1 shows that the frequency of Trisomy 21 births increases significantly with maternal age, especially past age 35. This pattern suggests that the biological process most affected by maternal age is linked to the production of eggs, not sperm.

  **Step 3: Evaluate the choices**  
  - **Choice A** is incorrect because mitosis does not produce eggs—meiosis does. Errors in mitosis would not lead to trisomy during gamete formation.
  - **Choice B** is illogical: sperm are produced continuously in males throughout life, and maternal age does not affect sperm production.
  - **Choice D** is a true statement generally—errors do occur more frequently in meiosis I—but it doesn’t explain why older mothers are more likely to have children with trisomy 21.
  
  **Step 4: Choose the best explanation**  
  **Choice C** correctly identifies the cause: as maternal age increases, there’s a higher likelihood of errors during **meiosis in egg production**, specifically nondisjunction. This is due to the fact that oocytes in females are arrested in meiosis I for decades before resuming division later in life. As time passes, the cellular machinery required for proper chromosome separation becomes less reliable, increasing the risk of nondisjunction and resulting in gametes with extra or missing chromosomes.

  Final Answer: **At older maternal ages, the incidence of errors in meiosis during egg production increases, which leads to an increase in nondisjunction.**
  `
},
    {
question: `<p>Saccharomyces cerevisiae is a diploid yeast species that can reproduce either sexually or asexually. An experiment was performed to induce mitotically divide cells in G<sub>2</sub> to undergo meiosis. Which of the following best describes the steps these cells will follow to form gametes?</p>`,
choices: [
"The first division will result in crossing-over between homologous chromosomes, and the second division will reduce the original number of chromosomes by half in the daughter cells",
"The first division will reduce the number of chromosomes by half for each daughter cell, and the second division will result in each daughter cell havine one-fourth of the original number of chromosomes",
"The first division will move single chromotids to each daughter cell, and the second division will double the number of chromosomes in each daughter cell",
"The first division will reduce the unumber of chromosomes by half for each daughter cell, and the second divison will move single chromosomes to each daughter cell"
],
correctAnswer: 3, 
  hint: "Remember that meiosis includes two divisions: the first reduces chromosome number, and the second separates sister chromatids.",
  explanation: `**Step 1: Understand what stage the cells are in**  
  The cells in the experiment are diploid yeast cells in the **G₂ phase** of the cell cycle. This means DNA has already replicated, so each chromosome consists of two sister chromatids. These cells are about to undergo **meiosis**, which produces gametes.

  **Step 2: Review the steps of meiosis**  
  Meiosis has two major divisions:  
  - **Meiosis I**: Homologous chromosomes (each made of two chromatids) pair up, undergo crossing over, and then are pulled apart. This halves the **chromosome number** in each daughter cell.  
  - **Meiosis II**: Sister chromatids are separated, resulting in **haploid** cells with **one copy of each chromosome**.

  **Step 3: Evaluate the answer choices**  
  - **Choice A** is misleading: while crossing-over occurs in prophase I, it is not the result of the **division**. Also, it’s the first division that reduces chromosome number.
  - **Choice B** is biologically incorrect. Meiosis only reduces chromosome number by **half**, not one-fourth. So this answer misrepresents meiosis.
  - **Choice C** is wrong because single chromatids do not move in the first division. That happens in **meiosis II**. Also, meiosis never **doubles** chromosome number.
  - **Choice D** is accurate. During **meiosis I**, the homologous chromosome pairs are separated, reducing the chromosome number by half. Then in **meiosis II**, the sister chromatids are pulled apart (what the choice calls "moving single chromosomes") to opposite poles.

  **Final Answer:** "The first division will reduce the number of chromosomes by half for each daughter cell, and the second division will move single chromosomes to each daughter cell."`
},
{
  question: `<p>A plant species exhibits epistasis between two genes, A and B. In this species, the presence of a dominant allele at either gene locus is required for pigment production, but if both are homozygous recessive (aa or bb), no pigment is produced. A cross is performed between AaBb × AaBb. What proportion of the offspring is expected to be pigmentless?</p>`,
  choices: [
    "1/4",
    "3/16",
    "7/16",
    "9/16"
  ],
  correctAnswer: 1,
  hint: "Construct a dihybrid Punnett square and consider which combinations result in the absence of pigment.",
  explanation: `Step 1: Since pigment requires at least one dominant allele at both loci, only offspring with both 'aa' or 'bb' (or both) will be pigmentless.

Step 2: Set up a 4×4 Punnett square for AaBb × AaBb.

Step 3: Count combinations where pigment isn't produced:
- aaB_ = 3/16
- A_bb = 3/16
- aabb = 1/16

Total = 3 + 3 + 1 = 7/16 pigmentless.

Answer: 7/16.`
},
{
  question: `<p>A researcher is analyzing the results of a monohybrid cross involving a plant species where red flower color (R) is dominant over white (r). A red-flowered plant is testcrossed with a white-flowered plant. Among 100 offspring, 52 have red flowers and 48 have white. What should the researcher conclude at the 0.05 significance level?</p>`,
  choices: [
    "The observed deviation from the expected 1:1 ratio is significant; the red parent is likely homozygous",
    "The observed deviation is not statistically significant; the red parent is likely heterozygous",
    "The observed deviation is significant; the red parent is likely heterozygous",
    "The expected ratio should have been 3:1, so the red parent must be homozygous"
  ],
  correctAnswer: 1,
  hint: "Run a chi-square test for 1:1 expected ratio. What is the critical value at df = 1?",
  explanation: `Step 1: Expected ratio in a testcross is 1:1 → 50 red, 50 white

Step 2: Use chi-square:
\\[
\\chi^2 = \\sum \\frac{(O - E)^2}{E}
= \\frac{(52 - 50)^2}{50} + \\frac{(48 - 50)^2}{50}
= \\frac{4}{50} + \\frac{4}{50} = \\frac{8}{50} = 0.16
\\]

Step 3: Degrees of freedom = 1  
Critical value at \\( p = 0.05 \\), df = 1 is 3.84

Step 4: 0.16 &lt; 3.84 → **Not significant** → **Cannot reject** null hypothesis of 1:1 ratio

Conclusion: Red parent is likely **heterozygous**. `
},
{
  question: `<p>A scientist crosses two pea plants. One has the genotype YyRr (heterozygous for both seed color and seed shape), and the other has the genotype yyRr (homozygous recessive for seed color, heterozygous for seed shape). Yellow seed color (Y) is dominant over green (y), and round seed shape (R) is dominant over wrinkled (r). What proportion of the offspring are expected to be yellow and wrinkled?</p>`,
  choices: [
    "1/8",
    "3/16",
    "3/8",
    "1/4"
  ],
  correctAnswer: 0,
  hint: "Use a Punnett square for each trait. Multiply the probabilities for yellow (Yy or YY) and wrinkled (rr).",
  explanation: `Step 1: Cross for seed color: Yy × yy  
Possible offspring:  
- Yy → 50% → yellow  
- yy → 50% → green

So: **50% yellow**

Step 2: Cross for seed shape: Rr × Rr  
Offspring probabilities:  
- RR → 1/4 → round  
- Rr → 1/2 → round  
- rr → 1/4 → wrinkled

So: **25% wrinkled**

Step 3: Multiply probabilities:  
Yellow (50%) × Wrinkled (25%) = **1/2 × 1/4 = 1/8**

Final Answer: **1/8**`
},
{
  question: `<p>In maize plants, kernel texture is controlled by a single gene with two alleles. The dominant allele (S) results in smooth kernels, while the recessive allele (s) results in wrinkled kernels. A researcher crosses two heterozygous maize plants (Ss × Ss) and expects a 3:1 phenotypic ratio of smooth to wrinkled kernels. However, in a population of 800 kernels, the researcher observes 620 smooth kernels and 180 wrinkled kernels. Which of the following is the most appropriate conclusion based on a chi-square test at a significance level of \( p = 0.05 \)?</p>`,
  choices: [
    "The null hypothesis is rejected because the chi-square value exceeds the critical value",
    "The null hypothesis is not rejected because the chi-square value is less than the critical value",
    "The observed data perfectly match the expected 3:1 ratio, so no statistical test is needed",
    "The null hypothesis is not rejected because the observed ratio is exactly 3:1"
  ],
  correctAnswer: 1,
  hint: "Use the chi-square formula: \( \chi^2 = \sum \\frac{(O - E)^2}{E} \). Calculate expected values based on 3:1.",
  explanation: `**Step 1: Set the null hypothesis**  
  The null hypothesis states that the observed ratio will follow the Mendelian 3:1 pattern.

  **Step 2: Calculate expected values for 800 kernels**  
  - Smooth (S_): 75% of 800 = 600  
  - Wrinkled (ss): 25% of 800 = 200

  **Step 3: Apply the chi-square formula**  
  \\[
  \chi^2 = \\frac{(620 - 600)^2}{600} + \\frac{(180 - 200)^2}{200} = \\frac{400}{600} + \\frac{400}{200} = 0.67 + 2 = 2.67
  \\]

  **Step 4: Use 1 degree of freedom (2 phenotypes – 1)**  
  - Critical value at \( p = 0.05 \), df = 1 → **3.84**

  **Step 5: Compare**  
  2.67 < 3.84 → fail to reject the null hypothesis.

Final Answer: "The null hypothesis is not rejected because the chi-square value is less than the critical value."`
},
{
  question: `<p>In Drosophila melanogaster, eye color is a sex-linked trait carried on the X chromosome. Red eyes (R) are dominant over white eyes (r). A researcher crosses a white-eyed female (XʳXʳ) with a red-eyed male (XᴿY). Which of the following best describes the expected phenotypes and their ratios in the offspring?</p>`,
  choices: [
    "All females will have red eyes; all males will have white eyes",
    "All offspring will have red eyes",
    "50% of both males and females will have red eyes; 50% will have white eyes",
    "All females will have white eyes; all males will have red eyes"
  ],
  correctAnswer: 0,
  hint: "Remember that males only inherit their X chromosome from their mother.",
  explanation: `**Step 1: Set up the cross**  
  Female: XʳXʳ  
  Male: XᴿY

  **Step 2: Determine gametes**  
  - Female: Xʳ only  
  - Male: Xᴿ and Y

  **Step 3: Perform Punnett square**  
  - Female offspring: XʳXᴿ → red eyes (carrier)  
  - Male offspring: XʳY → white eyes

  **Step 4: Interpret results**  
  - All females: red eyes (heterozygous)  
  - All males: white eyes

  Final Answer: "All females will have red eyes; all males will have white eyes."`
},
{
  question: `<p>A plant geneticist is studying two unlinked genes in snapdragons: one controlling flower color (P = purple, p = white) and one controlling leaf shape (L = lobed, l = smooth). The geneticist performs a dihybrid cross of two plants with genotype PpLl. If the two traits assort independently, what is the expected probability that an offspring will have purple flowers and smooth leaves?</p>`,
  choices: [
    "3/16",
    "9/16",
    "1/16",
    "6/16"
  ],
  correctAnswer: 0,
  hint: "Use the product rule: find probability for each trait and multiply.",
  explanation: `**Step 1: Determine individual trait probabilities**  
  - Pp × Pp →  
    - PP (1/4), Pp (1/2), pp (1/4) → **3/4 purple**
  - Ll × Ll →  
    - LL (1/4), Ll (1/2), ll (1/4) → **1/4 smooth**

  **Step 2: Use product rule**  
  Probability(purple AND smooth) = 3/4 × 1/4 = **3/16**

Final Answer: "3/16"`
},
{
  question: `<p>A population of beetles exhibits variable shell color determined by a single gene with two codominant alleles: Bᴮ for black shells and Bᵂ for white shells. Heterozygotes (BᴮBᵂ) display a spotted shell pattern. Two spotted beetles are crossed. Which of the following is the expected genotypic and phenotypic distribution in their offspring?</p>`,
  choices: [
    "1 black : 2 spotted : 1 white — genotypic and phenotypic ratio",
    "3 black : 1 white — phenotypic only",
    "2 black : 2 white — genotypic only",
    "1 black : 1 spotted : 2 white — phenotypic only"
  ],
  correctAnswer: 0,
  hint: "In codominance, both alleles are fully expressed in heterozygotes.",
  explanation: `**Step 1: Understand codominance**  
  In codominance, heterozygotes express both traits (spotted).

  **Step 2: Cross BᴮBᵂ × BᴮBᵂ**  
  - BᴮBᴮ → black  
  - BᴮBᵂ → spotted  
  - BᵂBᵂ → white

  **Step 3: Ratio**  
  - 1 black : 2 spotted : 1 white

  Final Answer: "1 black : 2 spotted : 1 white — genotypic and phenotypic ratio"`
},
{
  question: `<p>A researcher is studying a human autosomal gene with two alleles, A and a. The dominant allele (A) causes a metabolic disorder, while the recessive allele (a) does not. A man with the disorder (heterozygous) and a woman without the disorder (homozygous recessive) have four children. The researcher notes that only one of the children has the disorder. Which of the following is the most accurate interpretation of this result?</p>`,
  choices: [
    "The parents are both carriers, so only 25% of the children were expected to have the disorder",
    "The observed ratio of affected to unaffected children does not match the expected ratio, so the mode of inheritance is not Mendelian",
    "The result is consistent with expected Mendelian inheritance and does not warrant rejecting the null hypothesis",
    "Because the disorder is dominant, all the children should have the disorder"
  ],
  correctAnswer: 2,
  hint: "Compare observed outcomes with probabilistic expectations, not certainties.",
  explanation: `**Step 1: Identify parent genotypes**  
  - Man: Aa (heterozygous, has disorder)  
  - Woman: aa (homozygous recessive, no disorder)
<br><br>

  **Step 2: Use a Punnett square**  
  - Possible offspring: Aa and aa → 1:1 ratio (50% chance of disorder)
<br><br>

  **Step 3: Match observed data**  
  - 1 out of 4 children has disorder → 25%  
  - Though this is lower than expected, small sample sizes naturally vary.
<br><br>

  **Step 4: Conclusion**  
  - This variation is **normal** under Mendelian expectations; a chi-square test would not reject the null hypothesis of Mendelian segregation.

  Final Answer: "The result is consistent with expected Mendelian inheritance and does not warrant rejecting the null hypothesis"`
},
{
  question: `<p>A group of researchers studies the inheritance pattern of coat color in a population of mice. They observe that when two heterozygous individuals are crossed, the resulting offspring have a phenotypic ratio of 1:2:1 — with one phenotype being lethal when homozygous. Which of the following best explains the molecular mechanism responsible for this pattern?</p>`,
  choices: [
    "Codominance between two alleles results in three phenotypes, one of which leads to lethality when homozygous",
    "One allele is dominant and the other recessive, and environmental factors determine whether the dominant trait is expressed",
    "The heterozygous genotype activates a repressor protein that prevents gene expression in homozygous individuals",
    "Mendel’s law of segregation does not apply to the gene controlling coat color in this population"
  ],
  correctAnswer: 0,
  hint: "A 1:2:1 phenotypic ratio involving a lethal condition usually points to incomplete dominance or codominance.",
  explanation: `**Step 1: Recognize the 1:2:1 ratio**  
  This is the classic result of a monohybrid cross where alleles exhibit incomplete dominance or codominance. It's not the 3:1 ratio expected with simple dominance.

  **Step 2: Link to lethality**  
  When a homozygous condition is lethal (e.g., YY causes death), you see only 1 (non-lethal homozygote):2 (heterozygote) phenotypes in live offspring. That’s common in coat color genes, like yellow coat color in mice.

  **Step 3: Analyze answer choices**  
  - Choice A is correct: Codominance or incomplete dominance can cause a visible 1:2:1 ratio with lethality in one genotype.
  - Choice B incorrectly involves environmental factors without evidence.
  - Choice C is speculative and not curriculum-aligned.
  - Choice D is incorrect because the law of segregation always applies.

  **Correct answer: Codominance between two alleles results in three phenotypes, one of which leads to lethality when homozygous.**`
},
{
  question: `<p>A researcher examines gene expression in plants that exhibit variegated leaf coloration (green and white patches). All offspring from a cross between a variegated female plant and a normal green male plant show variegated patterns, but the reverse cross produces only green offspring. Which of the following best explains this pattern of inheritance?</p>`,
  choices: [
    "The gene for leaf color is located on the X chromosome and follows a dominant-recessive pattern",
    "The variegation is caused by a mutation in a nuclear gene that is only expressed in females",
    "Leaf coloration is determined by a maternal effect gene that influences zygotic development",
    "The gene for leaf coloration is located in the chloroplast genome and is inherited maternally"
  ],
  correctAnswer: 3,
  hint: "Think about which organelle might contain pigment-related genes and whether it's passed down through the egg or sperm.",
  explanation: `**Step 1: Observe maternal inheritance**  
  When the trait only appears in offspring of the female, it’s strong evidence for maternal inheritance. This rules out nuclear and X-linked patterns.

  **Step 2: Chloroplasts contain genes**  
  The chloroplast genome includes genes for photosynthesis and pigment production. In plants, chloroplasts are inherited maternally through the cytoplasm of the egg.

  **Step 3: Analyze the choices**  
  - Choice D is correct: It identifies the maternal inheritance of chloroplast DNA.
  - Choice A incorrectly suggests X-linkage.
  - Choice B implies a nuclear mutation, which wouldn't produce the maternal-only effect.
  - Choice C confuses maternal effect with organelle inheritance.

  **Correct answer: The gene for leaf coloration is located in the chloroplast genome and is inherited maternally.**`
},
{
  question: `<p>A researcher observes that a cross between two pink snapdragons results in red, pink, and white-flowered offspring in a 1:2:1 ratio. Which of the following inheritance patterns most accurately explains the observed results?</p>`,
  choices: [
    "Codominance, where both alleles contribute equally to the phenotype",
    "Complete dominance, where one allele completely masks the other",
    "Incomplete dominance, where the heterozygote shows a blended phenotype",
    "Epistasis, where one gene masks the expression of another unrelated gene"
  ],
  correctAnswer: 2,
  hint: "Focus on the fact that the heterozygote has an intermediate phenotype.",
  explanation: `**Step 1: Recognize the 1:2:1 pattern**  
  That pattern indicates a monohybrid cross with alleles that are not simply dominant/recessive.

  **Step 2: Understand phenotype blending**  
  - Red (RR)
  - White (rr)
  - Pink (Rr) → intermediate expression
  This is **incomplete dominance**: the heterozygote (Rr) shows a blended trait.

  **Step 3: Rule out other types**  
  - Codominance would show both red and white, not pink.
  - Epistasis involves two genes, not one.
  - Complete dominance wouldn’t produce an intermediate phenotype.

  **Correct answer: Incomplete dominance, where the heterozygote shows a blended phenotype.**`
},
{
    question: `<p>In a species of flowering plant, flower color is influenced by a single gene with codominant alleles. Individuals with genotype CRCR have red flowers, individuals with CWCW have white flowers, and individuals with CRCW have pink flowers. A population of these plants was observed to contain only red and pink-flowered individuals. Which of the following best explains the observed absence of white-flowered plants in this population?</p>`,
    choices: [
      "The CW allele is lethal when homozygous",
      "The red allele is dominant over the white allele",
      "There has not been sufficient time for the CW allele to evolve",
      "The CW allele is not present in the population"
    ],
    correctAnswer: 3,
    hint: "Codominance means both alleles are equally expressed in heterozygotes, so absence of homozygotes must reflect allele frequency.",
    explanation: `Step 1: Understand the inheritance pattern.\n\nCodominant alleles like CR and CW result in heterozygotes with a distinct phenotype (pink).\n\n\nStep 2: Analyze the phenotypes observed.\n\nThe population contains red (CRCR) and pink (CRCW) plants, but no white (CWCW) plants.\n\n\nStep 3: Infer the genotypes involved.\n\nIf only CR and CRCW are seen, then the CW allele must be rare or absent.\n\n\nStep 4: Rule out other explanations.\n\nThe CW allele being lethal would remove pink plants too. Codominance is not the same as dominance. Evolution of the allele isn't relevant if it already exists.\n\n\n✅ Correct answer: The CW allele is not present in the population.`
  },

  {
    question: `<p>Researchers are studying a gene that controls fur length in a species of rabbit. The gene is located on an autosome and exhibits complete dominance, where the dominant allele (L) produces long fur and the recessive allele (l) produces short fur. Two rabbits with long fur are crossed, and the resulting offspring include both long-fur and short-fur individuals. Which of the following best explains this outcome?</p>`,
    choices: [
      "The parents are both heterozygous for the fur length gene",
      "There is incomplete dominance between the long and short alleles",
      "The gene is sex-linked, so fur length depends on the sex of the offspring",
      "One parent is homozygous recessive, and the other is heterozygous"
    ],
    correctAnswer: 0,
    hint: "If a recessive trait appears in the offspring, it must have been inherited from both parents.",
    explanation: `Step 1: Identify the genotypes.\n\nSince both parents have long fur but produce short-fur offspring, they cannot both be LL.\n\n\nStep 2: Use Punnett square logic.\n\nCrossing two heterozygotes (Ll × Ll) yields a 3:1 ratio: 75% long fur (LL or Ll), 25% short fur (ll).\n\n\nStep 3: Rule out distractors.\n\nIncomplete dominance would result in intermediate fur length. Sex-linked inheritance is not relevant here since the gene is autosomal.\n\n\n✅ Correct answer: The parents are both heterozygous for the fur length gene.`
  },

  {
    question: `<p>In a certain bird species, two alleles determine feather pattern: B for barred feathers and b for plain feathers. A researcher observes a population in which 50% of the birds are heterozygous and show barred feathers, 25% are homozygous dominant with barred feathers, and 25% are homozygous recessive with plain feathers. What does this distribution suggest about the population?</p>`,
    choices: [
      "The population is not in Hardy-Weinberg equilibrium",
      "The population exhibits Mendelian inheritance with random mating",
      "The barred allele is codominant with the plain allele",
      "Environmental factors are favoring the recessive allele"
    ],
    correctAnswer: 1,
    hint: "Think about the expected genotypic and phenotypic ratios in a Mendelian monohybrid cross.",
    explanation: `Step 1: Analyze genotype frequencies.\n\nThe observed frequencies match a 1 BB : 2 Bb : 1 bb ratio.\n\n\nStep 2: Connect to Mendel’s laws.\n\nThis ratio is consistent with a monohybrid cross between two heterozygotes, and assumes random mating.\n\n\nStep 3: Rule out distractors.\n\nCodominance is not present—only one trait is visible per bird. There is no data on environment.\n\n\n✅ Correct answer: The population exhibits Mendelian inheritance with random mating.`
  },

  {
    question: `<p>A student crosses two tomato plants that are heterozygous for two genes: one for leaf texture (T = textured, t = smooth) and one for fruit color (R = red, r = yellow). The offspring include combinations of all four possible phenotypes, but the ratio is not exactly 9:3:3:1. Which of the following most likely explains the deviation from the expected ratio?</p>`,
    choices: [
      "The genes for leaf texture and fruit color are genetically linked",
      "The traits are controlled by a single gene with multiple alleles",
      "The traits are codominant and appear together",
      "There was a mutation in the fruit color gene in one of the parent plants"
    ],
    correctAnswer: 0,
    hint: "Think about what happens when two genes are located close together on the same chromosome.",
    explanation: `Step 1: Recognize the expected result.\n\nDihybrid crosses typically yield a 9:3:3:1 ratio with unlinked genes.\n\n\nStep 2: Identify the anomaly.\n\nDeviations from that ratio suggest that the two genes are not assorting independently.\n\n\nStep 3: Apply linkage logic.\n\nGenes that are located close together on the same chromosome tend to be inherited together, reducing recombination.\n\n\n✅ Correct answer: The genes for leaf texture and fruit color are genetically linked.`
  },

  {
    question: `<p>A population of lizards exhibits a variety of tail lengths, even though tail length is controlled by a single gene with two alleles. Researchers notice that individuals with extremely short or extremely long tails are rare and less likely to survive to adulthood. Which of the following best describes this pattern of selection?</p>`,
    choices: [
      "Directional selection",
      "Disruptive selection",
      "Stabilizing selection",
      "Sexual selection"
    ],
    correctAnswer: 2,
    hint: "Think about what kind of selection favors intermediate traits over extreme ones.",
    explanation: `Step 1: Identify the trait distribution.\n\nTail length varies continuously, and extremes are selected against.\n\n\nStep 2: Define stabilizing selection.\n\nStabilizing selection reduces variation by selecting against extreme phenotypes and favoring intermediate ones.\n\n\nStep 3: Rule out distractors.\n\nDirectional selection favors one extreme. Disruptive selection favors both extremes. Sexual selection deals with mating success.\n\n\n✅ Correct answer: Stabilizing selection.`
  },

  {
    question: `<p>Two traits in corn plants—kernel shape (S = smooth, s = wrinkled) and kernel color (Y = yellow, y = white)—are inherited independently. A farmer crosses two double heterozygotes (SsYy × SsYy) and observes the kernel phenotypes in the F<sub>1</sub> generation. Which of the following phenotypes would be expected to appear most frequently?</p>`,
    choices: [
      "Smooth and white",
      "Wrinkled and white",
      "Wrinkled and yellow",
      "Smooth and yellow"
    ],
    correctAnswer: 3,
    hint: "Use the product rule for independent traits to find the most common phenotype in a dihybrid cross.",
    explanation: `Step 1: Use a Punnett square for each trait.\n\nSs × Ss → 3 smooth : 1 wrinkled\n\nYy × Yy → 3 yellow : 1 white\n\n\nStep 2: Combine probabilities.\n\nSmooth and yellow = 3/4 × 3/4 = 9/16\n\n\nStep 3: Compare to other phenotype combinations.\n\nEach other phenotype appears with lower probability.\n\n\n✅ Correct answer: Smooth and yellow.`
  },

  {
    question: `<p>In rabbits, the allele for brown fur (B) is dominant to white fur (b). A brown-furred rabbit is crossed with a white-furred rabbit, and all of the offspring are brown. What can most reasonably be concluded about the genotype of the brown-furred parent?</p>`,
    choices: [
      "The brown parent is heterozygous",
      "The brown parent is homozygous",
      "The white fur allele mutated into a brown allele",
      "The cross was invalid because brown is sex-linked"
    ],
    correctAnswer: 1,
    hint: "Consider what offspring would look like if the brown parent were heterozygous.",
    explanation: `Step 1: Set up possible genotypes.\n\nWhite fur = bb, so the white parent is homozygous recessive.\n\n\nStep 2: Test heterozygous brown (Bb) × bb.\n\nExpected: 50% Bb (brown), 50% bb (white).\n\n\nStep 3: Compare to result.\n\nAll offspring are brown, so the brown parent must be homozygous (BB).\n\n\n✅ Correct answer: The brown parent is homozygous.`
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