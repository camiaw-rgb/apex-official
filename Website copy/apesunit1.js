const questions = [
  {
    question: `<p>The diagram below shows the hydrologic cycle.<br><img src="https://i.ibb.co/9m5tWjCD/Screen-Shot-2025-07-07-at-1-22-20-AM.png" width="500"><br>Which of the following best identifies a key component of the hydrologic cycle that powers the movement of water and is missing from the diagram?</p>`,
    choices: ["Terrestrial animals", "The Sun", "Bacteria", "Volcanoes"],
    correctAnswer: 1,
    hint: "Think about what drives evaporation in the water cycle.",
    explanation: `<p>Step 1: The question is asking what powers the hydrologic (water) cycle. This typically involves evaporation, condensation, and precipitation.<br>Step 2: Evaporation requires energy input to convert water into vapor.<br>Step 3: The primary energy source for evaporation is the Sun, which heats Earth's surface and drives this process.<br>Step 4: Therefore, 'The Sun' is the key missing component in the diagram that drives water movement in the cycle.</p>`
  },
  {
    question: `<p>The diagram below shows the hydrologic cycle.<br><img src="https://i.ibb.co/9m5tWjCD/Screen-Shot-2025-07-07-at-1-22-20-AM.png" width="500"><br>Which of the following major reservoirs of freshwater are missing from the diagram? (hydrologic cycle)</p>`,
    choices: ["Fossil fuels", "Rocks", "Ice caps", "Algae"],
    correctAnswer: 2,
    hint: "Think about large, natural storage locations for freshwater on Earth.",
    explanation: `<p>Step 1: Major freshwater reservoirs include lakes, rivers, underground aquifers, and glaciers/ice caps.<br>Step 2: Fossil fuels and rocks are not significant sources of freshwater.<br>Step 3: Ice caps and glaciers hold the majority of the planet’s freshwater.<br>Step 4: Therefore, 'Ice caps' is the correct answer because it is a large missing reservoir in many simplified diagrams.</p>`
  },
  {
    question: `<p>The diagram below shows a particular marine food web.<br><img src="https://i.ibb.co/fddXCWNc/Screen-Shot-2025-07-07-at-1-23-48-AM.png" width="500"><br>Which of the following best describes what is represented by the arrows in the food web?</p>`,
    choices: ["The photosynthetic rates of producers", "The flow of energy", "The movement of predators", "The decomposition of matter"],
    correctAnswer: 1,
    hint: "Arrows in a food web typically represent directionality of something important in ecology.",
    explanation: `<p>Step 1: Food webs illustrate how energy and nutrients move through an ecosystem.<br>Step 2: Arrows usually indicate the direction of energy transfer from one organism to another.<br>Step 3: For example, an arrow from algae to a fish means energy moves from algae to the fish.<br>Step 4: Thus, 'The flow of energy' is the best description of what the arrows represent.</p>`
  },
  {
    question: `<p>The diagram below shows a particular marine food web.<br><img src="https://i.ibb.co/fddXCWNc/Screen-Shot-2025-07-07-at-1-23-48-AM.png" width="500"><br>Which trophic level has the least available energy in kilojoules in this food web?</p>`,
    choices: ["Phytoplankton", "Herbivorous zooplankton", "Baleen whale", "Killer whale"],
    correctAnswer: 3,
    hint: "Remember energy pyramids and the 10% rule of energy transfer.",
    explanation: `<p>Step 1: Energy decreases as you go up trophic levels in a food web.<br>Step 2: The producer level (phytoplankton) has the most energy.<br>Step 3: With each successive level, only about 10% of the energy is transferred.<br>Step 4: The killer whale is at the top of the food chain, meaning it receives the least energy.<br>Step 5: Therefore, 'Killer whale' has the least available energy.</p>`
  },
  {
    question: `<p>The diagram below shows a particular marine food web.<br><img src="https://i.ibb.co/fddXCWNc/Screen-Shot-2025-07-07-at-1-23-48-AM.png" width="500"><br>Based on the second law of thermodynamics, how much biomass of phytoplankton would be needed to produce 1 kilogram (kg) of large fish in this food web?</p>`,
    choices: ["1g", "10g", "100kg", "1,000kg"],
    correctAnswer: 3,
    hint: "Apply the 10% rule of energy/biomass transfer between trophic levels.",
    explanation: `<p>Step 1: The second law of thermodynamics implies energy is lost as heat in biological systems.<br>Step 2: Typically, only 10% of the energy (or biomass) is passed to the next trophic level.<br>Step 3: To get 1kg of fish, you'd need 10kg of its prey, 100kg of the next level down, and so on.<br>Step 4: Going down about three levels would require 1,000kg of phytoplankton to support 1kg of top fish.<br>Step 5: Hence, the correct answer is '1,000kg'.</p>`
  },
  {
    question: `<p>Six white-tailed deer and six sika deer were enclosed in a pasture for observation during an eight-year study in central Texas. White-tailed deer are a native species to central Texas, while sika deer are a nonnative species to central Texas. White-tailed deer feed on flowering plants and the tips of trees and shrubs but do not eat grass. Sika deer feed on flowering plants, the tips of trees and shrubs, and grass. All other grazing animals were kept out of the pasture during the study. The number of sika deer more than doubled after the eight years, while the population of white-tailed deer decreased by 50 percent.<br>Which of the following statements best supports the results from the study?</p>`,
    choices: [
      "The sika deer are generalists, while the white-tailed deer are specialists.",
      "The sika deer out competed the white-tailed deer in consuming flowering plants and shrubs.",
      "Parasites infected the sika deer population but did not infect the white-tailed deer population.",
      "Change in the local climate reduced the availability of food resources for the white-tailed deer population."
    ],
    correctAnswer: 1,
    hint: "Focus on the diets and population trends mentioned.",
    explanation: `<p>Step 1: Sika deer eat a wider variety of food than white-tailed deer.<br>Step 2: The sika population increased while the white-tailed population declined, indicating competitive pressure.<br>Step 3: Since both species feed on overlapping resources, competition is likely.<br>Step 4: The white-tailed deer declined due to sika deer’s broader diet and outcompeting behavior.<br>Step 5: Therefore, the correct answer is 'The sika deer out competed the white-tailed deer in consuming flowering plants and shrubs.</p>`
  },
  {
    question: `<p>In reef ecosystems, corals often have microalgae living inside them. The algae supply the corals with nutrients, and the coral give shelter to the algae.<br>Which of the following interactions best describes the relationship between the corals and the algae?</p>`,
    choices: ["Competition", "Predation", "Mutualism", "Parasitism"],
    correctAnswer: 2,
    hint: "Think about whether both organisms benefit, one benefits, or one is harmed.",
    explanation: `<p>Step 1: The question describes two organisms exchanging benefits: nutrients and shelter.<br>Step 2: In mutualism, both species benefit from the interaction.<br>Step 3: The algae get protection and light, the coral gets photosynthates.<br>Step 4: Therefore, this relationship is best described as 'Mutualism'.</p>`
  },
  {
    question: `<p>Which of the following best describes an example of resource partitioning in an ecosystem?</p>`,
    choices: [
      "Two different bird species feed from the same oak tree; one eats acorns, and the other eats insects in the bark.",
      "A tick uses a white-tailed deer as its host, consuming the deer’s blood as food.",
      "Two individuals from the same population of barn owls hunt for the same species of mouse during the night.",
      "A mason bee pollinates a variety of flowers in a botanical garden."
    ],
    correctAnswer: 0,
    hint: "Focus on how similar species can avoid competition by using different resources or strategies.",
    explanation: `<p>Step 1: Resource partitioning occurs when species use the environment differently to reduce competition.<br>Step 2: Two bird species feeding in different ways from the same tree reduces direct competition.<br>Step 3: Other options show parasitism, intraspecific competition, or mutualism.<br>Step 4: So, the correct example of resource partitioning is Two different bird species feed from the same oak tree…</p>`
  },
  {
    question: `<p>Which of the following describes the most likely change to terrestrial biomes resulting from warmer average global temperatures?</p>`,
    choices: [
      "The global distribution of midlatitude biomes, such as grasslands and temperate rain forests, would increase.",
      "Deciduous trees found in temperate seasonal forests would flower later in the year.",
      "The latitude range of tropical rain forests would narrow closer to the equator.",
      "High-latitude biomes, such as the tundra, would experience a decrease in net primary productivity."
    ],
    correctAnswer: 0,
    hint: "Think about how warmer climates shift biome ranges.",
    explanation: `<p>Step 1: Warming temperatures tend to expand warmer-climate biomes toward the poles.<br>Step 2: Midlatitude biomes would increase as cold regions become habitable.<br>Step 3: Other options describe isolated or less likely changes.<br>Step 4: Therefore, the best prediction is that the distribution of midlatitude biomes would increase.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/DDnrM1P1/Screen-Shot-2025-07-07-at-1-25-30-AM.png" width="500"><br>Which of the boxes represents a carbon source?</p>`,
    choices: [" ", " ", " ", " "],
    correctAnswer: 3,
    hint: "Carbon sources release more carbon than they absorb.",
    explanation: `<p>Step 1: A carbon source is anything that adds carbon (usually CO₂) to the atmosphere.<br>Step 2: Examples include combustion, respiration, and deforestation.<br>Step 3: You would identify the correct box in the diagram by seeing which one outputs carbon.<br>Step 4: According to the original image, Box D is the correct carbon source.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/DDnrM1P1/Screen-Shot-2025-07-07-at-1-25-30-AM.png" width="500"><br>Which box represents a carbon sink that holds carbon compounds for the shortest period of time?</p>`,
    choices: [" ", " ", " ", " "],
    correctAnswer: 0,
    hint: "Think about which sinks cycle carbon in and out the fastest.",
    explanation: `<p>Step 1: Carbon sinks differ in how long they store carbon. Oceans and forests hold carbon for different lengths.<br>Step 2: Some sinks like the atmosphere and living organisms have rapid turnover.<br>Step 3: The correct answer must represent a sink where carbon is stored briefly, like plants or shallow ocean layers.<br>Step 4: Based on the diagram, Box A is that rapidly cycling sink, so it’s the correct answer.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/wNWg8tSY/Screen-Shot-2025-07-07-at-1-25-50-AM.png" width="500"><br>The diagram above best illustrates major processes in which of the following biogeochemical cycles?</p>`,
    choices: ["The carbon cycle", "The nitrogen cycle", "The phosphorus cycle", "The water cycle"],
    correctAnswer: 2,
    hint: "This cycle does not include a gaseous phase and mainly involves rocks and sediments.",
    explanation: `<p>Step 1: The phosphorus cycle is unique in that it lacks an atmospheric component.<br>Step 2: It involves the weathering of rocks, movement through soil, and uptake by organisms.<br>Step 3: The diagram likely depicts these terrestrial and aquatic sedimentary processes.<br>Step 4: Therefore, 'The phosphorus cycle' is correct.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/WpdFBKV5/Screen-Shot-2025-07-07-at-1-26-57-AM.png" width="500"><br>Farmers in a suburban coastal town started using no-till agriculture, a practice that reduces soil erosion from their farmland. Use the image above to determine which of the following long-term effects no-till agriculture will have on the ecosystem surrounding the farmland.</p>`,
    choices: [
      "There will be an increased need for fertilizer on farmlands.",
      "There will be less algal growth in the nearby ocean.",
      "There will be less phosphorus pollution in the atmosphere.",
      "There will be an increased deposition of phosphorus-rich sediments."
    ],
    correctAnswer: 1,
    hint: "Think about how erosion contributes to nutrient runoff.",
    explanation: `<p>Step 1: No-till agriculture reduces the movement of soil particles, which can contain phosphorus and nitrogen.<br>Step 2: These nutrients often run off into bodies of water, causing algal blooms.<br>Step 3: By preventing runoff, less nutrient pollution reaches oceans.<br>Step 4: Therefore, there will be less algal growth in nearby water.</p>`
  },
  {
    question: `<p>The diagram below shows a model of the global movement of water in the hydrologic cycle.<img src="https://i.ibb.co/jkKqfHsQ/Screen-Shot-2025-07-07-at-1-27-16-AM.png" width="500"><br>Based on the diagram, which of the following statements about the hydrologic cycle is true?</p>`,
    choices: [
      "Water from the ocean evaporates and condenses in the atmosphere.",
      "Surface runoff is the primary recharge of groundwater.",
      "Infiltration of water into the ground prevents water from returning to the oceanic reservoir.",
      "Evapotranspiration from plants decreases atmospheric water vapor."
    ],
    correctAnswer: 0,
    hint: "Focus on evaporation and condensation over the ocean.",
    explanation: `<p>Step 1: The largest water source for evaporation is the ocean.<br>Step 2: This vapor rises and cools, condensing to form clouds.<br>Step 3: The diagram likely shows arrows from ocean to atmosphere, confirming this flow.<br>Step 4: Therefore, the correct answer is that ocean water evaporates and condenses in the atmosphere.</p>`
  },
  {
    question: `<p>Which of the following best describes the flow of energy in most terrestrial and near-surface marine ecosystems?</p>`,
    choices: [
      "Decomposers break down dead or decaying organisms to release energy and nutrients to be used by producers.",
      "Chemoautotrophs use inorganic energy sources, such as hydrogen sulfide, to create organic compounds from carbon dioxide.",
      "Apex predators feed on other organisms, which releases heat that can be used by producers and primary consumers.",
      "Producers use energy from the sun to make organic matter, such as sugars, from carbon dioxide and water and are then consumed by organisms higher in the food chain."
    ],
    correctAnswer: 3,
    hint: "Trace the energy starting from the Sun.",
    explanation: `<p>Step 1: Energy flow begins with the Sun as the source.<br>Step 2: Producers (plants, algae) use photosynthesis to convert solar energy to chemical energy.<br>Step 3: That energy moves up the food chain as consumers eat producers and one another.<br>Step 4: Therefore, the best description is producers using sunlight to create matter and passing it on.</p>`
  },
  {
    question: `<p>Which of the following best describes a terrestrial ecosystem that will have the highest net primary productivity?</p>`,
    choices: [
      "Warm temperatures, high rainfall, and consistent sunlight",
      "Hot temperatures, low rainfall, and consistent sunlight",
      "Cold temperatures, high rainfall, and inconsistent sunlight",
      "Warm temperatures, low rainfall, and inconsistent sunlight"
    ],
    correctAnswer: 0,
    hint: "Think about conditions that promote photosynthesis year-round.",
    explanation: `<p>Step 1: Net primary productivity (NPP) depends on light, temperature, and water.<br>Step 2: Tropical rainforests have high NPP due to consistent sunlight, warm climate, and high rainfall.<br>Step 3: These factors support year-round photosynthesis and biomass growth.<br>Step 4: So the correct answer is warm temps, high rainfall, and consistent sun.</p>`
  },
  {
    question: `<p>A temperate grassland biome has a gross primary productivity of 3,480 kilocalories/meter²/year and a net primary productivity of 2,000 kilocalories/meter²/year.<br>Which of the following is the approximate number of kilocalories/meter²/year available to herbivores in that biome?</p>`,
    choices: [
      "200 kilocalories/meter²/year",
      "1,480 kilocalories/meter²/year",
      "2,000 kilocalories/meter²/year",
      "5,480 kilocalories/meter²/year"
    ],
    correctAnswer: 0,
    hint: "Use the 10% rule of energy transfer.",
    explanation: `<p>Step 1: Herbivores feed on producers, so they rely on net primary productivity (NPP).<br>Step 2: Only about 10% of energy at one trophic level transfers to the next.<br>Step 3: 10% of 2,000 kcal/m²/year is 200 kcal/m²/year.<br>Step 4: So the correct answer is 200 kilocalories/meter²/year.</p>`
  },
  {
    question: `<p>Energy is transferred along food chains from one stage to the next.<br>Which statement best explains how the energy is transferred?</p>`,
    choices: [
      "If a primary consumer stores 100 kcal of energy, then a secondary consumer that feeds on the primary consumer will also have 100 kcal of energy available.",
      "If a primary producer stores 10,000 kcal of energy, then a tertiary consumer will have 10 kcal of energy available.",
      "If a primary producer stores 100,000 kcal of energy, then a secondary consumer will have 10,000 kcal of energy available.",
      "If a secondary consumer stores 500 kcal of energy, then a tertiary consumer that feeds on the secondary consumer will have 5,000 kcal of energy available."
    ],
    correctAnswer: 1,
    hint: "Apply the 10% rule repeatedly through multiple trophic levels.",
    explanation: `<p>Step 1: The 10% rule means each level gets only ~10% of the energy from the level below.<br>Step 2: 10,000 kcal at producer → 1,000 kcal at primary consumer → 100 kcal at secondary → 10 kcal at tertiary.<br>Step 3: The correct logic is shown in the answer about 10 kcal at the tertiary level from 10,000 kcal stored by producers.<br>Step 4: Thus, the answer is: 'If a primary producer stores 10,000 kcal…'</p>`
  },
  {
    question: `<p>The diagram below shows a particular terrestrial food web.<img src="https://i.ibb.co/3mqqZjhD/Screen-Shot-2025-07-07-at-1-28-08-AM.png" width="https://i.ibb.co/3mqqZjhD/Screen-Shot-2025-07-07-at-1-28-08-AM.png"><br>Based on the food web shown above, which of the following correctly describes the flow of energy through the trophic levels from producers to quaternary consumers?</p>`,
    choices: [
      "Red-tailed hawk, grasshopper mouse, grasshopper, rattlesnake, brittlebrush",
      "Red-tailed hawk, rattlesnake, grasshopper mouse, grasshopper, brittlebrush",
      "Brittlebrush, grasshopper, grasshopper mouse, rattlesnake, red-tailed hawk",
      "Brittlebrush, red-tailed hawk, rattlesnake, grasshopper mouse, grasshopper"
    ],
    correctAnswer: 2,
    hint: "Start at the producer and follow the logical predator-prey path.",
    explanation: `<p>Step 1: Energy flow moves from producers to herbivores to carnivores.<br>Step 2: Brittlebrush is a producer, eaten by herbivores like grasshoppers.<br>Step 3: Grasshopper mouse (omnivore) eats grasshoppers, then rattlesnakes eat the mouse, and red-tailed hawks eat the rattlesnake.<br>Step 4: Therefore, 'Brittlebrush → grasshopper → grasshopper mouse → rattlesnake → red-tailed hawk' is the correct order.</p>`
  },
 {
    question: `<p>A researcher is studying a temperate deciduous forest ecosystem and measures the gross primary productivity (GPP) of the ecosystem to be 3,200 kcal/m²/year. The ecosystem respired 1,200 kcal/m²/year. Based on these values, what is the net primary productivity (NPP), and what does it represent?</p>`,
    choices: [
      "2,000 kcal/m²/year; the total energy used by heterotrophs in the ecosystem",
      "4,400 kcal/m²/year; the total energy available for respiration",
      "2,000 kcal/m²/year; the energy available to primary consumers from producers",
      "1,200 kcal/m²/year; the energy lost due to trophic inefficiency"
    ],
    correctAnswer: 2,
    hint: "NPP = GPP - respiration. Think about which organisms use NPP.",
    explanation: `<p>Step 1: GPP is the total energy captured by producers through photosynthesis.<br>Step 2: Respiration represents the energy used by producers to sustain their own life processes.<br>Step 3: NPP = GPP - respiration = 3,200 - 1,200 = 2,000 kcal/m²/year.<br>Step 4: NPP is the energy available to herbivores (primary consumers).<br>Step 5: Therefore, the correct answer is 2,000 kcal/m²/year and it represents energy available to consumers.</p>`
  },
  {
    question: `<p>In a freshwater lake ecosystem, a fish population at the secondary consumer level consumes 400 kcal/day from its prey. If the ecological efficiency between trophic levels follows the 10% rule, what is the approximate amount of energy that must be produced daily by the primary producers to support this fish population?</p>`,
    choices: [
      "4,000 kcal/day",
      "40,000 kcal/day",
      "400 kcal/day",
      "4 kcal/day"
    ],
    correctAnswer: 1,
    hint: "Each trophic level only receives ~10% of the energy from the level below it.",
    explanation: `<p>Step 1: The fish is a secondary consumer, meaning it eats primary consumers.<br>Step 2: To get 400 kcal/day, its prey must have 4,000 kcal/day (because 10% transfers).<br>Step 3: The primary producers must produce 10x that again to support the primary consumers: 40,000 kcal/day.<br>Step 4: Therefore, the correct answer is 40,000 kcal/day of energy needed from producers.</p>`
  },
  {
    question: `<p>A team of scientists observes a savanna biome undergoing increasing rainfall due to a shift in regional climate. Over a period of 20 years, they notice a significant shift in plant communities from grass-dominated systems to systems with increasing tree and shrub cover. Which of the following best explains the likely ecological impact of this change?</p>`,
    choices: [
      "Trophic efficiency will increase due to higher biodiversity",
      "Net primary productivity will decrease due to competition among grasses",
      "Carbon storage in biomass will increase due to woody vegetation accumulation",
      "Decomposition rates will decrease due to more animal herbivory"
    ],
    correctAnswer: 2,
    hint: "Woody plants store more carbon than grasses.",
    explanation: `<p>Step 1: Increased rainfall supports the growth of larger plants like shrubs and trees.<br>Step 2: Trees and shrubs store more carbon in their biomass than grasses do.<br>Step 3: More woody vegetation = more long-term carbon storage in the ecosystem.<br>Step 4: Therefore, the best explanation is increased carbon storage in biomass.</p>`
  },
  {
    question: `<p>A student models the nitrogen cycle and predicts that applying synthetic fertilizer to agricultural soil will increase the availability of nitrogen in the form of NO₃⁻ (nitrate). After measuring runoff from the field, they notice elevated levels of NO₃⁻ in a nearby stream. What process most directly explains this observation, and what consequence is most likely to follow?</p>`,
    choices: [
      "Leaching of nitrate; leads to eutrophication in aquatic ecosystems",
      "Denitrification of nitrate; leads to increased soil fertility",
      "Ammonification of nitrate; leads to algal die-offs in soil",
      "Nitrogen fixation of nitrate; leads to sediment accumulation"
    ],
    correctAnswer: 0,
    hint: "Nitrates are water-soluble and prone to moving into aquatic systems.",
    explanation: `<p>Step 1: Synthetic fertilizers often contain nitrate (NO₃⁻), a highly soluble ion.<br>Step 2: When it rains, excess nitrate can leach into nearby water bodies.<br>Step 3: This process is known as leaching and contributes to nutrient runoff.<br>Step 4: In aquatic ecosystems, nitrate can cause algal blooms and eutrophication.<br>Step 5: Therefore, leaching of nitrate and eutrophication is the correct pair.</p>`
  },
  {
    question: `<p>In an experimental ecosystem, scientists measured the energy transfer through a simplified food web. Producers had a net primary productivity of 5,000 kcal/m²/year. Primary consumers consumed 1,000 kcal/m²/year of plant biomass but only incorporated 100 kcal/m²/year into their own biomass. What is the assimilation efficiency of the primary consumers, and what does this reveal about energy flow?</p>`,
    choices: [
      "10%; most energy is assimilated and passed to the next trophic level",
      "20%; about one-fifth of ingested energy is used in growth and reproduction",
      "50%; half the energy is stored for consumption by secondary consumers",
      "90%; assimilation is inefficient in herbivores due to cellulose digestion"
    ],
    correctAnswer: 1,
    hint: "Assimilation efficiency = assimilated energy ÷ consumed energy × 100%.",
    explanation: `<p>Step 1: The primary consumers consumed 1,000 kcal and assimilated 200 kcal (100 for biomass + 100 lost as heat or respiration).<br>Step 2: Assimilation efficiency = 200 ÷ 1,000 = 0.20 = 20%.<br>Step 3: This means about 20% of the consumed energy was used for maintenance and growth.<br>Step 4: Only 100 kcal was passed to the next trophic level.<br>Step 5: The correct answer is 20% assimilation efficiency.</p>`
  },
{
    question: `<p>A river system flowing through a temperate deciduous forest is disrupted by the construction of a dam. Over the next decade, scientists observe changes in the downstream aquatic ecosystem, including reduced biodiversity and altered nutrient concentrations. Which of the following best explains the dam’s effect on the nitrogen and phosphorus cycles in this ecosystem?</p>`,
    choices: [
      "The dam prevents evaporation and increases phosphorus retention downstream",
      "The dam increases atmospheric nitrogen fixation and reduces nitrogen runoff",
      "The dam reduces sediment transport, limiting phosphorus delivery downstream",
      "The dam accelerates the denitrification process, enriching downstream nitrogen levels"
    ],
    correctAnswer: 2,
    hint: "Phosphorus moves with sediments, not through the atmosphere.",
    explanation: `<p>Step 1: Phosphorus is mainly transported via erosion and sediment movement, not through gas exchange like nitrogen.<br>Step 2: Dams reduce the flow of water and trap sediments upstream.<br>Step 3: As a result, downstream areas receive fewer sediments and thus less phosphorus.<br>Step 4: This can limit primary productivity and nutrient availability.<br>Step 5: Therefore, the best explanation is that sediment transport (and phosphorus flow) is reduced downstream.</p>`
  },
  {
    question: `<p>A tropical rainforest has one of the highest net primary productivities (NPP) on Earth. Which of the following factors most directly contributes to the high NPP in this biome?</p>`,
    choices: [
      "High species diversity and low soil nutrients",
      "Consistently warm temperatures, high rainfall, and intense sunlight",
      "Seasonal variation in climate and nutrient inputs from rivers",
      "High atmospheric carbon dioxide and low rates of respiration"
    ],
    correctAnswer: 1,
    hint: "Focus on abiotic conditions that affect photosynthesis and biomass accumulation.",
    explanation: `<p>Step 1: NPP depends on the amount of solar energy converted into plant biomass.<br>Step 2: Tropical rainforests have constant sunlight, warm temperatures, and frequent rainfall.<br>Step 3: These conditions support year-round photosynthesis.<br>Step 4: While soils may be nutrient-poor, the climate allows rapid cycling and productivity.<br>Step 5: Thus, consistent warmth, rain, and light are the key contributors to high NPP.</p>`
  },
  {
    question: `<p>In a food web of a freshwater pond, phytoplankton are consumed by zooplankton, which are then consumed by small fish. A researcher calculates that the biomass of phytoplankton is 1,200 g/m² and the biomass of small fish is 3 g/m². Which of the following best explains this pattern in terms of energy transfer?</p>`,
    choices: [
      "Most energy is passed from phytoplankton directly to small fish via omnivory",
      "Energy transfer between trophic levels is inefficient due to the 10% rule",
      "Zooplankton contribute more biomass than phytoplankton at lower levels",
      "Small fish receive all of the energy originally stored in the producers"
    ],
    correctAnswer: 1,
    hint: "Think about what happens to energy as it moves up each trophic level.",
    explanation: `<p>Step 1: The 10% rule states that only ~10% of energy is passed to the next trophic level.<br>Step 2: Phytoplankton (producers) provide energy to zooplankton, which provide energy to small fish.<br>Step 3: As energy is lost at each step (due to heat, movement, waste), biomass also decreases.<br>Step 4: The low biomass of small fish (3 g/m² vs. 1,200 g/m²) reflects this inefficiency.<br>Step 5: Thus, the correct explanation is the 10% rule and energy loss between levels.</p>`
  },
  {
    question: `<p>Which of the following accurately describes a key difference between the phosphorus cycle and the nitrogen cycle?</p>`,
    choices: [
      "The nitrogen cycle lacks a gaseous phase, while the phosphorus cycle includes nitrogen gas",
      "The phosphorus cycle is more rapid because it includes atmospheric deposition",
      "Phosphorus is stored in rocks and sediments, while nitrogen is stored in the atmosphere",
      "Nitrogen is primarily found in soil minerals, while phosphorus is stored as nitrate gas"
    ],
    correctAnswer: 2,
    hint: "Think about where the majority of each element is naturally stored.",
    explanation: `<p>Step 1: Nitrogen exists in a gaseous form (N₂) and cycles through the atmosphere.<br>Step 2: Phosphorus does not have a gaseous phase and instead cycles through rocks and sediments.<br>Step 3: This makes the phosphorus cycle much slower than nitrogen's.<br>Step 4: The key distinction is that phosphorus is geologic and nitrogen is atmospheric.<br>Step 5: Therefore, the correct answer is that phosphorus is stored in rocks, nitrogen in the atmosphere.</p>`
  },
  {
    question: `<p>A temperate grassland receives a sudden influx of nitrogen-rich fertilizer from nearby agricultural runoff. Which of the following is the most likely short-term ecological impact of this nitrogen addition?</p>`,
    choices: [
      "Increased species diversity due to nitrogen enrichment",
      "Reduced productivity of primary producers due to toxic ammonia",
      "Decreased decomposition rates by soil bacteria",
      "Increased growth of fast-growing plant species that outcompete others"
    ],
    correctAnswer: 3,
    hint: "Consider how nutrient enrichment favors some plant species over others.",
    explanation: `<p>Step 1: Nitrogen is often a limiting nutrient in ecosystems.<br>Step 2: Adding excess nitrogen can favor fast-growing species like grasses or weeds.<br>Step 3: These species can rapidly absorb nutrients and shade out slower-growing competitors.<br>Step 4: This leads to a decline in biodiversity, not an increase.<br>Step 5: Therefore, the most likely effect is increased dominance of opportunistic plants.</p>`
  },
 {
    question: `<p>During a study of a temperate forest ecosystem, ecologists observed a drastic decline in decomposer organisms following a prolonged drought. Over the next two years, they noted an accumulation of leaf litter and a measurable decrease in soil nutrient levels. Which of the following best explains the relationship between the drought, decomposer activity, and nutrient cycling?</p>`,
    choices: [
      "Reduced moisture decreases the rate of photosynthesis and leaf litter production",
      "Decomposers release more nutrients during drought, accelerating nutrient leaching",
      "Decomposers require moisture to break down organic matter and recycle nutrients",
      "Dry conditions increase bacterial respiration, enhancing carbon sequestration"
    ],
    correctAnswer: 2,
    hint: "What do fungi and bacteria need in order to decompose organic material?",
    explanation: `<p>Step 1: Decomposers like bacteria and fungi are critical for breaking down organic matter (e.g., leaf litter).<br>Step 2: This process releases nutrients like nitrogen and phosphorus back into the soil for plants.<br>Step 3: Decomposition requires moisture; drought slows microbial activity.<br>Step 4: Less decomposition = less nutrient recycling = nutrient-poor soils.<br>Step 5: Therefore, the best explanation is that decomposers require moisture to function.</p>`
  },
  {
    question: `<p>An ecologist is studying primary productivity in a coastal estuary and measures a gross primary productivity (GPP) of 6,000 kcal/m²/year and a net primary productivity (NPP) of 1,800 kcal/m²/year. Which of the following statements is best supported by these values?</p>`,
    choices: [
      "Most of the energy captured by producers is available to herbivores",
      "The producers in the estuary use 4,200 kcal/m²/year for their own metabolic needs",
      "The energy loss between trophic levels is only about 10% in this system",
      "Herbivores consume all of the net primary productivity in the ecosystem"
    ],
    correctAnswer: 1,
    hint: "NPP = GPP - respiration. What’s the missing part?",
    explanation: `<p>Step 1: GPP = total energy captured by producers via photosynthesis.<br>Step 2: NPP = energy remaining after producer respiration = energy available to consumers.<br>Step 3: NPP = GPP - respiration → 1,800 = 6,000 - respiration → respiration = 4,200.<br>Step 4: That means 4,200 kcal/m²/year is used by producers.<br>Step 5: The correct answer is that producers use 4,200 kcal for their own metabolism.</p>`
  },
  {
    question: `<p>A marine biologist notes that primary productivity in a coral reef ecosystem is significantly higher than in the open ocean, even though both receive similar amounts of sunlight. Which of the following best explains this difference?</p>`,
    choices: [
      "Coral reefs contain more dissolved oxygen, increasing photosynthesis",
      "Reef systems have more upwelling zones that transport warm water",
      "Coral reefs have abundant nutrient availability and symbiotic relationships",
      "The open ocean has more zooplankton, which consume excess light energy"
    ],
    correctAnswer: 2,
    hint: "What does the coral-algae relationship provide that boosts productivity?",
    explanation: `<p>Step 1: Coral reefs are shallow, warm, and nutrient-rich compared to nutrient-poor open ocean.<br>Step 2: Coral polyps host symbiotic algae (zooxanthellae), which photosynthesize efficiently.<br>Step 3: These algae provide energy to the coral, supporting high productivity.<br>Step 4: Reefs also trap nutrients through recycling and organism interactions.<br>Step 5: Thus, high nutrient availability and mutualism explain the higher productivity.</p>`
  },
  {
    question: `<p>Researchers studying alpine tundra and tropical rainforest biomes find that the rainforest has both higher biodiversity and net primary productivity (NPP). Which of the following environmental factors most likely explains the differences in both biodiversity and NPP between the two biomes?</p>`,
    choices: [
      "The alpine tundra has higher atmospheric carbon levels due to altitude",
      "The rainforest has more stable temperatures and consistent water availability",
      "The tundra has a greater number of heterotrophs but lower trophic efficiency",
      "The rainforest has thinner soils, which allows faster nutrient leaching"
    ],
    correctAnswer: 1,
    hint: "Think about how climate stability supports long-term species survival.",
    explanation: `<p>Step 1: Tropical rainforests have year-round sunlight, warm temperatures, and high rainfall.<br>Step 2: These conditions promote fast plant growth and high biodiversity.<br>Step 3: Tundra environments are cold, dry, and harsh, limiting productivity and species diversity.<br>Step 4: Therefore, the stable climate and constant moisture of rainforests explain the higher NPP and biodiversity.</p>`
  },
  {
    question: `<p>Two aquatic ecosystems are studied: a nutrient-rich wetland and an oligotrophic lake with low nutrient content. Which of the following differences in ecosystem function is most likely between the two systems?</p>`,
    choices: [
      "The oligotrophic lake will have higher decomposition rates and biomass turnover",
      "The wetland will have higher primary productivity and more complex food webs",
      "The oligotrophic lake will exhibit more nutrient cycling due to algal blooms",
      "The wetland will have lower biodiversity due to competition for phosphorus"
    ],
    correctAnswer: 1,
    hint: "Nutrients fuel producers, which fuel food webs.",
    explanation: `<p>Step 1: Wetlands are nutrient-rich and support high plant growth (e.g., cattails, algae).<br>Step 2: High primary productivity provides more energy to support consumers and decomposers.<br>Step 3: Oligotrophic lakes are nutrient-poor, limiting photosynthesis and biomass.<br>Step 4: Wetlands also support more trophic interactions and species diversity.<br>Step 5: Therefore, wetlands have higher productivity and more complex food webs.</p>`
  },
  {
    question: `<p>An energy pyramid for a temperate grassland shows that the producers capture 10,000 kcal/m²/year of solar energy. If primary consumers consume 1,500 kcal/m²/year of plant biomass and convert 150 kcal/m²/year into their own biomass, how much energy is available to secondary consumers?</p>`,
    choices: [
      "15 kcal/m²/year",
      "150 kcal/m²/year",
      "1,500 kcal/m²/year",
      "10 kcal/m²/year"
    ],
    correctAnswer: 0,
    hint: "Apply the 10% rule to the energy stored by primary consumers.",
    explanation: `<p>Step 1: Primary consumers store 150 kcal/m²/year as biomass.<br>Step 2: Only ~10% of this is passed to the next trophic level.<br>Step 3: 10% of 150 kcal = 15 kcal/m²/year available to secondary consumers.<br>Step 4: Therefore, the correct answer is 15 kcal/m²/year.</p>`
  },
  {
    question: `<p>A coastal salt marsh receives large inputs of phosphorus from upstream agriculture. Over time, scientists observe hypoxic conditions (low oxygen) in the water and the death of fish populations. Which of the following best explains the mechanism linking phosphorus input to fish mortality?</p>`,
    choices: [
      "Phosphorus increases sedimentation, which clogs fish gills",
      "Algal overgrowth stimulated by phosphorus reduces oxygen through decomposition",
      "Phosphorus directly binds with oxygen, reducing its availability to aquatic species",
      "Fish metabolize excess phosphorus, which leads to oxygen poisoning"
    ],
    correctAnswer: 1,
    hint: "Think about what happens to oxygen when algae die.",
    explanation: `<p>Step 1: Excess phosphorus is a limiting nutrient that boosts algal growth.<br>Step 2: Algal blooms eventually die and are decomposed by bacteria.<br>Step 3: Decomposition uses large amounts of dissolved oxygen.<br>Step 4: This creates hypoxic (low oxygen) zones, which fish cannot survive in.<br>Step 5: Therefore, fish die due to oxygen depletion caused by algal decomposition.</p>`
  },
  {
    question: `<p>Which of the following best describes how the carbon cycle differs from the nitrogen and phosphorus cycles in terms of atmospheric involvement?</p>`,
    choices: [
      "All three cycles lack atmospheric reservoirs, but carbon has the fastest terrestrial flow",
      "The carbon cycle has an atmospheric reservoir, while phosphorus does not and nitrogen does",
      "Only phosphorus has a gaseous phase and is primarily cycled via atmospheric deposition",
      "Carbon is fixed by lightning and enters the biosphere through nitrifying bacteria"
    ],
    correctAnswer: 1,
    hint: "Think about which elements are cycled through the air.",
    explanation: `<p>Step 1: The carbon cycle includes CO₂ in the atmosphere, taken up by producers.<br>Step 2: The nitrogen cycle includes atmospheric N₂, which is fixed into usable forms.<br>Step 3: The phosphorus cycle has no atmospheric component; it cycles through rock and soil.<br>Step 4: Therefore, carbon and nitrogen involve the atmosphere, phosphorus does not.<br>Step 5: So the correct answer is: carbon has an atmospheric reservoir, phosphorus does not, nitrogen does.</p>`
  },
  {
    question: `<p>Which of the following processes in the nitrogen cycle directly converts ammonium (NH₄⁺) into nitrite (NO₂⁻) and nitrate (NO₃⁻), making nitrogen more available to plants?</p>`,
    choices: [
      "Denitrification",
      "Nitrogen fixation",
      "Nitrification",
      "Ammonification"
    ],
    correctAnswer: 2,
    hint: "This two-step microbial process increases nitrogen availability for plant uptake.",
    explanation: `<p>Step 1: Ammonium (NH₄⁺) is first converted into nitrite (NO₂⁻), then into nitrate (NO₃⁻).<br>Step 2: This two-step oxidation is performed by nitrifying bacteria.<br>Step 3: This makes nitrogen more available for plant uptake, especially as nitrate.<br>Step 4: Therefore, the correct process is nitrification.</p>`
  },
  {
    question: `<p>A desert ecosystem experiences a sudden 200% increase in annual rainfall due to a multi-year climate anomaly. Researchers observe a shift from succulent-dominated plant communities to grass and shrub dominance. Which of the following best explains how the altered water availability changed the structure and function of the ecosystem?</p>`,
    choices: [
      "Increased rainfall increased evapotranspiration, reducing NPP",
      "Grasses and shrubs outcompeted succulents, increasing NPP and herbivore biomass",
      "The desert soil became saturated, killing plants and reducing ecosystem productivity",
      "Succulents absorbed the excess water, preventing the establishment of other plant species"
    ],
    correctAnswer: 1,
    hint: "Think about what water availability does to competitive interactions and productivity.",
    explanation: `<p>Step 1: In deserts, water is the limiting factor for plant growth.<br>Step 2: Succulents are adapted to water scarcity, but when water is abundant, faster-growing grasses and shrubs thrive.<br>Step 3: These new species increase biomass, photosynthesis, and food availability for consumers.<br>Step 4: This increases NPP and herbivore biomass.<br>Step 5: So, the correct explanation is that water availability enabled grasses and shrubs to outcompete succulents and boost productivity.</p>`
  },
 {
    question: `<p>Two terrestrial biomes—temperate deciduous forest and boreal forest (taiga)—are compared for their annual net primary productivity (NPP). Both receive similar rainfall, but the temperate forest has significantly higher NPP. Which of the following best explains this difference in productivity?</p>`,
    choices: [
      "The taiga has higher species richness, which limits photosynthetic activity",
      "Lower temperatures in the taiga reduce photosynthetic rates and growing season length",
      "Temperate forests are located at higher altitudes, which enhances solar energy capture",
      "The taiga receives more snow, which melts slowly and reduces nutrient availability"
    ],
    correctAnswer: 1,
    hint: "Focus on the effect of cold climates on plant metabolism.",
    explanation: `<p>Step 1: Net primary productivity depends on temperature, light, water, and nutrient availability.<br>Step 2: The boreal forest (taiga) has long, cold winters and short growing seasons.<br>Step 3: Photosynthesis is temperature-sensitive—cold slows metabolic processes.<br>Step 4: Even with similar precipitation, temperate forests have longer, warmer growing seasons.<br>Step 5: So, the taiga has lower NPP due to colder climate and shorter growing periods.</p>`
  },
  {
    question: `<p>A food web consists of producers, herbivores, omnivores, and carnivores. A team of ecologists removes the top predator from the system to study trophic cascade effects. Over the next few years, they observe a decline in primary producers and an increase in herbivore biomass. Which of the following best explains this observation in terms of ecosystem structure and energy flow?</p>`,
    choices: [
      "Top predators consume decomposers, so their removal increases plant death",
      "Without top predators, omnivores become autotrophs and reduce competition for producers",
      "The removal of top predators leads to unchecked herbivore populations that overconsume producers",
      "Producers rely on carnivores for nutrient cycling through excretion and decomposition"
    ],
    correctAnswer: 2,
    hint: "What happens when a trophic level is removed from the top of a food chain?",
    explanation: `<p>Step 1: Top predators regulate herbivore populations by preying on them.<br>Step 2: When predators are removed, herbivore numbers can grow unchecked.<br>Step 3: This leads to overgrazing of producers, reducing plant biomass.<br>Step 4: This phenomenon is known as a trophic cascade.<br>Step 5: Therefore, the best explanation is that predator removal increases herbivory and decreases producers.</p>`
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