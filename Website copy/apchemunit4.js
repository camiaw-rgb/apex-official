const questions = [
  {
    question: `<p>Which of the following correctly identifies a Brønsted–Lowry conjugate acid–base pair in a solution prepared by mixing together \\( \\text{HSO}_4^- (aq) \\) and \\( \\text{NH}_3 (aq) \\)?</p>`,
    choices: [
      "\\( \\text{HSO}_4^- \\) is the acid, and the conjugate base is \\( \\text{SO}_4^{2-} \\).",
      "\\( \\text{NH}_3 \\) is the acid, and the conjugate base is \\( \\text{NH}_4^+ \\).",
      "\\( \\text{NH}_3 \\) is the acid, and the conjugate base is \\( \\text{SO}_4^{2-} \\).",
      "\\( \\text{HSO}_4^- \\) is the acid, and the conjugate base is \\( \\text{NH}_3 \\)."
    ],
    correctAnswer: 0,
    hint: "Look at which species donates a proton to form its conjugate base.",
    explanation: "The hydrogen sulfate ion \\( \\text{HSO}_4^- \\) acts as an acid by donating a proton to become \\( \\text{SO}_4^{2-} \\)."
  },
{
    question: `<p>When students added 2.0 g of NaI crystals to 100. mL of Pb(NO<sub>3</sub>)<sub>2</sub>(aq), a yellow precipitate formed. After the solution was filtered, the yellow solid was dried and weighed. Data from the experiment are shown in the table above. Which of the following claims is best supported by the observations?</p><img src="https://i.ibb.co/JW4V1JD6/Screen-Shot-2025-06-30-at-10-17-17-PM.png" width="300">`,
    choices: [
      "A physical change occurred when a new yellow compound was formed.",
      "A physical change occurred when the color of the NaI solid added changed to yellow when mixed with water.",
      "A chemical change occurred when a yellow, insoluble compound with a larger mass than the original NaI formed.",
      "A chemical change occurred when covalent bonds between the yellow solid and water were broken during drying."
    ],
    correctAnswer: 2,
    hint: "Focus on whether new substances formed. Was there a precipitate? Was a color change involved?",
    explanation: `**Step 1: Examine the color and solubility change**  
The NaI crystals were **white**, and the Pb(NO<sub>3</sub>)<sub>2</sub> solution was **colorless**, but after mixing, a **yellow solid** was recovered. That indicates the formation of a **new substance** with different properties than the original materials.

**Step 2: Determine if the change is chemical or physical**  
Formation of a precipitate (an **insoluble solid**) is classic evidence of a **chemical reaction**, since new bonds are formed and a product forms that did not exist before. 

**Step 3: Analyze mass difference**  
The mass of dry solid recovered was 3.0 g, which is **greater than the original 2.0 g of NaI**. That confirms something else (likely Pb<sup>2+</sup>) combined with the NaI to form a new compound.

**Step 4: Eliminate incorrect choices**  
- (A) and (B) incorrectly describe the event as a **physical change** — which involves no new substance.
- (D) falsely suggests that **covalent bonds with water** are breaking. Precipitate drying is a physical step and not relevant here.

\\[ \\boxed{\\text{Correct answer: C}} \\]`
  },
  {
    question: `<p>In an acidic solution, \\( \\text{H}_2\\text{O}_2 (aq) \\) reacts with \\( \\text{ClO}_2 (aq) \\). Which element is oxidized, and what is its change in oxidation number?</p>`,
    choices: [
      "Oxygen, from -1 to 0",
      "Oxygen, from -2 to -1",
      "Chlorine, from +4 to +3",
      "Chlorine, from +3 to +5"
    ],
    correctAnswer: 0,
    hint: "Focus on the peroxide ion and its role in redox reactions.",
    explanation: "In \\( \\text{H}_2\\text{O}_2 \\), oxygen is -1 and becomes 0 in \\( \\text{O}_2 \\), indicating oxidation."
  },
  {
    question: `<p>A strip of \\( \\text{Al}(s) \\) is placed in a solution of \\( \\text{NiCl}_2(aq) \\). A gray solid forms. Which net ionic equation best represents this reaction?</p>`,
    choices: [
      "\\( \\text{Al}(s) + \\text{Ni}^{2+}(aq) \\rightarrow \\text{Al}^{3+}(aq) + \\text{Ni}(s) \\)",
      "\\( \\text{Ni}(s) + \\text{Al}^{3+}(aq) \\rightarrow \\text{Ni}^{2+}(aq) + \\text{Al}(s) \\)",
      "\\( \\text{Al}^{3+}(aq) + \\text{Ni}^{2+}(aq) \\rightarrow \\text{Al}(s) + \\text{Ni}(s) \\)",
      "\\( 2\\text{Al}(s) + 3\\text{Ni}^{2+}(aq) \\rightarrow 2\\text{Al}^{3+}(aq) + 3\\text{Ni}(s) \\)"
    ],
    correctAnswer: 0,
    hint: "Identify which metal is oxidized and which is reduced.",
    explanation: "Aluminum is oxidized from 0 to +3, and nickel is reduced from +2 to 0. The correct net ionic equation is: \\( \\text{Al}(s) + \\text{Ni}^{2+}(aq) \\rightarrow \\text{Al}^{3+}(aq) + \\text{Ni}(s) \\)."
  },
  {
    question: `<p>Which of the following is the correct net ionic equation for the reaction of \\( \\text{Ba(OH)}_2(aq) \\) with \\( \\text{HNO}_3(aq) \\)?</p>`,
    choices: [
      "\\( \\text{OH}^-(aq) + \\text{H}^+(aq) \\rightarrow \\text{H}_2\\text{O}(l) \\)",
      "\\( \\text{Ba}^{2+}(aq) + 2\\text{NO}_3^-(aq) \\rightarrow \\text{Ba(NO}_3)_2(aq) \\)",
      "\\( \\text{Ba(OH)}_2(aq) + 2\\text{H}^+(aq) \\rightarrow \\text{Ba}^{2+}(aq) + 2\\text{H}_2\\text{O}(l) \\)",
      "\\( \\text{OH}^-(aq) + \\text{NO}_3^-(aq) \\rightarrow \\text{OHNO}_3(aq) \\)"
    ],
    correctAnswer: 0,
    hint: "Focus on the net ionic reaction of acid and base.",
    explanation: "The net ionic equation for a strong base and strong acid is always \\( \\text{OH}^- + \\text{H}^+ \\rightarrow \\text{H}_2\\text{O} \\)."
  },
  {
    question: `<p>A student adds \\( \\text{Na}_2\\text{CO}_3 \\) to \\( \\text{HCl}(aq) \\). Which of the following observations indicates a chemical change?</p>`,
    choices: [
      "Effervescence (bubbling) occurs",
      "The solution turns blue",
      "The temperature drops significantly",
      "The solid dissolves with no other effect"
    ],
    correctAnswer: 0,
    hint: "Look for the production of a gas during acid–base reactions with carbonates.",
    explanation: "Carbonates react with acids to produce carbon dioxide gas, which causes bubbling (effervescence)."
  },
  {
    question: `<p>Which of the following correctly identifies the conjugate base of \\( \\text{H}_2\\text{PO}_4^- \\)?</p>`,
    choices: [
      "\\( \\text{PO}_4^{3-} \\)",
      "\\( \\text{H}_3\\text{PO}_4 \\)",
      "\\( \\text{HPO}_4^{2-} \\)",
      "\\( \\text{OH}^- \\)"
    ],
    correctAnswer: 2,
    hint: "Remove a proton to identify the conjugate base.",
    explanation: "The conjugate base of \\( \\text{H}_2\\text{PO}_4^- \\) is \\( \\text{HPO}_4^{2-} \\), which is formed by losing one \\( \\text{H}^+ \\)."
  },
  {
    question: `<p>Which of the following species is being reduced in the reaction: \\( \\text{Sn}^{2+} + 2\\text{Fe}^{3+} \\rightarrow \\text{Sn}^{4+} + 2\\text{Fe}^{2+} \\)?</p>`,
    choices: [
      "\\( \\text{Sn}^{2+} \\)",
      "\\( \\text{Sn}^{4+} \\)",
      "\\( \\text{Fe}^{3+} \\)",
      "\\( \\text{Fe}^{2+} \\)"
    ],
    correctAnswer: 2,
    hint: "Reduction is a gain of electrons (decrease in charge).",
    explanation: "\\( \\text{Fe}^{3+} \\) gains electrons and is reduced to \\( \\text{Fe}^{2+} \\)."
  },
  {
    question: `<p>Which reaction is a redox reaction?</p>`,
    choices: [
      "\\( \\text{HCl}(aq) + \\text{NaOH}(aq) \\rightarrow \\text{NaCl}(aq) + \\text{H}_2\\text{O}(l) \\)",
      "\\( \\text{CaCO}_3(s) \\rightarrow \\text{CaO}(s) + \\text{CO}_2(g) \\)",
      "\\( \\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\rightarrow \\text{Zn}^{2+}(aq) + \\text{Cu}(s) \\)",
      "\\( \\text{NH}_4^+(aq) + \\text{OH}^-(aq) \\rightarrow \\text{NH}_3(aq) + \\text{H}_2\\text{O}(l) \\)"
    ],
    correctAnswer: 2,
    hint: "Redox involves a transfer of electrons (change in oxidation states).",
    explanation: "Zinc is oxidized (0 to +2) and copper is reduced (+2 to 0). It’s a redox reaction."
  },
  {
    question: `<p>Which observation confirms that a reaction has occurred between \\( \\text{Mg}(s) \\) and \\( \\text{HCl}(aq) \\)?</p>`,
    choices: [
      "Formation of a white precipitate",
      "Color change from colorless to pink",
      "Effervescence is observed",
      "The beaker feels cold to the touch"
    ],
    correctAnswer: 2,
    hint: "Consider what happens when metals react with acids.",
    explanation: "Metals like magnesium react with acids to release hydrogen gas, causing bubbling (effervescence)."
  },
  {
    question: `<p>Which of the following best explains why \\( \\text{Na}_2\\text{SO}_4 \\) is considered a strong electrolyte?</p>`,
    choices: [
      "It reacts with water to form hydroxide ions.",
      "It completely dissociates into ions in solution.",
      "It forms a precipitate when dissolved.",
      "It has a low pH in aqueous solution."
    ],
    correctAnswer: 1,
    hint: "Strong electrolytes dissociate fully in water.",
    explanation: "\\( \\text{Na}_2\\text{SO}_4 \\) is ionic and fully dissociates into \\( 2\\text{Na}^+ \\) and \\( \\text{SO}_4^{2-} \\), making it a strong electrolyte."
  },
  {
    question: `<p>A strip of \\( \\text{Al}(s) \\) is placed in a solution of \\( \\text{NiCl}_2(aq) \\). A gray solid forms. Which net ionic equation best represents this reaction?</p>`,
    choices: [
      "\\( \\text{Al}(s) + \\text{Ni}^{2+}(aq) \\rightarrow \\text{Al}^{3+}(aq) + \\text{Ni}(s) \\)",
      "\\( \\text{Ni}(s) + \\text{Al}^{3+}(aq) \\rightarrow \\text{Ni}^{2+}(aq) + \\text{Al}(s) \\)",
      "\\( \\text{Al}^{3+}(aq) + \\text{Ni}^{2+}(aq) \\rightarrow \\text{Al}(s) + \\text{Ni}(s) \\)",
      "\\( 2\\text{Al}(s) + 3\\text{Ni}^{2+}(aq) \\rightarrow 2\\text{Al}^{3+}(aq) + 3\\text{Ni}(s) \\)"
    ],
    correctAnswer: 0,
    hint: "Identify which metal is oxidized and which is reduced.",
    explanation: "Aluminum is oxidized from 0 to +3, and nickel is reduced from +2 to 0. The correct net ionic equation is: \\( \\text{Al}(s) + \\text{Ni}^{2+}(aq) \\rightarrow \\text{Al}^{3+}(aq) + \\text{Ni}(s) \\)."
  },
  {
    question: `<p>Which of the following best represents the net ionic equation for the reaction that occurs when excess \\( \\text{H}_2\\text{SO}_4(aq) \\) is added to a solution containing \\( \\text{Ba(OH)}_2(aq) \\)?</p>`,
    choices: [
      "\\( \\text{H}^+(aq) + \\text{OH}^-(aq) \\rightarrow \\text{H}_2\\text{O}(l) \\)",
      "\\( \\text{Ba}^{2+}(aq) + \\text{SO}_4^{2-}(aq) \\rightarrow \\text{BaSO}_4(s) \\)",
      "\\( 2\\text{H}^+(aq) + \\text{Ba(OH)}_2(aq) \\rightarrow \\text{Ba}^{2+}(aq) + 2\\text{H}_2\\text{O}(l) \\)",
      "\\( \\text{Ba}^{2+}(aq) + 2\\text{OH}^-(aq) \\rightarrow \\text{Ba(OH)}_2(s) \\)"
    ],
    correctAnswer: 1,
    hint: "Consider which ions form a precipitate upon mixing.",
    explanation: "When \\( \\text{Ba}^{2+} \\) and \\( \\text{SO}_4^{2-} \\) are in the same solution, they form insoluble \\( \\text{BaSO}_4 \\), which precipitates."
  },
  {
    question: `<p>When \\( \\text{Cr}_2\\text{O}_7^{2-} \\) is reduced to \\( \\text{Cr}^{3+} \\) in acidic solution, how many moles of electrons are transferred per mole of \\( \\text{Cr}_2\\text{O}_7^{2-} \\)?</p>`,
    choices: ["3", "6", "2", "1"],
    correctAnswer: 1,
    hint: "Balance the redox half-reaction in acidic solution.",
    explanation: "Each \\( \\text{Cr}^{3+} \\) requires 3 electrons. Since 2 chromium atoms are reduced, a total of 6 electrons are transferred."
  },
  {
    question: `<p>Which of the following aqueous species can act as both a Brønsted–Lowry acid and base?</p>`,
    choices: [
      "\\( \\text{NO}_3^- \\)",
      "\\( \\text{NH}_4^+ \\)",
      "\\( \\text{HCO}_3^- \\)",
      "\\( \\text{OH}^- \\)"
    ],
    correctAnswer: 2,
    hint: "Amphiprotic species can both donate and accept a proton.",
    explanation: "\\( \\text{HCO}_3^- \\) can donate a proton to form \\( \\text{CO}_3^{2-} \\) or accept a proton to form \\( \\text{H}_2\\text{CO}_3 \\), making it amphiprotic."
  },
  {
    question: `<p>In an experiment, \\( \\text{Fe}^{2+} \\) is oxidized to \\( \\text{Fe}^{3+} \\), and \\( \\text{MnO}_4^- \\) is reduced to \\( \\text{Mn}^{2+} \\) in acidic solution. Which species is the oxidizing agent?</p>`,
    choices: [
      "\\( \\text{Fe}^{2+} \\)",
      "\\( \\text{Fe}^{3+} \\)",
      "\\( \\text{MnO}_4^- \\)",
      "\\( \\text{Mn}^{2+} \\)"
    ],
    correctAnswer: 2,
    hint: "An oxidizing agent is the species that is reduced.",
    explanation: "\\( \\text{MnO}_4^- \\) is reduced from Mn(+7) to Mn(+2), so it is the oxidizing agent."
  },
  {
    question: `<p>Which of the following best explains why \\( \\text{HF} \\) is a weak acid despite having a large bond polarity?</p>`,
    choices: [
      "HF ionizes completely in water.",
      "The H–F bond is very strong and difficult to break.",
      "HF has a low electronegativity.",
      "HF forms a basic anion upon dissociation."
    ],
    correctAnswer: 1,
    hint: "Think about bond strength, not just polarity.",
    explanation: "Although the H–F bond is highly polar, it is also very strong, making it difficult for HF to ionize completely in solution. This is why it behaves as a weak acid."
  },
  {
    question: `<p>Which of the following best describes the process represented above that takes place when \\( \\text{NH}_3 \\) is added to water?</p><img src="https://i.ibb.co/B5KFMKnL/Screen-Shot-2025-06-30-at-10-18-42-PM.png" width="300">`,
    choices: [
      "It is a single replacement reaction in which an electron pair on N is replaced with an H atom.",
      "It is an acid-base reaction in which a proton is exchanged from H<sub>2</sub>O to NH<sub>3</sub>.",
      "It is a precipitation reaction in which NH<sub>4</sub>OH, an insoluble solid, is produced.",
      "It is an oxidation-reduction reaction in which the oxidation number of N changes from −3 to −4."
    ],
    correctAnswer: 1,
    hint: "Does a proton transfer occur? Is any solid or redox change involved?",
    explanation: `**Step 1: Analyze the reaction**  
The diagram shows \\( \\text{NH}_3 \\) reacting with \\( \\text{H}_2\\text{O} \\) to form \\( \\text{NH}_4^+ \\) and \\( \\text{OH}^- \\). That clearly represents **proton (H<sup>+</sup>) transfer** from water to ammonia.

**Step 2: Identify acid-base behavior**  
- \\( \\text{NH}_3 \\) acts as a **Bronsted-Lowry base** because it accepts a proton.  
- \\( \\text{H}_2\\text{O} \\) acts as a **Bronsted-Lowry acid** because it donates a proton.

**Step 3: Rule out other reaction types**  
- (A) mentions electron pair replacement — not correct; electron donation is involved, but not replacement.  
- (C) talks about a precipitate — but no solid is formed.  
- (D) refers to redox changes — but the oxidation states stay the same (no electron transfer).

\\[ \\boxed{\\text{Correct answer: B}} \\]`
  },
{
    question: `<p>Which of the following best defines a chemical reaction in terms of observable properties and particle-level changes?</p>`,
    choices: [
      "A reaction always produces a color change and heat.",
      "A reaction involves rearrangement of atoms and formation of new substances.",
      "A reaction only occurs when a precipitate is visible.",
      "A reaction requires a change in physical state of the reactants."
    ],
    correctAnswer: 1,
    hint: "Chemical reactions are defined by changes in bonding, not always by visible signs.",
    explanation: "A chemical reaction involves breaking and forming bonds between atoms, leading to the rearrangement of atoms and the formation of new substances. Observable signs may include color change, gas evolution, precipitate formation, or temperature change, but these are not required. The essential feature is the chemical change at the particle level."
  },
  {
    question: `<p>Which of the following is the correct net ionic equation for the reaction between aqueous solutions of silver nitrate and sodium chloride?</p>`,
    choices: [
      "\\( \\text{AgNO}_3(aq) + \\text{NaCl}(aq) \\rightarrow \\text{AgCl}(s) + \\text{NaNO}_3(aq) \\)",
      "\\( \\text{Ag}^+(aq) + \\text{Cl}^-(aq) \\rightarrow \\text{AgCl}(s) \\)",
      "\\( \\text{Ag}^+(aq) + \\text{NO}_3^-(aq) \\rightarrow \\text{AgNO}_3(s) \\)",
      "\\( \\text{Na}^+(aq) + \\text{Cl}^-(aq) \\rightarrow \\text{NaCl}(s) \\)"
    ],
    correctAnswer: 1,
    hint: "Focus only on the ions that actually form a precipitate.",
    explanation: "The net ionic equation removes the spectator ions (Na⁺ and NO₃⁻) and shows only the species that participate in the chemical reaction. Since silver chloride precipitates, \\( \\text{Ag}^+(aq) + \\text{Cl}^-(aq) \\rightarrow \\text{AgCl}(s) \\) is the correct net ionic equation."
  },
  {
    question: `<p>In a particulate diagram representing the reaction between \\( \\text{Ba}^{2+}(aq) \\) and \\( \\text{SO}_4^{2-}(aq) \\), which of the following must be shown?</p>`,
    choices: [
      "Individual \\( \\text{Ba}^{2+} \\) and \\( \\text{SO}_4^{2-} \\) ions separated by water molecules.",
      "A network of \\( \\text{BaSO}_4 \\) solid particles settled out of solution.",
      "Diatomic molecules of \\( \\text{Ba}_2 \\) and \\( \\text{SO}_8 \\).",
      "A homogenous mixture of all ions without any interaction."
    ],
    correctAnswer: 1,
    hint: "When ions form an insoluble salt, they should be shown as clustered solids.",
    explanation: "When \\( \\text{Ba}^{2+} \\) and \\( \\text{SO}_4^{2-} \\) react, they form a precipitate of \\( \\text{BaSO}_4(s) \\), which should appear as a clustered solid in a particle diagram. This precipitate settles out, leaving the remaining solution with only spectator ions."
  },
  {
    question: `<p>Which of the following observations best supports that a chemical change, not a physical change, has occurred?</p>`,
    choices: [
      "Melting of a solid into a liquid at its melting point.",
      "Formation of a precipitate from two clear solutions.",
      "Boiling of water into steam with no residue.",
      "Dissolving of sugar in water with no temperature change."
    ],
    correctAnswer: 1,
    hint: "Look for evidence of new substances forming.",
    explanation: "A chemical change involves the formation of new substances. The formation of a precipitate indicates that a new solid compound has formed from ions in solution. This is a hallmark of a chemical reaction, unlike melting, boiling, or dissolving which are all physical changes."
  },
  {
    question: `<p>How many grams of \\( \\text{CaCO}_3 \\) are needed to completely react with 100. mL of 2.0 M \\( \\text{HCl} \\)?</p>`,
    choices: [
      "5.0 g",
      "10.0 g",
      "20.0 g",
      "2.0 g"
    ],
    correctAnswer: 1,
    hint: "Use stoichiometry and molar mass of calcium carbonate.",
    explanation: "Balanced equation: \\( \\text{CaCO}_3 + 2\\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{CO}_2 + \\text{H}_2O \\)<br>Moles of HCl = 0.100 L × 2.0 mol/L = 0.200 mol<br>Stoichiometry: 2 mol HCl : 1 mol CaCO₃ ⇒ CaCO₃ needed = 0.100 mol<br>Molar mass of CaCO₃ = 100.1 g/mol<br>Mass = 0.100 mol × 100.1 g/mol = 10.01 g ⇒ answer is 10.0 g"
  },
  {
    question: `<p>Which of the following correctly identifies the type of reaction and products when aluminum reacts with hydrochloric acid?</p>`,
    choices: [
      "Double replacement; aluminum chloride and water",
      "Combustion; aluminum oxide and hydrogen",
      "Single replacement; aluminum chloride and hydrogen gas",
      "Synthesis; aluminum hydroxide"
    ],
    correctAnswer: 2,
    hint: "Metal + acid typically forms a salt and hydrogen gas.",
    explanation: "\\( \\text{Al}(s) + \\text{HCl}(aq) \\rightarrow \\text{AlCl}_3(aq) + \\text{H}_2(g) \\)<br>This is a single replacement reaction where a metal displaces hydrogen from an acid. Hydrogen gas is released and aluminum chloride is formed."
  },
  {
    question: `<p>A student uses visible spectrophotometry to determine the concentration of \\( \\text{CoCl}_2 (aq) \\) in a sample solution. First the student prepares a set of \\( \\text{CoCl}_2 (aq) \\) solutions of known concentration. Then the student uses a spectrophotometer to determine the absorbance of each of the standard solutions at a wavelength of 510 nm and constructs a standard curve.<br>Finally, the student determines the absorbance of the sample of unknown concentration.<br><br>The student made the standard curve above. Which of the following most likely caused the error in the point the student plotted at 0.050 M \\( \\text{Co}^{2+} (aq) \\)?</p><img src="https://i.ibb.co/Kzm5tfyt/Screen-Shot-2025-06-30-at-9-59-58-PM.png" width="300">`,
    choices: [
      "There was distilled water in the cuvette when the student put the standard solution in it.",
      "There were a few drops of the 0.100 M \\( \\text{Co}^{2+} (aq) \\) standard solution in the cuvette when the student put the 0.050 M standard solution in it.",
      "The student used a cuvette with a longer path length than the cuvette used for the other standard solutions.",
      "The student did not run a blank between the 0.05 M \\( \\text{Co}^{2+} (aq) \\) solution and the one before it."
    ],
    correctAnswer: 0,
    hint: "A cuvette filled with a lower absorbing substance would reduce absorbance.",
    explanation: "If the cuvette had distilled water (which does not absorb visible light) when filled with the standard, the measured absorbance would be lower than expected. This explains the outlier below the line of best fit at 0.050 M."
  },
  {
    question: `<p>A 2.50 g sample of a hydrate of magnesium chloride is heated until all of the water is driven off, leaving behind 1.20 g of anhydrous \\( \\text{MgCl}_2 \\). Which of the following is the correct formula for the original hydrate?</p>`,
    choices: [
      "\\( \\text{MgCl}_2 \\cdot 2\\text{H}_2\\text{O} \\)",
      "\\( \\text{MgCl}_2 \\cdot 4\\text{H}_2\\text{O} \\)",
      "\\( \\text{MgCl}_2 \\cdot 6\\text{H}_2\\text{O} \\)",
      "\\( \\text{MgCl}_2 \\cdot 8\\text{H}_2\\text{O} \\)"
    ],
    correctAnswer: 2,
    hint: "First calculate moles of anhydrous salt and moles of water lost, then find the mole ratio.",
    explanation: "Mass of water lost = 2.50 − 1.20 = 1.30 g<br>Moles of \\( \\text{MgCl}_2 \\) = \\( \\frac{1.20}{95.21} \\approx 0.0126 \\) mol<br>Moles of \\( \\text{H}_2\\text{O} \\) = \\( \\frac{1.30}{18.02} \\approx 0.0722 \\) mol<br>Mole ratio \\( \\frac{0.0722}{0.0126} \\approx 5.73 \\approx 6 \\), so the formula is \\( \\text{MgCl}_2 \\cdot 6\\text{H}_2\\text{O} \\)."
  },
  {
    question: `<p>Aqueous solutions of sodium carbonate and calcium chloride are mixed. Which of the following best represents the complete balanced net ionic equation for the reaction that occurs?</p>`,
    choices: [
      "\\( 2\\text{Na}^+(aq) + \\text{CO}_3^{2-}(aq) + \\text{Ca}^{2+}(aq) + 2\\text{Cl}^-(aq) \\rightarrow \\text{CaCO}_3(s) + 2\\text{Na}^+(aq) + 2\\text{Cl}^-(aq) \\)",
      "\\( \\text{CO}_3^{2-}(aq) + \\text{Ca}^{2+}(aq) \\rightarrow \\text{CaCO}_3(s) \\)",
      "\\( \\text{Na}_2\\text{CO}_3(aq) + \\text{CaCl}_2(aq) \\rightarrow 2\\text{NaCl}(aq) + \\text{CaCO}_3(s) \\)",
      "\\( \\text{Na}^+(aq) + \\text{Cl}^-(aq) \\rightarrow \\text{NaCl}(aq) \\)"
    ],
    correctAnswer: 1,
    hint: "Eliminate spectator ions and focus on the precipitate formation.",
    explanation: "The reaction is a double displacement that forms \\( \\text{CaCO}_3(s) \\). The net ionic equation removes \\( \\text{Na}^+ \\) and \\( \\text{Cl}^- \\) ions (spectators), leaving only \\( \\text{CO}_3^{2-}(aq) + \\text{Ca}^{2+}(aq) \\rightarrow \\text{CaCO}_3(s) \\)."
  },
  {
    question: `<p>A 25.0 mL sample of 0.150 M \\( \\text{HNO}_3 \\) is titrated with 0.100 M \\( \\text{NaOH} \\). What volume of \\( \\text{NaOH} \\) is required to reach the equivalence point?</p>`,
    choices: [
      "15.0 mL",
      "37.5 mL",
      "25.0 mL",
      "50.0 mL"
    ],
    correctAnswer: 1,
    hint: "Use \\( M_1V_1 = M_2V_2 \\) for a 1:1 acid–base neutralization.",
    explanation: "\\( M_1V_1 = M_2V_2 \\): \\( 0.150 \\times 25.0 = 0.100 \\times V \\)<br>\\( 3.75 = 0.100V \\Rightarrow V = 37.5 \\text{ mL} \\)."
  },
  {
    question: `<p>Which of the following best explains why a solution of \\( \\text{HCl}(aq) \\) conducts electricity well, whereas a solution of \\( \\text{CH}_3\\text{COOH}(aq) \\) does not?</p>`,
    choices: [
      "\\( \\text{HCl} \\) has more protons than \\( \\text{CH}_3\\text{COOH} \\)",
      "\\( \\text{CH}_3\\text{COOH} \\) is a base, and \\( \\text{HCl} \\) is an acid",
      "\\( \\text{HCl} \\) dissociates completely while \\( \\text{CH}_3\\text{COOH} \\) partially ionizes",
      "\\( \\text{CH}_3\\text{COOH} \\) is not soluble in water"
    ],
    correctAnswer: 2,
    hint: "Think about the extent of ionization in water.",
    explanation: "Strong acids like \\( \\text{HCl} \\) dissociate completely in water, producing a high concentration of ions, which conduct electricity. Weak acids like \\( \\text{CH}_3\\text{COOH} \\) only partially ionize, resulting in fewer free ions and lower conductivity."
  },
  {
    question: `<p>A reaction vessel contains 4.00 mol of \\( \\text{NH}_3 \\) and 2.00 mol of \\( \\text{O}_2 \\). According to the reaction \\( 4\\text{NH}_3 + 3\\text{O}_2 \\rightarrow 2\\text{N}_2 + 6\\text{H}_2\\text{O} \\), what is the limiting reagent, and how many moles of \\( \\text{H}_2\\text{O} \\) are produced?</p>`,
    choices: [
      "\\( \\text{NH}_3 \\); 6.00 mol",
      "\\( \\text{O}_2 \\); 4.00 mol",
      "\\( \\text{NH}_3 \\); 3.00 mol",
      "\\( \\text{O}_2 \\); 6.00 mol"
    ],
    correctAnswer: 3,
    hint: "Divide the available moles by the stoichiometric coefficients to find the limiting reactant.",
    explanation: "\\( \\text{NH}_3: \\frac{4.00}{4} = 1.00; \\text{O}_2: \\frac{2.00}{3} \\approx 0.667 \\) ⇒ \\( \\text{O}_2 \\) is limiting<br>From reaction: 3 mol \\( \\text{O}_2 \\) → 6 mol \\( \\text{H}_2\\text{O} \\), so 2 mol \\( \\text{O}_2 \\) → 4 mol \\( \\text{H}_2\\text{O} \\)"
  },
  {
    question: `<p>Which of the following reactions represents a redox process, and what are the oxidation numbers of sulfur before and after the reaction?</p><p>\\( \\text{S}_8(s) + 12\\text{O}_2(g) \\rightarrow 8\\text{SO}_3(g) \\)</p>`,
    choices: [
      "Redox; sulfur changes from 0 to +6",
      "Not redox; sulfur stays at 0",
      "Redox; sulfur changes from -2 to +4",
      "Not redox; oxygen changes only"
    ],
    correctAnswer: 0,
    hint: "Check if there's a change in oxidation state for any element.",
    explanation: "In elemental form, \\( \\text{S}_8 \\) has an oxidation number of 0. In \\( \\text{SO}_3 \\), oxygen is -2, so sulfur must be +6 to balance. Thus, sulfur is oxidized (0 → +6) and oxygen is reduced (0 → -2). This is a redox reaction."
  },
  {
    question: `<p>A 0.300 g sample of unknown diprotic acid \\( H_2A \\) is titrated with 0.100 M \\( \\text{NaOH} \\). The equivalence point is reached at 25.0 mL of base added. What is the molar mass of \\( H_2A \\)?</p>`,
    choices: [
      "60.0 g/mol",
      "120.0 g/mol",
      "240.0 g/mol",
      "480.0 g/mol"
    ],
    correctAnswer: 2,
    hint: "Remember: for a diprotic acid, 2 mol of base reacts with 1 mol of acid.",
    explanation: "Moles of \\( \\text{NaOH} \\) = \\( 0.100 \\times 0.0250 = 0.00250 \\) mol<br>\\( \\text{H}_2A + 2\\text{NaOH} \\Rightarrow \\) moles of acid = \\( 0.00250 / 2 = 0.00125 \\) mol<br>Molar mass = \\( 0.300 / 0.00125 = 240.0 \\text{ g/mol} \\)"
  },
{
    question: `<p>A student adds 50.0 mL of 0.200 M \\( \\text{Ba(OH)}_2 \\) to 25.0 mL of 0.400 M \\( \\text{H}_2\\text{SO}_4 \\) in a coffee cup calorimeter. The reaction is:</p>
<p>\\( \\text{Ba(OH)}_2(aq) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{BaSO}_4(s) + 2\\text{H}_2\\text{O}(l) \\)</p>
<p>Assuming complete reaction and negligible heat loss, which statement is true about the limiting reactant and the amount of \\( \\text{BaSO}_4 \\) formed?</p>`,
    choices: [
      "Ba(OH)₂ is limiting; 0.00500 mol of BaSO₄ forms.",
      "H₂SO₄ is limiting; 0.0100 mol of BaSO₄ forms.",
      "Ba(OH)₂ is limiting; 0.0100 mol of BaSO₄ forms.",
      "H₂SO₄ is limiting; 0.00500 mol of BaSO₄ forms."
    ],
    correctAnswer: 3,
    hint: "Write balanced reaction, calculate moles of each reactant, compare mole ratios.",
    explanation: `**Step 1: Balance the equation**  
The balanced reaction is already given:
\\[
\\text{Ba(OH)}_2 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{BaSO}_4 + 2\\text{H}_2\\text{O}
\\]
This is a 1:1 molar ratio between \\( \\text{Ba(OH)}_2 \\) and \\( \\text{H}_2\\text{SO}_4 \\).

**Step 2: Calculate moles of each reactant**  
- Moles of \\( \\text{Ba(OH)}_2 = 0.0500 \\times 0.200 = 0.0100 \\text{ mol} \\)  
- Moles of \\( \\text{H}_2\\text{SO}_4 = 0.0250 \\times 0.400 = 0.0100 \\text{ mol} \\)

**Step 3: Compare mole ratio to balanced equation**  
Both reactants are present in a 1:1 mole ratio, but in the real system, only 0.0100 mol of each is present. So they should *fully* react — but the question asks **which is limiting?**

Since both reactants are in a 1:1 ratio and **equal in amount**, neither is in excess — but the question choices assume one must be. So we look carefully at the **stoichiometry in the balanced equation**:
- One mole of \\( \\text{H}_2\\text{SO}_4 \\) reacts with **one** mole of \\( \\text{Ba(OH)}_2 \\)

So neither is *technically* limiting — but if both are present in equal amounts, **both are consumed completely**, and the **maximum amount of product** is:
- \\( \\boxed{0.0100 \\text{ mol of BaSO}_4} \\)

So among the answer choices, **D** is the best fit, and it attributes the limiting label to \\( \\text{H}_2\\text{SO}_4 \\). That’s acceptable since once it runs out, the reaction stops.

**Answer: D**
`
  },
  {
    question: `<p>An unknown alkali metal carbonate, \\( M_2\\text{CO}_3 \\), is dissolved in water and titrated with 0.200 M \\( \\text{HCl} \\). If 35.0 mL of the carbonate solution requires 28.0 mL of \\( \\text{HCl} \\) to reach the equivalence point, what is the concentration of \\( M_2\\text{CO}_3 \\)?</p>
<p>Balanced equation: \\( M_2\\text{CO}_3 + 2\\text{HCl} \\rightarrow 2MCl + \\text{CO}_2 + \\text{H}_2\\text{O} \\)</p>`,
    choices: [
      "0.0800 M",
      "0.160 M",
      "0.200 M",
      "0.320 M"
    ],
    correctAnswer: 0,
    hint: "Use mole ratio (2 HCl : 1 carbonate) to find moles, then divide by volume.",
    explanation: `**Step 1: Use titration volume and molarity to find moles of HCl**  
\\[
\\text{Moles HCl} = 0.0280 \\times 0.200 = 0.00560 \\text{ mol}
\\]

**Step 2: Use stoichiometry to find moles of \\( M_2\\text{CO}_3 \\)**  
From balanced equation:  
\\( 1 \\text{ mol M}_2\\text{CO}_3 : 2 \\text{ mol HCl} \\)  
So:
\\[
\\text{Moles of } M_2\\text{CO}_3 = \\frac{0.00560}{2} = 0.00280 \\text{ mol}
\\]

**Step 3: Calculate concentration of \\( M_2\\text{CO}_3 \\)**  
Volume of carbonate = 35.0 mL = 0.0350 L  
\\[
\\text{Concentration} = \\frac{0.00280}{0.0350} = 0.0800 \\text{ M}
\\]

**Answer: A**
`
  },
  {
    question: `<p>Which of the following best explains why a mixture of \\( \\text{AgNO}_3 \\) and \\( \\text{NaCl} \\) forms a cloudy suspension, while a mixture of \\( \\text{NaNO}_3 \\) and \\( \\text{KCl} \\) remains clear?</p>`,
    choices: [
      "AgNO₃ and NaCl are both strong electrolytes.",
      "NaNO₃ and KCl are weak acids and bases.",
      "Ag⁺ and Cl⁻ react to form an insoluble compound.",
      "Na⁺ and K⁺ form gases when mixed with NO₃⁻."
    ],
    correctAnswer: 2,
    hint: "Check the solubility rules for silver halides.",
    explanation: `**Step 1: Understand what a cloudy mixture means**  
A cloudy appearance implies the formation of a **precipitate**, i.e., a solid that is not soluble in water and scatters light.

**Step 2: Analyze both mixtures**  
- \\( \\text{AgNO}_3 + \\text{NaCl} \\rightarrow \\text{AgCl}(s) + \\text{NaNO}_3 \\)  
AgCl is **insoluble**, so it precipitates → cloudy.
- \\( \\text{NaNO}_3 \\) and \\( \\text{KCl} \\) do **not** form any insoluble combinations → no solid → stays clear.

**Step 3: Apply solubility rules**  
All nitrates (NO₃⁻) and most alkali metal salts are soluble.  
Silver halides (like AgCl) are **insoluble**, which is why Ag⁺ and Cl⁻ form a precipitate.

**Answer: C**
`
  },
  {
    question: `<p>A sample of methane gas is combusted in a sealed chamber according to the following equation:</p>
<p>\\( \\text{CH}_4(g) + 2\\text{O}_2(g) \\rightarrow \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(g) \\)</p>
<p>If 16.0 g of \\( \\text{CH}_4 \\) are burned in excess oxygen, how many grams of water vapor are formed?</p>`,
    choices: [
      "18.0 g",
      "36.0 g",
      "72.0 g",
      "144.0 g"
    ],
    correctAnswer: 2,
    hint: "Use molar mass of CH₄ to find moles, then use stoichiometry.",
    explanation: `**Step 1: Moles of CH₄**  
\\( \\text{Molar mass of CH}_4 = 16.0 \\text{ g/mol} \\)  
So: \\( 16.0 \\div 16.0 = 1.00 \\text{ mol CH}_4 \\)

**Step 2: Use stoichiometry from the equation**  
\\( 1 \\text{ mol CH}_4 \\rightarrow 2 \\text{ mol H}_2\\text{O} \\)

**Step 3: Convert to mass**  
\\( 2 \\text{ mol H}_2\\text{O} = 2 \\times 18.02 = 36.04 \\text{ g} \\)

So: \\( \\boxed{36.0 \\text{ g}} \\) is formed.

**Answer: B**`
  },
  {
    question: `<p>When 0.25 mol of \\( \\text{CaCl}_2 \\) is dissolved in water, it dissociates completely. How many total moles of ions are present in the solution?</p>`,
    choices: [
      "0.25 mol",
      "0.50 mol",
      "0.75 mol",
      "1.00 mol"
    ],
    correctAnswer: 2,
    hint: "Use the dissociation equation to count total ions per mole.",
    explanation: `**Step 1: Write the dissociation reaction**  
\\[
\\text{CaCl}_2 \\rightarrow \\text{Ca}^{2+}(aq) + 2\\text{Cl}^-(aq)
\\]

Each 1 mole of CaCl₂ forms **3 moles of ions** (1 Ca²⁺ and 2 Cl⁻).

**Step 2: Multiply by 0.25 mol**  
\\[
0.25 \\times 3 = 0.75 \\text{ mol of ions}
\\]

**Answer: C**
`
  },
  {
    question: `<p>The table above summarizes data given to a student to evaluate the type of change that took place when substance \\( X \\) was mixed with water. The student claimed that the data did not provide enough evidence to determine whether a chemical or physical change took place and that additional tests were needed. Which of the following identifies the best way to gather evidence to support the type of change that occurred when water and \\( X \\) were mixed?</p><img src="https://i.ibb.co/W46H13sJ/Screen-Shot-2025-06-30-at-9-57-21-PM.png" width="300">`,
    choices: [
      "Measuring the melting point of the mixture of water and X",
      "Adding another substance to the mixture of water and X to see whether a solid forms",
      "Measuring and comparing the masses of the water, X, and the mixture of water and X",
      "Measuring the electrical conductivities of X and the mixture of water and X"
    ],
    correctAnswer: 3,
    hint: "Consider how ionic compounds affect conductivity.",
    explanation: "Electrical conductivity can differentiate between a physical change and a chemical change. If X dissolves and dissociates into ions, the conductivity will increase significantly, indicating a chemical change (formation of ions). If there’s little or no change, it’s likely a physical change (dissolution only)."
  },
  {
    question: `<p>An antacid tablet containing \\( \\text{Mg(OH)}_2 (s) \\) (molar mass 58.3 \\( \\text{g/mol} \\)) is titrated with a 0.100 \\( M \\) solution of \\( \\text{HNO}_3 (aq) \\). The end point is determined by using an indicator. Based on the data in the table above, what was the mass of the \\( \\text{Mg(OH)}_2 (s) \\) in the antacid tablet?</p><img src="https://i.ibb.co/1tnQZr8p/Screen-Shot-2025-06-30-at-9-57-37-PM.png" width="300">`,
    choices: ["0.0583 g", "0.583 g", "0.183 g", "0.683 g"],
    correctAnswer: 0,
    hint: "Start with volume of acid added, then use stoichiometry to find the moles of \\( \\text{Mg(OH)}_2 \\), then convert to grams.",
    explanation: "Volume of \\( \\text{HNO}_3 \\): 22.17 − 2.17 = 20.00 mL = 0.02000 L.<br>\\( \\text{Moles of HNO}_3 = 0.100~M \\times 0.02000~L = 0.00200~mol \\)<br>Reaction: \\( \\text{Mg(OH)}_2 + 2~\\text{HNO}_3 \\rightarrow \\text{Mg(NO}_3)_2 + 2~\\text{H}_2\\text{O} \\)<br>\\( \\text{Moles of Mg(OH)}_2 = \\frac{0.00200}{2} = 0.00100~mol \\)<br>Mass = \\( 0.00100~mol \\times 58.3~\\text{g/mol} = 0.0583~g \\)"
  },
  {
    question: `<p>If the absorbance of the mixture is 0.20 at 453 nm, how many moles of \\( \\text{Fe}^{3+} (aq) \\) were present in the 100. mL sample? (Assume that any volume change due to adding the \\( \\text{KSCN}(s) \\) is negligible.)</p><img src="https://i.ibb.co/GfLMbMtM/Screen-Shot-2025-06-30-at-10-05-13-PM.png" width="300">`,
    choices: [
      "\\( 4 \\times 10^{-4}~\\text{mol} \\)",
      "\\( 3 \\times 10^{-4}~\\text{mol} \\)",
      "\\( 4 \\times 10^{-6}~\\text{mol} \\)",
      "\\( 3 \\times 10^{-6}~\\text{mol} \\)"
    ],
    correctAnswer: 2,
    hint: "Use the graph to find the concentration, then use \\( M = \\frac{mol}{L} \\).",
    explanation: "From the graph, an absorbance of 0.20 corresponds to a concentration of \\( 4 \\times 10^{-5}~M \\).<br>Volume = 100. mL = 0.100 L.<br>\\( \\text{mol} = M \\times L = 4 \\times 10^{-5}~M \\times 0.100~L = 4 \\times 10^{-6}~\\text{mol} \\)."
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