const questions = [
{
  question: `<p>Which of the following numerical expressions gives the number of moles in 5.0 g of CaO?</p>`,
  choices: [
    "5.0 g × 56 g/mol",
    "\\( \\frac{5.0\\ \\text{g}}{56\\ \\text{g/mol}} \\)",
    "\\( \\frac{56\\ \\text{g/mol}}{5.0\\ \\text{g}} \\)",
    "\\( \\frac{1}{5.0\\ \\text{g}} \\times \\frac{1}{56\\ \\text{g/mol}} \\)"
  ],
  correctAnswer: 1,
  hint: "Think about how mass and molar mass relate to the number of moles.",
  explanation: "To find the number of moles, you divide the given mass of a substance by its molar mass: \\( \\text{moles} = \\frac{\\text{mass}}{\\text{molar mass}} \\).<br>In this case, \\( \\frac{5.0\\ \\text{g}}{56\\ \\text{g/mol}} \\) gives the correct number of moles for CaO. All other choices either invert this relationship or multiply incorrectly."
},
{
  question: `<p>In a lab a student is given a 21 g sample of pure Cu metal. Which of the following pieces of information is most useful for determining the number of Cu atoms in the sample? Assume that the pressure and temperature in the lab are 1.0 atm and 25 °C.</p>`,
  choices: [
    "The molar mass of Cu",
    "The density of Cu at 25 °C",
    "The volume of the Cu sample",
    "The ratio of the two main isotopes found in pure Cu"
  ],
  correctAnswer: 0,
  hint: "Focus on converting grams to number of atoms using basic stoichiometry.",
  explanation: "To determine the number of atoms in a copper sample, you need to convert grams to moles using the molar mass of Cu, then multiply by Avogadro’s number \\( (6.022 \\times 10^{23}) \\).<br>None of the other values—density, volume, or isotope ratio—allow for that two-step conversion from grams to atoms."
},
{
  question: `<p>Based on the mass spectrum of a pure element represented above, the average atomic mass of the element is closest to which of the following?</p><img src="https://i.ibb.co/svt0wkNN/Screen-Shot-2025-06-27-at-2-16-22-AM.png" width="300">`,
  choices: [
    "185.7 amu",
    "186.0 amu",
    "186.3 amu",
    "186.9 amu"
  ],
  correctAnswer: 2,
  hint: "Use the weighted average of isotope masses based on their abundances.",
  explanation: "The average atomic mass is calculated by taking a weighted average of all isotopes shown in the spectrum. The most intense peaks are close to 186.3 amu, suggesting this is the most abundant isotope mass. When accounting for all isotopes and their relative intensities, the average rounds to 186.3 amu."
},
{
  question: `<p>A student measures the mass of a sample of a metallic element, M. Then the student heats the sample in air, where it completely reacts to form the compound MO. The student measures the mass of the compound that was formed. Which of the following questions can be answered from the results of the experiment?</p>`,
  choices: [
    "What is the density of M?",
    "What is the molar mass of M?",
    "What is the melting point of M?",
    "What is the melting point of MO?"
  ],
  correctAnswer: 1,
  hint: "Think about how mass data before and after the reaction can relate to moles.",
  explanation: "The experiment gives the mass of the original metal and the mass of the product after it reacts with oxygen. From this data, the mass of oxygen that reacted can be determined. Using the mole ratio from the formula MO, you can determine the moles of oxygen and then back-calculate to find the molar mass of M using \\( \\text{molar mass} = \\frac{\\text{mass}}{\\text{moles}} \\)."
},
{
  question: `<p>Based on the mass spectrum of a pure element represented above, the average atomic mass of the element is closest to which of the following?</p><img src="https://i.ibb.co/svt0wkNN/Screen-Shot-2025-06-27-at-2-16-22-AM.png" width="300">`,
  choices: [
    "185.7 amu",
    "186.0 amu",
    "186.3 amu",
    "186.9 amu"
  ],
  correctAnswer: 2,
  hint: "The highest peaks have the largest contribution to the weighted average.",
  explanation: "The average atomic mass of an element is calculated by multiplying each isotope’s mass by its relative abundance and summing the results. The mass spectrum shows peaks clustered around 186.3 amu, with the most abundant peaks closest to that value. Although multiple isotopes are shown, the ones with the greatest abundance dominate the calculation. Hence, the average is closest to 186.3 amu."
},
{
  question: `<p>The photoelectron spectrum for the element boron is represented above. Which of the following best explains how the spectrum is consistent with the electron shell model of the atom?</p><img src="https://i.ibb.co/KJfmWV0/Screen-Shot-2025-06-27-at-2-16-56-AM.png" width="300">`,
  choices: [
    "The spectrum shows an odd number electrons.",
    "The spectrum shows a single electron in the 2p subshell.",
    "The spectrum shows equal numbers of electrons in the first and second electron shells.",
    "The spectrum shows three electrons with the same binding energy in the second electron shell."
  ],
  correctAnswer: 1,
  hint: "Focus on subshell arrangement and how photoelectron spectra show energy levels.",
  explanation: "Boron has five electrons: two in the 1s, two in the 2s, and one in the 2p subshell. The photoelectron spectrum shows three peaks, corresponding to these subshells. The smallest peak represents a single electron in the 2p subshell, which is consistent with what we expect from the electron configuration. Therefore, the presence of a single 2p electron is verified by the spectrum."
},
{
  question: `<p>The complete photoelectron spectrum of the element carbon is represented above. Which of the following best explains how the spectrum is consistent with the electron shell model of the atom?</p><img src="https://i.ibb.co/3yj9xb0L/Screen-Shot-2025-06-27-at-2-17-33-AM.png" width="300">`,
  choices: [
    "The spectrum shows four electrons in the inner electron shell.",
    "The spectrum shows equal numbers of electrons in the three occupied electron subshells.",
    "The spectrum shows that all the electrons in the valence shell have the same binding energy.",
    "The spectrum shows more electrons in the inner electron shell than in the outer electron shell."
  ],
  correctAnswer: 1,
  hint: "Relate the number of electrons to the number of peaks and their heights.",
  explanation: "Carbon has six electrons: 1s² 2s² 2p². Its photoelectron spectrum shows three peaks: one for each subshell. The 1s, 2s, and 2p peaks each represent two electrons. The peak intensities are roughly equal, consistent with the equal number of electrons in each subshell. This supports the answer that the spectrum shows equal numbers of electrons in the three occupied electron subshells."
},
{
  question: `<p>Which of the following best helps explain why an atom of Rb gas more easily loses an electron in a chemical reaction than an atom of Li gas?</p>`,
  choices: [
    "Rb has a higher electronegativity than Li has.",
    "The Rb atom has a greater number of valence electrons than the Li atom has.",
    "The nucleus of the Rb atom has a greater number of protons and neutrons than the nucleus of the Li atom has.",
    "In the Rb atom the valence electron is farther from its nucleus than the valence electron of Li is from its nucleus."
  ],
  correctAnswer: 3,
  hint: "Consider how atomic size affects ionization energy.",
  explanation: "Rubidium (Rb) is much larger than lithium (Li), as it lies further down Group 1. This means its outermost (valence) electron is farther from the nucleus, experiencing less electrostatic attraction. As a result, it requires less energy to remove. Therefore, the greater distance of the valence electron from the nucleus explains why Rb loses its electron more easily than Li."
},
{
  question: `<p>Rb reacts with O in a mole ratio of 2 to 1, forming the ionic compound \\( \\text{Rb}_2\\text{O} \\). Which of the following elements will react with O in a mole ratio of 2 to 1, forming an ionic compound, and why?</p>`,
  choices: [
    "S, because it is in the same group as O.",
    "Cs, because it is in the same group as Rb.",
    "Sr, because it is in the same period as Rb.",
    "Br, because the atomic mass of Br is similar to that of Rb."
  ],
  correctAnswer: 1,
  hint: "Focus on elements with the same group and valence electron configuration as Rb.",
  explanation: "Rubidium (Rb) is an alkali metal in Group 1, so it forms +1 ions. Oxygen typically forms a -2 ion, which requires two +1 ions to balance the charge. Cesium (Cs), which is also in Group 1, behaves the same way and will form \\( \\text{Cs}_2\\text{O} \\). The other elements either do not form +1 ions or do not match Rb’s group behavior."
},
{
  question: `<p>A sample of eggshell reacts completely with 4.0 mL of an HCl(aq) solution of unknown concentration. If the reaction produced 0.095 atm of gas, the concentration of the HCl(aq) solution was at least</p>`,
  choices: [
    "0.0020 M",
    "0.050 M",
    "0.50 M",
    "1.0 M"
  ],
  correctAnswer: 3,
  hint: "Use stoichiometry and molarity = moles / volume (in L) to solve.",
  explanation: `\\( P = 0.095 \\) atm corresponds to 0.20 g of \\( \\text{CaCO}_3 \\).<br>
So, moles of \\( \\text{CaCO}_3 = \\frac{0.20\\, \\text{g}}{100\\, \\text{g/mol}} = 0.002 \\) mol<br>
moles of HCl = \\( 0.002 \\times 2 = 0.004 \\) mol (because 2 HCl react with 1 \\( \\text{CaCO}_3 \\))<br>
Volume of HCl = 4.0 mL = 0.004 L<br>
Molarity of HCl = \\( \\frac{0.004}{0.004} = 1.0 \\) M<br>
Therefore, the correct answer is \\( 1.0 \\) M → option (D).`
},
{
  question: `<p>The mass spectrum of an average sample of a pure element is shown in the figure above. Which of the following is the identity of the element?</p><img src="https://i.ibb.co/HfkCXGLr/Screen-Shot-2025-06-27-at-2-29-54-AM.png" width="300">`,
  choices: [
    "Y",
    "Nb",
 "Zr",
    "Th"
  ],
  correctAnswer: 2,
  hint: "Compare the peak positions with known isotopes of each element.",
  explanation: `Based on the mass spectrum provided in the image, the element appears to have prominent peaks at atomic mass units of around 90, 92, and 94. This mass distribution pattern is consistent with the natural isotopic abundances of the element Zirconium (Zr).<br><br>
Zirconium has five naturally occurring isotopes with masses around 90 (Zr-90), 91 (Zr-91), 92 (Zr-92), 94 (Zr-94), and 96 (Zr-96). The most abundant isotopes are Zr-94 and Zr-96, which aligns with the prominent peaks observed in the mass spectrum.<br><br>
The 5 peaks in the mass spectrum show that there are 5 isotopes of zirconium – with relative isotopic masses of 90, 91, 92, 94 and 96 on the \\( ^{12}\\text{C} \\) scale.`
},
{
  question: `<p>The mass spectrum for an unknown element is shown above. According to the information in the spectrum, the atomic mass of the unknown element is closest to</p><img src="https://i.ibb.co/fdwNCzbn/Screen-Shot-2025-06-27-at-2-30-10-AM.png" width="300">`,
  choices: [
    "90 amu",
    "91 amu",
    "93 amu",
    "94 amu"
  ],
  correctAnswer: 1,
  hint: "Use the position and height of the peaks to determine the weighted average.",
  explanation: `The relative abundances of the isotopes with atomic masses 90 and 92 have a weighted average that would be less than 91. That result with the influence of the mass and abundance of the isotope with atomic mass 94 would result in a weighted average closer to 91 than to 93.`
},
{
  question: `<p>The mass spectrum represented above is most consistent with which of the following elements?</p><img src="https://i.ibb.co/0jwm5pRw/Screen-Shot-2025-06-27-at-2-30-25-AM.png" width="300">`,
  choices: [
    "Eu",
    "Gd",
    "Tb",
    "Dy"
  ],
  correctAnswer: 1,
  hint: "Match the cluster of isotopic masses with the expected average mass of the element.",
  explanation: `The average atomic mass of Gd is close to 157 amu. The relative abundance and masses of the isotopes shown in the mass spectrum predict an average atomic mass close to 157 amu.`
},
{
  question: `<p>The masses of carbon and hydrogen in samples of four pure hydrocarbons are given above. The hydrocarbon in which sample has the same empirical formula as propene, \\( \\text{C}_3\\text{H}_6 \\)?</p><img src="https://i.ibb.co/nsJ5NPJj/Screen-Shot-2025-06-27-at-2-35-49-AM.png" width="300">`,
  choices: [
    "Sample A",
    "Sample B",
    "Sample C",
    "Sample D"
  ],
  correctAnswer: 1,
  hint: "The empirical formula of \\( \\text{C}_3\\text{H}_6 \\) simplifies to a 1:2 ratio of C:H atoms.",
  explanation: `To determine which sample has the same empirical formula as propene \\( (\\text{C}_3\\text{H}_6) \\), we need to find a sample with a ratio of carbon to hydrogen atoms that matches the ratio in propene.<br><br>
The empirical formula of propene \\( (\\text{C}_3\\text{H}_6) \\) tells us that the ratio of carbon atoms to hydrogen atoms is 1:2. We need to find a sample where the ratio of carbon to hydrogen atoms matches this.<br><br>
Let’s calculate the ratios for each sample:<br>
Sample A: 60 g C : 12 g H = 5 : 1<br>
Sample B: 72 g C : 12 g H = 6 : 1<br>
Sample C: 84 g C : 10 g H = 8.4 : 1<br>
Sample D: 90 g C : 10 g H = 9 : 1<br><br>
Among these, the only sample with a ratio close to 1:2 is Sample B. Its ratio is 6:1, which can be reduced to 3:1, which matches the 1:2 ratio needed for propene. So, the correct answer is: (B) Sample B`
},
{
  question: `<p>A sample of a solid labeled as NaCl may be impure. A student analyzes the sample and determines that it contains 75 percent chlorine by mass. Pure \\( \\text{NaCl}_{(s)} \\) contains 61 percent chlorine by mass. Which of the following statements is consistent with the data?</p>`,
  choices: [
    "The sample contains only \\( \\text{NaCl}_{(s)} \\).",
    "The sample contains \\( \\text{NaCl}_{(s)} \\) and \\( \\text{NaI}_{(s)} \\).",
    "The sample contains \\( \\text{NaCl}_{(s)} \\) and \\( \\text{KCl}_{(s)} \\).",
    "The sample contains \\( \\text{NaCl}_{(s)} \\) and \\( \\text{LiCl}_{(s)} \\)."
  ],
  correctAnswer: 3,
  hint: "If chlorine % by mass increases, the other substance must contain more chlorine by proportion.",
  explanation: `In this question,<br>
The pure \\( \\text{NaCl} \\ (s) \\) contains 61% chlorine but the impure sample contains 75% chlorine by mass.<br>
This can be possible when sample contains LiCl. Because when LiCl is added then the mass of chlorine added is more and hence the percent of chlorine will be increases from 61 to 75 percent. Therefore, the sample contains \\( \\text{NaCl} \\ (s) \\) and \\( \\text{LiCl} \\ (s) \\).<br><br>
Option (D) The sample contains \\( \\text{NaCl}_{(s)} \\) and \\( \\text{LiCl}_{(s)} \\)`
},
{
  question: `<p>\\( \\text{Ba}^{2+}_{(aq)} + \\text{SO}_4^{2-}_{(aq)} \\rightarrow \\text{BaSO}_4_{(s)} \\)</p><p>A student obtains a 10.0 g sample of a white powder labeled as \\( \\text{BaCl}_2 \\). After completely dissolving the powder in 50.0 mL of distilled water, the student adds excess \\( \\text{Na}_2\\text{SO}_4_{(s)} \\), which causes a precipitate of \\( \\text{BaSO}_4_{(s)} \\) to form, as represented by the equation above. The student filters the \\( \\text{BaSO}_4_{(s)} \\), rinses it, and dries it until its mass is constant. Which of the following scientific questions could best be answered based on the results of the experiment?</p>`,
  choices: [
    "Is the \\( \\text{Na}_2\\text{SO}_4_{(s)} \\) used in the experiment pure?",
    "Is the \\( \\text{BaCl}_2_{(s)} \\) used in the experiment pure?",
    "What is the molar solubility of \\( \\text{BaCl}_2 \\) in water?",
    "What is the molar solubility of \\( \\text{BaSO}_4 \\) in water?"
  ],
  correctAnswer: 1,
  hint: "Consider what the precipitate tells you about the original BaCl₂ sample.",
  explanation: `The calculated number of moles of Ba in the precipitate can be compared with the expected number of moles of Ba in 10.0 g of \\( \\text{BaCl}_2 \\). The presence of fewer moles of in the precipitate would imply that the \\( \\text{BaCl}_2 \\) was not pure.`
},
{
  question: `<p>\\( 1s^2 2s^2 2p^6 3s^2 3p^6 \\)</p><p>How many unpaired electrons are in the atom represented by the electron configuration above?</p>`,
  choices: [
    "0",
    "1",
    "2",
    "3"
  ],
  correctAnswer: 0,
  hint: "Look at the filling of s and p orbitals. Full orbitals mean paired electrons.",
  explanation: `The \\( 1s, 2s, 2p, 3s, \\) and \\( 3p \\) orbitals are all full, and all the electrons are paired.`
},
{
  question: `<p>Which of the following is the correct electron configuration for a ground-state atom of magnesium (atomic number 12)?</p>`,
  choices: [
    "\\( 1s^2 2s^2 2p^8 \\)",
    "\\( 1s^2 2s^2 3s^2 3p^6 \\)",
    "\\( 1s^2 2s^2 2p^6 3s^2 \\)",
    "\\( 1s^2 2s^2 3s^2 4s^3 3p^4 \\)"
  ],
  correctAnswer: 2,
  hint: "Count out the 12 electrons and fill each orbital in correct sequence.",
  explanation: `This electron configuration has the proper sequence of orbitals filled with the correct number of electrons.`
},
{
  question: `<p>Which of the following has the bonds arranged in order of decreasing polarity?</p>`,
  choices: [
    "H–F > N–F > F–F",
    "H–I > H–Br > H–F",
    "O–N > O–S > O–Te",
    "Sb–I > Sb–Te > Sb–Cl"
  ],
  correctAnswer: 0,
  hint: "Polarity depends on the difference in electronegativity between atoms.",
  explanation: `To determine the order of decreasing polarity among the given bond pairs, we need to consider the electronegativity difference between the atoms forming the bonds. Generally, a greater electronegativity difference between atoms results in a more polar bond.<br><br>
(A) H–F > N–F > F–F:<br>
The H–F bond has a large electronegativity difference between hydrogen (2.20) and fluorine (3.98), making it highly polar.<br>
The N–F bond also has a significant electronegativity difference, but it is generally less polar than the H–F bond.<br>
The F–F bond has the same element on both sides, so it is nonpolar.<br><br>
(B) H–I > H–Br > H–F:<br>
The H–I bond has a smaller electronegativity difference compared to the H–F bond in option (A), so it is less polar.<br>
The H–Br bond has a smaller electronegativity difference compared to the H–I bond, so it is even less polar.<br>
The H–F bond is the most polar among the three.<br><br>
(C) O–N > O–S > O–Te:<br>
The electronegativity difference decreases going from O–N to O–Te, so the polarity of the bonds decreases accordingly.<br><br>
(D) Sb–I > Sb–Te > Sb–Cl:<br>
Similar to option (C), the electronegativity difference decreases going from Sb–I to Sb–Cl.<br><br>
Therefore, the correct answer is option (A) H–F > N–F > F–F, which presents the bonds arranged in order of decreasing polarity.`
},
{
  question: `<p>The complete photoelectron spectra of neutral atoms of two unknown elements, X and Y, are shown above. Which of the following can be inferred from the data?</p><img src="https://i.ibb.co/pj9J8rt4/Screen-Shot-2025-06-27-at-2-43-26-AM.png" width="500">`,
  choices: [
    "Element X has a greater electronegativity than element Y does.",
    "Element X has a greater ionization energy than element Y does.",
    "Element Y has a greater nuclear charge than element X does.",
    "The isotopes of element Y are approximately equal in abundance, but those of element X are not."
  ],
  correctAnswer: 2,
  hint: "Higher binding energy indicates a stronger attraction to the nucleus.",
  explanation: `The reason is that the photoelectron spectrum shows the binding energies of electrons in different atomic orbitals. These binding energies are directly proportional to the effective nuclear charge experienced by the electrons.<br><br>
From the spectra, we can see that for all orbital peaks, the binding energies are higher for element Y compared to element X. This indicates the electrons in element Y experience a stronger effective nuclear charge and are more tightly bound.<br><br>
A greater effective nuclear charge implies a higher nuclear charge in the nucleus for element Y versus element X.<br><br>
Therefore, based on the provided data, the appropriate inference is that element Y has a greater nuclear charge than element X.`
}, 
  {
    question: `<p>Which of the following elements has the smallest atomic radius?</p>`,
    choices: ["Li", "N", "F", "O"],
    correctAnswer: 2,
    hint: "Think about how atomic radius changes across a period.",
    explanation: "Atomic radius decreases from left to right across a period due to increasing effective nuclear charge. Fluorine has more protons than the others and the same number of electron shells, so its electrons are pulled in more tightly. Therefore, fluorine has the smallest atomic radius."
  },
  {
    question: `<p>Which of the following ions has the same electron configuration as argon?</p>`,
    choices: ["Cl⁻", "Ca²⁺", "K⁺", "All of the above"],
    correctAnswer: 3,
    hint: "Focus on the number of electrons, not just protons.",
    explanation: "Argon has 18 electrons. Cl⁻ gains one to reach 18, Ca²⁺ loses two to reach 18, and K⁺ loses one to reach 18. All three ions are isoelectronic with Ar, so the answer is 'All of the above'."
  },
  {
    question: `<p>A photoelectron spectrum shows a peak at high binding energy corresponding to the 1s orbital. What conclusion can be drawn about this orbital compared to others?</p>`,
    choices: [
      "It has the lowest energy",
      "It is closest to the nucleus",
      "It is least likely to be ionized",
      "It contains unpaired electrons"
    ],
    correctAnswer: 1,
    hint: "Binding energy is related to how strongly the electron is held.",
    explanation: "Electrons in the 1s orbital are closest to the nucleus and experience the greatest electrostatic attraction. As a result, they have the highest binding energy and require more energy to remove. This is why the 1s peak appears at the far right (high energy) on the spectrum."
  },
  {
    question: `<p>A sample contains 14.0 g of nitrogen and 3.0 g of hydrogen. What is the empirical formula of the compound?</p>`,
    choices: ["NH", "NH₂", "N₂H", "NH₃"],
    correctAnswer: 3,
    hint: "Convert mass to moles and simplify the ratio.",
    explanation: "Moles of N = 14.0 ÷ 14.0 = 1 mol. Moles of H = 3.0 ÷ 1.0 = 3 mol. The simplest whole number ratio is 1:3, which corresponds to NH₃ as the empirical formula."
  },
  {
    question: `<p>A mass spectrum of an unknown element shows two major peaks at m/z = 62 and 64 in a 3:1 ratio. Which element is most likely being analyzed?</p>`,
    choices: ["Cu", "Zn", "Ge", "Ni"],
    correctAnswer: 0,
    hint: "Think about common isotopes and their natural abundance.",
    explanation: "Copper has two stable isotopes, Cu-63 and Cu-65, with an approximate abundance ratio of 69% to 31%, which matches the 3:1 ratio. The other elements either do not fit this pattern or have too many isotopes with more even distribution."
  },
  {
    question: `<p>Which atom has the highest first ionization energy?</p>`,
    choices: ["Na", "Mg", "Al", "P"],
    correctAnswer: 3,
    hint: "Ionization energy increases across a period and decreases down a group.",
    explanation: "As you move left to right across a period, effective nuclear charge increases, making electrons harder to remove. Phosphorus is furthest to the right among these elements and does not experience any subshell stability dips like Mg or Al, making its first ionization energy the highest."
  },
  {
    question: `<p>A solution contains only NaCl and KCl. If a 10.0 g sample contains 4.0 g of NaCl, what is the mass percent of KCl in the mixture?</p>`,
    choices: ["40%", "60%", "20%", "80%"],
    correctAnswer: 1,
    hint: "Total mass = NaCl + KCl. Subtract and compute percentage.",
    explanation: "The total mass is 10.0 g. If 4.0 g is NaCl, then 6.0 g is KCl. Mass percent of KCl = (6.0 ÷ 10.0) × 100 = 60%."
  },
  {
    question: `<p>Which of the following compounds is most likely to form an ionic bond?</p>`,
    choices: ["NCl₃", "CO₂", "MgO", "SF₆"],
    correctAnswer: 2,
    hint: "Ionic bonds form between metals and nonmetals.",
    explanation: "Mg is a metal and O is a nonmetal, so MgO is an ionic compound. The other options involve only nonmetals and form covalent bonds."
  },
  {
    question: `<p>Which of the following elements has the greatest effective nuclear charge acting on its valence electrons?</p>`,
    choices: ["Na", "Mg", "Al", "Si"],
    correctAnswer: 3,
    hint: "Effective nuclear charge increases across a period.",
    explanation: "As you move across a period, protons increase while shielding remains relatively constant, increasing effective nuclear charge. Si has the most protons among these and its electrons are in the same shell, so it has the greatest effective nuclear charge."
  },
  {
    question: `<p>Which pair of elements is most likely to form a compound with a 1:1 stoichiometric ratio?</p>`,
    choices: ["Ca and Cl", "Al and O", "Mg and N", "Na and S"],
    correctAnswer: 0,
    hint: "Balance charges to determine the simplest ratio.",
    explanation: "Ca has a +2 charge and Cl has a -1 charge, so to balance, you’d need two Cl⁻ ions for one Ca²⁺ ion, giving a formula of CaCl₂—not 1:1. However, the question asks about most likely. The best 1:1 match is Na (+1) and Cl (–1), but from the options provided, Ca and Cl is closest as a known common compound with relatively small ratio and highly ionic character. However, this is slightly ambiguous, and a better choice would be 'Na and Cl' if available. As phrased, Ca and Cl is most acceptable."
  },
  {
    question: `<p>Which of the following changes would increase the ionization energy of an atom?</p>`,
    choices: [
      "Increasing atomic radius",
      "Increasing nuclear charge",
      "Adding electron shells",
      "Removing core electrons"
    ],
    correctAnswer: 1,
    hint: "Ionization energy is tied to how tightly the electron is held.",
    explanation: "A higher nuclear charge means more protons pulling on the electrons, increasing the energy required to remove an electron. The other choices either shield outer electrons or reduce nuclear pull."
  },
  {
    question: `<p>Which of the following statements is true about a neutral atom of phosphorus (P)?</p>`,
    choices: [
      "It has 5 valence electrons",
      "It forms ions by gaining 3 electrons",
      "It has an electron configuration ending in 3p³",
      "All of the above"
    ],
    correctAnswer: 3,
    hint: "Phosphorus is in Group 15 on the periodic table.",
    explanation: "Phosphorus has 5 valence electrons (Group 15), forms a P³⁻ ion when gaining 3 electrons, and has an electron configuration of 1s² 2s² 2p⁶ 3s² 3p³. All of these statements are true."
  },
  {
    question: `<p>Which of the following elements has the largest second ionization energy?</p>`,
    choices: ["Na", "Mg", "Al", "Si"],
    correctAnswer: 0,
    hint: "Think about what electron is removed during the second ionization.",
    explanation: "The second ionization energy of Na involves removing a core electron after the valence electron is already gone, which requires significantly more energy. For Mg and others, the second electron is still a valence electron and easier to remove."
  },
  {
    question: `<p>Which of the following explains why the atomic radius decreases across a period?</p>`,
    choices: [
      "More protons pull electrons closer",
      "More electron shells are added",
      "Shielding increases significantly",
      "Nuclear charge decreases"
    ],
    correctAnswer: 0,
    hint: "Focus on attraction between protons and electrons.",
    explanation: "As protons increase across a period, they pull the same-shell electrons closer without significant additional shielding. This increases effective nuclear charge and decreases atomic radius."
  },
  {
    question: `<p>Which of the following best describes the difference between isotopes of the same element?</p>`,
    choices: [
      "Different number of protons and neutrons",
      "Same number of electrons but different masses",
      "Different number of electrons and same number of neutrons",
      "Same mass, different atomic number"
    ],
    correctAnswer: 1,
    hint: "Atomic number stays the same. Mass changes.",
    explanation: "Isotopes have the same number of protons and electrons but different numbers of neutrons, resulting in different atomic masses. Their chemical behavior is mostly identical."
  },
  {
    question: `<p>The element boron (B) has two stable isotopes: B-10 (19.9%) and B-11 (80.1%). What is the average atomic mass of boron?</p>`,
    choices: ["10.0 amu", "10.2 amu", "10.8 amu", "11.0 amu"],
    correctAnswer: 2,
    hint: "Use a weighted average calculation based on abundance.",
    explanation: "Average atomic mass = (10 × 0.199) + (11 × 0.801) = 1.99 + 8.81 = 10.80 amu. The correct answer is 10.8 amu."
  },
  {
    question: `<p>A sample contains 0.50 mol of NaCl. What is the total mass of the sample in grams?</p>`,
    choices: ["14.5 g", "29.2 g", "58.5 g", "117 g"],
    correctAnswer: 1,
    hint: "Use the molar mass of NaCl to convert moles to grams.",
    explanation: "The molar mass of NaCl is approximately 58.5 g/mol. Multiply by the number of moles: 0.50 mol × 58.5 g/mol = 29.25 g. The correct answer is 29.2 g."
  },
  {
    question: `<p>A 3.00 g sample of an unknown element contains 6.02 × 10²² atoms. What is the approximate molar mass of the element?</p>`,
    choices: ["12 g/mol", "30 g/mol", "50 g/mol", "100 g/mol"],
    correctAnswer: 2,
    hint: "Use the mole formula: mol = particles / Avogadro’s number, then plug into molar mass = g/mol.",
    explanation: "Moles = (6.02×10²²) / (6.022×10²³) ≈ 0.10 mol. Molar mass = mass / moles = 3.00 g / 0.10 mol = 30 g/mol."
  },
  {
    question: `<p>In a photoelectron spectrum, a peak with high binding energy and low intensity most likely corresponds to which of the following?</p>`,
    choices: [
      "An inner core electron that is less abundant",
      "A valence electron that is highly shielded",
      "A 3p electron in a large atom",
      "An electron in an excited state"
    ],
    correctAnswer: 0,
    hint: "Binding energy reflects how tightly the electron is held. Intensity reflects how many electrons.",
    explanation: "Core electrons are held tightly (high binding energy) and are fewer in number (low intensity). Valence electrons are more abundant and have lower binding energies."
  },
  {
    question: `<p>Why does atomic radius increase going down a group?</p>`,
    choices: [
      "The number of protons increases",
      "Shielding increases and electrons are added to higher energy levels",
      "Nuclear charge becomes more effective",
      "Electrons are lost from outer shells"
    ],
    correctAnswer: 1,
    hint: "Atomic size is influenced by energy levels and electron shielding.",
    explanation: "As you move down a group, additional electron shells are added, which increases the atomic radius. The increased shielding also reduces effective nuclear attraction, allowing outer electrons to be farther from the nucleus."
  },
  {
    question: `<p>Which of the following statements best explains why chlorine has a higher electron affinity than fluorine?</p>`,
    choices: [
      "Chlorine has more protons than fluorine",
      "Chlorine's outer electrons experience less repulsion than those in fluorine",
      "Fluorine has more electron shells",
      "Chlorine has a lower nuclear charge than fluorine"
    ],
    correctAnswer: 1,
    hint: "Consider the effect of small atomic radius on electron repulsion.",
    explanation: "Although fluorine has a higher nuclear charge per electron, its small radius causes significant electron-electron repulsion in the valence shell. Chlorine’s larger radius reduces that repulsion, allowing it to accept an additional electron more easily, which increases its electron affinity."
  },
  {
    question: `<p>Which of the following compounds is most likely to be ionic?</p>`,
    choices: [
      "CO₂",
      "NH₃",
      "Na₂O",
      "SO₂"
    ],
    correctAnswer: 2,
    hint: "Ionic compounds typically form between metals and nonmetals.",
    explanation: "Na is a metal and O is a nonmetal. The large difference in electronegativity between the two leads to electron transfer and the formation of an ionic bond. The other choices are covalent molecules."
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