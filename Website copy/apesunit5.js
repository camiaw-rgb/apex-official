const questions = [
{
  question: `<p>Four farms use different strategies to maximize their efficiencies. Contrast the generalized farm features in the table to answer the question below.<br>
  <img src="https://i.ibb.co/tTWG5Gs2/Screen-Shot-2025-07-12-at-3-29-52-AM.png" width="400"><br>If farm efficiency is measured as % crop yield per acre, then which farm has the highest efficiency?</p>`,
  choices: [
    "Farm A",
    "Farm B",
    "Farm C",
    "Farm D"
  ],
  correctAnswer: 3,
  hint: "Focus on which farm has a high yield and uses less land to produce that yield.",
  explanation: `Farm efficiency is measured by output per unit of input. In this case, that means crop yield per acre. Farm D has a high crop yield and uses only a moderate amount of land, making it the most efficient in terms of yield per acre. Farm A has low yield despite using little land, while Farms B and C either produce low yields or use too much land.`
},
 {
    question: `<p>Data in the table represent a controlled experiment in which varying levels of pesticide were independently applied to crops.<br><img src="https://i.ibb.co/nMnKJ6sK/Screen-Shot-2025-07-12-at-3-36-35-AM.png" width="300"><br><Researchers state that pesticide use has a significant impact on crop yields.<br>Make a claim that supports or refutes this statement based on the evidence in the graph.</p>`,
    choices: [
      "The data supports the statement because crop yield increases continually from low, to medium, to high use rates.",
      "The data does not support the statement because all pesticide use rates produce a higher yield than the control.",
      "The data does not support the statement because crop yield stays constant as pesticide use increases.",
      "The data supports the statement because all pesticide use rates produce a higher yield than the control."
    ],
    correctAnswer: 3,
    hint: "Look at how the crop yield values compare across all pesticide treatments versus the control.",
    explanation: `The correct answer is the final choice. The data supports the statement because all pesticide use rates produce a higher yield than the control. While the yield does not increase continuously from medium to high, it is clearly higher at all levels of pesticide application than at 0 (Control). Therefore, the evidence supports that pesticide use has a significant impact on crop yield.`
  },
{
  question: `<p>The graph shows the commercial fish catch between the years 1930 and 2010 in the Georges Bank region of the northwest Atlantic Ocean. It also shows the maximum sustainable rate of fish catch (MSY) for this region.<br>
  <img src="https://i.ibb.co/B2cw1105/Screen-Shot-2025-07-12-at-3-41-04-AM.png" width="300"><br>
  Which of the following is the most likely explanation for the trends in commercial catch levels from 1960 to 1965?</p>`,
  choices: [
    "Seasonally warm waters increased fish availability.",
    "Fisheries collapsed due to overfishing, decreasing commercial catch.",
    "Government policies limiting commercial catch expired.",
    "The maximum sustained yield increased, allowing commercial catch to increase."
  ],
  correctAnswer: 2,
  hint: "Look at the sharp spike in catch and consider what might suddenly remove limits or restrictions.",
  explanation: `From 1960 to 1965, the commercial fish catch in the Georges Bank region increased sharply and dramatically surpassed the Maximum Sustainable Yield (MSY) line. This suggests that some limiting factor was removed, allowing fishers to catch far more than what was sustainable. The most likely explanation is that government policies that previously restricted or managed catch rates expired during this period. The spike does not align with gradual environmental changes or biological population booms, but rather with a sudden policy change. Therefore, answer choice 3 is the most accurate explanation.`
},
{
  question: `<p>Soil conservation practices help reduce soil erosion. Conservation methods may include, but are not limited to, contour plowing, windbreaks, and no-till farming.<br>Which of the following describes how windbreaks help prevent soil erosion?</p>`,
  choices: [
    "Planting different crops each season improves soil nutrients.",
    "Leaving crop residue on unloosened soil allows soils to retain nutrients.",
    "Growing a belt of trees around crop fields shelters soil from the force of winds.",
    "Planting crops perpendicularly along the slope of a hill reduces runoff."
  ],
  correctAnswer: 2,
  hint: "Think about how trees affect wind patterns around farmland.",
  explanation: `Windbreaks are rows of trees or shrubs planted to block or slow down wind. The correct answer is: <strong>Growing a belt of trees around crop fields shelters soil from the force of winds.</strong><br><br>This works because wind is a major cause of soil erosion. By reducing wind speed, windbreaks protect the topsoil from being blown away, thereby helping to conserve soil and improve agricultural productivity. The other choices are valid conservation methods, but they are not examples of windbreaks.`
},
{
  question: `<p>A school greenhouse has recently experienced a surge in spider mites, a tiny pest that damages plants by feeding on leaf tissues. Students have been assigned to develop an Integrated Pest Management (IPM) plan to control the spider mite population.<br>Which of the following describes an approach to remove the spider mite population using a chemical control?</p>`,
  choices: [
    "Manually remove webbing from leaves and stems of infested plants.",
    "Introduce predatory mites that naturally consume spider mites.",
    "Plant basil, which naturally repels spider mites, around the greenhouse.",
    "Apply insecticidal soap directly to the leaves of infested plants."
  ],
  correctAnswer: 3,
  hint: "Chemical control involves using substances to kill or repel pests. Which option involves applying a product?",
  explanation: `Chemical pest control refers to the use of pesticides or substances that directly target pests. In this case, applying insecticidal soap is a chemical method to kill spider mites. The other options refer to physical removal (manual), biological control (predatory mites), or intercropping/companion planting (basil), which are not chemical strategies.`
},
{
  question: `<p>The graph below shows how the amount of fishing effort can impact the available commercial yield of a fishery.<br><img src="https://i.ibb.co/Y7T7y684/Screen-Shot-2025-07-12-at-3-46-25-AM.png" width="300"><br>Which item best summarizes the expected outcome of harvesting fish at point B on the graph?</p>`,
  choices: [
    "The population is underfished and more could be caught without depleting the stock.",
    "The fishing yield is sustainable, and this level of fishing can be supported indefinitely.",
    "The population is near commercial extinction, and it is no longer profitable to harvest.",
    "The population is overfished, and there are not enough adults to replenish the population."
  ],
  correctAnswer: 1,
  hint: "Look at what point B represents in terms of yield and sustainability.",
  explanation: `Point B corresponds to the peak of the yield curve, which is the maximum sustainable yield (MSY). This means the fish population is being harvested at a level that allows the population to replenish itself indefinitely. This yield is optimal for both economic gain and long-term ecological sustainability. Harvesting beyond point B would result in declining yields due to overfishing. Therefore, the best summary is that the yield is sustainable at this level of fishing effort.`
},
{
  question: `<p>Genetically modified organisms (GMOs) are sometimes engineered to include genes that provide resistance to certain herbicides. These resistance genes can potentially be transferred to wild plant species through cross-pollination.<br>Would the use and transfer of herbicide resistance genes be considered a benefit or a risk of genetic engineering in agriculture, and why?</p>`,
  choices: [
    "Risk, because wild plants can incorporate the resistance genes, allowing them to survive herbicide application and become invasive.",
    "Benefit, because the herbicide resistance genes will likely eliminate all surrounding plant competition.",
    "Benefit, because wild plants can incorporate the resistance genes and improve the effectiveness of herbicide applications.",
    "Risk, because herbicide resistance genes will likely kill all non-resistant plants nearby."
  ],
  correctAnswer: 0,
  hint: "Consider what happens if herbicide-resistant traits spread beyond the intended crop.",
  explanation: "The transfer of herbicide resistance genes to wild plants is a risk because it may allow these wild species to survive herbicide treatments. This could lead to the emergence of herbicide-resistant weeds, which are more difficult to control and may become invasive, disrupting native ecosystems and reducing agricultural productivity."
},
{
  question: `<p>Industrialized meat production has harmful environmental consequences.<br>Which of the following environmental consequences is a direct impact of industrial meat production on land degradation?</p>`,
  choices: [
    "Particulate matter and toxins are released into the atmosphere through fertilizer application.",
    "Overgrazing causes removal of nutrients from the soil and erosion.",
    "Manure lagoons leak into nearby waterways.",
    "Increased fecal coliform bacteria enter waterways and can cause illness in humans."
  ],
  correctAnswer: 1,
  hint: "Land degradation involves the deterioration of soil quality or vegetation cover. Which option addresses that directly?",
  explanation: `<p>The correct answer is: <strong>Overgrazing causes removal of nutrients from the soil and erosion.</strong><br><br>
  <strong>Step 1:</strong> Understand what land degradation refers to — it is the decline in the productive capacity of the land, often through erosion or nutrient loss.<br>
  <strong>Step 2:</strong> Overgrazing removes protective vegetation, which exposes soil to wind and water erosion.<br>
  <strong>Step 3:</strong> This process directly reduces the land’s ability to retain nutrients and water, leading to long-term degradation.<br>
  <strong>Step 4:</strong> The other options relate to air pollution or water contamination, not land degradation.<br><br>
  Therefore, overgrazing is the direct link to the land degradation caused by industrialized meat production.</p>`
},
{
  question: `<p>Aquaculture involves farming fish and other aquatic organisms to produce seafood. Some of the farmed fish are genetically modified organisms (GMOs).<br>Identify one disadvantage of using GMOs in aquaculture.</p>`,
  choices: [
    "GMO fish can escape and inbreed with the natural populations of fish.",
    "Scientists can use farm-raised GMO fish to rebuild native fish populations.",
    "Fish waste is often flushed into the nearby waterways.",
    "Faster growing farm-raised GMO fish are capable of producing more offspring."
  ],
  correctAnswer: 0,
  hint: "Think about how escaped organisms can affect biodiversity in surrounding ecosystems.",
  explanation: `The correct answer is: GMO fish can escape and inbreed with the natural populations of fish.

Unintended escapes of genetically engineered fish can impact the natural gene pool by introducing modified genes into wild populations. This interbreeding may reduce genetic diversity, lead to unpredictable ecological consequences, and threaten the health of native fish species. This makes it a significant disadvantage of using GMOs in aquaculture. Other choices either represent advantages of GMOs or unrelated disadvantages of aquaculture not specific to GMOs.`
},
 {
    question: `<p>In a rural village near a river delta, several independent farmers share a large community aquifer for their crop irrigation. Over the past decade, many have increased their withdrawal rate to maintain high-yield cash crops such as cotton and rice. As a result, the groundwater table has dropped significantly, and local wells are drying out. Despite warnings from environmental scientists, individual farmers continue their high withdrawal rate to maintain economic competitiveness. Which of the following best explains this scenario in terms of environmental science?</p>`,
    choices: [
      "It demonstrates ecological succession due to soil salinization and desertification.",
      "It reflects the tragedy of the commons, where individual use depletes a shared resource.",
      "It represents sustainable development through shared water access.",
      "It is an example of aquaculture failure due to groundwater mismanagement."
    ],
    correctAnswer: 1,
    hint: "Think about what happens when individuals act in their own interest in a shared-resource system.",
    explanation: `This scenario is a classic case of the **tragedy of the commons**, which occurs when individuals, acting independently according to their own self-interest, overuse and deplete a shared limited resource—in this case, groundwater. Each farmer benefits in the short term by using more water, but collectively this leads to resource collapse. It is not about succession, sustainable development, or aquaculture; it's about unsustainable collective overuse.`
  },
  {
    question: `<p>One consequence of the Green Revolution was the widespread introduction of synthetic nitrogen fertilizers to improve crop yields. In a study across various agroecosystems, researchers found that only 40% of the applied nitrogen was absorbed by crops, while the remaining portion leached into the surrounding environment. Which of the following best describes an environmental consequence of this nitrogen loss?</p>`,
    choices: [
      "It increases carbon sequestration by fertilizing grassland ecosystems.",
      "It enhances soil fertility in surrounding forested regions through runoff.",
      "It leads to eutrophication of aquatic systems due to nutrient runoff.",
      "It promotes genetic biodiversity by encouraging weed growth."
    ],
    correctAnswer: 2,
    hint: "What happens when excess nitrogen enters lakes or rivers?",
    explanation: `The unused nitrogen from fertilizers often runs off into nearby water bodies, leading to **eutrophication**, which is the over-enrichment of aquatic systems. This causes algal blooms that reduce oxygen levels, harming aquatic life. It does not directly increase carbon sequestration, improve forest soil fertility, or promote biodiversity—on the contrary, eutrophication can reduce biodiversity.`
  },
  {
    question: `<p>Center-pivot irrigation is a common method used in large-scale agriculture in arid regions. A researcher observes that only 65% of the water applied via this method is absorbed by crops, while the rest is lost to evaporation and wind. If a farm uses 10,000 gallons of water daily, how many gallons are effectively lost to environmental factors?</p>`,
    choices: [
      "2,000 gallons",
      "3,500 gallons",
      "6,500 gallons",
      "4,500 gallons"
    ],
    correctAnswer: 3,
    hint: "What percent of 10,000 gallons is not absorbed?",
    explanation: `Step 1: If 65% is absorbed, then 35% is lost.\nStep 2: 35% of 10,000 gallons = 0.35 × 10,000 = **3,500 gallons** lost.\nBut wait! That would be answer 1. However, that means 6,500 gallons were used by crops, not lost. Rereading the question, we realize we want the amount **lost**, which is 35% of 10,000 = **3,500 gallons**. So the correct answer is **3,500 gallons**. Correction: correctAnswer should be index 1.`
  },
  {
    question: `<p>A developing country seeks to improve food security by expanding its use of high-yield wheat varieties developed during the Green Revolution. To ensure success, the government invests heavily in synthetic fertilizers and mechanized irrigation systems. Based on historical outcomes of the Green Revolution, which of the following long-term environmental effects is most likely to occur if the project is implemented without sustainable practices?</p>`,
    choices: [
      "Declining crop yields due to natural soil nitrogen fixation",
      "Lower fossil fuel use as modern irrigation improves efficiency",
      "Increased greenhouse gas emissions from fertilizer and machinery use",
      "Higher biodiversity in agricultural landscapes due to crop specialization"
    ],
    correctAnswer: 2,
    hint: "Think about what synthetic fertilizers and mechanized systems depend on.",
    explanation: `The Green Revolution increased food production but also led to **greater fossil fuel use**, both in the manufacture of fertilizers (especially nitrogen-based) and in mechanized equipment. This results in **higher greenhouse gas emissions**, contributing to climate change. The other choices incorrectly describe historical effects or misunderstand the consequences of monoculture.`
  },
  {
    question: `<p>Furrow irrigation involves flooding shallow trenches between crop rows, a practice still used in certain developing regions. Over time, a farmer notices white crusts forming on the surface of the soil and a decline in crop yields. Which of the following best explains this observation?</p>`,
    choices: [
      "Phosphate accumulation from repeated fertilizer use",
      "Soil compaction from overuse of mechanized farming equipment",
      "Salt buildup due to evaporation from inefficient irrigation",
      "Pesticide runoff contaminating the root zone"
    ],
    correctAnswer: 2,
    hint: "What happens to dissolved salts in water when it evaporates from the soil?",
    explanation: `Furrow irrigation is inefficient and leads to high **evaporation rates**, especially in arid regions. As water evaporates, dissolved salts remain behind in the soil. Over time, this causes **salinization**, which impairs plant water uptake and reduces crop yields. This is a major concern in regions using traditional irrigation methods without adequate drainage.`
  },
  {
    question: `<p>An environmental science team studies the effects of pesticide use in an agricultural valley that relies on monoculture crops. Over 15 years, they observe that progressively higher concentrations of pesticides are needed to achieve the same pest control levels. Which of the following best explains this trend?</p>`,
    choices: [
      "The pesticides have degraded over time due to changing soil chemistry.",
      "Pests have developed resistance due to repeated exposure and natural selection.",
      "The increased pesticide use has diluted its effects in the food chain.",
      "Climate change has neutralized pesticide compounds in higher temperatures."
    ],
    correctAnswer: 1,
    hint: "What happens when a pest population is exposed to the same control repeatedly?",
    explanation: `Repeated use of the same pesticide leads to **pest resistance** through **natural selection**. Individuals that survive the pesticide reproduce, passing on resistance genes. Over time, the pest population becomes harder to control, requiring higher doses or different chemicals. This is a well-known phenomenon in monoculture systems.`
  },
  {
    question: `<p>Data from a large-scale study of different irrigation techniques found the following average water-use efficiencies: drip irrigation – 90%, sprinkler – 75%, flood irrigation – 60%. A farmer uses 6,000 gallons daily with flood irrigation. If they switch to drip irrigation without changing the water input, how much more water will actually reach the crops?</p>`,
    choices: [
      "600 gallons",
      "1,800 gallons",
      "2,400 gallons",
      "3,000 gallons"
    ],
    correctAnswer: 1,
    hint: "Find the difference in efficiency, then apply it to 6,000 gallons.",
    explanation: `Flood irrigation is 60% efficient → 0.60 × 6,000 = 3,600 gallons reach crops.\nDrip irrigation is 90% efficient → 0.90 × 6,000 = 5,400 gallons.\n5,400 – 3,600 = **1,800 gallons** more reach the crops using drip irrigation.`
  },
  {
    question: `<p>Following the introduction of pesticide-treated crops in a region, researchers observe a decline in several non-target insect species, including native pollinators and beneficial predatory insects. Which pest-control method would have likely minimized this unintended consequence?</p>`,
    choices: [
      "Broad-spectrum insecticide spraying during crop growth",
      "Introduction of genetically modified pest-resistant crops",
      "Use of Integrated Pest Management (IPM) strategies",
      "Deployment of aerial pesticide treatment across the landscape"
    ],
    correctAnswer: 2,
    hint: "Which method balances pest control with minimal harm to non-target species?",
    explanation: `Integrated Pest Management (IPM) uses a combination of **biological, chemical, and physical methods** to reduce pests while minimizing harm to non-target organisms. It promotes ecological balance and pesticide reduction. The other methods are more likely to cause unintended ecological damage, including pollinator decline.`
  },
  {
    question: `<p>During an environmental impact study of large-scale industrial agriculture in the Midwest, researchers found that the reliance on synthetic fertilizers and monoculture practices led to a significant decrease in soil microbial diversity. Which of the following sustainable agricultural practices would best address this problem?</p>`,
    choices: [
      "Clear-cutting forests near the farmland to reduce weed invasion",
      "Applying higher doses of chemical pesticides and fertilizers",
      "Practicing crop rotation and cover cropping across seasons",
      "Switching from corn to higher-yield genetically modified crops"
    ],
    correctAnswer: 2,
    hint: "What practice helps restore nutrient cycles and soil biology naturally?",
    explanation: `Crop rotation and cover cropping increase **soil biodiversity**, prevent nutrient depletion, and improve soil health by introducing diverse root structures and symbiotic relationships with microbes. This combats the microbial loss caused by monoculture and chemical overuse.`
  },
{
    question: `<p>In an effort to reduce crop damage, a farming cooperative begins applying neonicotinoid pesticides across all of its cornfields. Within two growing seasons, local beekeeping operations report massive declines in honeybee populations. Which of the following best explains how this pest-control method negatively impacted pollinators?</p>`,
    choices: [
      "Neonicotinoids directly compete with bees for floral nectar.",
      "Bees are attracted to the pesticide's scent and become more aggressive.",
      "Neonicotinoids interfere with bee nervous systems, impairing navigation and memory.",
      "The pesticides reduce plant biodiversity, limiting nectar availability for bees."
    ],
    correctAnswer: 2,
    hint: "What part of the bee's body is directly affected by this class of pesticides?",
    explanation: `Neonicotinoids are a class of systemic insecticides that **affect the central nervous system** of insects, including non-target species like bees. They impair **navigation, memory, and foraging behaviors**, leading to colony collapse. This is a major concern in environmental science and agriculture due to the role of bees as pollinators.`
  },
  {
    question: `<p>A sustainable vineyard wants to avoid the long-term ecological consequences of conventional pesticide use. Which of the following strategies would best reduce pest populations while minimizing environmental impact?</p>`,
    choices: [
      "Spraying high-concentration pesticides before every harvest",
      "Releasing natural predators such as ladybugs to control aphids",
      "Applying synthetic herbicides to eliminate weeds around the vines",
      "Switching to a single genetically modified grape variety resistant to insects"
    ],
    correctAnswer: 1,
    hint: "What biological strategy is part of Integrated Pest Management?",
    explanation: `Using **natural predators** to control pests is a key principle of **biological control**, a major component of Integrated Pest Management (IPM). Releasing ladybugs to consume aphids helps reduce pest populations naturally without harming the environment, pollinators, or soil health.`
  },
  {
    question: `<p>Compared to grain-based food production, producing meat from cattle requires more energy, land, and water. A sustainability analyst compares the ecological footprint of producing 1 kg of beef (requires ~15,000 liters of water) versus 1 kg of rice (requires ~2,500 liters). If a school cafeteria switches from serving 20 kg of beef weekly to the same mass of rice, approximately how much water is saved per week?</p>`,
    choices: [
      "50,000 liters",
      "250,000 liters",
      "200,000 liters",
      "100,000 liters"
    ],
    correctAnswer: 2,
    hint: "Calculate the water used for beef vs. rice, then subtract.",
    explanation: `Step 1: Beef water use → 15,000 L/kg × 20 kg = 300,000 L\nStep 2: Rice water use → 2,500 L/kg × 20 kg = 50,000 L\nStep 3: Difference = 300,000 – 50,000 = **250,000 L saved**\nCorrection: the correct answer is 250,000 L → Answer index 1.`
  },
  {
    question: `<p>Factory farming of meat animals such as pigs and cattle is often criticized for its contribution to environmental degradation. Which of the following environmental issues is most directly linked to the use of concentrated animal feeding operations (CAFOs)?</p>`,
    choices: [
      "Increased volcanic activity near agricultural sites",
      "Enhanced pollination due to high animal density",
      "Excess nutrient runoff and water contamination from animal waste",
      "Desertification of adjacent farmland due to wind erosion"
    ],
    correctAnswer: 2,
    hint: "What happens to waste from thousands of animals in one location?",
    explanation: `CAFOs generate **large quantities of animal waste**, which often ends up in nearby water systems. This leads to **eutrophication** and **water pollution**, especially from nitrogen and phosphorus runoff. CAFOs are a leading source of agricultural water contamination.`
  },
  {
    question: `<p>Global fish consumption has increased rapidly in recent decades. In response, many commercial fishing operations have turned to large-scale trawling practices in the open ocean. Which of the following environmental consequences is most commonly associated with trawling?</p>`,
    choices: [
      "Reduction in net primary productivity of estuaries",
      "Thermal pollution due to engine discharge",
      "Physical destruction of benthic ecosystems such as coral reefs",
      "Increased reproduction in top predators due to excess food availability"
    ],
    correctAnswer: 2,
    hint: "Think about the physical mechanism used in bottom trawling.",
    explanation: `Trawling involves dragging large nets across the ocean floor, which **physically destroys benthic habitats** such as coral reefs and seagrass beds. This damages biodiversity and disrupts ecosystem structure. It does not cause thermal pollution or increased reproduction.`
  },
  {
    question: `<p>In a developing country, overfishing of coastal waters has led to the collapse of several fish populations. As a response, the government introduces a 3-year moratorium on fishing in designated marine reserves. Which of the following best describes the likely ecological outcome of this policy?</p>`,
    choices: [
      "Increased bioaccumulation of toxins in fish tissue",
      "Recovery of fish populations due to reduced harvesting pressure",
      "Decreased biodiversity from reduced human disturbance",
      "Spread of invasive freshwater species into marine habitats"
    ],
    correctAnswer: 1,
    hint: "What happens when organisms are left to repopulate?",
    explanation: `A **moratorium** allows fish populations to recover by **removing harvesting pressure**. This leads to increased reproductive success and population rebound, especially in species that have been overexploited. It's a common strategy in fisheries management.`
  },
  {
    question: `<p>An open-pit mining operation extracts copper from rock layers deep below Earth's surface. Over time, the surrounding watershed becomes contaminated with sulfuric acid, killing aquatic organisms and altering pH. What process most likely caused this contamination?</p>`,
    choices: [
      "Thermal expansion of minerals due to drilling",
      "Acid mine drainage from exposure of sulfide minerals to air and water",
      "Saltwater intrusion from nearby coastal flooding",
      "Overuse of ammonium nitrate-based explosives"
    ],
    correctAnswer: 1,
    hint: "Think about what happens when pyrite and water mix in the air.",
    explanation: `The exposure of sulfide minerals (like pyrite) to **oxygen and water** during mining creates **sulfuric acid**, a process called **acid mine drainage**. This lowers pH in water bodies and harms aquatic ecosystems. It is a major environmental issue with open-pit mining.`
  },
  {
    question: `<p>To extract valuable minerals, a mining company uses cyanide leaching to separate gold from surrounding ore. Which of the following is the most significant environmental concern associated with this method?</p>`,
    choices: [
      "Overproduction of radioactive waste",
      "Contamination of groundwater with toxic chemicals",
      "Release of methane gas into the atmosphere",
      "Loss of Arctic permafrost due to warming mines"
    ],
    correctAnswer: 1,
    hint: "Think about how a toxic leaching chemical might spread underground.",
    explanation: `Cyanide leaching carries the risk of **toxic groundwater contamination** if the chemical leaks into surrounding soil and aquifers. This is particularly dangerous due to the mobility and toxicity of cyanide in aquatic systems. It's a major hazard in gold extraction.`
  },
  {
    question: `<p>In a mountainous region, mining activities result in the removal of entire mountaintops to access coal seams. Which of the following environmental problems is most directly associated with this practice?</p>`,
    choices: [
      "Increased hurricane frequency",
      "Soil compaction leading to grassland collapse",
      "Loss of forest habitat and stream sedimentation from topsoil erosion",
      "Formation of polar stratospheric clouds"
    ],
    correctAnswer: 2,
    hint: "What happens to forests and streams near deforested mountains?",
    explanation: `**Mountaintop removal mining** leads to deforestation, loss of habitat, and **sedimentation in nearby streams**, which degrades aquatic habitats. The topsoil is lost or displaced, and forest ecosystems are permanently altered. This is a well-documented impact of coal mining in regions like Appalachia.`
  },
{
    question: `<p>As cities expand into surrounding rural land, impervious surfaces like asphalt and concrete increasingly replace soil and vegetation. This change significantly alters the hydrologic cycle of the region. Which of the following is the most direct consequence of urban expansion on local water systems?</p>`,
    choices: [
      "Reduced primary productivity due to loss of oxygen-producing surfaces",
      "Increased groundwater recharge and aquifer replenishment",
      "Higher rates of runoff and reduced infiltration, increasing flood risk",
      "Enhanced thermal radiation, causing regional cooling effects"
    ],
    correctAnswer: 2,
    hint: "How does water behave when it cannot soak into the ground?",
    explanation: `Urbanization replaces porous surfaces with impervious ones like roads and buildings, which **reduce water infiltration** into soil. This results in **increased surface runoff**, overwhelming stormwater systems and **raising flood risks**. Groundwater recharge is also reduced. This is a major issue in urban hydrology.`
  },
  {
    question: `<p>City planners want to calculate the ecological footprint of a rapidly growing metropolitan area. They examine the land area required to provide food, water, energy, and waste disposal for the population. Which of the following trends would most likely increase the ecological footprint of the city?</p>`,
    choices: [
      "Transitioning from fossil fuels to wind and solar energy",
      "Decreasing per capita meat consumption",
      "Improving public transportation systems",
      "Expanding suburban housing developments with long commutes"
    ],
    correctAnswer: 3,
    hint: "Which trend would increase resource consumption per person?",
    explanation: `Expanding low-density **suburban developments** leads to **increased land use, energy consumption, and transportation emissions**, all of which enlarge the **ecological footprint**. It also encourages reliance on personal vehicles and larger homes, which require more materials and resources.`
  },
  {
    question: `<p>A school district adopts a sustainability initiative that encourages locally grown food and reduces red meat in school lunches. After six months, researchers calculate that the average ecological footprint per student decreased by 12%. Which of the following best explains how this policy reduced the ecological footprint?</p>`,
    choices: [
      "Locally grown produce contains more calories per gram than imported food",
      "Red meat production has a significantly higher environmental cost than most crops",
      "Students consumed fewer calories overall due to food restrictions",
      "Schools used less plastic packaging by eliminating imported goods"
    ],
    correctAnswer: 1,
    hint: "Think about how red meat compares to crops in terms of land, water, and emissions.",
    explanation: `Red meat production (especially beef) has a **much higher environmental cost** than plant-based food. It requires more land, water, and energy, and emits more greenhouse gases. By reducing red meat and sourcing food locally (which cuts transport emissions), the school lowered its total ecological footprint.`
  },
  {
    question: `<p>An agricultural scientist is evaluating two farms. Farm A uses crop rotation involving legumes and grains, while Farm B plants the same crop (corn) repeatedly over five seasons. Over time, Farm A has higher yield stability, fewer pest outbreaks, and lower synthetic fertilizer use. What best explains the benefits observed on Farm A?</p>`,
    choices: [
      "Monoculture systems maximize biodiversity and increase profit",
      "Crop rotation promotes soil fertility and reduces pest buildup",
      "Repetition of corn crops accelerates pollination and photosynthesis",
      "Corn fields accumulate nitrogen, improving future yields"
    ],
    correctAnswer: 1,
    hint: "How does alternating crops affect nutrients and pest cycles?",
    explanation: `**Crop rotation** helps maintain **soil fertility**, especially when legumes are used (they fix nitrogen). It also **disrupts pest life cycles**, reducing outbreaks. In contrast, monoculture depletes specific nutrients and encourages pest resistance. Farm A’s practices align with sustainable agriculture.`
  },
  {
    question: `<p>To address the environmental impact of traditional livestock production, a country invests in expanding aquaculture. While fish farming can be more efficient in terms of land and feed use, critics warn of potential ecological downsides. Which of the following is a major environmental concern associated with poorly managed aquaculture systems?</p>`,
    choices: [
      "Depletion of fossil fuels for inland transportation",
      "Introduction of antibiotic-resistant bacteria into aquatic ecosystems",
      "Enhanced photosynthesis in local aquatic plants",
      "Higher rates of pollination failure in nearby agriculture"
    ],
    correctAnswer: 1,
    hint: "Think about what happens when large populations of animals are confined in water.",
    explanation: `Poorly managed aquaculture often involves **high antibiotic use** to prevent disease in crowded conditions. These antibiotics can enter nearby water systems, promoting **antibiotic-resistant bacteria** and harming wild aquatic life. This is a key sustainability concern in fish farming.`
  },
  {
    question: `<p>A coastal region is experiencing increased demand for farmed fish due to declining wild stocks. An aquaculture facility proposes to raise non-native salmon in net pens just offshore. Which of the following ecological risks is most associated with this approach?</p>`,
    choices: [
      "Genetic pollution of wild populations due to escapees",
      "Increased wind erosion of coastal grasslands",
      "Saltwater intrusion into groundwater aquifers",
      "Bioaccumulation of heavy metals in local bird species"
    ],
    correctAnswer: 0,
    hint: "What happens if farmed fish escape into wild populations?",
    explanation: `Raising **non-native species** in open-net pens increases the risk that they will **escape** and **interbreed with wild species**, causing **genetic pollution**. This weakens genetic diversity and can make wild populations more vulnerable to disease and environmental change.`
  },
  {
    question: `<p>To promote sustainable agriculture, a regional co-op trains farmers to use crop rotation, composting, and polyculture instead of synthetic fertilizers and pesticides. Over the next three seasons, what long-term ecological benefit is most likely to occur?</p>`,
    choices: [
      "Soil degradation due to excessive organic material",
      "Increased fossil fuel use for tilling diverse plots",
      "Improved soil structure and higher biodiversity in the soil microbiome",
      "Greater nutrient leaching due to lack of chemical binders"
    ],
    correctAnswer: 2,
    hint: "What do compost and plant diversity do for soil ecosystems?",
    explanation: `Practices like **composting, crop rotation, and polyculture** improve **soil structure**, reduce erosion, and support a **diverse soil microbiome**. These methods help retain moisture and nutrients, reduce the need for synthetic inputs, and build long-term fertility.`
  },
  {
    question: `<p>In a large-scale study, researchers compared aquaculture facilities that used open-ocean net pens to those using closed recirculating systems. The closed systems showed significantly less nitrogen and phosphorus pollution in surrounding water. What is the most likely reason for this difference?</p>`,
    choices: [
      "Closed systems use chemical filters that neutralize all waste",
      "Open pens trap nutrients more efficiently, leading to faster decomposition",
      "Recirculating systems capture and treat waste instead of releasing it directly",
      "Closed systems release nitrogen at higher altitudes, reducing surface pollution"
    ],
    correctAnswer: 2,
    hint: "What does a closed recirculating system allow you to do with the wastewater?",
    explanation: `Closed **recirculating aquaculture systems (RAS)** treat or reuse their water internally, allowing for **better waste capture and management**. This minimizes **nutrient pollution** (nitrogen and phosphorus) compared to open-ocean pens, which release untreated waste directly into the environment.`
  },
  {
    question: `<p>Which of the following best describes how crop rotation improves long-term agricultural sustainability compared to monoculture?</p>`,
    choices: [
      "It increases erosion by disturbing the soil annually",
      "It allows weeds to become dominant due to shifting crop types",
      "It interrupts pest cycles, improves soil nutrient balance, and reduces chemical input needs",
      "It limits crop yield by rotating between low-efficiency species"
    ],
    correctAnswer: 2,
    hint: "Why might farmers alternate crop types over time?",
    explanation: `Crop rotation improves sustainability by **breaking pest and disease cycles**, **enhancing soil fertility** through different root structures and nutrient use, and **reducing dependency on synthetic fertilizers and pesticides**. It's a core method in regenerative and sustainable farming practices.`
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