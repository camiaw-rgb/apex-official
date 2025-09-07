const questions = [
{
  question: `<p>To study the impact of noise pollution, scientists introduced a source of artificial noise pollution to certain bird communities. They counted the daily number of egg and chick survivors in the nests of birds in the treated community and similar communities without the noise pollution. The table below reports the number of daily egg and chick survivors and the daily number of eggs and chicks taken from nests by predators.<br><img src="https://i.ibb.co/SwxMtQVH/Screen-Shot-2025-07-13-at-3-06-24-AM.png" width="500"><br>Based on the data, was the noise pollution a benefit or a harm for predators of these birds?</p>`,
  choices: [
    "A harm, because nest predation was higher in areas treated with noise pollution than in untreated areas.",
    "A benefit, because nest predation was lower in areas treated with noise pollution than in untreated areas.",
    "A harm, because nest predation was lower in areas treated with noise pollution than in untreated areas.",
    "A benefit, because nest predation was higher in areas treated with noise pollution than in untreated areas."
  ],
  correctAnswer: 2,
  hint: "Consider whether predators were able to find and consume as many eggs/chicks in the noisy areas.",
  explanation: `<p>The correct answer is: <strong>A harm, because nest predation was lower in areas treated with noise pollution than in untreated areas.</strong><br><br>
  Step 1: Examine the table: In the untreated areas, nest predation is listed as "high" and survival is "low", while in the noise-treated areas, predation is "moderate" and survival is "moderate".<br><br>
  Step 2: From a predator's point of view, lower predation rates mean less success in acquiring food.<br><br>
  Step 3: Noise pollution appears to interfere with the predators' ability to locate or access the nests, reducing their feeding success.<br><br>
  Step 4: Therefore, noise pollution harmed the predators by making it harder for them to feed on eggs and chicks.</p>`
},
{
  question: `<p>Which of the following is a natural source of particulate matter in the atmosphere?</p>`,
  choices: [
    "flooding",
    "spawning",
    "wildfires",
    "animal grazing"
  ],
  correctAnswer: 2,
  hint: "Think about natural events that burn biomass or disturb large areas of land, releasing particles into the air.",
  explanation: `<p>The correct answer is: <strong>wildfires</strong>.<br><br>
  Step 1: Particulate matter (PM) refers to tiny solid or liquid particles suspended in the air, often originating from combustion processes or physical disturbances.<br><br>
  Step 2: Wildfires, especially those caused by natural events like lightning strikes, release large amounts of smoke and ash. This smoke is rich in particulate matter such as PM<sub>2.5</sub> and PM<sub>10</sub>.<br><br>
  Step 3: Burning vegetation and organic matter sends particles directly into the atmosphere, making wildfires a natural and significant source of airborne particulates.<br><br>
  Step 4: Other options—flooding, spawning, and animal grazing—either involve water-based ecosystems or are not significant contributors to atmospheric particulates.<br><br>
  Therefore, wildfires are the only option listed that are both natural and known to increase particulate matter in the atmosphere.</p>`
},
{
    question: `<p>Soils from four different regions were sampled and the data is summarized in the table below.<br><img src="https://i.ibb.co/Zzb7GZJL/Screen-Shot-2025-07-13-at-3-13-32-AM.png" width="300"><br>Which of these soils would likely create the best buffer from the effects of acid rain?</p>`,
    choices: [
      "W",
      "X",
      "Y",
      "Z"
    ],
    correctAnswer: 0,
    hint: "Look for high pH and a mineral that neutralizes acid.",
    explanation: `Soil W has both the highest pH (7.5) and a limestone bedrock. Limestone is composed of calcium carbonate, a substance known for its ability to neutralize acid and act as a buffer. This means Soil W is best equipped to resist the pH-lowering effects of acid rain. The other soils either have lower pH values or are composed of bedrock materials that do not buffer acid effectively.`
  },
{
    question: `<p>Most new cars and trucks are fitted with catalytic converters. Catalytic converters change harmful substances in car exhaust gases into less harmful substances.<br>Which gas products are most likely released when catalytic converter inputs are \\( \\text{C}_3\\text{H}_6 + \\text{NO} \\)?</p>`,
    choices: [
      "\\( \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{NO}_2 \\)",
      "\\( \\text{Ce}_2\\text{O}_3 + \\text{N}_2 \\)",
      "\\( \\text{CO} + \\text{H}_2 + \\text{Ce}_2\\text{O}_3 \\)",
      "\\( \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{N}_2 \\)"
    ],
    correctAnswer: 3,
    hint: "Catalytic converters aim to convert harmful gases like hydrocarbons and nitrogen oxides into less harmful products like carbon dioxide, water vapor, and nitrogen gas.",
    explanation: `Catalytic converters are designed to reduce pollutants in vehicle emissions. They convert hydrocarbons (like \\( \\text{C}_3\\text{H}_6 \\)) and nitrogen oxides (like \\( \\text{NO} \\)) into less harmful substances. In this reaction, the hydrocarbon (\\( \\text{C}_3\\text{H}_6 \\)) is oxidized into \\( \\text{CO}_2 \\) and \\( \\text{H}_2\\text{O} \\), while \\( \\text{NO} \\) is reduced to \\( \\text{N}_2 \\). This results in the release of \\( \\text{CO}_2 \\), \\( \\text{H}_2\\text{O} \\), and \\( \\text{N}_2 \\), all of which are less harmful than the original gases. Therefore, the correct answer is \\( \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{N}_2 \\).`
  },
{
  question: `<p>Since 1970, implementations of the Clean Air Act and technological advances have greatly improved air quality in the United States. The data below were published in the 2020 Environmental Protection Agency’s <i>Our Nation's Air</i> report.<br><img src="https://i.ibb.co/7xkTzKKN/Screen-Shot-2025-07-13-at-3-18-29-AM.png" width="500"><br>
  Calculate the percent decrease of SO₂ emissions between 1980 to 2019. Round your answer to the nearest whole percentage.</p>`,
  choices: [
    "78%",
    "84%",
    "92%",
    "97%"
  ],
  correctAnswer: 2,
  hint: "Use the formula for percent decrease: 100 × (initial - final) ÷ initial.",
  explanation: `<p><b>Step 1:</b> Use the percent decrease formula: <br>
  \\( \\text{Percent Decrease} = 100 \\times \\frac{|x_2 - x_1|}{x_1} \\)</p>
  
  <p><b>Step 2:</b> Identify values for SO₂: <br>
  \\( x_1 = 157 \\) ppm (initial, in 1980) <br>
  \\( x_2 = 13 \\) ppm (final, in 2019)</p>
  
  <p><b>Step 3:</b> Subtract final from initial: <br>
  \\( |13 - 157| = 144 \\)</p>
  
  <p><b>Step 4:</b> Divide difference by initial: <br>
  \\( \\frac{144}{157} \\approx 0.916 \\)</p>
  
  <p><b>Step 5:</b> Multiply by 100 to get percentage: <br>
  \\( 0.916 \\times 100 = 91.6 \\)</p>
  
  <p><b>Step 6:</b> Round to the nearest whole percent: <br>
  \\( \\boxed{92\\%} \\)</p>
  
  <p>Therefore, the percent decrease of SO₂ emissions from 1980 to 2019 is <b>92%</b>.</p>`
},
{
  question: `<p>Which of the following chemical reactions best represent the general formation of acid rain in the atmosphere?</p>`,
  choices: [
    "\\( \\text{O}_2 + \\text{O} \\rightarrow \\text{O}_3 \\)", 
    "\\( \\text{H}_2\\text{PO}_2 + \\text{H}^+ \\rightarrow \\text{H}_3\\text{PO}_2 \\)", 
    "\\( 4\\text{NO}_2 + 1\\text{O}_2 + 2\\text{H}_2\\text{O} \\rightarrow 4\\text{HNO}_3 \\)", 
    "\\( \\text{CaCO}_3 \\rightarrow \\text{Ca}^{2+} + \\text{CO}_2 \\)"
  ],
  correctAnswer: 2, 
  hint: "Focus on reactions that involve atmospheric pollutants forming strong acids like HNO₃ or H₂SO₄.",
  explanation: `<p><b>Step 1:</b> Understand that acid rain forms when gases like NO₂ or SO₂ react in the atmosphere to produce acids such as nitric acid (HNO₃) and sulfuric acid (H₂SO₄).</p>
  
  <p><b>Step 2:</b> Acid rain commonly forms when \\(\\text{NO}_2\\) reacts with atmospheric \\(\\text{O}_2\\) and \\(\\text{H}_2\\text{O}\\) to form \\(\\text{HNO}_3\\)</p>`
},
{
  question: `<p>The concentrations of nitric oxide (NO), nitrogen dioxide (NO₂), and ozone (O₃) are generalized for a large city over a 24-hour period.<br><img src="https://i.ibb.co/DmSNBN9/Screen-Shot-2025-07-13-at-3-32-39-AM.png" width="300"><br>
  Which of the following most likely explains why the nitrogen oxide concentration decreases gradually by late morning?</p>`,
  choices: [
    "Nitrogen oxides form solid particles that stay suspended in the air.",
    "Nitrogen oxides are dispersed by the morning winds.",
    "Nitrogen oxides are dispersed by the cool midday temperature.",
    "Nitrogen oxides are converted into ozone."
  ],
  correctAnswer: 3,
  hint: "Think about how nitrogen oxides interact with sunlight and other gases during the daytime.",
  explanation: `<p><strong>Step 1:</strong> Observe the graph. Nitrogen oxides peak in the early morning and then decline, while ozone begins to rise after sunrise and peaks around midday.<br><br>
  <strong>Step 2:</strong> Consider the chemical behavior of nitrogen oxides. These compounds, primarily emitted during morning traffic, react in the presence of sunlight with oxygen to produce ozone (O₃), especially during photochemical smog formation.<br><br>
  <strong>Step 3:</strong> Eliminate incorrect choices:
  <ul>
    <li>Solid particles staying suspended would not cause a <em>decrease</em> in gas concentration.</li>
    <li>Morning winds are usually weak and don’t explain the consistent mid-morning drop.</li>
    <li>Midday is not cool—so it wouldn’t explain a decrease either.</li>
  </ul><br>
  <strong>Step 4:</strong> Select the correct answer. Nitrogen oxides are converted into ozone through sunlight-driven chemical reactions, causing their concentration to decline.<br><br>
  <strong>Answer:</strong> Nitrogen oxides are converted into ozone.</p>`
},
{
  question: `<p>Industries that burn coal or oil at high temperatures can emit pollutants into the atmosphere that react to form acid rain. The diagram below shows an example of how several communities contribute to and are impacted by acid rain.<br><img src="https://i.ibb.co/7JMrGzfZ/Screen-Shot-2025-07-13-at-3-35-50-AM.png" width="300"><br>Which community would be <strong>least</strong> likely to experience the effects of acid rain, and why?</p>`,
  choices: [
    "Community A, because it is upwind from the sources of pollutants that form acid rain.",
    "Community B, because it has many trees to absorb the acid rain pollutants.",
    "Community C, because it is located near the power plant.",
    "Community D, because it is downwind from the source of pollutants that form acid rain."
  ],
  correctAnswer: 0,
  hint: "Look at which direction the wind is blowing and how that would carry pollutants.",
  explanation: `<p><strong>Step 1:</strong> Understand how acid rain forms. Industries release pollutants like sulfur dioxide (SO₂) and nitrogen oxides (NOₓ), which rise into the atmosphere and combine with water to form acids that fall as acid rain.</p>
  <p><strong>Step 2:</strong> Consider wind direction. The diagram shows wind moving from left to right, meaning pollutants are carried to the right after emission.</p>
  <p><strong>Step 3:</strong> Identify community locations. Community A is to the left of the pollution source (upwind), while Communities B, C, and D are to the right (downwind).</p>
  <p><strong>Step 4:</strong> Determine which location will <em>not</em> receive the transported pollutants. Since wind carries pollution rightward, Community A is least affected because it is upwind and will not receive the acid rain formed downwind.</p>
  <p><strong>Final Answer:</strong> <strong>Community A</strong>, because it is upwind from the source of pollutants.</p>`
},
{
  question: `<p>Most new cars and trucks are fitted with catalytic converters. Catalytic converters change harmful substances in car exhaust gases into less harmful substances.<br>Which of the following gas products are most likely released when catalytic converter inputs are CO + NO?</p>`,
  choices: [
    "CO + H₂",
    "CO₂ + N₂",
    "Ce₂O₃"
  ],
  correctAnswer: 1,
  hint: "Think about which elements are present in the inputs (CO and NO), and which products would be less harmful while still using only those elements.",
  explanation: `<p><strong>Step 1:</strong> Identify the reactants. The question states that CO (carbon monoxide) and NO (nitric oxide) are inputs to the catalytic converter.</p>
  <p><strong>Step 2:</strong> Determine which atoms are involved. CO has carbon and oxygen; NO has nitrogen and oxygen. These atoms must also appear in the products.</p>
  <p><strong>Step 3:</strong> Consider the function of a catalytic converter. Its purpose is to convert harmful gases into less harmful ones. CO (a toxic gas) can be converted into CO₂ (carbon dioxide), and NO can be converted into N₂ (harmless nitrogen gas).</p>
  <p><strong>Step 4:</strong> Eliminate answer choices. 
    - Choice A (CO + H₂) is incorrect because hydrogen is not present in the inputs. 
    - Choice C (Ce₂O₃) is incorrect because cerium (Ce) is not one of the input elements and is not formed in the reaction. 
    - Choice B (CO₂ + N₂) is correct because it reflects a proper rearrangement of the input atoms into less harmful gases.</p>
  <p><strong>Final Answer:</strong> <strong>CO₂ + N₂</strong></p>`
},
{
    question: `<p>In a metropolitan city with a high density of automobiles and limited vegetation, residents often report respiratory issues, especially in the summer. Researchers recorded elevated levels of volatile organic compounds (VOCs) and nitrogen oxides (NOₓ), particularly during the midday hours. Given the environmental and health data, which of the following best explains the formation of photochemical smog in this scenario?</p>`,
    choices: [
      "Photochemical smog forms due to the reaction between carbon dioxide and water vapor in the presence of sunlight.",
      "Photochemical smog is the result of incomplete combustion of hydrocarbons from vehicle exhaust and reacts with sulfur dioxide to form ozone.",
      "Photochemical smog results from sunlight-driven reactions involving NOₓ and VOCs, producing secondary pollutants like tropospheric ozone.",
      "Photochemical smog is formed primarily when sulfur compounds react with oxygen to form sulfuric acid during rainfall events."
    ],
    correctAnswer: 2,
    hint: "Photochemical smog requires sunlight and reactive precursors—think about what NOₓ and VOCs do under UV radiation.",
    explanation: `Step 1: Identify the core ingredients of photochemical smog — these are typically VOCs and nitrogen oxides (NOₓ).<br>
    Step 2: Recognize that these compounds react in the presence of sunlight to form harmful secondary pollutants like ozone (O₃), aldehydes, and PANs (peroxyacyl nitrates).<br>
    Step 3: Eliminate answers that reference sulfur compounds or carbon dioxide, as those are more related to acid rain or the greenhouse effect.<br>
    Step 4: The correct answer reflects the classic mechanism behind smog formation in urban areas with high traffic and sun exposure.<br><br>
    Final Answer: Photochemical smog results from sunlight-driven reactions involving NOₓ and VOCs, producing secondary pollutants like tropospheric ozone.`
  },
  {
    question: `<p>Data from a developing country indicates a sharp rise in cases of chronic obstructive pulmonary disease (COPD) in rural households using biomass like wood and cow dung for cooking indoors without ventilation. Which of the following best identifies the type of pollutant and its primary source?</p>`,
    choices: [
      "Secondary pollutants such as ozone formed from reactions between hydrocarbons and sunlight.",
      "Particulate matter and carbon monoxide released from indoor biomass combustion.",
      "Industrial sulfur dioxide emissions entering homes through atmospheric deposition.",
      "Radon gas produced by naturally radioactive building materials."
    ],
    correctAnswer: 1,
    hint: "Think about which pollutants are directly released during indoor combustion of wood or dung.",
    explanation: `Step 1: Recognize that indoor air pollution from cooking with biomass produces **primary pollutants**, not secondary ones.<br>
    Step 2: The main harmful products are **carbon monoxide (CO)** and **particulate matter (PM₂.₅ and PM₁₀)**, which are inhaled and can cause lung damage.<br>
    Step 3: Radon and industrial sulfur dioxide are less likely in rural indoor settings.<br>
    Step 4: Match this with the correct option that lists **indoor biomass combustion** and the correct pollutants.<br><br>
    Final Answer: Particulate matter and carbon monoxide released from indoor biomass combustion.`
  },
  {
    question: `<p>In a controlled study, researchers tested the impact of sulfur dioxide (SO₂) concentrations on local pH levels of precipitation in two regions: one downwind and one upwind of a coal-burning power plant. The downwind area had significantly lower precipitation pH values. Based on this evidence, what is the most likely explanation for the observation?</p>`,
    choices: [
      "The upwind location receives more solar radiation, neutralizing acid rain.",
      "SO₂ emissions are heavier than air and settle near the power plant, causing lower pH there.",
      "SO₂ travels with wind currents, reacts with atmospheric moisture, and causes acid deposition in downwind areas.",
      "SO₂ is quickly broken down by ozone in the atmosphere before it can form acids."
    ],
    correctAnswer: 2,
    hint: "Where does acid rain tend to fall relative to a pollution source? What does SO₂ do in the atmosphere?",
    explanation: `Step 1: Understand that **acid rain** is caused by **SO₂ and NOₓ** reacting with **water vapor** in the air to form **sulfuric and nitric acids**.<br>
    Step 2: These gases are transported by prevailing winds before they precipitate.<br>
    Step 3: Therefore, **downwind** regions are more affected, not upwind.<br>
    Step 4: The answer describing wind transport and chemical transformation is most accurate.<br><br>
    Final Answer: SO₂ travels with wind currents, reacts with atmospheric moisture, and causes acid deposition in downwind areas.`
  },
  {
    question: `<p>A city implements new regulations requiring catalytic converters on all new vehicles. Within one year, ambient concentrations of carbon monoxide (CO) and nitrogen oxides (NOₓ) decrease significantly, but tropospheric ozone levels remain high. Which of the following best explains the persistence of ozone levels despite the emission reductions?</p>`,
    choices: [
      "Catalytic converters increase production of ozone by releasing volatile organic compounds.",
      "Ozone is a primary pollutant directly released from vehicles and thus unaffected by the converters.",
      "Ozone is a secondary pollutant, and existing VOCs in the atmosphere continue to react with remaining NOₓ under sunlight.",
      "The decrease in NOₓ leads to increased global warming, which raises ozone levels globally."
    ],
    correctAnswer: 2,
    hint: "Ozone isn’t emitted directly—how is it formed in urban environments?",
    explanation: `Step 1: Recognize that **ozone in the troposphere is a secondary pollutant**, formed from VOCs and NOₓ under sunlight.<br>
    Step 2: Even if NOₓ and CO are reduced, **VOCs** may still persist and continue forming ozone.<br>
    Step 3: Catalytic converters reduce **CO and NOₓ**, but not necessarily VOCs from all sources.<br>
    Step 4: Thus, the persistent ozone levels are due to **remaining VOCs** still reacting with **residual NOₓ**.<br><br>
    Final Answer: Ozone is a secondary pollutant, and existing VOCs in the atmosphere continue to react with remaining NOₓ under sunlight.`
  },
  {
    question: `<p>A homeowner installs a radon detection kit in their basement and finds high radon levels. The house is located in a region with naturally uranium-rich bedrock. Which of the following actions would be the most effective at reducing radon exposure in this home?</p>`,
    choices: [
      "Sealing the roof shingles with waterproofing tar.",
      "Planting trees around the property perimeter.",
      "Installing sub-slab ventilation to redirect soil gases outdoors.",
      "Replacing all fluorescent lighting with LEDs."
    ],
    correctAnswer: 2,
    hint: "Radon comes from the ground—how can you redirect it before it enters the home?",
    explanation: `Step 1: Understand that **radon** is a **naturally occurring radioactive gas** that seeps from **bedrock through soil** into buildings.<br>
    Step 2: The best mitigation involves **sub-slab depressurization** — installing a **ventilation pipe** to release radon outside before it enters living spaces.<br>
    Step 3: Options like roof sealing or lighting have no impact on radon gas.<br><br>
    Final Answer: Installing sub-slab ventilation to redirect soil gases outdoors.`
  },
  {
    question: `<p>A neighborhood situated next to a highway experiences constant noise levels averaging above 85 decibels during the day. Residents report sleep disturbances, irritability, and decreased academic performance in children. Which of the following actions would most effectively reduce the health impacts of this noise pollution?</p>`,
    choices: [
      "Installing vegetative buffers like trees and shrubs between the highway and neighborhood.",
      "Posting signage to encourage drivers to honk less frequently.",
      "Widening the road to allow for smoother traffic flow.",
      "Using road salt to reduce friction and road noise."
    ],
    correctAnswer: 0,
    hint: "What physical barrier can dampen the sound waves from traffic?",
    explanation: `Step 1: Understand that **noise pollution** can cause **chronic stress, hearing loss, and sleep disruption**.<br>
    Step 2: The most effective solution is to **reduce the transmission of sound**.<br>
    Step 3: **Vegetative buffers** (trees/shrubs) act as **natural sound barriers**, absorbing and deflecting noise.<br>
    Step 4: Other options like signs or salt are ineffective at reducing noise levels.<br><br>
    Final Answer: Installing vegetative buffers like trees and shrubs between the highway and neighborhood.`
  },
{
    question: `<p>After implementing a wood stove exchange program, a city notices a substantial drop in particulate matter (PM₂.₅) concentrations during winter. Prior to the change, older stoves burned wood inefficiently and were used as a primary heat source. Which of the following best explains why switching to modern EPA-certified wood stoves helped reduce PM₂.₅ emissions?</p>`,
    choices: [
      "Older stoves emitted larger particles that are easier to remove with air filters.",
      "Newer stoves burn wood at higher temperatures, resulting in more complete combustion and fewer fine particles.",
      "Wood used in older stoves contained more volatile organic compounds, which produce soot only in outdated appliances.",
      "Modern stoves emit carbon monoxide instead of particulate matter, which has less environmental impact."
    ],
    correctAnswer: 1,
    hint: "Focus on combustion efficiency and how that affects particle output.",
    explanation: `Step 1: PM₂.₅ is a form of fine particulate matter produced during incomplete combustion.<br>
    Step 2: Older wood stoves often burn at lower temperatures and less efficiently, producing more smoke and soot.<br>
    Step 3: EPA-certified modern stoves burn at higher temperatures and have better airflow, promoting **complete combustion**.<br>
    Step 4: Complete combustion means fewer leftover carbon particles are released into the air.<br><br>
    Final Answer: Newer stoves burn wood at higher temperatures, resulting in more complete combustion and fewer fine particles.`
  },
  {
    question: `<p>During summer, a city located in a basin surrounded by mountains reports worsening photochemical smog even though local vehicle emissions have been reduced by 20% over the past decade. Which of the following most likely contributes to the persistence of poor air quality?</p>`,
    choices: [
      "Increased emissions of sulfur dioxide from volcanic activity near the basin",
      "Greater regional transport of pollutants from upwind industrial centers and temperature inversions",
      "High rates of ozone emissions from forested areas surrounding the city",
      "Cloudy skies blocking sunlight from triggering pollutant reactions"
    ],
    correctAnswer: 1,
    hint: "Even with local emission reductions, consider external or geographic factors.",
    explanation: `Step 1: Photochemical smog forms from VOCs and NOₓ in sunlight.<br>
    Step 2: Even with local emission reductions, **regional pollution transport** can introduce additional pollutants.<br>
    Step 3: A **temperature inversion**, common in mountain basins, traps pollutants near the surface.<br>
    Step 4: This combination—pollution drifting in and getting trapped—sustains poor air quality despite local improvements.<br><br>
    Final Answer: Greater regional transport of pollutants from upwind industrial centers and temperature inversions.`
  },
  {
    question: `<p>A country mandates the removal of leaded gasoline and, within five years, observes a sharp decrease in atmospheric lead levels and corresponding blood lead concentrations in children. What aspect of lead pollution makes this regulatory policy particularly effective at improving public health?</p>`,
    choices: [
      "Lead is a volatile gas that breaks down quickly in the atmosphere after exposure to sunlight.",
      "Leaded gasoline emits large particles that settle quickly and do not affect air quality.",
      "Lead is a persistent, bioaccumulative heavy metal that is especially harmful to children’s developing nervous systems.",
      "Lead converts to beneficial compounds like calcium and iron when exposed to combustion temperatures."
    ],
    correctAnswer: 2,
    hint: "Consider how lead behaves in the environment and in human tissue.",
    explanation: `Step 1: Lead is a **persistent pollutant**—it does not degrade quickly in the environment.<br>
    Step 2: It is **neurotoxic**, especially to **developing brains** in children, and it accumulates in bones and organs.<br>
    Step 3: Leaded gasoline emitted fine lead particles into the air, which could be inhaled or ingested.<br>
    Step 4: Removing the **source** of airborne lead (leaded gas) led to fewer exposures and improved health outcomes.<br><br>
    Final Answer: Lead is a persistent, bioaccumulative heavy metal that is especially harmful to children’s developing nervous systems.`
  },
  {
    question: `<p>Measurements taken in an industrial city show higher-than-average rates of acid deposition in surrounding forests. Soil tests reveal a drop in pH and loss of calcium and magnesium ions. Which of the following long-term environmental impacts is most likely if acid deposition continues at current levels?</p>`,
    choices: [
      "Increased photosynthesis and forest productivity due to nitrogen enrichment",
      "Greater species diversity as acid-tolerant plants outcompete others",
      "Soil nutrient depletion leading to weakened tree growth and reduced forest health",
      "Neutralization of soil acidity by increased carbonate deposition from rainfall"
    ],
    correctAnswer: 2,
    hint: "What happens to tree roots and soil chemistry when acids remove key nutrients?",
    explanation: `Step 1: Acid deposition (from H₂SO₄ and HNO₃) leaches essential nutrients like **Ca²⁺ and Mg²⁺** from the soil.<br>
    Step 2: It can also mobilize toxic metals like **Al³⁺**, damaging root systems.<br>
    Step 3: Trees with reduced access to nutrients show **slower growth, yellowing leaves, and dieback**.<br>
    Step 4: Over time, this weakens forest resilience to drought, pests, and climate change.<br><br>
    Final Answer: Soil nutrient depletion leading to weakened tree growth and reduced forest health.`
  },
  {
    question: `<p>A high school near a busy intersection records elevated indoor concentrations of benzene, a known carcinogen. Investigators conclude that the source is outdoor vehicle emissions seeping indoors through cracks and ventilation. Which of the following actions would most effectively reduce indoor exposure in this setting?</p>`,
    choices: [
      "Turning off HVAC systems during school hours to prevent pollutant intake",
      "Installing activated carbon filters in the air intake system",
      "Planting more trees around the building to absorb ozone",
      "Opening windows regularly to increase ventilation from the outside"
    ],
    correctAnswer: 1,
    hint: "Which method directly captures or removes organic gas pollutants from incoming air?",
    explanation: `Step 1: Benzene is a **volatile organic compound (VOC)** commonly found in vehicle exhaust.<br>
    Step 2: It is **carcinogenic** and dangerous even at low concentrations.<br>
    Step 3: Activated carbon filters are **designed to trap VOCs** and remove them from incoming air streams.<br>
    Step 4: Turning off HVAC or opening windows would reduce airflow but not filter pollutants.<br><br>
    Final Answer: Installing activated carbon filters in the air intake system.`
  },
  {
    question: `<p>A community located near an airport experiences noise levels that regularly exceed 100 decibels. Prolonged exposure has led to documented hearing loss and increased stress hormone levels among residents. Which of the following long-term policy actions would best address the source of this noise pollution?</p>`,
    choices: [
      "Require aircraft to maintain lower altitudes over residential areas to minimize sound dispersion",
      "Build residential homes with higher-density materials and thicker walls",
      "Limit flight schedules during nighttime hours and reroute flight paths away from neighborhoods",
      "Encourage residents to wear noise-canceling headphones when outdoors"
    ],
    correctAnswer: 2,
    hint: "Think about how urban planners can directly reduce community-wide exposure to noise from its source.",
    explanation: `Step 1: Chronic noise exposure from airports is a **recognized public health issue**.<br>
    Step 2: The most effective solution involves **reducing community exposure at the source**.<br>
    Step 3: Nighttime flight bans and **flight path rerouting** can significantly lower noise in populated zones.<br>
    Step 4: Personal protection (like headphones) doesn’t address the systemic cause.<br><br>
    Final Answer: Limit flight schedules during nighttime hours and reroute flight paths away from neighborhoods.`
  },
{
    question: `<p>In a region with several coal-fired power plants, scientists measured high concentrations of fine sulfate aerosols (SO₄²⁻) in the atmosphere, which contributed to respiratory illness and regional haze. Which of the following best explains the origin of these aerosols?</p>`,
    choices: [
      "Incomplete combustion of coal results in particulate carbon soot that forms sulfate ions in soil.",
      "Coal combustion emits sulfur dioxide, which reacts with atmospheric water to form sulfuric acid and sulfate particles.",
      "Sulfur present in soil near power plants is released into the atmosphere and oxidized into sulfates.",
      "Sulfate aerosols are emitted directly from coal storage piles during transport to combustion facilities."
    ],
    correctAnswer: 1,
    hint: "What major sulfur-containing gas is released from burning coal?",
    explanation: `Step 1: Coal contains sulfur, and when burned, it releases **sulfur dioxide (SO₂)**.<br>
    Step 2: SO₂ reacts with oxygen and water in the atmosphere to form **sulfuric acid (H₂SO₄)**.<br>
    Step 3: This acid breaks into **sulfate aerosols (SO₄²⁻)** that contribute to **PM₂.₅** and acid deposition.<br>
    Step 4: These particles can penetrate deep into lungs and cause health problems and visibility reduction (haze).<br><br>
    Final Answer: Coal combustion emits sulfur dioxide, which reacts with atmospheric water to form sulfuric acid and sulfate particles.`
  },
  {
    question: `<p>A municipal government is evaluating various air pollution control technologies for a waste incineration facility. To reduce emissions of heavy metals and particulates, which of the following technologies would be most effective?</p>`,
    choices: [
      "Electrostatic precipitator",
      "Catalytic converter",
      "Wet scrubber",
      "Low NOₓ burner"
    ],
    correctAnswer: 0,
    hint: "Think about which device uses electric charge to collect solid particles from exhaust gases.",
    explanation: `Step 1: **Electrostatic precipitators** are designed to remove **solid particles** (like fly ash, heavy metals) from combustion emissions.<br>
    Step 2: They use high-voltage electrodes to give particles a charge, which are then attracted to oppositely charged plates and removed.<br>
    Step 3: Wet scrubbers remove acidic gases (like SO₂), while catalytic converters focus on **NOₓ and CO**, and low NOₓ burners reduce NOₓ formation at combustion.<br><br>
    Final Answer: Electrostatic precipitator.`
  },
  {
    question: `<p>Residents in a large apartment complex experience symptoms such as eye irritation, fatigue, and headaches, which worsen during the winter months. Investigators find that the building uses poorly ventilated heating systems and synthetic carpets and furnishings. Which term best describes this situation?</p>`,
    choices: [
      "Photochemical smog syndrome",
      "Chronic radon exposure",
      "Sick building syndrome",
      "Thermal pollution"
    ],
    correctAnswer: 2,
    hint: "This syndrome involves a combination of indoor air pollutants in enclosed environments.",
    explanation: `Step 1: The key clues here are **poor ventilation**, **synthetic materials**, and **indoor air exposure** leading to health symptoms.<br>
    Step 2: These are hallmark indicators of **Sick Building Syndrome (SBS)** — often worse in winter when ventilation is reduced.<br>
    Step 3: Radon exposure is usually localized to basements and doesn’t involve fatigue or irritation. Thermal pollution refers to warm water releases into ecosystems.<br><br>
    Final Answer: Sick building syndrome.`
  },
  {
    question: `<p>Data collected from a busy urban intersection reveal elevated levels of ground-level ozone around 3 PM daily, with concurrent spikes in temperature and UV index. Which of the following is the best explanation for the time-specific ozone concentration pattern?</p>`,
    choices: [
      "Increased nighttime emissions from heating systems accumulate and peak in the afternoon.",
      "Afternoon ozone levels rise due to vehicle emissions being trapped by temperature inversions.",
      "Ozone concentrations peak in the afternoon because sunlight drives chemical reactions between NOₓ and VOCs.",
      "CO₂ emissions from morning traffic convert into ozone as air temperatures rise later in the day."
    ],
    correctAnswer: 2,
    hint: "Focus on when sunlight triggers reactions and which pollutants are involved.",
    explanation: `Step 1: Ozone is a **secondary pollutant** formed when **NOₓ and VOCs** react under **UV light**.<br>
    Step 2: These reactions are strongest in the **mid-to-late afternoon** when solar radiation is most intense.<br>
    Step 3: This explains the daily **ozone peak around 3 PM**, commonly seen in cities with traffic pollution.<br>
    Step 4: CO₂ does not convert into ozone; heating emissions are more relevant in winter and nighttime conditions.<br><br>
    Final Answer: Ozone concentrations peak in the afternoon because sunlight drives chemical reactions between NOₓ and VOCs.`
  },
  {
    question: `<p>A factory is required to implement a technology to reduce its emissions of sulfur dioxide. The engineers consider installing a wet scrubber. Which of the following correctly explains how this pollution control method works?</p>`,
    choices: [
      "It oxidizes SO₂ into sulfur trioxide, which is absorbed by activated carbon filters.",
      "It uses water or a slurry of limestone to react with SO₂, removing it from the exhaust gas.",
      "It captures sulfur particles using charged plates and magnetic fields.",
      "It breaks down sulfur compounds into nitrogen gas and oxygen via photochemical reactions."
    ],
    correctAnswer: 1,
    hint: "Think of a wet system that chemically reacts with acidic gases.",
    explanation: `Step 1: **Wet scrubbers** are used to remove acidic gases like **SO₂** from industrial exhaust.<br>
    Step 2: They use water or **lime/limestone slurry (CaCO₃)**, which reacts with SO₂ to form **calcium sulfite or sulfate**.<br>
    Step 3: This chemical reaction neutralizes the gas and removes it from the air stream.<br>
    Step 4: Other answers reference unrelated filtration or chemical mechanisms.<br><br>
    Final Answer: It uses water or a slurry of limestone to react with SO₂, removing it from the exhaust gas.`
  },
  {
    question: `<p>To reduce the number of asthma cases in a city affected by both outdoor and indoor pollution, public health officials launch an awareness campaign about indoor air hazards. Which of the following would be the most effective recommendation to reduce exposure to formaldehyde indoors?</p>`,
    choices: [
      "Increase indoor humidity to dilute volatile organic compounds.",
      "Use air fresheners to mask the odor of formaldehyde.",
      "Replace pressed wood furniture and improve home ventilation.",
      "Switch from gas to electric stoves to avoid nitrogen oxide buildup."
    ],
    correctAnswer: 2,
    hint: "Focus on the source of formaldehyde and how to physically reduce its presence.",
    explanation: `Step 1: Formaldehyde is a **VOC** released from **pressed wood**, glues, insulation, and other manufactured materials.<br>
    Step 2: It can cause irritation, respiratory issues, and may be carcinogenic with prolonged exposure.<br>
    Step 3: The most effective method is to **eliminate sources** (e.g., pressed wood) and **increase ventilation** to remove airborne pollutants.<br>
    Step 4: Air fresheners don’t eliminate VOCs; increasing humidity can worsen off-gassing.<br><br>
    Final Answer: Replace pressed wood furniture and improve home ventilation.`
  },
{
    question: `<p>Residents in a coastal city notice more frequent episodes of smog during late summer, particularly after several days of calm, sunny weather. Upon investigation, air quality officials determine the smog is largely composed of ground-level ozone. Which of the following is the best explanation for the timing and severity of these smog events?</p>`,
    choices: [
      "Summer storms release chlorine radicals, which rapidly form ozone from water vapor.",
      "Warm, sunny, stagnant air enhances photochemical reactions between NOₓ and VOCs, increasing ozone formation.",
      "Wind from the ocean brings in stratospheric ozone and traps it in the troposphere.",
      "Higher emissions from home heating during summer increase soot and particulate concentrations."
    ],
    correctAnswer: 1,
    hint: "What conditions accelerate the reaction between nitrogen oxides and VOCs?",
    explanation: `Step 1: Photochemical smog is largely composed of ground-level ozone (O₃), which forms from **NOₓ and VOCs in sunlight**.<br>
    Step 2: Summer brings **high solar intensity** and **high temperatures**, which promote this chemical reaction.<br>
    Step 3: **Stagnant air conditions** (little wind) mean pollutants accumulate near the surface rather than dispersing.<br>
    Step 4: The smog episodes occur after these ideal smog-forming conditions persist for several days.<br><br>
    Final Answer: Warm, sunny, stagnant air enhances photochemical reactions between NOₓ and VOCs, increasing ozone formation.`
  },
  {
    question: `<p>To reduce noise pollution around a new highway under construction, city planners are considering multiple strategies. Which of the following would most effectively reduce noise exposure for nearby residential areas?</p>`,
    choices: [
      "Planting tall trees directly next to the road to absorb sound waves",
      "Designing curved roads to slow traffic and reduce engine output",
      "Constructing sound barrier walls between the highway and homes",
      "Banning heavy trucks during daylight hours"
    ],
    correctAnswer: 2,
    hint: "Which option physically blocks the transmission of sound between source and receiver?",
    explanation: `Step 1: Noise pollution travels through air as mechanical waves.<br>
    Step 2: The most effective way to reduce noise to homes is to place **a dense physical barrier** (like a concrete wall) between the **roadway** and **residences**.<br>
    Step 3: Trees can provide minor attenuation but are not sufficient on their own.<br>
    Step 4: Curved roads and traffic restrictions may help, but they don't prevent direct sound propagation.<br><br>
    Final Answer: Constructing sound barrier walls between the highway and homes.`
  },
  {
    question: `<p>A researcher studying indoor air pollution in low-income homes finds elevated levels of carbon monoxide (CO), particularly during colder months. Which of the following sources is most likely responsible for these elevated CO levels?</p>`,
    choices: [
      "Excess ozone emissions from gas stovetops used for cooking",
      "Paint fumes from VOCs released by recently renovated walls",
      "Incomplete combustion of fuels in unvented space heaters",
      "Gasoline spilled near open windows during lawn maintenance"
    ],
    correctAnswer: 2,
    hint: "CO is a product of incomplete combustion — what devices might operate that way indoors in winter?",
    explanation: `Step 1: CO is a **colorless, odorless gas** produced by **incomplete combustion** of carbon-based fuels.<br>
    Step 2: In low-income housing, **unvented space heaters**, kerosene heaters, or poorly maintained furnaces may be used for warmth in winter.<br>
    Step 3: These appliances, if not properly ventilated, can **accumulate CO indoors**, posing a major health risk.<br>
    Step 4: Ozone and VOCs are different pollutants with other sources and symptoms.<br><br>
    Final Answer: Incomplete combustion of fuels in unvented space heaters.`
  },
  {
    question: `<p>Researchers monitor atmospheric nitrogen dioxide (NO₂) levels in two cities: City A enforces strict vehicle emissions testing, while City B does not. After a decade, City A shows significantly reduced NO₂ levels, while City B shows continued increases. What does this indicate about the primary source of NO₂ and the effectiveness of regulation?</p>`,
    choices: [
      "NO₂ comes mainly from coal-fired power plants and is unaffected by vehicle standards.",
      "Stricter regulation of agricultural ammonia emissions can explain the difference between cities.",
      "NO₂ is a direct emission from vehicles, and emissions testing can significantly reduce it.",
      "Natural sources of NO₂, such as lightning, are the main contributors in both cities."
    ],
    correctAnswer: 2,
    hint: "Which sector is the main contributor of nitrogen oxides in urban environments?",
    explanation: `Step 1: **NO₂ is a primary pollutant** that comes mostly from **vehicle exhaust and fossil fuel combustion**.<br>
    Step 2: Emissions testing ensures vehicles meet air quality standards, **reducing NOₓ output**.<br>
    Step 3: The significant difference between City A and City B suggests that **regulating cars** has a strong impact on NO₂ levels.<br>
    Step 4: Lightning contributes to NOₓ formation, but at a much smaller and less consistent scale.<br><br>
    Final Answer: NO₂ is a direct emission from vehicles, and emissions testing can significantly reduce it.`
  },
  {
    question: `<p>Several homes in a neighborhood built atop granite bedrock are found to have high concentrations of radon gas. Which of the following mitigation strategies would best reduce radon exposure in these homes?</p>`,
    choices: [
      "Installing ultraviolet filters in the home’s HVAC system",
      "Sealing cracks in foundations and installing sub-slab ventilation systems",
      "Using HEPA air filters to remove radioactive particles from indoor air",
      "Applying antimicrobial treatments to flooring materials to prevent decay"
    ],
    correctAnswer: 1,
    hint: "Radon comes from the ground and seeps into basements — how can we stop that?",
    explanation: `Step 1: **Radon is a radioactive gas** released from the natural decay of uranium in rocks, especially granite.<br>
    Step 2: It enters buildings through **cracks in foundations and basements**, accumulating in low-ventilation areas.<br>
    Step 3: Effective mitigation includes **sealing entry points** and installing **sub-slab depressurization systems** to vent the gas outside.<br>
    Step 4: Air filters and UV light do not remove radioactive gases like radon.<br><br>
    Final Answer: Sealing cracks in foundations and installing sub-slab ventilation systems.`
  },
  {
    question: `<p>Which of the following best explains why catalytic converters are effective at reducing photochemical smog formation in urban areas?</p>`,
    choices: [
      "They increase CO₂ emissions to displace ozone in the troposphere.",
      "They convert unburned hydrocarbons and NOₓ into less harmful gases before release.",
      "They cool exhaust gases to prevent photochemical reactions from continuing outside the car.",
      "They trap particulate matter and VOCs using porous filters and activated charcoal."
    ],
    correctAnswer: 1,
    hint: "What do catalytic converters do chemically to exhaust gases?",
    explanation: `Step 1: Catalytic converters are installed in vehicle exhaust systems to reduce emissions of **CO, NOₓ, and VOCs**.<br>
    Step 2: These gases are key precursors to **photochemical smog**, especially in the presence of sunlight.<br>
    Step 3: The converter promotes chemical reactions that turn **CO into CO₂**, **NOₓ into N₂**, and VOCs into less harmful substances.<br>
    Step 4: This reduces the formation of ground-level ozone, which is the major component of photochemical smog.<br><br>
    Final Answer: They convert unburned hydrocarbons and NOₓ into less harmful gases before release.`
  },
  {
    question: `<p>After a significant volcanic eruption, scientists measure a temporary drop in global temperatures. Which of the following pollutants is primarily responsible for this cooling effect?</p>`,
    choices: [
      "Carbon monoxide, which reduces the greenhouse effect by displacing CO₂",
      "Sulfur dioxide, which forms aerosols that reflect incoming solar radiation",
      "Particulate lead, which binds greenhouse gases in the upper atmosphere",
      "Ozone, which is destroyed and allows more heat to escape into space"
    ],
    correctAnswer: 1,
    hint: "Which pollutant forms particles that influence Earth's albedo?",
    explanation: `Step 1: Volcanic eruptions release large quantities of **sulfur dioxide (SO₂)** into the stratosphere.<br>
    Step 2: SO₂ reacts with water to form **sulfate aerosols**, which scatter and reflect incoming **solar radiation**, increasing Earth’s **albedo**.<br>
    Step 3: This leads to **temporary global cooling**, not warming.<br>
    Step 4: CO and Pb do not cause this effect, and ozone depletion affects UV, not temperature in this context.<br><br>
    Final Answer: Sulfur dioxide, which forms aerosols that reflect incoming solar radiation.`
  },
  {
    question: `<p>Which of the following pairs of pollutants is most directly responsible for the formation of photochemical smog?</p>`,
    choices: [
      "Particulate matter and carbon dioxide",
      "Ozone and methane",
      "Nitrogen oxides and volatile organic compounds",
      "Sulfur dioxide and ammonia"
    ],
    correctAnswer: 2,
    hint: "What two emissions mix under sunlight to form ground-level ozone?",
    explanation: `Step 1: **Photochemical smog** forms when **nitrogen oxides (NOₓ)** and **VOCs** react in the presence of **sunlight**.<br>
    Step 2: This creates **tropospheric ozone**, a major component of smog that harms respiratory systems and reduces visibility.<br>
    Step 3: SO₂ and ammonia lead to different pollution processes, like acid rain or nutrient loading.<br><br>
    Final Answer: Nitrogen oxides and volatile organic compounds.`
  },
  {
    question: `<p>A city implements a "no-drive" day once a week to reduce urban air pollution. One year later, data shows a slight decrease in NO₂ and ground-level ozone concentrations. Which of the following best explains this outcome?</p>`,
    choices: [
      "Limiting vehicular traffic directly reduces emissions of NOₓ, reducing ozone formation.",
      "Stopping traffic once a week drastically reduces long-term CO₂ accumulation in the atmosphere.",
      "Banning cars increases particulate emissions due to increased walking and cycling.",
      "Vehicles contribute only to indoor pollution, not urban air quality problems."
    ],
    correctAnswer: 0,
    hint: "How does reducing NOₓ emissions from cars affect photochemical smog?",
    explanation: `Step 1: Vehicles are major sources of **nitrogen oxides (NOₓ)**, which are precursors to **ozone** formation in the lower atmosphere.<br>
    Step 2: By reducing car use, **less NOₓ** is released, leading to **less ozone** generated through photochemical reactions.<br>
    Step 3: CO₂ changes are negligible in such short periods, and vehicle pollution affects both indoor and outdoor environments.<br><br>
    Final Answer: Limiting vehicular traffic directly reduces emissions of NOₓ, reducing ozone formation.`
  },
  {
    question: `<p>Which of the following best describes a strategy to reduce indoor air pollution from biological contaminants in a humid region?</p>`,
    choices: [
      "Install activated carbon filters to capture mold spores and pet dander",
      "Lower humidity levels to reduce mold growth and dust mite populations",
      "Increase insulation to keep contaminants outside",
      "Switch from electric to natural gas heating systems"
    ],
    correctAnswer: 1,
    hint: "Think about how moisture promotes biological pollutant growth.",
    explanation: `Step 1: **High humidity** encourages growth of biological contaminants like **mold**, **mildew**, and **dust mites**.<br>
    Step 2: Controlling humidity (ideally below 50%) reduces the likelihood of these organisms growing indoors.<br>
    Step 3: Carbon filters target chemicals, not mold. Insulation helps with heat retention but can trap air if ventilation is poor.<br><br>
    Final Answer: Lower humidity levels to reduce mold growth and dust mite populations.`
  },
  {
    question: `<p>An environmental engineer is tasked with reducing emissions of nitrogen dioxide (NO₂) from a large industrial plant. Which of the following would be the most appropriate pollution control strategy?</p>`,
    choices: [
      "Install a scrubber that sprays a limestone slurry into the exhaust stream",
      "Use selective catalytic reduction to convert NOₓ into nitrogen gas",
      "Capture exhaust gases with fabric filters and electrostatic plates",
      "Switch to burning high-sulfur coal to reduce nitrogen emissions"
    ],
    correctAnswer: 1,
    hint: "What technology converts NOₓ into harmless N₂ using ammonia or urea?",
    explanation: `Step 1: **Selective Catalytic Reduction (SCR)** systems inject **ammonia or urea** into the exhaust gases.<br>
    Step 2: In the presence of a catalyst, **NOₓ reacts with the injected chemical to form N₂ and H₂O**.<br>
    Step 3: This is one of the most effective methods for **removing NOₓ emissions** from industrial sources.<br>
    Step 4: Scrubbers target SO₂, and fabric filters capture particulates, not gases.<br><br>
    Final Answer: Use selective catalytic reduction to convert NOₓ into nitrogen gas.`
  },
  {
    question: `<p>Which of the following best explains why noise pollution can disrupt ecosystems near major highways?</p>`,
    choices: [
      "Noise causes acidification of soils and limits microbial activity",
      "Loud sounds can interfere with animal communication and mating behavior",
      "Traffic noise reduces wind speed and increases air stagnation",
      "Noise pollution blocks UV radiation necessary for photosynthesis"
    ],
    correctAnswer: 1,
    hint: "How might constant sound affect species that rely on acoustic signaling?",
    explanation: `Step 1: Many animals (especially birds, amphibians, and some mammals) rely on **vocalizations** for **mating, territory, and communication**.<br>
    Step 2: **Highway noise** creates background interference that makes these signals **harder to hear**, reducing reproductive success and altering behaviors.<br>
    Step 3: There’s no evidence that noise alters soil pH, wind, or UV levels.<br><br>
    Final Answer: Loud sounds can interfere with animal communication and mating behavior.`
  },
  {
    question: `<p>Which of the following correctly identifies a major source and a major health effect of particulate matter less than 2.5 micrometers in diameter (PM₂.₅)?</p>`,
    choices: [
      "Source: Sea salt aerosols; Effect: DNA mutations in skin cells",
      "Source: Vehicle exhaust; Effect: Reduced lung function and cardiovascular disease",
      "Source: Wind erosion of large dust particles; Effect: Eye irritation and rashes",
      "Source: Forest tree emissions; Effect: Waterborne illness from contaminated runoff"
    ],
    correctAnswer: 1,
    hint: "What small airborne pollutant is linked to heart and lung problems?",
    explanation: `Step 1: **PM₂.₅** comes from **combustion sources** like **vehicle engines**, **power plants**, and **fires**.<br>
    Step 2: Because of their small size, they can penetrate **deep into the lungs** and enter the **bloodstream**, contributing to **asthma, heart disease**, and **premature death**.<br>
    Step 3: Other answer choices confuse sources or effects (e.g., sea salt is not common inland; forest emissions don’t cause waterborne illness).<br><br>
    Final Answer: Source: Vehicle exhaust; Effect: Reduced lung function and cardiovascular disease.`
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