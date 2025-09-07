const questions = [
  {
    question: `<p>Pure water autoionizes as shown in the equation below:<br>\\( \\text{H}_2\\text{O}(l) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{OH}^-(aq) \\quad K_w = 7.0 \\times 10^{-14} \\text{ at } 55^\\circ\\text{C} \\)<br>Based on this information, which of the following is correct?</p>`,
    choices: [
      "The autoionization equilibrium for pure water favors the formation of reactants at 55°C compared to 25°C.",
      "The autoionization equilibrium for pure water produces the same amount of \\( \\text{OH}^- \\) ions at 55°C and 25°C.",
      "At 55°C, pH = \\( -\\log(\\sqrt{K_w}) \\) for pure water.",
      "At 55°C, pH = \\( -\\log(K_w) \\) for pure water."
    ],
    correctAnswer: 2,
    hint: "Remember how pH relates to \\( [\\text{H}_3\\text{O}^+] \\) and how \\( K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] \\).",
    explanation: "The ion product constant for water \\( K_w \\) at 55°C is given as \\( 7.0 \\times 10^{-14} \\). Since \\( K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] \\) and pure water has equal concentrations of both ions, \\( [\\text{H}_3\\text{O}^+] = [\\text{OH}^-] = \\sqrt{K_w} \\). pH is defined as \\( -\\log[\\text{H}_3\\text{O}^+] \\), so pH = \\( -\\log(\\sqrt{K_w}) \\)."
  },
  {
    question: `<p>\\( K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 1.0 \\times 10^{-14} \\text{ at } 25^\\circ\\text{C} \\)<br>Based on the information above, which of the following is true for a sample of pure water at 25°C?</p>`,
    choices: [
      "\\( [\\text{H}_3\\text{O}^+] = 7.0 \\ M \\)",
      "\\( [\\text{OH}^-] = 1.0 \\times 10^{-14} \\ M \\)",
      "pH = \\( 10^{-7} \\)",
      "pOH = 7.00"
    ],
    correctAnswer: 3,
    hint: "What is the pOH of a neutral solution at 25°C?",
    explanation: "In pure water at 25°C, \\( [\\text{H}_3\\text{O}^+] = [\\text{OH}^-] = 1.0 \\times 10^{-7} \\ M \\). Therefore, \\( \\text{pOH} = -\\log(1.0 \\times 10^{-7}) = 7.00 \\)."
  },
  {
    question: `<p>\\( 2\\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{OH}^-(aq) \\quad \\Delta H^\\circ = +56 \\text{ kJ/mol}_{\\text{rxn}} \\)<br>The endothermic autoionization of pure water is represented by the equation above. The pH of pure water is measured to be 7.00 at 25.0°C and 6.02 at 100.0°C. Which of the following statements best explains these observations?</p>`,
    choices: [
      "At the higher temperature water dissociates less, \\( [\\text{H}_3\\text{O}^+] < [\\text{OH}^-] \\), and the water becomes basic.",
      "At the higher temperature water dissociates less, \\( [\\text{H}_3\\text{O}^+] = [\\text{OH}^-] \\), and the water remains neutral.",
      "At the higher temperature water dissociates more, \\( [\\text{H}_3\\text{O}^+] > [\\text{OH}^-] \\), and the water becomes acidic.",
      "At the higher temperature water dissociates more, \\( [\\text{H}_3\\text{O}^+] = [\\text{OH}^-] \\), and the water remains neutral."
    ],
    correctAnswer: 3,
    hint: "Use Le Châtelier’s Principle. What happens to an endothermic equilibrium when temperature increases?",
    explanation: "The autoionization of water is endothermic, so increasing temperature drives the reaction toward products, increasing \\( [\\text{H}_3\\text{O}^+] \\) and \\( [\\text{OH}^-] \\). Even though pH decreases, \\( [\\text{H}_3\\text{O}^+] = [\\text{OH}^-] \\), so the solution is still neutral."
  },
  {
    question: `<p>Which of the following gives the best estimate for the pH of a \\( 5 \\times 10^{-4} \\ M \\ \\text{Sr(OH)}_2 (aq) \\) solution at 25°C?</p>`,
    choices: [
      "pH ≈ 3.0 because Sr(OH)₂ is a strong acid.",
      "pH ≈ 5.0 because Sr(OH)₂ is a weak acid.",
      "pH ≈ 9.0 because Sr(OH)₂ is a weak base.",
      "pH ≈ 11.0 because Sr(OH)₂ is a strong base."
    ],
    correctAnswer: 3,
    hint: "How many OH⁻ ions does one unit of Sr(OH)₂ release?",
    explanation: "Sr(OH)₂ is a strong base that dissociates completely in water to produce 2 moles of OH⁻ per mole. So, \\( [\\text{OH}^-] = 2 \\times 5 \\times 10^{-4} = 1.0 \\times 10^{-3} \\ M \\). pOH = \\( -\\log(1.0 \\times 10^{-3}) = 3 \\). Then, pH = 14 − 3 = 11."
  },
  {
    question: `<p>Which of the following gives the best estimate for the pH of a \\( 1 \\times 10^{-5} \\ M \\ \\text{HClO}_4(aq) \\) solution at 25°C?</p>`,
    choices: [
      "pH ≈ 1.0 because HClO₄ is a strong acid.",
      "pH ≈ 5.0 because HClO₄ is a strong acid.",
      "pH ≈ 7.0 because ClO₄⁻ is a strong base.",
      "pH ≈ 9.0 because ClO₄⁻ is a strong base."
    ],
    correctAnswer: 1,
    hint: "Strong acids fully dissociate — pH is directly linked to the molarity of H₃O⁺.",
    explanation: "HClO₄ is a strong acid, so it fully dissociates in solution. That means \\( [\\text{H}_3\\text{O}^+] = 1 \\times 10^{-5} \\ M \\), and therefore pH = \\( -\\log(1 \\times 10^{-5}) = 5 \\)."
  },
  {
    question: `<p>Which of the following is the correct mathematical relationship to use to calculate the pH of a \\( 0.10 \\ M \\) aqueous HBr solution?</p>`,
    choices: [
      "pH = \\( [\\text{H}_3\\text{O}^+] = 0.10 \\)",
      "pH = \\( -\\log(1.0 \\times 10^{-1}) \\)",
      "pH = 7.00 − (0.10)",
      "pH = \\( \\log(1.0 \\times 10^{-1}) \\)"
    ],
    correctAnswer: 1,
    hint: "Start with \\( [\\text{H}_3\\text{O}^+] = 0.10 \\), and recall the definition of pH.",
    explanation: "HBr is a strong acid and fully dissociates. Therefore, \\( [\\text{H}_3\\text{O}^+] = 0.10 \\). The pH is then calculated using \\( \\text{pH} = -\\log(0.10) = 1.00 \\)."
  },
   {
    question: `<p>The equilibrium for the acid ionization of HCOOH is represented by the equation below and the table gives the percent ionization for HCOOH at different initial concentrations of the weak acid at 25°C.</p>
<p>\\( \\text{HCOOH}(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{HCOO}^-(aq) \\quad K_a = 1.8 \\times 10^{-4} \\)<img src="https://i.ibb.co/yBNyjkNG/Screen-Shot-2025-07-01-at-4-34-03-PM.png" width="300"></p>
<p>Based on the information, which of the following is true for a 0.125 M aqueous solution of HCOOH?</p>`,
    choices: [
      "It has a larger percent ionization, a lower [H₃O⁺]ₑq, and a lower pH than a 0.150 M HCOOH solution does.",
      "It has a larger percent ionization, a lower [H₃O⁺]ₑq, and a higher pOH than a 0.150 M HCOOH solution does.",
      "It has a lower percent ionization, a larger [H₃O⁺]ₑq, and a higher pOH than a 0.100 M HCOOH solution does.",
      "It has a lower percent ionization, a larger [H₃O⁺]ₑq, and a higher pH than a 0.100 M HCOOH solution does."
    ],
    correctAnswer: 2,
    hint: "As the initial concentration of a weak acid increases, the percent ionization decreases but total [H₃O⁺] increases.",
    explanation: `<p>We are told that at lower initial concentrations, HCOOH ionizes more (higher percent ionization), but the absolute concentration of H₃O⁺ is still lower.</p>
<p>From the table:</p>
<ul>
  <li>At 0.050 M: percent ionization = 5.8%, [H₃O⁺] = 2.9 × 10⁻³</li>
  <li>At 0.100 M: percent ionization = 4.2%, [H₃O⁺] = 4.2 × 10⁻³</li>
  <li>At 0.150 M: percent ionization = 3.4%, [H₃O⁺] = 5.1 × 10⁻³</li>
</ul>
<p>So as the initial concentration increases, percent ionization goes down, but [H₃O⁺] increases.</p>
<p>Now compare a 0.125 M solution to a 0.100 M one:</p>
<ul>
  <li>0.125 M is more concentrated than 0.100 M, so percent ionization will be slightly less than 4.2%.</li>
  <li>However, because it starts more concentrated, the absolute [H₃O⁺] will be greater than 4.2 × 10⁻³.</li>
  <li>This means [H₃O⁺] is higher → pH is lower → pOH is higher.</li>
</ul>
<p>Thus, the solution has a lower percent ionization, a larger [H₃O⁺]ₑq, and a higher pOH than the 0.100 M solution.</p>
<p><strong>Correct answer: C</strong></p>`
  },
  {
    question: `<p>A buffer solution is formed by mixing equal volumes of 0.12 <em>M</em> NH₃(aq) and 0.10 <em>M</em> HCl(aq), which reduces the concentration of both solutions by one half. Based on the pKₐ data given in the table, which of the following gives the pH of the buffer solution?</p>
<img src="https://i.ibb.co/XZJpd33s/Screen-Shot-2025-07-01-at-4-34-29-PM.png" width="300">`,
    choices: [
      "pH = −log(0.050) = 1.30",
      "pH = 9.25 + log(0.010 / 0.050) = 8.55",
      "pH = 9.25 + log(0.060 / 0.050) = 9.32",
      "pH = 14.00 − (−log(0.010)) = 12.00"
    ],
    correctAnswer: 1,
    hint: "Use the Henderson-Hasselbalch equation. Remember that equal volumes will halve concentrations.",
    explanation: `<p>This is a buffer system involving a weak base (NH₃) and a strong acid (HCl), which generates its conjugate acid NH₄⁺.</p>
<p>Initially: [NH₃] = 0.12 M, [HCl] = 0.10 M</p>
<p>Mixing equal volumes halves the concentrations:</p>
<ul>
  <li>[NH₃] becomes 0.060 M</li>
  <li>[HCl] becomes 0.050 M</li>
</ul>
<p>HCl neutralizes 0.050 M of NH₃ to form NH₄⁺, so:</p>
<ul>
  <li>NH₄⁺ formed = 0.050 M</li>
  <li>Remaining NH₃ = 0.060 − 0.050 = 0.010 M</li>
</ul>
<p>Now use the Henderson-Hasselbalch equation:</p>
<p>\\[ \\text{pH} = \\text{p}K_a + \\log\\left(\\frac{[\\text{base}]}{[\\text{acid}]}\\right) = 9.25 + \\log\\left(\\frac{0.010}{0.050}\\right) = 9.25 + \\log(0.2) \\]</p>
<p>\\[ \\log(0.2) = -0.699 \\Rightarrow \\text{pH} = 9.25 - 0.699 = 8.55 \\]</p>
<p><strong>Correct answer: B</strong></p>`
  },
  {
    question: `<p>The pH versus volume data for the titration of 0.10 <em>M</em> HNO₂(aq) with 0.10 <em>M</em> KOH(aq) is plotted on the graph above. Based on the data, which of the following species is present in the greatest concentration after 6.0 mL of KOH(aq) has been added to the solution of HNO₂(aq)?</p><img src="https://i.ibb.co/Lz3Xx0m7/Screen-Shot-2025-07-01-at-4-34-51-PM.png" width="300">`,
    choices: [
      "H⁺(aq)",
      "HNO₂(aq)",
      "NO₂⁻(aq)",
      "OH⁻(aq)"
    ],
    correctAnswer: 2,
    hint: "Look at the region of the graph around 6.0 mL — are we before, at, or after the equivalence point?",
    explanation: `<p>This is a weak acid–strong base titration. At the equivalence point, all of the weak acid (HNO₂) has reacted with the strong base (KOH) to form its conjugate base (NO₂⁻).</p>
<p>Since 6.0 mL is <strong>before the equivalence point</strong> (which appears around 10 mL), the solution is in the buffer region.</p>
<p>In the buffer region, both the weak acid (HNO₂) and its conjugate base (NO₂⁻) are present, but after 6.0 mL of KOH has been added, more of the weak acid has already been neutralized to form NO₂⁻.</p>
<p>Thus, the concentration of NO₂⁻ is <strong>greater than that of HNO₂</strong>.</p>
<p>Also, the pH is still below 7, so OH⁻ is not dominant, and H⁺ is not in high concentration.</p>
<p><strong>Correct answer: C</strong></p>`
  },
  {
    question: `<p>A 0.20 <em>M</em> solution of the weak acid potassium hydrogen phthalate (KHP) is titrated with 0.10 <em>M</em> NaOH(aq). Based on the titration curve shown in the graph above, the pKₐ of KHP is closest to which of the following?</p><img src="https://i.ibb.co/1tTqbdBV/Screen-Shot-2025-07-01-at-4-35-10-PM.png" width="300">`,
    choices: [
      "3.6",
      "5.4",
      "8.8",
      "11.8"
    ],
    correctAnswer: 1,
    hint: "The pKₐ equals the pH at the half-equivalence point in a weak acid–strong base titration.",
    explanation: `<p>To find the pKₐ of a weak acid using a titration curve, look at the <strong>half-equivalence point</strong>, where exactly half of the acid has been neutralized.</p>
<p>At the half-equivalence point: [HA] = [A⁻], so:</p>
<p>\\[ \\text{pH} = \\text{p}K_a \\]</p>
<p>From the graph, the equivalence point occurs at around 11.5 mL of NaOH added. Half of that is:</p>
<p>\\[ 11.5 \\div 2 = 5.75 \\, \\text{mL} \\]</p>
<p>At 5.75 mL, trace the curve to the y-axis. The pH is around 5.4.</p>
<p>Therefore, the pKₐ of KHP is approximately 5.4.</p>
<p><strong>Correct answer: B</strong></p>`
  },
{
    question: `<p>\\( \\text{NH}_3 (aq) + \\text{H}_2\\text{O} (l) \\rightleftharpoons \\text{NH}_4^+ (aq) + \\text{OH}^- (aq) \\quad K_b = 1.8 \\times 10^{-5} \\text{ at } 25^\\circ \\text{C} \\)</p>
<p>The reaction between NH₃ and water is represented above. A solution that is initially 0.200 M in NH₃ has a pH of 11.28. Which of the following correctly predicts the pH of a solution for which \\( [\\text{NH}_3]_\\text{initial} = 0.100 \\, M \\), and why?</p>`,
    choices: [
      "The pH will be lower than 11.28 because decreasing the initial concentration of NH₃ increases the equilibrium concentration of the conjugate acid NH₄⁺.",
      "The pH will be lower than 11.28 because the equilibrium concentration of OH⁻ ions decreases when the initial concentration of the base decreases.",
      "The pH will be higher than 11.28 because decreasing the initial concentration of NH₃ decreases the equilibrium concentration of the conjugate acid NH₄⁺.",
      "The pH will be higher than 11.28 because the equilibrium concentration of OH⁻ ions increases when the initial concentration of the base decreases."
    ],
    correctAnswer: 1,
    hint: "Think about how changes in initial concentration affect percent ionization and OH⁻ production in weak bases.",
    explanation: `When the concentration of a weak base such as NH₃ is decreased, the percent ionization increases, but the **total amount** of OH⁻ formed is still smaller because there's less reactant available. This means:

- Less NH₃ to ionize → less OH⁻ produced in total,
- Which results in a **lower** pOH,
- And therefore a **lower pH** (since pH = 14 - pOH for basic solutions).

Answer choice B is correct because it directly states that the OH⁻ concentration decreases, which causes the pH to decrease. Students sometimes mistakenly believe that decreasing the concentration always increases ionization enough to increase OH⁻, but while **percent** ionization increases, the **actual concentration** of OH⁻ is lower.`
  },
  {
    question: `<p>\\( \\text{HClO} (aq) + \\text{H}_2\\text{O} (l) \\rightleftharpoons \\text{H}_3\\text{O}^+ (aq) + \\text{ClO}^- (aq) \\quad K_a = 3.98 \\times 10^{-8} \\text{ at } 25^\\circ \\text{C} \\)</p>
<p>The acid ionization equilibrium for HClO at 25°C is shown above. A 0.100 M aqueous solution of this acid has a pH of about 4.2. If a solution with an initial concentration of HClO of 0.200 M is allowed to reach equilibrium at the same temperature, which of the following correctly predicts its pH, and why?</p>`,
    choices: [
      "The pH will be higher than 4.2 because increasing the concentration of the weak acid decreases the percent ionization.",
      "The pH will be higher than 4.2 because, for weak acid solutions, the pH is directly proportional to the initial concentration of the weak acid.",
      "The pH will be lower than 4.2 because increasing the concentration of the weak acid produces more H₃O⁺ to establish equilibrium.",
      "The pH will be lower than 4.2 because the Ka of the weak acid is inversely proportional to the initial concentration of the weak acid."
    ],
    correctAnswer: 2,
    hint: "For weak acids, increasing the initial concentration increases the amount of H₃O⁺ produced, even though percent ionization decreases.",
    explanation: `This is a classic question about how weak acid equilibrium responds to concentration changes.

When you increase the initial concentration of a weak acid (e.g., from 0.100 M to 0.200 M), the **percent ionization** decreases, but the **absolute amount** of H₃O⁺ produced increases. Why?

Let’s apply Le Châtelier’s Principle:
- Increasing the concentration of the reactant (HClO) shifts the equilibrium to the **right**, producing more H₃O⁺.
- Even though the percent ionization (amount ionized per mole of acid) is smaller, the total number of moles of H₃O⁺ produced increases.

Therefore, more H₃O⁺ leads to a **lower pH**. Choice C is the only one that correctly identifies this behavior.`
  },
  {
    question: `<p>The weak acid \\( \\text{CH}_3\\text{COOH} \\) has a \\( pK_a \\) of 4.76. A solution is prepared by mixing 500. mL of 0.150 M \\( \\text{CH}_3\\text{COOH} (aq) \\) and 0.0200 mol of \\( \\text{NaOH} (s) \\). Which of the following can be used to calculate the pH of the solution?</p>`,
    choices: [
      "\\( \\text{pH} = 4.76 + \\log\\left( \\frac{0.0200}{0.150} \\right) = 3.88 \\)",
      "\\( \\text{pH} = 4.76 + \\log\\left( \\frac{0.0200}{0.0750} \\right) = 4.19 \\)",
      "\\( \\text{pH} = 4.76 + \\log\\left( \\frac{0.0200}{0.0550} \\right) = 4.32 \\)",
      "\\( \\text{pH} = 4.76 + \\log\\left( \\frac{0.0950}{0.0750} \\right) = 4.86 \\)"
    ],
    correctAnswer: 2,
    hint: "Use the Henderson-Hasselbalch equation. Remember to convert everything to moles before using the ratio.",
    explanation: `We're using the **Henderson-Hasselbalch equation**:
\\[
\\text{pH} = pK_a + \\log\\left( \\frac{\\text{[A⁻]}}{\\text{[HA]}} \\right)
\\]

**Step 1: Calculate initial moles of CH₃COOH.**
\\[
0.150 \\, M \\times 0.500 \\, L = 0.0750 \\, \\text{mol}
\\]

**Step 2: Moles of NaOH added:**
\\[
0.0200 \\, \\text{mol NaOH (a strong base)}
\\]

NaOH reacts with CH₃COOH (weak acid) to produce CH₃COO⁻ (conjugate base).

**After reaction:**
- CH₃COOH remaining: 0.0750 mol − 0.0200 mol = 0.0550 mol
- CH₃COO⁻ formed: 0.0200 mol

Now use Henderson-Hasselbalch:
\\[
\\text{pH} = 4.76 + \\log\\left( \\frac{0.0200}{0.0550} \\right) = 4.32
\\]`
  },
  {
    question: `<p>Which of the following provides the correct mathematical expression to calculate the pH of a solution made by mixing 10.0 mL of 1.00 M HCl and 11.0 mL of 1.00 M NaOH at 25°C?</p>`,
    choices: [
      "\\( \\text{pH} = -\\log(0.0010) = 3.00 \\)",
      "\\( \\text{pH} = 14.00 + \\log(0.001) = 11.00 \\)",
      "\\( \\text{pH} = 14.00 + \\log\\left( \\frac{0.0010}{0.0210} \\right) = 12.68 \\)",
      "\\( \\text{pH} = 14.00 + \\log\\left( \\frac{0.0010}{0.0110} \\right) = 12.96 \\)"
    ],
    correctAnswer: 2,
    hint: "Find the limiting reagent and leftover OH⁻, then use pOH = -log[OH⁻] to calculate pH.",
    explanation: `**Step 1: Determine moles of acid and base added.**
- HCl: 10.0 mL × 1.00 M = 0.0100 mol
- NaOH: 11.0 mL × 1.00 M = 0.0110 mol

NaOH is in excess (0.0010 mol extra), so there will be leftover OH⁻ in solution.

**Step 2: Total volume = 21.0 mL = 0.0210 L**

[OH⁻] = leftover mol / total volume = 0.0010 mol / 0.0210 L ≈ 0.0476 M

Now calculate pOH:
\\[
\\text{pOH} = -\\log(0.0476) ≈ 1.32
\\]
Then pH = 14.00 − 1.32 = **12.68**

The correct expression:
\\[
\\text{pH} = 14.00 + \\log\\left( \\frac{0.0010}{0.0210} \\right) = 12.68
\\]`
  },
{
    question: `<p><img src="https://i.ibb.co/KpcQ5BsZ/Screen-Shot-2025-07-01-at-4-35-31-PM.png" width="300"><br>A 60. mL sample of \\( \\text{NaOH}_{(aq)} \\) was titrated with \\( 0.10\\ M\\ \\text{HCl}_{(aq)} \\). Based on the resulting titration curve shown above, what was the approximate concentration of \\( \\text{NaOH} \\) in the sample?</p>`,
    choices: [
      "0.033 M",
      "0.050 M",
      "0.10 M",
      "0.20 M"
    ],
    correctAnswer: 1,
    hint: "Use the volume at the equivalence point and apply the neutralization reaction: \\( \\text{M}_1V_1 = M_2V_2 \\).",
    explanation: `
<p><strong>Step 1:</strong> Identify the equivalence point from the titration graph.</p>
<p>The equivalence point is the point at which the amount of \\( \\text{HCl} \\) added has completely neutralized the \\( \\text{NaOH} \\). On the graph, this is the steepest point in the pH change, which occurs around 30.0 mL of \\( \\text{HCl} \\).</p>

<p><strong>Step 2:</strong> Write the balanced equation for the neutralization reaction.</p>
<p>\\( \\text{NaOH}_{(aq)} + \\text{HCl}_{(aq)} \\rightarrow \\text{NaCl}_{(aq)} + \\text{H}_2\\text{O}_{(l)} \\)</p>

<p><strong>Step 3:</strong> Use the titration formula \\( M_1V_1 = M_2V_2 \\).</p>
<p>Where:</p>
<ul>
<li>\\( M_1 = \\) concentration of NaOH (unknown)</li>
<li>\\( V_1 = \\) 60.0 mL = 0.060 L</li>
<li>\\( M_2 = \\) 0.10 M (concentration of HCl)</li>
<li>\\( V_2 = \\) 30.0 mL = 0.030 L (volume of HCl added at equivalence point)</li>
</ul>

<p><strong>Step 4:</strong> Solve for \\( M_1 \\):</p>
<p>\\( M_1 \\times 0.060 = 0.10 \\times 0.030 \\Rightarrow M_1 = \\frac{0.003}{0.060} = 0.050\\ M \\)</p>

<p><strong>Final Answer:</strong> \\( \\boxed{0.050\\ M} \\)</p>
`
  },
  {
    question: `<p><img src="https://i.ibb.co/zhpqLYSJ/Screen-Shot-2025-07-01-at-4-35-56-PM.png" width="300"><br>The equilibrium reactions for diprotic oxoacids with a general formula \\( \\text{H}_2\\text{XO}_4 \\) are represented by the equations above. The acid ionization constants for \\( \\text{H}_2\\text{SeO}_4 \\) and \\( \\text{H}_2\\text{TeO}_4 \\) are provided in the table. Which of the following best explains the difference in strength for these two acids?</p>`,
    choices: [
      "H₂SeO₄ is weaker because Se has a smaller positive formal charge than Te, resulting in a decrease in its ability to transfer an H⁺ to H₂O.",
      "H₂TeO₄ is weaker because Te has a smaller positive formal charge than Te, resulting in a decrease in its ability to transfer an H⁺ to H₂O.",
      "H₂SeO₄ is weaker because Se is more electronegative than Te, resulting in more stable conjugate bases HSeO₄⁻ and SeO₄²⁻ than those for H₂TeO₄.",
      "H₂TeO₄ is weaker because Te is less electronegative than Se, resulting in less stable conjugate bases HTeO₄⁻ and TeO₄²⁻ than those for H₂SeO₄."
    ],
    correctAnswer: 3,
    hint: "Think about how the central atom’s electronegativity affects conjugate base stability.",
    explanation: `
<p><strong>Step 1:</strong> Compare the acid dissociation constants (Ka values) for each oxoacid.</p>
<p>From the table:</p>
<ul>
  <li>\\( \\text{Ka}_1 \\) for H₂SeO₄ is much larger (>> 1) than \\( \\text{Ka}_1 = 2 \\times 10^{-8} \\) for H₂TeO₄.</li>
  <li>This means H₂SeO₄ is a much stronger acid than H₂TeO₄.</li>
</ul>

<p><strong>Step 2:</strong> Analyze the impact of the central atom (Se vs. Te).</p>
<p>Electronegativity plays a crucial role in acid strength. A more electronegative central atom (like Se compared to Te) stabilizes the negative charge on the conjugate base after proton loss.</p>

<p><strong>Step 3:</strong> Link electronegativity to conjugate base stability.</p>
<p>Since Se is more electronegative than Te, the conjugate bases HSeO₄⁻ and SeO₄²⁻ are more stabilized by Se than the analogous Te-based conjugates. This increases the tendency of H₂SeO₄ to donate protons, making it a stronger acid.</p>

<p><strong>Final Answer:</strong> \\( \\boxed{\\text{D}} \\): H₂TeO₄ is weaker because Te is less electronegative than Se, resulting in less stable conjugate bases.</p>
`
  },
  {
    question: `<p><img src="https://i.ibb.co/HfyTgPDL/Screen-Shot-2025-07-01-at-4-36-26-PM.png" width="300"><br>Lewis diagrams of the weak bases NH₃ and NF₃ are shown above. Based on these diagrams, which of the following predictions of their relative base strength is correct, and why?</p>`,
    choices: [
      "NF₃ is a stronger base than NH₃ because more than one resonance structure exists for its conjugate acid NF₃H⁺, making it more stable than NH₄⁺.",
      "NF₃ is a stronger base than NH₃ because of the greater electronegativity of F compared with H.",
      "NF₃ is a weaker base than NH₃ because of the greater electronegativity of F compared with H.",
      "NF₃ is a weaker base than NH₃ because more than one resonance structure exists for its conjugate acid NF₃H⁺, making it more stable than NH₄⁺."
    ],
    correctAnswer: 2,
    hint: "Electronegativity affects the availability of the lone pair on nitrogen.",
    explanation: `
<p><strong>Step 1:</strong> Understand what makes a molecule a good base.</p>
<p>A base is a species that donates a lone pair of electrons. In both NH₃ and NF₃, the nitrogen atom has a lone pair that can accept a proton.</p>

<p><strong>Step 2:</strong> Consider the electronegativity of attached atoms.</p>
<p>Fluorine is more electronegative than hydrogen. In NF₃, the strongly electronegative fluorines pull electron density away from the nitrogen, reducing the availability of its lone pair.</p>

<p><strong>Step 3:</strong> Compare with NH₃.</p>
<p>In NH₃, the hydrogens are less electronegative, so the nitrogen retains more electron density, making its lone pair more available for bonding to H⁺, making NH₃ a stronger base.</p>

<p><strong>Final Answer:</strong> \\( \\boxed{\\text{C}} \\): NF₃ is a weaker base than NH₃ because of the greater electronegativity of F compared with H.</p>
`
  },
{
    question: `<p><img src="https://i.ibb.co/KpcQ5BsZ/Screen-Shot-2025-07-01-at-4-35-31-PM.png" width="300"><br>A 60. mL sample of \\( \\text{NaOH}_{(aq)} \\) was titrated with \\( 0.10\\ M\\ \\text{HCl}_{(aq)} \\). Based on the resulting titration curve shown above, what was the approximate concentration of \\( \\text{NaOH} \\) in the sample?</p>`,
    choices: [
      "0.033 M",
      "0.050 M",
      "0.10 M",
      "0.20 M"
    ],
    correctAnswer: 1,
    hint: "Use the volume at the equivalence point and apply the neutralization reaction: \\( \\text{M}_1V_1 = M_2V_2 \\).",
    explanation: `
<p><strong>Step 1:</strong> Identify the equivalence point from the titration graph.</p>
<p>The equivalence point is the point at which the amount of \\( \\text{HCl} \\) added has completely neutralized the \\( \\text{NaOH} \\). On the graph, this is the steepest point in the pH change, which occurs around 30.0 mL of \\( \\text{HCl} \\).</p>

<p><strong>Step 2:</strong> Write the balanced equation for the neutralization reaction.</p>
<p>\\( \\text{NaOH}_{(aq)} + \\text{HCl}_{(aq)} \\rightarrow \\text{NaCl}_{(aq)} + \\text{H}_2\\text{O}_{(l)} \\)</p>

<p><strong>Step 3:</strong> Use the titration formula \\( M_1V_1 = M_2V_2 \\).</p>
<p>Where:</p>
<ul>
<li>\\( M_1 = \\) concentration of NaOH (unknown)</li>
<li>\\( V_1 = \\) 60.0 mL = 0.060 L</li>
<li>\\( M_2 = \\) 0.10 M (concentration of HCl)</li>
<li>\\( V_2 = \\) 30.0 mL = 0.030 L (volume of HCl added at equivalence point)</li>
</ul>

<p><strong>Step 4:</strong> Solve for \\( M_1 \\):</p>
<p>\\( M_1 \\times 0.060 = 0.10 \\times 0.030 \\Rightarrow M_1 = \\frac{0.003}{0.060} = 0.050\\ M \\)</p>

<p><strong>Final Answer:</strong> \\( \\boxed{0.050\\ M} \\)</p>
`
  },
  {
    question: `<p><img src="https://i.ibb.co/zhpqLYSJ/Screen-Shot-2025-07-01-at-4-35-56-PM.png" width="300"><br>The equilibrium reactions for diprotic oxoacids with a general formula \\( \\text{H}_2\\text{XO}_4 \\) are represented by the equations above. The acid ionization constants for \\( \\text{H}_2\\text{SeO}_4 \\) and \\( \\text{H}_2\\text{TeO}_4 \\) are provided in the table. Which of the following best explains the difference in strength for these two acids?</p>`,
    choices: [
      "H₂SeO₄ is weaker because Se has a smaller positive formal charge than Te, resulting in a decrease in its ability to transfer an H⁺ to H₂O.",
      "H₂TeO₄ is weaker because Te has a smaller positive formal charge than Te, resulting in a decrease in its ability to transfer an H⁺ to H₂O.",
      "H₂SeO₄ is weaker because Se is more electronegative than Te, resulting in more stable conjugate bases HSeO₄⁻ and SeO₄²⁻ than those for H₂TeO₄.",
      "H₂TeO₄ is weaker because Te is less electronegative than Se, resulting in less stable conjugate bases HTeO₄⁻ and TeO₄²⁻ than those for H₂SeO₄."
    ],
    correctAnswer: 3,
    hint: "Think about how the central atom’s electronegativity affects conjugate base stability.",
    explanation: `
<p><strong>Step 1:</strong> Compare the acid dissociation constants (Ka values) for each oxoacid.</p>
<p>From the table:</p>
<ul>
  <li>\\( \\text{Ka}_1 \\) for H₂SeO₄ is much larger (>> 1) than \\( \\text{Ka}_1 = 2 \\times 10^{-8} \\) for H₂TeO₄.</li>
  <li>This means H₂SeO₄ is a much stronger acid than H₂TeO₄.</li>
</ul>

<p><strong>Step 2:</strong> Analyze the impact of the central atom (Se vs. Te).</p>
<p>Electronegativity plays a crucial role in acid strength. A more electronegative central atom (like Se compared to Te) stabilizes the negative charge on the conjugate base after proton loss.</p>

<p><strong>Step 3:</strong> Link electronegativity to conjugate base stability.</p>
<p>Since Se is more electronegative than Te, the conjugate bases HSeO₄⁻ and SeO₄²⁻ are more stabilized by Se than the analogous Te-based conjugates. This increases the tendency of H₂SeO₄ to donate protons, making it a stronger acid.</p>

<p><strong>Final Answer:</strong> \\( \\boxed{\\text{D}} \\): H₂TeO₄ is weaker because Te is less electronegative than Se, resulting in less stable conjugate bases.</p>
`
  },
{
    question: `<p><img src="https://i.ibb.co/fVRQzHsB/Screen-Shot-2025-07-01-at-4-36-50-PM.png" width="300"><br>
    A student measures the pH of a 0.0100 \\( M \\) buffer solution made with \\( \\text{HClO} \\) and \\( \\text{NaClO} \\), as shown above. The \\( pK_a \\) of \\( \\text{HClO} \\) is 7.40 at 25°C. Based on this information, which of the following best compares the relative concentrations of \\( \\text{ClO}^- \\) and \\( \\text{HClO} \\) in the buffer solution?</p>`,
    choices: [
      "\\( [\\text{ClO}^-] = [\\text{HClO}] \\)",
      "\\( [\\text{ClO}^-] > [\\text{HClO}] \\)",
      "\\( [\\text{ClO}^-] < [\\text{HClO}] \\)",
      "It is not possible to compare the concentrations without knowing the \\( pK_b \\) of \\( \\text{ClO}^- \\)."
    ],
    correctAnswer: 1,
    hint: "Compare the measured pH to the pKa to determine the dominant species.",
    explanation: `Step 1: Note that the pH of the solution is 8.40 and the \\( pK_a \\) of \\( \\text{HClO} \\) is 7.40.
    <br>Step 2: Recall the Henderson-Hasselbalch equation: 
    \\( \\text{pH} = pK_a + \\log\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right) \\).
    <br>Step 3: Since \\( \\text{pH} > pK_a \\), the log term must be positive, which means 
    \\( [\\text{ClO}^-] > [\\text{HClO}] \\).
    <br>Step 4: Therefore, the conjugate base \\( \\text{ClO}^- \\) is in higher concentration than the weak acid \\( \\text{HClO} \\).`
  },
  {
    question: `<p><img src="https://i.ibb.co/YBSkgbf1/Screen-Shot-2025-07-01-at-4-37-11-PM.png" width="300"><br>
    \\( \\text{HCNO} \\) is a weak acid with a \\( pK_a \\) value of 3.5. The graph above shows the results of a titration of an aqueous solution of \\( \\text{HCNO} \\) with 0.100 \\( M \\) \\( \\text{NaOH} \\). Based on the results, the concentration of \\( \\text{CNO}^- \\) is greater than the concentration of \\( \\text{HCNO} \\) at which of the following pH values?</p>`,
    choices: ["2.0", "3.0", "3.5", "4.0"],
    correctAnswer: 3,
    hint: "Compare the given pH to the pKa to determine the ratio of conjugate base to acid.",
    explanation: `Step 1: According to the Henderson-Hasselbalch equation, \\( \\text{pH} = pK_a + \\log\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right) \\).
    <br>Step 2: When pH = pKa, the ratio of base to acid is 1:1.
    <br>Step 3: At pH values greater than 3.5, the conjugate base \\( \\text{CNO}^- \\) will dominate.
    <br>Step 4: Of the choices given, only 4.0 is greater than 3.5. Therefore, \\( [\\text{CNO}^-] > [\\text{HCNO}] \\) at pH = 4.0.`
  },
  {
    question: `<p><img src="https://i.ibb.co/R46VQqd4/Screen-Shot-2025-07-01-at-4-37-29-PM.png" width="300"><br>
    \\( \\text{C}_2\\text{H}_5\\text{COOH}(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{C}_2\\text{H}_5\\text{COO}^-(aq) \\quad pK_a = 4.25 \\)<br>
    The weak acid ionization equilibrium for \\( \\text{C}_2\\text{H}_5\\text{COOH} \\) is represented by the equation above. A student measures the pH of \\( \\text{C}_2\\text{H}_5\\text{COOH}(aq) \\) using a probe and a pH meter in the experimental setup shown. Based on the information given, which of the following is true?</p>`,
    choices: [
      "\\( [\\text{C}_2\\text{H}_5\\text{COOH}] > [\\text{C}_2\\text{H}_5\\text{COO}^-] \\) since the \\( pK_a \\) of the weak acid is less than \\( pK_w \\).",
      "\\( [\\text{C}_2\\text{H}_5\\text{COOH}] > [\\text{C}_2\\text{H}_5\\text{COO}^-] \\) since the \\( pK_a \\) of the weak acid is greater than the pH of the solution.",
      "\\( [\\text{C}_2\\text{H}_5\\text{COOH}] < [\\text{C}_2\\text{H}_5\\text{COO}^-] \\) since the \\( pK_b \\) for \\( \\text{C}_2\\text{H}_5\\text{COO}^- \\) is less than \\( pK_w \\).",
      "\\( [\\text{C}_2\\text{H}_5\\text{COOH}] < [\\text{C}_2\\text{H}_5\\text{COO}^-] \\) since the \\( K_b \\) for \\( \\text{C}_2\\text{H}_5\\text{COO}^- \\) is less than the \\( K_a \\) for \\( \\text{C}_2\\text{H}_5\\text{COOH} \\)."
    ],
    correctAnswer: 1,
    hint: "Compare the measured pH to the pKa to decide whether the acid or conjugate base dominates.",
    explanation: `Step 1: The pH is measured at 3.55, and the \\( pK_a \\) of \\( \\text{C}_2\\text{H}_5\\text{COOH} \\) is 4.25.
    <br>Step 2: Since \\( \\text{pH} < pK_a \\), the solution is more acidic than the point of equal concentrations.
    <br>Step 3: This means there is more undissociated weak acid \\( \\text{C}_2\\text{H}_5\\text{COOH} \\) than conjugate base \\( \\text{C}_2\\text{H}_5\\text{COO}^- \\).
    <br>Step 4: Therefore, \\( [\\text{C}_2\\text{H}_5\\text{COOH}] > [\\text{C}_2\\text{H}_5\\text{COO}^-] \\).`
  },
  {
    question: `<p>
    \\( \\text{CH}_3\\text{CH}_2\\text{COOH}(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{CH}_3\\text{CH}_2\\text{COO}^-(aq) \\quad K_a = 1.4 \\times 10^{-5} \\)<br>
    \\( \\text{CH}_3\\text{CH}_2\\text{COO}^-(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{CH}_3\\text{CH}_2\\text{COOH}(aq) + \\text{OH}^-(aq) \\quad K_b = 7.4 \\times 10^{-10} \\)<br>
    One liter of a buffer solution with \\( \\text{pH} = 4.85 \\) is made by mixing 0.100 \\( M \\) \\( \\text{CH}_3\\text{CH}_2\\text{COOH} \\) and 0.100 \\( M \\) \\( \\text{NaCH}_3\\text{CH}_2\\text{COO} \\). If 10.0 mL of 0.500 \\( M \\) \\( \\text{NaOH} \\) is added to the buffer, which of the following is most likely the resulting pH, and why?</p>`,
    choices: [
      "The pH will be much less than 4.85, because the buffer will respond to the addition of NaOH by producing more \\( \\text{CH}_3\\text{CH}_2\\text{COOH} \\).",
      "The pH will be much greater than 4.85, because there is a large increase in the concentration of the weak base, \\( \\text{CH}_3\\text{CH}_2\\text{COO}^- \\).",
      "The pH will be slightly less than 4.85, because the addition of NaOH reduces the autoionization of \\( \\text{H}_2\\text{O} \\).",
      "The pH will be slightly greater than 4.85, because some \\( \\text{CH}_3\\text{CH}_2\\text{COOH} \\) will react with the added bases, resulting in a slight decrease in \\( [\\text{H}_3\\text{O}^+] \\)."
    ],
    correctAnswer: 3,
    hint: "A buffer neutralizes added base using the weak acid.",
    explanation: `Step 1: The base \\( \\text{NaOH} \\) reacts with the weak acid \\( \\text{CH}_3\\text{CH}_2\\text{COOH} \\) to form more of its conjugate base.
    <br>Step 2: This causes a small decrease in \\( [\\text{H}_3\\text{O}^+] \\), thus slightly raising the pH.
    <br>Step 3: Since buffers resist large changes in pH, the increase will be small.
    <br>Step 4: Therefore, the new pH will be slightly greater than 4.85.`
  },
  {
    question: `<p>
    A buffer solution that is 0.100 \\( M \\) in both \\( \\text{HCOOH} \\) and \\( \\text{HCOOK} \\) has a pH = 3.75. A student says that if a very small amount of 0.100 \\( M \\) \\( \\text{HCl} \\) is added to the buffer, the pH will decrease by a very small amount. Which of the following best supports the student’s claim?</p>`,
    choices: [
      "\\( \\text{HCOO}^- \\) will accept a proton from \\( \\text{HCl} \\) to produce more \\( \\text{HCOOH} \\) and \\( \\text{H}_2\\text{O} \\).",
      "\\( \\text{HCOOH} \\) will accept a proton from \\( \\text{HCl} \\) to produce more \\( \\text{HCOO}^- \\) and \\( \\text{H}_2\\text{O} \\).",
      "\\( \\text{HCOO}^- \\) will donate a proton to \\( \\text{HCl} \\) to produce more \\( \\text{HCOOH} \\) and \\( \\text{H}_2\\text{O} \\).",
      "\\( \\text{HCOOH} \\) will donate a proton to \\( \\text{HCl} \\) to produce more \\( \\text{HCOO}^- \\) and \\( \\text{H}_2\\text{O} \\)."
    ],
    correctAnswer: 0,
    hint: "Identify which species in the buffer can neutralize added strong acid.",
    explanation: `Step 1: \\( \\text{HCl} \\) is a strong acid and dissociates completely to form \\( \\text{H}^+ \\).
    <br>Step 2: The conjugate base in the buffer, \\( \\text{HCOO}^- \\), can accept a proton and form \\( \\text{HCOOH} \\).
    <br>Step 3: This reaction minimizes the added \\( \\text{H}^+ \\), limiting the drop in pH.
    <br>Step 4: Therefore, \\( \\text{HCOO}^- \\) accepting the proton is what supports the student’s claim.`
  },
 {
    question: `<p>
    \\( \\text{CH}_3\\text{COOH}(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{CH}_3\\text{COO}^-(aq) \\quad pK_a = 4.76 \\)<br>
    The equilibrium representing the acid dissociation of \\( \\text{CH}_3\\text{COOH} \\) is shown above. A buffer solution is prepared by adding 0.10 mol of \\( \\text{NaOH}(s) \\) to 1.00 L of 0.30 \\( M \\) \\( \\text{CH}_3\\text{COOH} \\). Assuming the change in volume is negligible, which of the following expressions will give the pH of the resulting buffer at 25°C?</p>`,
    choices: [
      "\\( \\text{pH} = 4.76 + \\log\\left(\\frac{0.10}{0.30}\\right) \\)",
      "\\( \\text{pH} = 4.76 + \\log\\left(\\frac{0.10}{0.20}\\right) \\)",
      "\\( \\text{pH} = 4.76 + \\log\\left(\\frac{0.20}{0.10}\\right) \\)",
      "\\( \\text{pH} = 4.76 + \\log\\left(\\frac{0.30}{0.10}\\right) \\)"
    ],
    correctAnswer: 1,
    hint: "Use the Henderson-Hasselbalch equation after neutralization between weak acid and strong base.",
    explanation: `Step 1: The strong base \\( \\text{NaOH} \\) reacts with \\( \\text{CH}_3\\text{COOH} \\), converting it to \\( \\text{CH}_3\\text{COO}^- \\).<br>
    Step 2: After the reaction, 0.10 mol of base removes 0.10 mol of acid, leaving 0.20 mol \\( \\text{CH}_3\\text{COOH} \\) and 0.10 mol \\( \\text{CH}_3\\text{COO}^- \\).<br>
    Step 3: Apply Henderson-Hasselbalch: 
    \\( \\text{pH} = pK_a + \\log\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right) = 4.76 + \\log\\left(\\frac{0.10}{0.20}\\right) \\).<br>
    Step 4: Final expression: \\( \\text{pH} = 4.76 + \\log(0.5) \\).`
  },
{
    question: `<p>
    To prepare a buffer solution for an experiment, a student measured out 53.49 g of \\( \\text{NH}_4\\text{Cl}(s) \\) (molar mass 53.49 \\( \\text{g/mol} \\)) and added it to 1.0 L of 1.0 \\( M \\) \\( \\text{NH}_3(aq) \\). However, in the process of adding the \\( \\text{NH}_4\\text{Cl}(s) \\) to the \\( \\text{NH}_3(aq) \\), the student spilled some of the \\( \\text{NH}_4\\text{Cl}(s) \\) onto the bench top. As a result, only about 50. g of \\( \\text{NH}_4\\text{Cl}(s) \\) was actually added to the 1.0 \\( M \\) \\( \\text{NH}_3(aq) \\). Which of the following best describes how the buffer capacity of the solution is affected as a result of the spill?</p>`,
    choices: [
      "The solution has a greater buffer capacity for the addition of base than for acid, because \\( [\\text{NH}_3] < [\\text{NH}_4^+] \\).",
      "The solution has a greater buffer capacity for the addition of base than for acid, because \\( [\\text{NH}_3] > [\\text{NH}_4^+] \\).",
      "The solution has a greater buffer capacity for the addition of acid than for base, because \\( [\\text{NH}_3] < [\\text{NH}_4^+] \\).",
      "The solution has a greater buffer capacity for the addition of acid than for base, because \\( [\\text{NH}_3] > [\\text{NH}_4^+] \\)."
    ],
    correctAnswer: 3,
    hint: "A buffer can resist pH changes best when the weak base and its conjugate acid are present in similar amounts.",
    explanation: `Step 1: The student planned to create a buffer with equal amounts of \\( \\text{NH}_3 \\) and \\( \\text{NH}_4^+ \\), which would resist both acid and base.
    <br>Step 2: However, since only 50 g of \\( \\text{NH}_4\\text{Cl} \\) was added instead of 53.49 g, the amount of \\( \\text{NH}_4^+ \\) is now slightly less than \\( \\text{NH}_3 \\).
    <br>Step 3: This imbalance means the buffer has more \\( \\text{NH}_3 \\), which is a weak base.
    <br>Step 4: As a result, the buffer is more effective at neutralizing added acid (\\( \\text{H}^+ \\)) than base (\\( \\text{OH}^- \\)).
    <br>Step 5: Therefore, the solution has a greater buffer capacity for the addition of acid than base, because \\( [\\text{NH}_3] > [\\text{NH}_4^+] \\).`
  },
  {
    question: `<p>
    \\( \\text{HC}_3\\text{H}_5\\text{O}_2(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{C}_3\\text{H}_5\\text{O}_2^-(aq) \\quad pK_a = 4.87 \\)<br>
    The acid ionization equilibrium for \\( \\text{HC}_3\\text{H}_5\\text{O}_2 \\) is represented by the equation above. A mixture of 1.00 L of 0.100 \\( M \\) \\( \\text{HC}_3\\text{H}_5\\text{O}_2 \\) and 0.500 L of 0.100 \\( M \\) \\( \\text{NaOH} \\) will produce a buffer solution with a pH = 4.87. If the \\( \\text{NaOH} \\) solution was mislabeled and was 1.00 \\( M \\) instead of 0.100 \\( M \\), which of the following would be true?</p>`,
    choices: [
      "The pH of the resulting solution would still be 4.87 because buffer solutions regulate changes in pH regardless of how much \\( \\text{NaOH} \\) is added.",
      "The pH of the resulting solution would be somewhat higher than 4.87 because adding \\( \\text{NaOH} \\) that is 10 times more concentrated makes the concentration of the conjugate base 10 times larger.",
      "The pH of the resulting solution would be much higher than 4.87 because the weak acid would be completely neutralized by the larger amount of \\( \\text{NaOH} \\) added.",
      "The pH of the resulting solution would still be 4.87 because the solution contains a large volume of the weak acid to react with the \\( \\text{NaOH} \\) and maintain the same pH."
    ],
    correctAnswer: 2,
    hint: "What happens when the base added exceeds the amount of acid available in a buffer?",
    explanation: `Step 1: Originally, 0.0500 mol of \\( \\text{NaOH} \\) is expected (0.100 M × 0.500 L), but the mislabeled solution contains 0.500 mol (1.00 M × 0.500 L).
    <br>Step 2: The amount of \\( \\text{HC}_3\\text{H}_5\\text{O}_2 \\) available is only 0.100 mol (0.100 M × 1.00 L).
    <br>Step 3: Since the added base exceeds the amount of weak acid, the buffer capacity is overwhelmed.
    <br>Step 4: All of the weak acid will be neutralized, and excess OH⁻ will remain, making the solution strongly basic.
    <br>Step 5: Therefore, the pH of the solution would be much higher than 4.87.`
  },
  {
    question: `<p><img src="https://i.ibb.co/ksJ154LN/Screen-Shot-2025-07-01-at-5-27-32-PM.png" width="300"><br>
    \\( \\text{HNO}_2(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{NO}_2^-(aq) \\quad pK_a = 3.25 \\)<br>
    The acid ionization equilibrium for \\( \\text{HNO}_2 \\) is represented by the equation above. A 250.0 mL buffer solution is prepared by mixing 125.0 mL of 0.20 \\( M \\) \\( \\text{HNO}_2 \\) and 125.0 mL of 0.1 \\( M \\) \\( \\text{NaOH} \\). To test the buffer capacity, the pH is measured and recorded in the table for four samples of the buffer and one sample of a mixture of the buffer and \\( \\text{HCl} \\). Which of the following best helps explain why the pH of sample 4 is lower than the pH of the other samples containing only buffer solution?</p>`,
    choices: [
      "Prior to measuring the pH of sample 4, some water evaporated, resulting in an increase in the concentration of \\( \\text{HNO}_2 \\) in the sample.",
      "After measuring the pH of the more acidic sample 3, the pH probe was not rinsed and wiped, resulting in the neutralization of a very small amount of the conjugate base in sample 4.",
      "Prior to measuring the pH of sample 4, the room temperature dropped suddenly, resulting in an increase in the \\( pK_a \\) for \\( \\text{HNO}_2 \\).",
      "The volume used to measure the pH of sample 4 was less than 25.0 mL, resulting in a decrease in the concentration of \\( \\text{NO}_2^- \\)."
    ],
    correctAnswer: 1,
    hint: "Think about cross-contamination between probes when testing acidic solutions.",
    explanation: `Step 1: Sample 3 includes \\( \\text{HCl} \\), making it more acidic than the others.
    <br>Step 2: If the pH probe was not rinsed, acidic residue could carry over into the next sample.
    <br>Step 3: This leftover acidity can react with the conjugate base in Sample 4, reducing its buffering ability.
    <br>Step 4: As a result, sample 4 would have a lower pH than expected.
    <br>Step 5: Therefore, not rinsing the probe is the best explanation.`
  },
  {
    question: `<p>
    Buffer solutions containing \\( \\text{Na}_2\\text{CO}_3 \\) and \\( \\text{NaHCO}_3 \\) range in pH from 10.0 to 11.0. The chemical equation below represents the equilibrium between \\( \\text{CO}_3^{2-} \\) and \\( \\text{H}_2\\text{O} \\), and the table lists the composition of four different buffer solutions at 25°C.<br><br>
    \\( \\text{CO}_3^{2-}(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{HCO}_3^-(aq) + \\text{OH}^-(aq) \\quad K_b = 2.1 \\times 10^{-4} \\, \\text{at 25°C} \\)</p>
    <p>Which of the following chemical equilibrium equations best shows what happens in the buffer solutions to minimize the change in pH when a small amount of a strong base is added?</p>`,
    choices: [
      "\\( \\text{H}_3\\text{O}^+(aq) + \\text{OH}^-(aq) \\rightleftharpoons 2\\text{H}_2\\text{O}(l) \\)",
      "\\( \\text{HCO}_3^-(aq) + \\text{OH}^-(aq) \\rightleftharpoons \\text{CO}_3^{2-}(aq) + \\text{H}_2\\text{O}(l) \\)",
      "\\( \\text{CO}_3^{2-}(aq) + \\text{H}_3\\text{O}^+(aq) \\rightleftharpoons \\text{HCO}_3^-(aq) + \\text{H}_2\\text{O}(l) \\)",
      "\\( \\text{CO}_3^{2-}(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{HCO}_3^-(aq) + \\text{OH}^-(aq) \\)"
    ],
    correctAnswer: 1,
    hint: "Identify which equilibrium will consume added OH⁻.",
    explanation: `Step 1: Adding a strong base like \\( \\text{OH}^- \\) increases the hydroxide concentration.
    <br>Step 2: To minimize this change, the buffer must remove some OH⁻ through reaction.
    <br>Step 3: \\( \\text{HCO}_3^- \\) can react with OH⁻ to form \\( \\text{CO}_3^{2-} \\) and \\( \\text{H}_2\\text{O} \\).
    <br>Step 4: This neutralization keeps the pH from rising significantly.
    <br>Step 5: So, the best equilibrium showing this is:
    \\( \\text{HCO}_3^- + \\text{OH}^- \\rightleftharpoons \\text{CO}_3^{2-} + \\text{H}_2\\text{O} \\).`
  },
  {
    question: `<p>
    Which of the following mathematical expressions can be used to determine the approximate pH of buffer 1?</p>`,
    choices: [
      "\\( \\text{pH} = -\\log(2.1 \\times 10^{-4}) + \\log\\left(\\frac{0.100}{0.150}\\right) = 3.50 \\)",
      "\\( \\text{pH} = -\\log(2.1 \\times 10^{-4}) + \\log\\left(\\frac{0.150}{0.100}\\right) = 3.85 \\)",
      "\\( \\text{pH} = [14.00 + \\log(2.1 \\times 10^{-4})] + \\log\\left(\\frac{0.100}{0.150}\\right) = 10.15 \\)",
      "\\( \\text{pH} = [14.00 + \\log(2.1 \\times 10^{-4})] + \\log\\left(\\frac{0.150}{0.100}\\right) = 10.50 \\)"
    ],
    correctAnswer: 2,
    hint: "This is a basic buffer, so calculate pOH first and convert to pH.",
    explanation: `Step 1: This buffer is based on \\( \\text{CO}_3^{2-}/\\text{HCO}_3^- \\), a weak base/conjugate acid pair.
    <br>Step 2: Use the base form of Henderson-Hasselbalch: \\( \\text{pOH} = pK_b + \\log\\left(\\frac{[\\text{conj acid}]}{[\\text{base}]}\\right) \\)
    <br>Step 3: \\( pOH = -\\log(2.1 \\times 10^{-4}) + \\log\\left(\\frac{0.100}{0.150}\\right) \\)
    <br>Step 4: Then calculate \\( \\text{pH} = 14.00 - \\text{pOH} \\)
    <br>Step 5: This yields the correct value of \\( 10.15 \\).`
  },
  {
    question: `<p>
    Which mathematical expression can be used to explain why buffer 2 and buffer 3 have the same pH?</p>`,
    choices: [
      "\\( \\log\\left(\\frac{0.200}{0.200}\\right) = \\log\\left(\\frac{0.100}{0.100}\\right) = \\log(1) \\)",
      "\\( -\\log(K_w) - [-\\log(K_b)] = pK_a \\)",
      "\\( 0.200 M = 2 \\times (0.100 M) \\)",
      "\\( 0.200 M - 0.200 M = 0.100 M - 0.100 M \\)"
    ],
    correctAnswer: 0,
    hint: "Same ratio of conjugate base and acid means same pH.",
    explanation: `Step 1: According to Henderson-Hasselbalch: \\( \\text{pH} = pK_a + \\log\\left(\\frac{[A^-]}{[HA]}\\right) \\)
    <br>Step 2: In both buffers, the ratio \\( \\frac{[\\text{A}^-]}{[\\text{HA}]} = 1 \\)
    <br>Step 3: The log of 1 is 0, so the pH = pKa in both cases.
    <br>Step 4: Hence, \\( \\log(0.200 / 0.200) = \\log(0.100 / 0.100) = \\log(1) \\).
    <br>Step 5: This proves that buffers 2 and 3 have the same pH.`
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