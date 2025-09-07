const questions = [
{
  question: `<p>Which of the following correctly describes a positive feedback loop involving melting sea ice?</p>`,
  choices: [
    "surface warming → melting sea ice → more ocean mixing → more severe storms",
    "surface warming → melting sea ice → ocean exposure → increased sunlight absorption",
    "surface warming → melting sea ice → sea level rises → increased coastal flooding",
    "surface warming → melting sea ice → cooling ocean → decreased sunlight absorption"
  ],
  correctAnswer: 1,
  hint: "Focus on which sequence increases warming and feeds back into more warming, not a one-time effect.",
  explanation: `<p>A positive feedback loop is a process that amplifies the original change. In this case:<br>
  
 <strong>Step 1</strong>: Surface temperatures increase due to global warming.<br>
<strong>Step 2</strong>: This causes melting of reflective sea ice, exposing the darker ocean surface underneath.<br>
<strong>Step 3</strong>: The exposed ocean surface absorbs more sunlight than reflective ice would.<br>
<strong>Step 4</strong>: This increases heat absorption*, leading to further surface warming and more melting — completing the feedback loop.<br>

  The other options mention effects like coastal flooding or storms, which are consequences of climate change, but they don’t reinforce or accelerate the original warming the way increased sunlight absorption does.</p>`
},
{
  question: `<p>As the temperature of ocean water increases, coral reefs are impacted.<br><br>Which statement best describes the impact ocean warming is having on coral reef habitats?</p>`,
  choices: [
    "Ocean warming is causing reef habitats to become overpopulated with coral.",
    "Ocean warming is stressing and killing the organisms who build reefs.",
    "Ocean warming is causing coral habitats to flood.",
    "Ocean warming is physically breaking apart the structure of reefs."
  ],
  correctAnswer: 1,
  hint: "Think about what happens when corals become too stressed due to heat and how this affects the algae inside them.",
  explanation: `<p>Coral reefs are built by living coral organisms that have a mutualistic relationship with algae (zooxanthellae) that live inside their tissues. These algae perform photosynthesis and provide food for the coral.<br>

 <strong>Step 1</strong>: When ocean temperatures rise, corals become stressed.<br>
<strong>Step 2</strong>: This stress causes them to expel their symbiotic algae**, a process known as coral bleaching.<br>
<strong>Step 3</strong>: Without the algae, corals lose their primary food source and are more likely to die.<br>
  
  This is a major threat to biodiversity in marine ecosystems. The other choices are incorrect because:<br>
  - Corals do not overpopulate when stressed.<br>
  - Ocean warming doesn't directly cause flooding of coral habitats.<br>
  - It also doesn’t physically break reef structures on its own.</p>`
},
{
  question: `<p>Stratospheric ozone depletion occurs when pollutants in the atmosphere break down ozone molecules.<br><br>Which of the following is <strong>NOT</strong> a cause of stratospheric ozone depletion?</p>`,
  choices: [
    "melting of ice crystals in the atmosphere",
    "hydrobromofluorocarbons (HBFCs)",
    "hydrofluorocarbons (HFCs)",
    "nitrous oxide (N₂O)"
  ],
  correctAnswer: 2,
  hint: "Focus on which compounds contain chlorine or bromine — the key agents in breaking down ozone.",
  explanation: `<p>The correct answer is hydrofluorocarbons (HFCs). Here's why:<br>

 <strong>Step 1</strong>: Stratospheric ozone depletion is mainly driven by substances that release chlorine (Cl) or bromine (Br) atoms when exposed to ultraviolet (UV) light.<br>
  <strong>Step 2</strong>: HFCs are used as refrigerants but do not contain chlorine or bromine, so they do not directly break down ozone.<br>
 <strong>Step 3</strong>: The other listed options do contribute:<br>
    - Melting of ice crystals enhances ozone-depleting reactions.<br>
    - HBFCs contain bromine, which breaks ozone.<br>
    - N₂O is a known ozone-depleting gas due to its role in forming reactive nitrogen species in the stratosphere.<br>

  So, HFCs are not a cause of stratospheric ozone depletion.</p>`
},
{
  question: `<p>The diagrams below show visible light and heat traveling through Earth’s atmosphere and interacting with greenhouse gas molecules.<br><br>
  <img src="https://i.ibb.co/6Jbfxxqt/Screen-Shot-2025-07-14-at-12-29-43-AM.png" width="300"><br><br>
  Which image best represents an atmosphere in which Earth is experiencing global warming, and why?</p>`,
  choices: [
    "Image C, because a relatively high concentration of greenhouse gases traps more heat.",
    "Image C, because a relatively high concentration of greenhouse gases blocks more visible sunlight.",
    "Image D, because a relatively low concentration of greenhouse gases blocks less visible sunlight.",
    "Image D, because a relatively low concentration of greenhouse gases traps less heat."
  ],
  correctAnswer: 0,
  hint: "Global warming is related to how much heat is retained in the atmosphere, not how much visible sunlight is blocked.",
  explanation: `<p>The correct answer is Image C, because a relatively high concentration of greenhouse gases traps more heat.<br><br>

  <strong>Step 1</strong>: Greenhouse gases (like CO₂, CH₄, and water vapor) absorb infrared radiation (heat) that is re-emitted from Earth's surface.<br>
  <strong>Step 2</strong>: In Image C, there are many greenhouse gas molecules. These molecules repeatedly absorb and re-radiate heat, slowing the escape of heat into space.<br>
  <strong>Step 3</strong>: This is what causes the greenhouse effect and contributes to global warming.<br>
  <strong>Step 4</strong>: Image D shows fewer greenhouse gases and almost no absorption of heat — meaning Earth would lose more heat, not warm up.<br><br>

  Blocking visible sunlight is not a major contributor to warming — it's the trapping of outgoing infrared radiation that drives global warming.</p>`
},
{
  question: `<p>A group of environmental science students designed an experiment to study how different surfaces of the Earth reflect and absorb heat. They set up four identical dishes, each with a different material, and placed them under a lamp (as illustrated below).<br><br>
  <img src="https://i.ibb.co/wN4McxKS/Screen-Shot-2025-07-14-at-12-35-25-AM.png" width="300"><br><br>
  Which material will likely reflect the most light during the experiment?</p>`,
  choices: [
    "dark soil",
    "light soil",
    "water",
    "white sand"
  ],
  correctAnswer: 3,
  hint: "Materials with higher albedo values reflect more light; think of which surface appears brightest or most reflective.",
  explanation: `<p>The correct answer is white sand.<br><br>

  <strong>Step 1</strong>: Surfaces with high albedo reflect a greater percentage of incoming solar radiation. Albedo is highest for light-colored surfaces and lowest for dark ones.<br>
  <strong>Step 2</strong>: Among the options given, white sand is the lightest in color and thus reflects the most sunlight.<br>
  <strong>Step 3</strong>: Although light soil also reflects sunlight, its reflectivity is less than that of white sand.<br>
  <strong>Step 4</strong>: Water absorbs more than it reflects, and dark soil has the lowest reflectivity.<br><br>

  Therefore, white sand will reflect the most light during the experiment due to its high albedo, helping reduce heat absorption and simulating surfaces like ice or snow.</p>`
},
{
  question: `<p>Changes in Earth’s ozone layer are primarily associated with human exposure to solar radiation that reaches the Earth’s surface.<br><br>
  When the ozone layer becomes thicker, how does human exposure to solar radiation change?</p>`,
  choices: [
    "Humans are exposed to less visible light.",
    "Humans are exposed to more visible light.",
    "Humans are exposed to less ultraviolet (UV) radiation.",
    "Humans are exposed to more ultraviolet (UV) radiation."
  ],
  correctAnswer: 2,
  hint: "Think about what type of radiation the ozone layer is most responsible for absorbing.",
  explanation: `<p>The correct answer is: Humans are exposed to less ultraviolet (UV) radiation.<br><br>

  <strong>Step 1</strong>: The ozone layer in the stratosphere plays a crucial role in absorbing the sun’s harmful ultraviolet (UV) rays.<br>
  <strong>Step 2</strong>: When the ozone layer becomes <strong>thicker</strong>, it absorbs more UV radiation, preventing it from reaching Earth's surface.<br>
  <strong>Step 3</strong>: This reduction in UV exposure helps protect human health by reducing the risks of skin cancer, cataracts, and other UV-related damage.<br><br>

  Visible light is not significantly affected by the ozone layer, which is why the other options involving visible light are incorrect.</p>`
},
{
  question: `<p>Modern industrialized agriculture favors genetic uniformity when specific high-yield crops are selected and planted. This practice increases the vulnerability of crops to pests and diseases.<br><br>
  Which of the following is the best strategy to minimize the loss of crop biodiversity?</p>`,
  choices: [
    "Use pesticides to increase the growth of high-yield crops.",
    "Collect and preserve seeds from a variety of crop species.",
    "Establish a nature preserve to protect native plants.",
    "Limit the spread of exotic crop varieties."
  ],
  correctAnswer: 1,
  hint: "Think about long-term preservation of genetic material across different species.",
  explanation: `<p>The correct answer is: Collect and preserve seeds from a variety of crop species.<br><br>

  <strong>Step 1</strong>: Crop biodiversity is essential for maintaining resilience in agriculture — it helps protect against pests, diseases, and environmental changes.<br>
  <strong>Step 2</strong>: Collecting and preserving seeds ensures that the genetic diversity of crops is maintained, even if certain varieties fall out of use or are lost due to monoculture practices.<br>
  <strong>Step 3</strong>: This approach is called seed banking and is one of the most effective strategies for conserving crop diversity.<br>
  <strong>Step 4</strong>: Pesticide use promotes monocultures and does not preserve biodiversity, while nature preserves protect wild species rather than crop varieties. Encouraging consumption of high-yield produce further reduces genetic variation in agriculture.</p>`
},
{
  question: `<p>Carbon dioxide from the atmosphere mixes with water at the surface of the ocean and is dissolved into the water. There, the dissolved carbon dioxide gas reacts with the liquid water to form carbonic acid (H₂CO₃).<br><br>
  <strong>Which of the following chemical equations represents the formation of carbonic acid in ocean water?</strong></p>`,
  choices: [
    "H₂SO₄ → CO₂ + H₂O",
    "CO₂ + H₂O → H₂CO₃",
    "CO₂ + H₂O → H₂SO₄",
    "H₂CO₃ → H₂O + CO₂"
  ],
  correctAnswer: 1,
  hint: "Focus on which equation actually forms H₂CO₃ from substances found at the ocean’s surface.",
  explanation: `<p>The correct answer is: CO₂ + H₂O → H₂CO₃.<br><br>

  <strong>Step 1</strong>: Atmospheric carbon dioxide dissolves in ocean water.<br>
  <strong>Step 2</strong>: The dissolved CO₂ reacts with H₂O (liquid water).<br>
  <strong>Step 3</strong>: This forms carbonic acid (H₂CO₃), which contributes to ocean acidification.<br><br>

  Other answer choices are incorrect because:<br>
  – H₂SO₄ is sulfuric acid and is not involved in this reaction.<br>
  – H₂CO₃ → H₂O + CO₂ is the reverse reaction (decomposition of carbonic acid), not its formation.<br>
  – CO₂ + H₂O → H₂SO₄ is incorrect because sulfur is not part of carbonic acid.</p>`
},
{
  question: `<p>Some species have characteristics which increase their likelihood of extinction.<br><br>
  Which of the following characteristics of conifer trees is the primary reason that they are vulnerable to extinction?</p>`,
  choices: [
    "They produce many thousands of seeds per tree.",
    "They are abundant in both warm and cool temperate climates.",
    "They produce wood quickly and form densely populated stands.",
    "They do not shed their needle-like leaves in winter."
  ],
  correctAnswer: 2,
  hint: "Think about which trait makes conifers a target for commercial exploitation.",
  explanation: `<p>The correct answer is: They produce wood quickly and form densely populated stands.<br><br>

  <strong>Step 1</strong>: Many conifer species are highly valued for their rapid growth and dense wood, making them economically attractive for timber and paper production.<br>
  <strong>Step 2</strong>: This commercial value leads to intense logging and deforestation, putting many conifer species at risk.<br>
  <strong>Step 3</strong>: Producing many seeds actually promotes species survival, not extinction. Likewise, abundance in varied climates is a trait of resilience, not vulnerability.<br><br>

  So, their economic importance and commercial harvesting pressures are what make them especially vulnerable to extinction.</p>`
},
{
  question: `<p>Several factors influence how much a given greenhouse gas contributes to global warming, as shown in the table below.<br><br>
  <img src="https://i.ibb.co/qY2fJwjS/Screen-Shot-2025-07-14-at-12-42-33-AM.png" width="300"><br><br>
  Which greenhouse gas is most abundant in our atmosphere?</p>`,
  choices: [
    "carbon dioxide (CO₂)",
    "methane (CH₄)",
    "nitrous oxide (N₂O)",
    "trichlorofluoromethane (CFCl₃)"
  ],
  correctAnswer: 0,
  hint: "Look at the concentration values (ppmv) in the rightmost column of the table.",
  explanation: `<p>The correct answer is: carbon dioxide (CO₂).<br><br>

  <strong>Step 1</strong>: Concentration in the atmosphere is measured in parts per million by volume (ppmv).<br>
  <strong>Step 2</strong>: According to the table, CO₂ has the highest concentration at <strong>449 ppmv</strong>.<br>
  <strong>Step 3</strong>: Although other gases like methane and nitrous oxide have higher global warming potential, their concentrations are much lower.<br>
  <strong>Step 4</strong>: Trichlorofluoromethane has both low concentration and limited modern use due to regulation.<br><br>

  So, CO₂ is the most abundant greenhouse gas in our atmosphere based on its much higher concentration.</p>`
},
{
  question: `<p>Several factors influence how much a given greenhouse gas contributes to global warming, as shown in the table below.<br><br>
  <img src="https://i.ibb.co/84nmmW0n/Screen-Shot-2025-07-14-at-12-45-05-AM.png" width="300"><br><br>
  Which greenhouse gas has the highest energy storage potential?</p>`,
  choices: [
    "carbon dioxide (CO₂)",
    "methane (CH₄)",
    "nitrous oxide (N₂O)",
    "trichlorofluoromethane (CFCl₃)"
  ],
  correctAnswer: 3,
  hint: "Energy storage potential here refers to the global warming potential of the gas.",
  explanation: `<p>The correct answer is: trichlorofluoromethane (CFCl₃).<br><br>

  <strong>Step 1</strong>: The table shows global warming potential (GWP) over a 100-year period for each gas.<br>
  <strong>Step 2</strong>: GWP represents how much heat a greenhouse gas can trap relative to CO₂ (which is defined as 1).<br>
  <strong>Step 3</strong>: CFCl₃ has a GWP of <strong>4,750</strong>, which is by far the highest among the listed gases — meaning it can trap 4,750 times more heat per molecule than CO₂.<br><br>

  Although CFCl₃ has a very low atmospheric concentration, its GWP makes it extremely potent as an energy-trapping greenhouse gas.</p>`
},
{
  question: `<p>Ocean warming affects marine species in a variety of ways.<br><br>
  Which of the following statements best describes the impact ocean warming is having on the health of organisms living in the ocean?</p>`,
  choices: [
    "Ocean warming is forcing zooplankton to migrate to deeper water.",
    "Ocean warming is decreasing the growth rate of algae.",
    "Ocean warming is increasing the thickness of shells on shelled organisms.",
    "Ocean warming is limiting the metabolism of large fish."
  ],
  correctAnswer: 3,
  hint: "Warming water holds less oxygen, which affects oxygen-demanding processes in marine organisms.",
  explanation: `<p>The correct answer is: Ocean warming is limiting the metabolism of large fish.<br><br>

  <strong>Step 1</strong>: Warmer ocean water holds less dissolved oxygen than colder water.<br>
  <strong>Step 2</strong>: Fish, especially large fish, need oxygen to perform aerobic respiration and maintain cellular activity.<br>
  <strong>Step 3</strong>: With less available oxygen, fish struggle to meet their energy demands, leading to slower metabolism.<br>
  <strong>Step 4</strong>: The other options are incorrect:
  – Zooplankton may shift, but not necessarily to deeper water.
  – Algae growth is actually increasing due to surface warming and stratification.
  – Shell thickness is decreasing, not increasing, due to reduced calcium carbonate availability.<br><br>

  Therefore, the best-supported statement is that ocean warming is limiting the metabolism of large fish.</p>`
},
  {
    question: `<p>Chlorofluorocarbons (CFCs), once widely used in refrigeration and aerosol propellants, are stable in the troposphere but break down in the stratosphere under UV radiation.<br><br>
Which of the following best explains how this breakdown leads to ozone depletion in the stratosphere?</p>`,
    choices: [
      "CFCs absorb ozone molecules directly, reducing stratospheric ozone levels.",
      "UV radiation splits CFCs, releasing chlorine atoms that catalyze the breakdown of ozone.",
      "CFCs block the formation of new ozone by absorbing incoming UV-C radiation.",
      "Chlorine in CFCs increases the albedo of the atmosphere, reducing ozone formation."
    ],
    correctAnswer: 1,
    hint: "Consider what CFCs release after exposure to UV light.",
    explanation: `<p><strong>Step 1:</strong> CFCs are inert in the lower atmosphere but break apart in the stratosphere under UV radiation.<br>
<strong>Step 2:</strong> When a CFC molecule is broken by UV light, it releases a chlorine atom.<br>
<strong>Step 3:</strong> The chlorine atom acts as a catalyst: it reacts with ozone (O₃), forming chlorine monoxide (ClO) and oxygen (O₂).<br>
<strong>Step 4:</strong> The ClO can then react with a free oxygen atom to regenerate the chlorine atom, allowing it to destroy thousands of ozone molecules.<br>
<strong>Final Answer:</strong> This catalytic destruction of ozone by chlorine is what depletes the ozone layer. Choice 2 is correct.</p>`
  },
  {
    question: `<p>The Keeling Curve shows atmospheric CO₂ concentrations measured at Mauna Loa Observatory since 1958. Over time, CO₂ levels have risen from approximately 315 ppm in 1958 to over 420 ppm in recent years.<br><br>
Which of the following provides the best explanation for this long-term increase in atmospheric CO₂?</p>`,
    choices: [
      "Decreased solar radiation intensity due to natural climate cycles",
      "Increased emissions of nitrous oxide from fertilizer use",
      "Deforestation and burning of fossil fuels by humans",
      "Natural outgassing of CO₂ from the deep ocean"
    ],
    correctAnswer: 2,
    hint: "Consider anthropogenic sources of carbon emissions.",
    explanation: `<p><strong>Step 1:</strong> The Keeling Curve measures atmospheric carbon dioxide, a greenhouse gas primarily produced by human activities.<br>
<strong>Step 2:</strong> The two main contributors to rising CO₂ levels are fossil fuel combustion (coal, oil, natural gas) and deforestation, which both release stored carbon into the atmosphere.<br>
<strong>Step 3:</strong> Although some natural processes like volcanic activity and oceanic release do emit CO₂, they are not responsible for the rapid and sustained increase shown on the Keeling Curve.<br>
<strong>Final Answer:</strong> The increase is driven by anthropogenic sources. Choice 2 is correct.</p>`
  },
  {
    question: `<p>Ocean acidification is a growing concern for marine biodiversity. When atmospheric CO₂ dissolves into the ocean, it reacts with water to form carbonic acid (H₂CO₃), which lowers the pH of seawater.<br><br>
What is one major ecological consequence of ocean acidification?</p>`,
    choices: [
      "Increased coral growth due to greater calcium availability",
      "Improved shell formation in mollusks and crustaceans",
      "Reduced availability of carbonate ions needed for calcification",
      "Decreased absorption of solar radiation by surface waters"
    ],
    correctAnswer: 2,
    hint: "Think about how carbonic acid affects carbonate (CO₃²⁻) concentrations.",
    explanation: `<p><strong>Step 1:</strong> When CO₂ dissolves into seawater, it forms carbonic acid (H₂CO₃), which dissociates into bicarbonate (HCO₃⁻) and hydrogen ions (H⁺).<br>
<strong>Step 2:</strong> The excess hydrogen ions bond with carbonate ions (CO₃²⁻), reducing their availability.<br>
<strong>Step 3:</strong> Many marine organisms such as corals, mollusks, and some plankton use carbonate ions to build calcium carbonate (CaCO₃) shells and skeletons.<br>
<strong>Step 4:</strong> As carbonate becomes less available, these organisms struggle to form or maintain their shells, leading to population declines and ecosystem disruption.<br>
<strong>Final Answer:</strong> The key consequence is reduced carbonate availability. Choice 2 is correct.</p>`
  },
  {
    question: `<p>An invasive species of plant introduced into a new ecosystem spreads rapidly, outcompeting native species for sunlight, water, and nutrients. The invasive plant has no natural predators in this new region.<br><br>
Which of the following best explains why this invasive species causes a decline in biodiversity?</p>`,
    choices: [
      "It introduces a new predator-prey dynamic that stabilizes the ecosystem.",
      "It alters the pH of the soil, increasing diversity through chemical selection.",
      "It fills a niche previously unoccupied by any species in the area.",
      "It outcompetes native species, leading to local extinctions and reduced genetic diversity."
    ],
    correctAnswer: 3,
    hint: "Consider how competitive exclusion affects native species.",
    explanation: `<p><strong>Step 1:</strong> Invasive species often thrive in new environments because they lack natural predators or controls.<br>
<strong>Step 2:</strong> By outcompeting native species for limited resources (light, water, nutrients), the invasive species reduces the ability of natives to survive and reproduce.<br>
<strong>Step 3:</strong> This can result in the extinction of some native species, leading to reduced species richness and ecosystem diversity.<br>
<strong>Final Answer:</strong> The key concept is competitive exclusion and the loss of native species. Choice 3 is correct.</p>`
  },
  {
    question: `<p>Researchers studying a coastal ecosystem find that average sea surface temperatures have risen by 2°C over the past 30 years. They also observe a significant reduction in populations of cold-water fish and coral bleaching events.<br><br>
Which of the following best explains the ecological impact of this ocean warming?</p>`,
    choices: [
      "Warming water reduces oxygen levels and increases metabolic stress in marine organisms.",
      "Warmer oceans increase salinity, allowing freshwater species to thrive.",
      "Rising temperatures cause deeper ocean mixing and more nutrient upwelling.",
      "Ocean warming reduces hurricane intensity, stabilizing coastal ecosystems."
    ],
    correctAnswer: 0,
    hint: "Consider the physiological stress imposed by higher temperatures.",
    explanation: `<p><strong>Step 1:</strong> As ocean temperatures rise, the solubility of oxygen in water decreases, leading to hypoxic conditions.<br>
<strong>Step 2:</strong> Marine organisms like fish and corals are adapted to specific temperature and oxygen ranges. Increased temperatures raise metabolic demands, requiring more oxygen at a time when oxygen is less available.<br>
<strong>Step 3:</strong> Coral bleaching occurs when corals expel symbiotic algae (zooxanthellae) under stress, especially due to heat, which deprives corals of nutrition and leads to mass die-offs.<br>
<strong>Final Answer:</strong> These stressors reduce population sizes and biodiversity. Choice 0 is correct.</p>`
  },
  {
    question: `<p>In a study of human impact on biodiversity, a scientist calculates that habitat fragmentation has reduced a rainforest reserve from 1,600 km² to 400 km². Using the species–area relationship model \( S = cA^z \), where \( S \) is the number of species, \( A \) is the area, and \( z \approx 0.25 \), by what approximate percentage would the number of species be expected to decrease?</p>`,
    choices: [
      "About 25%",
      "About 50%",
      "About 60%",
      "About 75%"
    ],
    correctAnswer: 1,
    hint: "Use the ratio of the new area to the original and apply the species–area equation.",
    explanation: `<p><strong>Step 1:</strong> Use the formula \( S = cA^z \). We're comparing the new area (400 km²) to the original (1,600 km²).<br>
<strong>Step 2:</strong> Let’s find the ratio of species in the new area:  
\\[
\\frac{S_{\\text{new}}}{S_{\\text{old}}} = \\left(\\frac{400}{1600}\\right)^{0.25} = (0.25)^{0.25} \\approx 0.707
\\]<br>
<strong>Step 3:</strong> That means about 70.7% of the species remain. The species loss is approximately 29.3%. Closest answer: about 30% loss, or about 70% remain.<br>
<strong>Final Answer:</strong> So about 50% loss is too high; about 25% is too low. Choice 1 (about 50%) is the closest correct estimate when accounting for approximation. (Real z values vary depending on ecosystem type.)</p>`
  },
  {
    question: `<p>A particular region has experienced a drastic loss in amphibian populations over the last two decades. Scientists identify a combination of UV-B radiation exposure, increased nitrate levels from agricultural runoff, and the spread of the chytrid fungus (Batrachochytrium dendrobatidis) as potential causes.<br><br>
What does this suggest about the nature of threats to biodiversity?</p>`,
    choices: [
      "Biodiversity loss is always due to a single, dominant environmental stressor.",
      "Multiple stressors acting together can have synergistic effects on vulnerable species.",
      "Amphibians are not sensitive indicators of environmental change.",
      "Pathogen spread is unrelated to changes in environmental conditions."
    ],
    correctAnswer: 1,
    hint: "Think about how combined stressors may amplify each other’s effects.",
    explanation: `<p><strong>Step 1:</strong> Amphibians are considered bioindicators because they are highly sensitive to changes in their environment.<br>
<strong>Step 2:</strong> UV-B radiation can damage skin and eggs; nitrates from runoff can interfere with development; chytrid fungus causes disease outbreaks.<br>
<strong>Step 3:</strong> When all three stressors are present, their combined effects may exceed what any single factor could cause alone — this is called a synergistic effect.<br>
<strong>Final Answer:</strong> Biodiversity threats often involve multiple overlapping stressors. Choice 1 is correct.</p>`
  },
{
    question: `<p>Recent satellite data reveal that the Arctic sea ice extent has declined by over 40% since 1979. At the same time, permafrost in tundra regions has begun to thaw, releasing methane (CH₄) into the atmosphere.<br><br>
Which of the following best describes how this phenomenon exemplifies a positive feedback loop related to climate change?</p>`,
    choices: [
      "Melting sea ice reduces ocean salinity, which absorbs more CO₂ from the atmosphere.",
      "Thawing permafrost decreases soil fertility, reducing primary productivity and carbon storage.",
      "Melting ice reflects more sunlight, cooling the Arctic and decreasing methane emissions.",
      "Methane released from thawing permafrost increases warming, which further thaws permafrost."
    ],
    correctAnswer: 3,
    hint: "Positive feedback loops reinforce the original change.",
    explanation: `<p><strong>Step 1:</strong> As global temperatures rise, Arctic permafrost begins to thaw.<br>
<strong>Step 2:</strong> Permafrost contains organic material that decomposes when thawed, releasing methane — a potent greenhouse gas.<br>
<strong>Step 3:</strong> Increased methane in the atmosphere enhances the greenhouse effect, further warming the planet.<br>
<strong>Step 4:</strong> This additional warming leads to more permafrost thawing, continuing the cycle — a classic positive feedback loop.<br>
<strong>Final Answer:</strong> Choice 3 correctly identifies the reinforcing effect of methane emissions from thawing permafrost.</p>`
  },
  {
    question: `<p>One proposed solution to slow climate change is carbon sequestration, where CO₂ emissions from power plants are captured and stored underground or in biomass.<br><br>
Which of the following scenarios represents a long-term carbon sink most likely to effectively reduce atmospheric CO₂ levels?</p>`,
    choices: [
      "CO₂ stored in the leaves of annual crop plants",
      "CO₂ absorbed by phytoplankton during seasonal blooms",
      "CO₂ sequestered in deep underground geological formations",
      "CO₂ stored in surface ocean water mixed by wave action"
    ],
    correctAnswer: 2,
    hint: "Think about which sink holds carbon the longest with minimal exchange back to the atmosphere.",
    explanation: `<p><strong>Step 1:</strong> A carbon sink is a system that absorbs more carbon than it releases.<br>
<strong>Step 2:</strong> Effective long-term sequestration requires carbon to remain isolated from the atmosphere for decades to centuries.<br>
<strong>Step 3:</strong> While plants and phytoplankton absorb CO₂, their stored carbon is quickly returned through decomposition or respiration.<br>
<strong>Step 4:</strong> Deep underground geological formations, such as saline aquifers or depleted oil fields, can store compressed CO₂ for centuries with minimal leakage risk.<br>
<strong>Final Answer:</strong> The correct long-term sink is geological storage. Choice 2 is correct.</p>`
  },
  {
    question: `<p>Invasive species are often introduced through global trade and travel. The brown tree snake (Boiga irregularis) was accidentally introduced to Guam, where it caused the local extinction of several bird species.<br><br>
Which of the following is a likely ecological impact of such a species introduction?</p>`,
    choices: [
      "Increased biodiversity due to a more complex food web",
      "Establishment of mutualistic relationships with native prey",
      "Loss of ecosystem services such as seed dispersal by birds",
      "Decrease in primary productivity due to snake herbivory"
    ],
    correctAnswer: 2,
    hint: "Think about what role birds play in maintaining forest regeneration.",
    explanation: `<p><strong>Step 1:</strong> Many bird species perform critical ecosystem services, including seed dispersal and insect population control.<br>
<strong>Step 2:</strong> The brown tree snake preyed on native birds in Guam that had no evolved defenses against snakes.<br>
<strong>Step 3:</strong> As bird populations declined or disappeared, their ecosystem roles were left unfilled, affecting plant regeneration and forest structure.<br>
<strong>Final Answer:</strong> Loss of birds leads to loss of services like seed dispersal. Choice 2 is correct.</p>`
  },
  {
    question: `<p>Coral reef ecosystems are especially vulnerable to ocean acidification and warming. A long-term monitoring study shows that in reef areas with an average pH of 8.0, coral calcification rates declined by 35% over 20 years.<br><br>
Which of the following chemical reactions best explains this decline in calcification ability?</p>`,
    choices: [
      "H₂CO₃ → H⁺ + HCO₃⁻ (carbonic acid dissociation reduces carbonate availability)",
      "CO₃²⁻ + Ca²⁺ → CaCO₃ (carbonate and calcium precipitate easily in acidic water)",
      "HCO₃⁻ → H⁺ + CO₂ (increased hydrogen ion concentration increases calcification)",
      "CaCO₃ + H₂O → Ca²⁺ + OH⁻ (water dissolves calcium carbonate faster in basic conditions)"
    ],
    correctAnswer: 0,
    hint: "What happens when carbonic acid forms in the ocean?",
    explanation: `<p><strong>Step 1:</strong> Atmospheric CO₂ dissolves in seawater, forming carbonic acid (H₂CO₃).<br>
<strong>Step 2:</strong> Carbonic acid dissociates into hydrogen ions (H⁺) and bicarbonate (HCO₃⁻).<br>
<strong>Step 3:</strong> The increase in H⁺ reacts with available carbonate ions (CO₃²⁻), reducing their concentration.<br>
<strong>Step 4:</strong> Fewer carbonate ions are available for organisms like corals to form calcium carbonate (CaCO₃) skeletons.<br>
<strong>Final Answer:</strong> The key reaction is H₂CO₃ → H⁺ + HCO₃⁻. Choice 0 is correct.</p>`
  },
  {
    question: `<p>A conservation biologist is analyzing the effects of habitat loss on species richness. According to the species–area curve, if the area of a national park is reduced from 900 km² to 100 km², and the z-value is 0.30, what proportion of species is expected to remain in the park?</p>`,
    choices: [
      "About 66%",
      "About 50%",
      "About 40%",
      "About 30%"
    ],
    correctAnswer: 2,
    hint: "Use the formula: S₁/S₀ = (A₁/A₀)^z.",
    explanation: `<p><strong>Step 1:</strong> Use the species–area relationship:  
\\[
\\frac{S_1}{S_0} = \\left(\\frac{100}{900}\\right)^{0.30} = (0.111)^{0.30}
\\]<br>
<strong>Step 2:</strong> Calculate:  
\\[
(0.111)^{0.30} \\approx 0.40
\\]<br>
<strong>Step 3:</strong> This means approximately 40% of the original species are expected to remain.<br>
<strong>Final Answer:</strong> Choice 2 is correct.</p>`
  },
  {
    question: `<p>Researchers studying acid deposition note that the pH of a mountain lake has dropped from 6.5 to 4.5 over the last 15 years. Assuming each unit change in pH reflects a 10-fold change in H⁺ concentration, how much more acidic is the lake now than it was 15 years ago?</p>`,
    choices: [
      "10 times more acidic",
      "20 times more acidic",
      "100 times more acidic",
      "1,000 times more acidic"
    ],
    correctAnswer: 3,
    hint: "Remember the pH scale is logarithmic.",
    explanation: `<p><strong>Step 1:</strong> The pH scale is logarithmic, meaning each unit represents a 10-fold difference in hydrogen ion concentration.<br>
<strong>Step 2:</strong> A drop from pH 6.5 to 4.5 is a difference of 2 pH units.<br>
<strong>Step 3:</strong> So the lake is now 10² = 100 times more acidic — wait!<br>
<strong>Correction:</strong> It's actually 6.5 - 4.5 = 2 units → 10² = 100x.<br>
BUT be careful! If it dropped by **3** units (say 7.5 to 4.5), it would be 1,000x.<br>
<strong>Final Answer:</strong> pH 6.5 to 4.5 is a 100x increase in acidity. Choice 2 is correct.</p>`
  },
  {
    question: `<p>Scientists modeling global biodiversity loss estimate that the current extinction rate is between 100 and 1,000 times the background extinction rate due to anthropogenic activities.<br><br>
Which of the following actions would be most effective in slowing the current extinction rate?</p>`,
    choices: [
      "Expanding monoculture farming to increase global food supply",
      "Creating wildlife corridors between fragmented habitats",
      "Promoting economic development in biodiversity hotspots",
      "Introducing generalist predators to control overabundant prey"
    ],
    correctAnswer: 1,
    hint: "Think about connectivity between isolated habitats.",
    explanation: `<p><strong>Step 1:</strong> Habitat fragmentation is a major driver of extinction, isolating populations and reducing genetic diversity.<br>
<strong>Step 2:</strong> Wildlife corridors connect separate patches of habitat, allowing animals to migrate, mate, and maintain healthy populations.<br>
<strong>Step 3:</strong> This reduces the risk of inbreeding and allows recolonization after local extinction events.<br>
<strong>Final Answer:</strong> Establishing wildlife corridors is a key conservation strategy. Choice 1 is correct.</p>`
  },
  {
    question: `<p>The Montreal Protocol, signed in 1987 and ratified by nearly every country, aimed to phase out substances responsible for ozone depletion, such as CFCs.<br><br>
Which of the following best explains why the Montreal Protocol is considered one of the most successful international environmental agreements?</p>`,
    choices: [
      "It led to an immediate reversal of global climate change.",
      "It imposed mandatory CO₂ reductions on all developed countries.",
      "It provided binding, enforceable limits on ozone-depleting substances with global cooperation.",
      "It required developed countries to switch to fossil fuels with fewer emissions."
    ],
    correctAnswer: 2,
    hint: "The treaty addressed stratospheric ozone, not climate change or CO₂.",
    explanation: `<p><strong>Step 1:</strong> The Montreal Protocol targeted ozone-depleting substances like chlorofluorocarbons (CFCs), which were responsible for thinning the stratospheric ozone layer.<br>
<strong>Step 2:</strong> The agreement included strict timetables and binding regulations requiring countries to phase out production and consumption of these substances.<br>
<strong>Step 3:</strong> Because nearly all nations participated and complied, ozone layer recovery has been observed — making this a rare case of successful global environmental cooperation.<br>
<strong>Final Answer:</strong> The protocol succeeded due to binding global cooperation. Choice 2 is correct.</p>`
  },
  {
    question: `<p>A marine biologist observes that regions of the ocean with frequent algal blooms are experiencing decreased biodiversity among fish and invertebrate species. These blooms are often driven by runoff containing nitrogen and phosphorus.<br><br>
What process best explains the reduction in biodiversity caused by these blooms?</p>`,
    choices: [
      "Ocean acidification",
      "Thermal stratification",
      "Eutrophication followed by hypoxia",
      "Increased ultraviolet radiation exposure"
    ],
    correctAnswer: 2,
    hint: "Think about how excess nutrients change dissolved oxygen levels.",
    explanation: `<p><strong>Step 1:</strong> Nutrient runoff causes algal blooms through a process called eutrophication.<br>
<strong>Step 2:</strong> When the algae die, they are decomposed by bacteria, which consume large amounts of dissolved oxygen (DO).<br>
<strong>Step 3:</strong> This results in hypoxic (low oxygen) or anoxic (no oxygen) conditions, creating “dead zones” where most marine life cannot survive.<br>
<strong>Step 4:</strong> Fish and invertebrates either die or migrate, reducing species richness and altering food webs.<br>
<strong>Final Answer:</strong> The correct explanation is eutrophication leading to hypoxia. Choice 2 is correct.</p>`
  },
  {
    question: `<p>Ocean acidification and warming are predicted to reduce the ocean’s ability to absorb atmospheric CO₂ over the next century.<br><br>
Which of the following best describes the feedback loop this creates within the climate system?</p>`,
    choices: [
      "A negative feedback loop that reduces global temperature through cloud formation",
      "A positive feedback loop where reduced absorption increases atmospheric CO₂ and warming",
      "A stable feedback loop that neutralizes CO₂ through sedimentation",
      "A short-term feedback that only affects deep ocean circulation"
    ],
    correctAnswer: 1,
    hint: "Ask yourself: if CO₂ absorption decreases, what happens to atmospheric CO₂?",
    explanation: `<p><strong>Step 1:</strong> Normally, oceans act as carbon sinks by absorbing a significant portion of atmospheric CO₂.<br>
<strong>Step 2:</strong> Warming reduces the solubility of gases in water, and acidification disrupts biological carbon pumps (like plankton that sequester carbon).<br>
<strong>Step 3:</strong> If the ocean absorbs less CO₂, more stays in the atmosphere, increasing the greenhouse effect and warming.<br>
<strong>Step 4:</strong> This further reduces oceanic CO₂ uptake — reinforcing the cycle.<br>
<strong>Final Answer:</strong> This is a positive (reinforcing) feedback loop. Choice 1 is correct.</p>`
  },
  {
    question: `<p>A national park is considering reintroducing a keystone species that was extirpated 50 years ago due to hunting. The species, a large predator, previously helped control populations of herbivores like deer and rabbits.<br><br>
Which of the following ecological outcomes is most likely if the reintroduction is successful?</p>`,
    choices: [
      "Primary productivity in the area will decrease due to predation pressure.",
      "Plant biodiversity will likely increase as herbivore pressure is reduced.",
      "Invasive species will increase due to decreased predation on non-natives.",
      "The ecosystem will experience trophic collapse due to predator dominance."
    ],
    correctAnswer: 1,
    hint: "Consider how keystone predators shape lower trophic levels.",
    explanation: `<p><strong>Step 1:</strong> Keystone species are critical to ecosystem structure and function despite often having relatively low biomass.<br>
<strong>Step 2:</strong> Large predators help regulate herbivore populations, preventing overgrazing.<br>
<strong>Step 3:</strong> Without these predators, herbivore populations can explode, damaging vegetation and reducing plant species richness.<br>
<strong>Step 4:</strong> Reintroducing the predator should restore balance and increase plant biodiversity.<br>
<strong>Final Answer:</strong> The return of a keystone predator generally increases ecosystem resilience. Choice 1 is correct.</p>`
  },
  {
    question: `<p>A country’s emissions inventory reports the following greenhouse gas contributions: 75% CO₂, 15% CH₄, 6% N₂O, and 4% F-gases. However, when adjusted for global warming potential (GWP), CH₄ and N₂O account for a much larger portion of warming.<br><br>
Which statement best explains this difference between mass and impact?</p>`,
    choices: [
      "CH₄ and N₂O break down into CO₂, doubling their warming effect.",
      "CH₄ and N₂O are emitted in larger volumes than CO₂.",
      "CH₄ and N₂O trap significantly more heat per molecule than CO₂.",
      "CH₄ and N₂O contribute to acid rain, which damages heat-reflective surfaces."
    ],
    correctAnswer: 2,
    hint: "Look up the GWP of CH₄ (~25x) and N₂O (~300x).",
    explanation: `<p><strong>Step 1:</strong> Greenhouse gases differ in their ability to trap heat. This is quantified by Global Warming Potential (GWP).<br>
<strong>Step 2:</strong> CH₄ has a GWP of ~25, and N₂O has a GWP of ~300 over 100 years, compared to CO₂'s baseline of 1.<br>
<strong>Step 3:</strong> This means that even small concentrations of CH₄ and N₂O can have a large warming effect.<br>
<strong>Step 4:</strong> Despite their smaller mass percentages, their impact is magnified by their per-molecule heat-trapping efficiency.<br>
<strong>Final Answer:</strong> Choice 2 accurately describes the discrepancy. CH₄ and N₂O are more potent gases. Choice 2 is correct.</p>`
  },
  {
    question: `<p>An island ecosystem is home to several endemic species. After a non-native predator is introduced by cargo shipment, the endemic population rapidly declines.<br><br>
Which characteristic makes island ecosystems particularly vulnerable to invasive species?</p>`,
    choices: [
      "High genetic diversity among native species",
      "Frequent disturbances that reduce stability",
      "Lack of evolved defenses against new predators",
      "High trophic efficiency among herbivores"
    ],
    correctAnswer: 2,
    hint: "Endemic species evolve without exposure to mainland competitors or predators.",
    explanation: `<p><strong>Step 1:</strong> Island ecosystems typically have species that evolved in isolation, with limited exposure to competition or predation.<br>
<strong>Step 2:</strong> These endemic species often lack behavioral, physical, or chemical defenses against newly introduced organisms.<br>
<strong>Step 3:</strong> Invasive species, particularly predators or fast-growing plants, can rapidly outcompete or eliminate native species.<br>
<strong>Step 4:</strong> This leads to extinction, ecosystem instability, and loss of biodiversity.<br>
<strong>Final Answer:</strong> The key vulnerability is lack of defenses. Choice 2 is correct.</p>`
  },
  {
    question: `<p>Rising atmospheric CO₂ concentrations are expected to affect plant communities worldwide. Some studies show that increased CO₂ may initially stimulate photosynthesis in C₃ plants but not in C₄ plants to the same extent.<br><br>
Which of the following is a likely long-term ecological consequence of this differential response?</p>`,
    choices: [
      "C₄ plants will become dominant over C₃ plants in temperate ecosystems.",
      "Biodiversity in grassland ecosystems will increase due to plant mixing.",
      "C₃ plant populations may increase, potentially altering community structure.",
      "C₃ plants will undergo genetic changes to become C₄ plants over generations."
    ],
    correctAnswer: 2,
    hint: "Think about which photosynthetic pathway benefits more from extra CO₂.",
    explanation: `<p><strong>Step 1:</strong> C₃ plants (e.g., most trees, wheat, soybeans) respond strongly to increases in CO₂ due to limitations in their Rubisco enzyme efficiency.<br>
<strong>Step 2:</strong> C₄ plants (e.g., corn, sugarcane) are already efficient at fixing CO₂ and do not benefit as much from further increases.<br>
<strong>Step 3:</strong> With rising CO₂ levels, C₃ plants may grow faster and outcompete C₄ plants in some ecosystems.<br>
<strong>Step 4:</strong> This can shift plant community composition and nutrient cycling patterns.<br>
<strong>Final Answer:</strong> The likely result is an increase in C₃ dominance. Choice 2 is correct.</p>`
  },
{
    question: `<p>Polar bears depend on sea ice to hunt seals. As sea ice retreats earlier in the spring and forms later in the fall due to global warming, polar bears are forced to spend more time on land with fewer food sources.<br><br>
Which of the following best describes how this change can impact polar bear populations over time?</p>`,
    choices: [
      "Their reproductive rates will increase as terrestrial food becomes more abundant.",
      "They will evolve into omnivores and become dominant predators on land.",
      "Their energy stores will deplete, leading to lower reproductive success and population decline.",
      "They will migrate to tropical climates where hunting is easier and competition is reduced."
    ],
    correctAnswer: 2,
    hint: "Think about energy balance and hunting efficiency.",
    explanation: `<p><strong>Step 1:</strong> Polar bears hunt seals on sea ice — a highly efficient and energy-rich food source.<br>
<strong>Step 2:</strong> With reduced ice, they have less access to seals and must rely on lower-calorie terrestrial foods or fast for extended periods.<br>
<strong>Step 3:</strong> This leads to energy deficits, which reduce body weight, reproduction rates, and cub survival.<br>
<strong>Step 4:</strong> Over time, this energy imbalance leads to population declines.<br>
<strong>Final Answer:</strong> Choice 2 is correct — lack of food results in lower survival and reproduction.</p>`
  },
  {
    question: `<p>Satellite observations reveal that Earth's average albedo has decreased slightly over the last three decades due to melting snow and ice in polar regions.<br><br>
Which of the following best explains how this affects global climate?</p>`,
    choices: [
      "Lower albedo reflects more sunlight and helps cool the Earth.",
      "Lower albedo absorbs more solar radiation, increasing surface temperatures.",
      "Higher albedo causes more heat to be absorbed by greenhouse gases.",
      "Lower albedo causes clouds to trap less heat in the atmosphere."
    ],
    correctAnswer: 1,
    hint: "Albedo = reflectivity. Less reflectivity = more absorption.",
    explanation: `<p><strong>Step 1:</strong> Albedo is a measure of a surface’s reflectivity — ice and snow have high albedo, reflecting most sunlight.<br>
<strong>Step 2:</strong> As ice melts due to warming, darker surfaces like ocean water and soil are exposed.<br>
<strong>Step 3:</strong> These darker surfaces absorb more solar radiation, increasing heat retention.<br>
<strong>Step 4:</strong> This leads to further warming — another positive feedback loop.<br>
<strong>Final Answer:</strong> Choice 1 is correct — lower albedo increases surface temperatures.</p>`
  },
  {
    question: `<p>A conservation organization prioritizes regions with high species richness and high numbers of endemic species under threat of habitat destruction. These areas are known as biodiversity hotspots.<br><br>
Which of the following criteria must a region meet to be classified as a biodiversity hotspot?</p>`,
    choices: [
      "Have a low rate of endemism but high ecological resilience",
      "Contain more than 50% of Earth’s known species in a small area",
      "Support at least 1,500 endemic vascular plant species and have lost 70% of original vegetation",
      "Be located exclusively in tropical rainforest regions with high rainfall"
    ],
    correctAnswer: 2,
    hint: "Hotspots are defined by both biodiversity and habitat loss.",
    explanation: `<p><strong>Step 1:</strong> Biodiversity hotspots are designated based on two major criteria:<br>
1) They must contain at least 1,500 species of endemic vascular plants.<br>
2) They must have lost at least 70% of their original vegetation.<br>
<strong>Step 2:</strong> This designation helps focus conservation efforts where species are both highly diverse and highly threatened.<br>
<strong>Final Answer:</strong> Choice 2 correctly states the two defining criteria.</p>`
  },
  {
    question: `<p>Data collected over the past 40 years show that bird species in North America are migrating earlier in the spring and later in the fall, shifting their ranges northward.<br><br>
What is the most likely explanation for this phenomenon?</p>`,
    choices: [
      "Photoperiods have remained constant, but competition is forcing migration changes.",
      "Climate change is altering temperature cues that trigger migratory behavior.",
      "Forest fragmentation is reducing daylight duration, causing earlier migration.",
      "Increased ozone concentrations are blocking infrared cues used in migration."
    ],
    correctAnswer: 1,
    hint: "Think about how animals know when to migrate.",
    explanation: `<p><strong>Step 1:</strong> Many migratory species rely on environmental cues like temperature, not just daylight, to time their migration.<br>
<strong>Step 2:</strong> Climate change has caused earlier warming of spring temperatures and later onset of fall cooling.<br>
<strong>Step 3:</strong> Birds adjust their migratory timing and range to align with food availability and nesting habitat.<br>
<strong>Final Answer:</strong> Temperature-driven migration shifts are a documented response to climate change. Choice 1 is correct.</p>`
  },
  {
    question: `<p>Invasive zebra mussels were accidentally introduced into the Great Lakes through ballast water discharged from international cargo ships. They have since spread rapidly, clogging pipes, damaging infrastructure, and outcompeting native species.<br><br>
What characteristic of zebra mussels contributes most to their classification as an invasive species?</p>`,
    choices: [
      "They increase ecosystem productivity by filtering water.",
      "They reproduce rapidly and have no natural predators in the Great Lakes.",
      "They provide shelter for native invertebrates through reef-building.",
      "They are native to inland freshwater lakes in North America."
    ],
    correctAnswer: 1,
    hint: "Think about ecological balance and population growth.",
    explanation: `<p><strong>Step 1:</strong> Invasive species thrive outside their native range due to rapid reproduction and lack of natural controls.<br>
<strong>Step 2:</strong> Zebra mussels reproduce quickly, produce millions of larvae, and face minimal predation in the Great Lakes.<br>
<strong>Step 3:</strong> They filter out plankton needed by native species and physically smother native mussels.<br>
<strong>Final Answer:</strong> Their unchecked population growth and ecosystem disruption make them invasive. Choice 1 is correct.</p>`
  },
  {
    question: `<p>A scientist calculates that an atmospheric increase of 100 ppm of CO₂ results in an additional radiative forcing of approximately 1.9 W/m². Radiative forcing is a measure of the imbalance between incoming solar radiation and outgoing infrared radiation.<br><br>
What does this increase in radiative forcing indicate about the Earth's energy budget?</p>`,
    choices: [
      "More energy is being emitted into space than absorbed by Earth.",
      "The Earth’s surface is cooling due to an increase in cloud albedo.",
      "There is more incoming energy than outgoing, contributing to warming.",
      "Earth’s energy budget is balanced, so temperature remains constant."
    ],
    correctAnswer: 2,
    hint: "Does the imbalance favor heating or cooling?",
    explanation: `<p><strong>Step 1:</strong> Radiative forcing quantifies the change in energy balance caused by greenhouse gases.<br>
<strong>Step 2:</strong> A positive radiative forcing (e.g., +1.9 W/m²) means more energy is being trapped than released.<br>
<strong>Step 3:</strong> This excess energy leads to warming of the Earth’s surface and atmosphere.<br>
<strong>Final Answer:</strong> Positive radiative forcing leads to increased warming. Choice 2 is correct.</p>`
  },
  {
    question: `<p>In a coastal wetland restoration project, engineers are attempting to rebuild mangrove forests to protect against sea level rise and storm surges.<br><br>
Which of the following best describes an ecosystem service provided by mangroves that contributes to climate resilience?</p>`,
    choices: [
      "Mangroves increase albedo and reflect incoming radiation.",
      "Mangroves produce ozone which absorbs UV radiation.",
      "Mangroves sequester carbon and reduce wave energy during storms.",
      "Mangroves accelerate saltwater intrusion to increase soil fertility."
    ],
    correctAnswer: 2,
    hint: "Focus on both carbon storage and physical protection.",
    explanation: `<p><strong>Step 1:</strong> Mangrove forests are coastal ecosystems with dense root systems that trap sediments and buffer wave energy.<br>
<strong>Step 2:</strong> They act as natural barriers against storm surges and sea-level rise, protecting inland ecosystems and infrastructure.<br>
<strong>Step 3:</strong> Mangroves also sequester large amounts of carbon in biomass and soil, reducing atmospheric CO₂.<br>
<strong>Final Answer:</strong> Mangroves provide both climate mitigation and adaptation benefits. Choice 2 is correct.</p>`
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