const questions = [
{
  question: `<p>During which stage of wastewater treatment does water flow through grit chambers, allowing sand and small particles to settle out?</p>`,
  choices: [
    "primary",
    "secondary",
    "tertiary",
    "discharge"
  ],
  correctAnswer: 0,
  hint: "This stage focuses on the physical removal of solids before biological treatment begins.",
  explanation: `Step 1: Wastewater treatment involves several stages: **primary**, **secondary**, and **tertiary**, followed by discharge.<br><br>
  Step 2: In the **primary treatment**, the focus is on **physical removal** of large debris and **inorganic solids** like **sand, gravel, and grit**. Water passes through **grit chambers** during this stage, which allow heavy particles to settle out.<br><br>
  Step 3: **Secondary treatment** uses biological processes to break down organic matter, and **tertiary treatment** further removes nutrients and contaminants through chemical and filtration methods.<br><br>
  Step 4: By the time water reaches the **discharge** phase, it should already be treated, meaning the grit removal must have occurred much earlier.<br><br>
  Final Answer: <strong>primary</strong>. This is where grit chambers are used to settle out sand and small particles.`
},
{
  question: `<p>Flowing rivers and streams can dilute and decay moderate levels of degradable oxygen-demanding waste. The figure below shows the curve of biochemical oxygen demand in a stream with a point source of waste.<br><img src="https://i.ibb.co/rf1bhxHT/Screen-Shot-2025-07-13-at-4-08-42-AM.png" width="300"><br>In which zone is the stream's dissolved oxygen concentration most likely lowest?</p>`,
  choices: [
    "I",
    "II",
    "III",
    "IV"
  ],
  correctAnswer: 2,
  hint: "Consider where the point source is located and how long it takes for decomposition to consume oxygen.",
  explanation: `<p>Step 1: Understand how oxygen-demanding waste affects a stream. When a point source discharges waste into a stream, bacteria begin decomposing the waste, which consumes dissolved oxygen (DO).<br>
  <br>
  Step 2: Look at the diagram. The stream flows left to right. Zone I is upstream from the point source, so the DO is unaffected there. Zone II is directly downstream and where DO starts to decline. Zone III is where the red curve of biochemical oxygen demand peaks and the fish density is lowest, suggesting very low oxygen.<br>
  <br>
  Step 3: Connect BOD to DO levels. Higher biochemical oxygen demand (BOD) means more oxygen is being used by microbes, which lowers the DO in the water. The peak of BOD in zone III indicates the greatest oxygen consumption.<br>
  <br>
  Step 4: Evaluate other zones. Zone IV and V are further downstream, where recovery begins and DO levels rise again. So, the lowest DO is not in those zones.<br>
  <br>
  Therefore, the correct answer is zone III, where the oxygen demand is highest, and the dissolved oxygen reaches its lowest point.</p>`
},
{
  question: `<p>Countries choose waste disposal methods that reflect their resource limits and priorities. The table below compares the resource limits and priorities of two countries.<br><img src="https://i.ibb.co/fdHcHs75/Screen-Shot-2025-07-13-at-4-09-53-AM.png" width="400">
  <br>Which of the following best explains why Country D is more likely to dispose of solid wastes in open dumps than Country C?</p>`,
  choices: [
    "Country D has a larger population, and open dumps can store large amounts of waste.",
    "Country D has a lower waste disposal budget, and open dumps have low operating costs.",
    "Country D has a greater land area to accommodate open dumps.",
    "Country D has higher air quality standards, and open dumps do not release air pollutants."
  ],
  correctAnswer: 1,
  hint: "Focus on the resource limitation that would most directly impact the affordability of waste management practices.",
  explanation: `<p>Country D is more likely to dispose of solid wastes in open dumps than Country C because it has a <strong>lower waste disposal budget</strong>, and open dumps are one of the <strong>least expensive methods</strong> of solid waste management. While both countries have large populations and land areas, those factors are not the key difference in determining disposal practices.</p>
  <p>Although Country D has higher air quality standards, that primarily affects emissions regulations rather than solid waste decisions. Open dumps are known to have negative environmental and health consequences, but their low cost makes them more common in countries with limited resources for environmental infrastructure. Thus, the low budget is the most significant reason why Country D would opt for open dumping over other, more expensive but environmentally safer options like sanitary landfills or incineration with filtration systems.</p>`
},
{
  question: `<p>When a body of water experiences high nutrient loading, also known as <strong>eutrophication</strong>, a characteristic series of events tends to follow.<br>Which of the following is a likely outcome of algae populations growing rapidly due to excessive nutrient loading?</p>`,
  choices: [
    "increased aerobic bacteria in the soil",
    "excess fish growth",
    "increased bacterial growth",
"decreased water pH"
  ],
  correctAnswer: 2,
  hint: "What happens when the algal population dies off after consuming nutrients?",
  explanation: `<p>During eutrophication, excess nutrients like nitrates and phosphates fuel the overgrowth of algae in aquatic ecosystems. This process is known as an algal bloom. Initially, it may appear beneficial, but once the algae use up available nutrients, they die and sink to the bottom of the water body.</p>
  <p>As the algae decompose, <strong>aerobic bacteria</strong> (which require oxygen) break down the dead algae. This leads to <strong>increased bacterial growth</strong> in the water, not in the soil, and the decomposition process consumes large amounts of dissolved oxygen. As oxygen levels drop, aquatic life like fish can die from hypoxia.</p>
  <p>Therefore, increased bacterial growth is the correct outcome of rapid algal growth due to excessive nutrient loading, and not increased fish populations or soil bacteria activity.</p>`
},
{
  question: `<p>Medical researchers investigated the association between the risk of fatality from lung cancer and risk factors associated with asbestos work and smoking. In the study, 50,000 participants were surveyed about their exposure to asbestos and their smoking habits. Selected data from the research is summarized in the table below.<br><img src="https://i.ibb.co/9mS9TtVH/Screen-Shot-2025-07-13-at-4-13-58-AM.png" width="500">
  <br>Identify the dependent variable in the experiment.</p>`,
  choices: [
    "risk factors",
    "relative risk of fatality from lung cancer",
    "48% increased relative risk",
    "the location of the workplace"
  ],
  correctAnswer: 1,
  hint: "The dependent variable is what changes in response to other factors. Ask yourself: what is the researchers' measured outcome that depends on the conditions being tested?",
  explanation: `
    <p><strong>Step 1:</strong> Understand what a dependent variable is.</p>
    <p>The dependent variable is the outcome that is measured in an experiment and is influenced by changes in the independent variables.</p>

    <p><strong>Step 2:</strong> Identify what the researchers are manipulating or comparing.</p>
    <p>In this case, the researchers are comparing individuals who have different combinations of risk factors: being an asbestos worker and smoking status. These are the independent variables because they are the conditions being studied.</p>

    <p><strong>Step 3:</strong> Determine what result depends on these conditions.</p>
    <p>The researchers are measuring the <em>relative risk of fatality from lung cancer</em> among people with these risk factors. This is the variable that changes depending on whether the person is a smoker and/or works with asbestos.</p>

    <p><strong>Step 4:</strong> Rule out distractors.</p>
    <ul>
      <li><strong>"Risk factors"</strong> are independent variables, not dependent.</li>
      <li><strong>"48% increased relative risk"</strong> is a statistic calculated from the dependent variable but is not the variable itself.</li>
      <li><strong>"Location of the workplace"</strong> may be part of the asbestos exposure condition but is not the measured outcome.</li>
    </ul>

    <p><strong>Conclusion:</strong> The correct dependent variable is the <strong>relative risk of fatality from lung cancer</strong>, because it depends on the risk factors of asbestos exposure and smoking.</p>
  `
},
{
  question: `<p>The table below shows the trends of changing climate conditions in four regions across North and South America.<br><img src="https://i.ibb.co/3yQQyXYP/Screen-Shot-2025-07-13-at-4-16-46-AM.png" width="500"><br>Based on this data, which region is most likely to experience the greatest increase in illness from vector-borne diseases?</p>`,
  choices: [
    "the tundra",
    "the plains",
    "the forest",
    "the swamp"
  ],
  correctAnswer: 3,
  hint: "Vector-borne diseases are often linked to warm, wet conditions where vectors like mosquitoes thrive.",
  explanation: `<p>The swamp region shows increases in all three relevant factors: storm frequency, duration of the warm season, and median temperature. These changes provide ideal breeding and survival conditions for vector species such as mosquitoes. Longer warm seasons and higher temperatures extend the life cycles of vectors, while increased storm activity can lead to more stagnant water, further supporting mosquito populations. Therefore, the swamp region is most likely to experience the greatest increase in illness from vector-borne diseases.</p>`
},
{
  question: `<p>The dose response curve shown below illustrates how doses of select pathogens impact the probability of illness in a human population.<br><br><img src="https://i.ibb.co/CK0vnpYQ/Screen-Shot-2025-07-13-at-4-23-26-AM.png" width="300"><br><br>At approximately what dose of <em>E. coli</em> does the probability of illness reach 30% in a population?</p>`,
  choices: [
    "\\( 10^{1.8} \\)",
    "\\( 10^2 \\)",
    "\\( 10^{2.4} \\)",
    "\\( 10^{4.2} \\)"
  ],
  correctAnswer: 2,
  hint: "Find where the E. coli curve reaches a probability of 0.3 on the y-axis, and then trace downward to find the dose on the log-scale x-axis.",
  explanation: `<p><strong>Step 1:</strong> The purple dashed line represents <em>E. coli</em> on the graph.<br>
  <strong>Step 2:</strong> A probability of illness of 0.3 (30%) corresponds to the y-axis value of 0.3.<br>
  <strong>Step 3:</strong> Trace horizontally from 0.3 until you hit the <em>E. coli</em> curve, then drop down to the x-axis.<br>
  <strong>Step 4:</strong> The x-axis is logarithmic. The point of intersection for 30% on the E. coli curve is slightly to the right of \(10^2\), near \(10^{2.4}\), which is about 251 CFU.<br>
  <strong>Step 5:</strong> Eliminate other choices: \(10^{1.8}\) and \(10^2\) are too low, and \(10^{4.2}\) is too high.<br>
  <strong>Final Answer:</strong> \\(\\boxed{10^{2.4}}\\)</p>`
},
{
  question: `<p>In toxicology, the median lethal dose (<i>LD</i><sub>50</sub>) is a measure of the lethal dose of a toxic substance. In a particular population of young male rats, the average body mass is 0.425 kg.<br>If the <i>LD</i><sub>50</sub> of caffeine is 480 mg/kg, what is the median lethal dose in this population?</p>`,
  choices: [
    "90 mg",
    "102 mg",
    "204 mg",
    "248 mg"
  ],
  correctAnswer: 2,
  hint: "Use the formula: Lethal dose = body mass × LD₅₀. Pay attention to the units.",
  explanation: `<p><strong>Step 1:</strong> Use the formula for lethal dose: Lethal dose = mass × LD₅₀.</p>
  <p><strong>Step 2:</strong> Plug in the given values: 0.425 kg × 480 mg/kg.</p>
  <p><strong>Step 3:</strong> Multiply the two numbers: 0.425 × 480 = 204.</p>
  <p><strong>Final Answer:</strong> The median lethal dose is <strong>204 mg</strong>.</p>`
},
{
  question: `<p>Persistent organic pollutants are toxic chemicals that harm human health and are detrimental to the global environment.<br>Why are persistent organic pollutants particularly harmful to humans and other living organisms?</p>`,
  choices: [
    "They can penetrate cells and accumulate in living tissues.",
    "They are toxic to plants and can disrupt the food chain for humans and wildlife.",
    "They are a category of severe neurotoxins.",
    "The body can process them and break them down into basic elements."
  ],
  correctAnswer: 0,
  hint: "Consider how these pollutants behave in the body and why they are hard to eliminate.",
  explanation: `<p>Persistent organic pollutants (POPs) are especially dangerous because they resist breakdown and accumulate in fatty tissues of organisms over time. They can bioaccumulate and biomagnify up the food chain, ultimately impacting top predators—especially humans. Since natural processes in the body cannot easily metabolize or excrete them, these substances remain in the system for long periods and can cause serious health effects.</p>`
},
{
    question: `<p>Muskox lungworm pathogens are spread from one muskox to another through a snail host. The model below shows disease transmission in normal vs. warmed climate conditions.<br><img src="https://i.ibb.co/zh3yYC9c/Screen-Shot-2025-07-13-at-4-32-13-AM.png" width="500"><br>Which statement most likely explains the pattern of transmission rates in a warmed and normal climates?</p>`,
    choices: [
      "There is more pollution in a warmed climate and lungworms are intolerant of pollution, so they cannot transmit the disease.",
      "There are more high-temperature days in a warmed climate, so pathogens can survive longer and infect more muskoxen.",
      "The normal Arctic climate is too cold to support invertebrate life, so lungworms die, and cannot spread disease.",
      "There are more predators in a warmed climate who can spread the lungworm to muskox."
    ],
    correctAnswer: 1,
    hint: "Warmer temperatures often favor pathogen survival and transmission.",
    explanation: `Increased temperatures extend the lifespan and activity periods of disease-carrying organisms, including snails and lungworm larvae. As the climate warms, there are more days suitable for parasite survival and reproduction, leading to higher transmission rates in the host population (muskox). This explains the higher and longer-lasting transmission peaks seen in the warmed climate data.`
  },
  {
    question: `<p>A coastal city begins discharging heated water from a power plant into a bay that supports a diverse community of aquatic organisms, including eelgrass, crabs, and filter-feeding bivalves. Over the course of a few months, researchers observe a significant decline in dissolved oxygen levels, followed by a die-off in shellfish populations. Which of the following best explains the primary environmental consequence of this thermal discharge?</p>`,
    choices: [
      "The warm water accelerated sedimentation, smothering benthic organisms.",
      "The increase in temperature reduced the solubility of oxygen, leading to hypoxia.",
      "The heated discharge increased pH levels, creating toxic conditions for shellfish.",
      "Thermal pollution caused excessive algae growth, outcompeting other species."
    ],
    correctAnswer: 1,
    hint: "Think about how temperature affects gas solubility in water.",
    explanation: `Step 1: Warmer water holds less dissolved oxygen due to reduced solubility at higher temperatures.

Step 2: The power plant's thermal discharge raised water temperatures, decreasing the capacity of water to hold oxygen.

Step 3: As oxygen levels fell, aerobic aquatic organisms, like shellfish, experienced respiratory stress, leading to population decline.

Step 4: While algae blooms can also deplete oxygen, the stem emphasizes thermal input, not nutrient loading.

Final Answer: B. The increase in temperature reduced the solubility of oxygen, leading to hypoxia.`
  },
  {
    question: `<p>An urban area with a population of over 5 million is experiencing an increase in respiratory illnesses. Air quality monitoring shows elevated concentrations of PM<sub>2.5</sub> and ground-level ozone. Which of the following is the most likely source of the pollutants causing these health issues?</p>`,
    choices: [
      "Excess methane emissions from landfills near the city",
      "Industrial discharge of heavy metals into nearby rivers",
      "Combustion of fossil fuels in vehicles and power plants",
      "Runoff from urban surfaces carrying nitrogen compounds"
    ],
    correctAnswer: 2,
    hint: "Focus on pollutants that originate from combustion processes.",
    explanation: `Step 1: PM<sub>2.5</sub> (particulate matter smaller than 2.5 microns) and ground-level ozone are key components of smog.

Step 2: These pollutants form from combustion of fossil fuels—vehicles, power plants, and industrial activity are primary contributors.

Step 3: Methane from landfills affects climate more than respiratory health. Heavy metals and nutrient runoff impact water systems, not air quality.

Final Answer: C. Combustion of fossil fuels in vehicles and power plants.`
  },
  {
    question: `<p>A researcher is studying the effects of municipal solid waste accumulation in a rapidly developing country. Over a ten-year period, the country’s per capita waste generation increases by 1.8% annually, from 0.75 kg/day. Which of the following values best estimates the per capita waste generation at the end of the ten-year period?</p>`,
    choices: [
      "0.93 kg/day",
      "1.15 kg/day",
      "1.60 kg/day",
      "2.05 kg/day"
    ],
    correctAnswer: 1,
    hint: "This is a compound growth problem: use \( A = P(1 + r)^t \).",
    explanation: `Step 1: Use the compound growth formula: \( A = P(1 + r)^t \)

Step 2: Initial amount (P) = 0.75 kg/day; growth rate (r) = 0.018; time (t) = 10 years

Step 3: Calculate: \( A = 0.75(1 + 0.018)^{10} = 0.75(1.195) ≈ 0.896 \) kg/day

Step 4: The closest answer to this estimate is **0.93 kg/day**

Final Answer: A. 0.93 kg/day`
  },
  {
    question: `<p>In a study on landfill impacts, scientists discovered that leachate containing heavy metals like lead and cadmium was seeping into nearby groundwater sources. Which of the following would be the most effective method to prevent future contamination from occurring at this landfill?</p>`,
    choices: [
      "Diverting surface water runoff away from the landfill",
      "Banning all food waste from entering the landfill",
      "Installing a clay liner and leachate collection system",
      "Covering the landfill with synthetic grass to reduce odor"
    ],
    correctAnswer: 2,
    hint: "Think about containment strategies that directly intercept contaminated liquids.",
    explanation: `Step 1: Leachate is liquid that percolates through solid waste, collecting contaminants.

Step 2: A modern sanitary landfill uses a clay or plastic liner to prevent seepage into groundwater and a leachate collection system to remove contaminated liquid.

Step 3: Runoff diversion helps but doesn’t stop internal leachate formation. Banning food waste helps reduce methane but not heavy metals.

Final Answer: C. Installing a clay liner and leachate collection system.`
  },
  {
    question: `<p>A country relies heavily on coal-fired power plants located near freshwater lakes. During summer months, the temperature of discharge water rises significantly. Which of the following is the most likely ecological impact observed in these lakes as a result of this practice?</p>`,
    choices: [
      "Increased biodiversity due to higher metabolic rates",
      "Disruption of seasonal turnover leading to stratification",
      "Reduction in thermal energy flow across the lakebed",
      "Enhanced migration of species from colder regions"
    ],
    correctAnswer: 1,
    hint: "Consider how temperature affects water column mixing.",
    explanation: `Step 1: Thermal pollution can prevent natural seasonal mixing (turnover), especially during summer.

Step 2: Turnover redistributes oxygen and nutrients. Warm surface water from power plants reinforces stratification, isolating deep water from oxygen.

Step 3: This leads to anoxic conditions at the bottom, harming benthic organisms and reducing lake health.

Final Answer: B. Disruption of seasonal turnover leading to stratification.`
  },
  {
    question: `<p>Following a major flood event, a rural community reports multiple cases of gastrointestinal illness. Investigations reveal contamination of well water by untreated sewage. Which of the following types of pollutants is most likely responsible for the outbreak?</p>`,
    choices: [
      "Persistent organic pollutants (POPs)",
      "Pathogenic microorganisms such as E. coli",
      "Inorganic nitrates from fertilizer runoff",
      "Volatile organic compounds from fuel leaks"
    ],
    correctAnswer: 1,
    hint: "Sewage contamination often leads to waterborne disease outbreaks.",
    explanation: `Step 1: Sewage contains human waste, which is a major source of pathogens like *E. coli* and *Giardia*.

Step 2: Pathogenic bacteria can cause serious gastrointestinal issues if consumed in drinking water.

Step 3: Nitrates, VOCs, and POPs have different health effects and originate from other pollution sources.

Final Answer: B. Pathogenic microorganisms such as E. coli.`
  },
  {
    question: `<p>Over a 12-month monitoring period, a city’s wastewater treatment plant was found to discharge effluent containing high levels of nitrogen and phosphorus into a nearby river. This nutrient loading has led to seasonal algal blooms downstream. Which of the following best describes the most likely ecological consequence of these blooms?</p>`,
    choices: [
      "Algal blooms increase river flow velocity, enhancing oxygen diffusion.",
      "Decomposition of excess algae reduces oxygen availability, harming aquatic life.",
      "Nutrient enrichment supports biodiversity by increasing food web complexity.",
      "High nutrient levels reduce thermal stratification, decreasing anoxia risk."
    ],
    correctAnswer: 1,
    hint: "Think about what happens after algae die and decompose.",
    explanation: `Step 1: Excess nutrients (especially N and P) fuel algal blooms — this is eutrophication.

Step 2: After algae die, decomposers (like bacteria) break them down, consuming oxygen in the process.

Step 3: This oxygen depletion leads to hypoxia or anoxia, killing fish and other aerobic organisms.

Final Answer: B. Decomposition of excess algae reduces oxygen availability, harming aquatic life.`
  },
  {
    question: `<p>A researcher is comparing solid waste generation and recycling rates in two industrialized countries. Country A generates 900 kg of waste per person annually and recycles 240 kg/person/year. Country B generates 740 kg/person/year and recycles 370 kg/person/year. Which of the following correctly compares their overall landfill burdens?</p>`,
    choices: [
      "Country A and B have identical landfill burdens because of their similar waste profiles.",
      "Country A sends less total waste to landfills due to lower recycling efficiency.",
      "Country B sends more total waste to landfills despite higher recycling per capita.",
      "Country A sends more waste to landfills than Country B in absolute per capita terms."
    ],
    correctAnswer: 3,
    hint: "You must subtract recycled waste from total waste to find landfill burden.",
    explanation: `Step 1: Country A's landfill burden = 900 - 240 = 660 kg/person/year

Step 2: Country B's landfill burden = 740 - 370 = 370 kg/person/year

Step 3: Country A clearly has a higher landfill burden.

Final Answer: D. Country A sends more waste to landfills than Country B in absolute per capita terms.`
  },
  {
    question: `<p>Residents living near an industrial facility report neurological symptoms. Investigation reveals that the plant uses a compound containing mercury, which bioaccumulates in aquatic food webs. Which of the following scenarios is the most likely source of human exposure in this case?</p>`,
    choices: [
      "Drinking water contaminated with methylmercury from industrial runoff",
      "Inhalation of gaseous mercury released from nearby asphalt production",
      "Consumption of fish that have bioaccumulated methylmercury",
      "Contact with mercury vapor through municipal wastewater reuse"
    ],
    correctAnswer: 2,
    hint: "Mercury exposure often comes through food chains, not just water.",
    explanation: `Step 1: Mercury can be transformed into methylmercury by bacteria in aquatic systems.

Step 2: Methylmercury bioaccumulates in fish and biomagnifies up the food chain.

Step 3: Humans most commonly ingest mercury by eating predatory fish (e.g., tuna, swordfish).

Final Answer: C. Consumption of fish that have bioaccumulated methylmercury.`
  },
  {
    question: `<p>An environmental agency is evaluating the impact of open-pit mining on nearby surface water quality. Tests reveal elevated levels of sulfur compounds and iron precipitates in streams following rain events. Which of the following environmental phenomena best explains this observation?</p>`,
    choices: [
      "Increased agricultural runoff from pesticide application",
      "Thermal pollution from exposed soil surfaces",
      "Acid mine drainage from exposed sulfide minerals",
      "Leaching of fertilizers from tailings piles"
    ],
    correctAnswer: 2,
    hint: "This is a common consequence of oxidation of sulfides exposed to air and water.",
    explanation: `Step 1: When sulfide minerals (like pyrite) are exposed to air and water, they undergo oxidation.

Step 2: This creates sulfuric acid and leads to acid mine drainage, lowering pH and mobilizing metals like iron.

Step 3: Iron oxidizes and precipitates, and low pH harms aquatic ecosystems.

Final Answer: C. Acid mine drainage from exposed sulfide minerals.`
  },
  {
    question: `<p>A study in a developing urban area investigates the correlation between indoor air pollution and respiratory illness rates. Researchers identify unventilated cooking using biomass as a common factor. Which of the following best explains why indoor air pollution poses a serious health threat in this context?</p>`,
    choices: [
      "Biomass fuels contain heavy metals that are absorbed through skin contact.",
      "Carbon dioxide accumulates and replaces oxygen in poorly ventilated spaces.",
      "Particulates and carbon monoxide from combustion damage respiratory tissue.",
      "Nitrogen gas in biomass reacts to form ozone in indoor environments."
    ],
    correctAnswer: 2,
    hint: "What are the two most dangerous byproducts of incomplete combustion?",
    explanation: `Step 1: Incomplete combustion of biomass releases PM<sub>2.5</sub> (tiny particulates) and carbon monoxide (CO).

Step 2: PM<sub>2.5</sub> can reach deep into lung tissue, causing inflammation and chronic disease. CO binds to hemoglobin, reducing oxygen delivery.

Step 3: This is especially dangerous in homes with poor ventilation, common in low-income areas.

Final Answer: C. Particulates and carbon monoxide from combustion damage respiratory tissue.`
  },
  {
    question: `<p>Scientists conducting water quality tests on a river downstream of a sewage treatment facility notice a significant decrease in dissolved oxygen levels between the point of discharge and several kilometers downstream. Which of the following most likely accounts for this trend?</p>`,
    choices: [
      "The sewage effluent increased temperature and caused thermal pollution only.",
      "The discharge introduced oxygen-producing autotrophs into the river ecosystem.",
      "Organic matter in the effluent fueled microbial activity that consumed oxygen.",
      "Turbidity from effluent improved oxygen solubility, leading to reduced DO."
    ],
    correctAnswer: 2,
    hint: "This relates to biochemical oxygen demand (BOD).",
    explanation: `Step 1: Treated sewage still contains organic matter.

Step 2: Bacteria decompose this material, consuming dissolved oxygen during respiration.

Step 3: This increases the river’s BOD and leads to oxygen depletion downstream of the outfall.

Final Answer: C. Organic matter in the effluent fueled microbial activity that consumed oxygen.`
  },
  {
    question: `<p>A city switches from landfilling to incinerating its municipal solid waste. The public is concerned about the release of dioxins and furans. Which of the following is the most scientifically accurate assessment of this waste-to-energy tradeoff?</p>`,
    choices: [
      "Incineration eliminates all environmental risks associated with waste disposal.",
      "Incineration produces renewable energy with no air pollutants emitted.",
      "Landfilling produces less harmful emissions than modern incineration.",
      "Incineration reduces landfill volume but may release toxic air pollutants without controls."
    ],
    correctAnswer: 3,
    hint: "Which method reduces volume but still requires air pollution controls?",
    explanation: `Step 1: Incineration reduces waste volume by over 70% and can generate energy.

Step 2: However, it can emit harmful compounds (dioxins, furans, particulates) if not filtered.

Step 3: While landfilling produces methane, incineration without emission control is also a serious concern.

Final Answer: D. Incineration reduces landfill volume but may release toxic air pollutants without controls.`
  },
  {
    question: `<p>During a cholera outbreak in a coastal region, epidemiologists traced the origin to contamination of a public water supply following a cyclone that damaged local infrastructure. Which of the following best explains why such extreme weather events can accelerate the spread of waterborne diseases in developing regions?</p>`,
    choices: [
      "Increased humidity causes pathogens to become airborne and travel long distances.",
      "Storm surges increase soil salinity, which enhances microbial activity.",
      "Flooding damages sanitation infrastructure and leads to sewage mixing with water sources.",
      "Cholera bacteria multiply rapidly in high-altitude environments after cyclones."
    ],
    correctAnswer: 2,
    hint: "Think about how physical damage during storms can affect wastewater systems.",
    explanation: `Step 1: Cholera is caused by the bacterium *Vibrio cholerae*, which spreads via contaminated water.

Step 2: Cyclones often flood urban areas and damage infrastructure, including pipes and sewage systems.

Step 3: This allows untreated sewage to mix with drinking water sources, creating an ideal pathway for cholera transmission.

Final Answer: C. Flooding damages sanitation infrastructure and leads to sewage mixing with water sources.`
  },
  {
    question: `<p>A hospital located in a major metropolitan area has recorded an uptick in cases of lead poisoning among children. Investigations reveal that most affected families live in older housing units. Which of the following environmental factors is most likely responsible for this pattern?</p>`,
    choices: [
      "Increased emissions of lead from local power plants",
      "High atmospheric concentrations of lead from imported toys",
      "Bioaccumulation of lead through consumption of freshwater fish",
      "Exposure to lead-based paint and lead plumbing in aging buildings"
    ],
    correctAnswer: 3,
    hint: "Lead exposure in U.S. cities today is mostly related to infrastructure, not air or food.",
    explanation: `Step 1: Lead was commonly used in paints and pipes in buildings constructed before the 1970s.

Step 2: As paint chips flake or pipes corrode, children may ingest or absorb lead.

Step 3: This is still a major source of urban lead poisoning, especially in low-income housing with poor maintenance.

Final Answer: D. Exposure to lead-based paint and lead plumbing in aging buildings.`
  },
  {
    question: `<p>Residents living near an industrial waste disposal site report an unusual increase in liver and kidney cancers over two decades. Testing reveals long-term groundwater contamination with trichloroethylene (TCE), a volatile organic compound (VOC). Which of the following best explains why VOCs like TCE are especially dangerous to human health?</p>`,
    choices: [
      "VOCs immediately corrode skin tissue upon contact, causing chemical burns.",
      "VOCs bioaccumulate rapidly in aquatic plants, causing secondary infections in humans.",
      "VOCs volatilize into indoor air, are inhaled, and act as chronic carcinogens.",
      "VOCs react with heavy metals to form ozone indoors, exacerbating asthma."
    ],
    correctAnswer: 2,
    hint: "Think about how VOCs enter the body and how they behave indoors.",
    explanation: `Step 1: VOCs like TCE are chemicals that evaporate easily and become gases.

Step 2: If these gases enter homes through groundwater or soil vapor intrusion, they can be inhaled.

Step 3: Many VOCs are known or suspected carcinogens and can cause long-term organ damage.

Final Answer: C. VOCs volatilize into indoor air, are inhaled, and act as chronic carcinogens.`
  },
  {
    question: `<p>An environmental health agency measures the following air quality data in a dense urban area: CO = 3 ppm, PM<sub>2.5</sub> = 48 μg/m³, O<sub>3</sub> = 0.09 ppm, and NO<sub>2</sub> = 0.07 ppm. Which pollutant is currently above the EPA’s 24-hour or 8-hour limit and likely responsible for acute respiratory distress among children and the elderly?</p>`,
    choices: [
      "Carbon monoxide (CO)",
      "Ozone (O<sub>3</sub>)",
      "Particulate matter (PM<sub>2.5</sub>)",
      "Nitrogen dioxide (NO<sub>2</sub>)"
    ],
    correctAnswer: 2,
    hint: "Focus on the pollutant most closely linked to breathing problems when levels exceed ~35 μg/m³.",
    explanation: `Step 1: EPA’s 24-hour PM<sub>2.5</sub> standard is 35 μg/m³.

Step 2: This sample shows 48 μg/m³, which exceeds that threshold.

Step 3: PM<sub>2.5</sub> is small enough to enter deep into lung tissue, causing asthma attacks and cardiovascular stress.

Final Answer: C. Particulate matter (PM<sub>2.5</sub>).`
  },
  {
    question: `<p>A community is weighing the choice between two waste treatment options: composting or sanitary landfilling. Local officials want to prioritize long-term reduction of methane emissions. Which of the following is the most scientifically sound recommendation?</p>`,
    choices: [
      "Landfilling organic waste reduces CO₂ emissions through anaerobic breakdown.",
      "Composting produces less methane than landfilling because it occurs aerobically.",
      "Composting generates more volatile organic compounds than landfilling.",
      "Landfilling food waste captures methane and recycles it into ozone-depleting substances."
    ],
    correctAnswer: 1,
    hint: "Methane is a byproduct of anaerobic decomposition. Does composting use oxygen?",
    explanation: `Step 1: Landfills lack oxygen and are anaerobic environments.

Step 2: Anaerobic decomposition of organic waste in landfills produces methane (CH₄), a potent greenhouse gas.

Step 3: Composting is aerobic and produces minimal methane — it’s far better for reducing emissions.
Final Answer: B. Composting produces less methane than landfilling because it occurs aerobically.`
  },
  {
    question: `<p>As part of a pollution reduction initiative, a city installs green roofs, increases tree planting, and expands public transit. Which of the following sets of outcomes would be the most direct result of these strategies?</p>`,
    choices: [
      "Lower rates of infectious disease transmission and higher nutrient runoff",
      "Reduction in urban heat island effect and improvement in air quality",
      "Increased photochemical smog and higher incidence of respiratory illness",
      "Lower infiltration rates and increased turbidity in stormwater runoff"
    ],
    correctAnswer: 1,
    hint: "Which urban issues are reduced by plants and less vehicle use?",
    explanation: `Step 1: Trees and green roofs absorb heat, reducing the urban heat island effect.

Step 2: Plants also trap particulates and remove CO₂ and other air pollutants.

Step 3: Public transit reduces vehicle emissions, improving air quality.

Final Answer: B. Reduction in urban heat island effect and improvement in air quality.`
  },
  {
    question: `<p>In response to increased microplastic pollution, a legislative body proposes a ban on single-use plastic packaging. Which of the following best justifies this policy from an environmental science perspective?</p>`,
    choices: [
      "Plastics chemically bond with pollutants, improving water filtration efficiency.",
      "Single-use plastics degrade slowly and accumulate as microplastics in food webs.",
      "Banning plastics reduces acid deposition and atmospheric carbon levels.",
      "Microplastics increase biodiversity in aquatic ecosystems by serving as habitat."
    ],
    correctAnswer: 1,
    hint: "Consider the fate of plastic products over time in natural systems.",
    explanation: `Step 1: Single-use plastics break into tiny fragments called microplastics but do not fully degrade.

Step 2: These particles are ingested by aquatic organisms and accumulate up food chains.

Step 3: Microplastics have been found in seafood, drinking water, and even human tissue.

Final Answer: B. Single-use plastics degrade slowly and accumulate as microplastics in food webs.`
  },
{
    question: `<p>Residents near an open municipal dump report frequent headaches and dizziness. Air samples taken nearby reveal high levels of hydrogen sulfide (H₂S) and methane (CH₄), especially during the early morning hours. Which of the following is the most likely explanation for the timing and source of these symptoms?</p>`,
    choices: [
      "Landfill decomposition releases gases more rapidly during daylight hours, increasing risk at noon.",
      "Hydrogen sulfide and methane accumulate near the surface at night when air is cooler and less turbulent.",
      "Atmospheric nitrogen and ozone levels increase at night, creating smog that triggers health effects.",
      "Methane produced from landfill combustion chemically converts to lead, causing neurological symptoms."
    ],
    correctAnswer: 1,
    hint: "Cooler temperatures and air layering at night often trap gases near ground level.",
    explanation: `Step 1: Anaerobic decomposition in landfills produces gases like CH₄ and H₂S.

Step 2: These gases are denser than air and tend to settle near the ground, especially in the early morning when atmospheric mixing is reduced.

Step 3: Hydrogen sulfide can cause nausea, dizziness, and neurological effects at even low concentrations.

Final Answer: B. Hydrogen sulfide and methane accumulate near the surface at night when air is cooler and less turbulent.`
  },
  {
    question: `<p>Following the installation of a large concrete development near a previously forested area, stormwater runoff has increased dramatically, carrying sediments and contaminants into nearby streams. Which of the following is the most direct ecological impact of this change?</p>`,
    choices: [
      "Higher biodiversity due to increased nutrient availability in the stream",
      "Reduction in turbidity, allowing deeper light penetration",
      "Smothering of benthic organisms and disruption of aquatic habitat",
      "Increased dissolved oxygen due to faster stream velocity from runoff"
    ],
    correctAnswer: 2,
    hint: "Focus on how sedimentation affects organisms that live on the stream bottom.",
    explanation: `Step 1: Urban runoff carries sediments that increase turbidity and settle onto streambeds.

Step 2: Sediment covers spawning grounds and clogs gills of benthic organisms (like macroinvertebrates), reducing habitat quality.

Step 3: This disrupts feeding, reproduction, and survival, leading to biodiversity loss.

Final Answer: C. Smothering of benthic organisms and disruption of aquatic habitat.`
  },
  {
    question: `<p>To address the spread of vector-borne diseases like malaria, a country initiates a large-scale insecticide spraying campaign in wetland areas. While mosquito populations decline, scientists note a sharp decrease in amphibian populations and the appearance of pesticide residues in apex predators. Which environmental science principle is best demonstrated by this outcome?</p>`,
    choices: [
      "The precautionary principle",
      "The greenhouse effect",
      "The law of conservation of matter",
      "The second law of thermodynamics"
    ],
    correctAnswer: 0,
    hint: "This principle urges caution when introducing technologies without knowing all ecological consequences.",
    explanation: `Step 1: The precautionary principle states that if an action has unknown risks, especially environmental or health-related, it should be avoided or approached cautiously.

Step 2: In this case, widespread insecticide spraying reduced mosquitoes but had unintended consequences on non-target species and bioaccumulation in predators.

Step 3: This exemplifies how attempting to solve one problem without evaluating broader effects can lead to ecological harm.

Final Answer: A. The precautionary principle.`
  },
  {
    question: `<p>A rural village relies on a nearby lake for drinking water. After the installation of several upstream agricultural operations, residents begin reporting increased cases of methemoglobinemia, a condition that impairs oxygen transport in blood. Which of the following best explains the likely environmental cause of this health issue?</p>`,
    choices: [
      "Increased phosphorus runoff stimulates algal growth that blocks sunlight.",
      "Nitrate contamination from fertilizer runoff converts hemoglobin into a non-functional form.",
      "Pesticide accumulation in fish tissues leads to hormonal imbalances in consumers.",
      "Thermal pollution from irrigation runoff increases heavy metal concentrations."
    ],
    correctAnswer: 1,
    hint: "This condition is often called “blue baby syndrome” and linked to fertilizer use.",
    explanation: `Step 1: Methemoglobinemia occurs when nitrates are converted into nitrites in the body, which bind to hemoglobin and reduce oxygen delivery.

Step 2: Fertilizer runoff from agriculture is a major source of nitrates, especially when unregulated.

Step 3: Infants are particularly vulnerable because of their physiology and water consumption habits.

Final Answer: B. Nitrate contamination from fertilizer runoff converts hemoglobin into a non-functional form.`
  },
  {
    question: `<p>A scientist collects atmospheric data from two cities: City X, located in a valley, and City Y, located on a coastal plateau. Despite having similar emissions, City X experiences more frequent smog events and respiratory illness spikes. Which factor best explains this difference?</p>`,
    choices: [
      "City X likely receives more precipitation, washing pollutants into nearby rivers.",
      "Temperature inversions trap pollutants in City X due to its topography.",
      "Coastal breezes in City X cause ozone to accumulate more rapidly.",
      "City Y’s elevated altitude leads to lower pressure and greater pollutant accumulation."
    ],
    correctAnswer: 1,
    hint: "Think about how valleys can trap warm and cold air layers differently.",
    explanation: `Step 1: City X's location in a valley makes it more prone to temperature inversions — warm air sits above cool air near the surface.

Step 2: This traps pollutants close to the ground and prevents normal vertical mixing.

Step 3: Without dispersion, pollutants like ozone and PM accumulate, increasing smog and health issues.

Final Answer: B. Temperature inversions trap pollutants in City X due to its topography.`
  },
  {
    question: `<p>After years of pesticide use in a farming region, scientists detect that the local frog population has developed developmental abnormalities and reduced reproductive success. Testing reveals high concentrations of endocrine-disrupting compounds in nearby water bodies. Which of the following is the best ecological explanation for this trend?</p>`,
    choices: [
      "Pesticides directly increase oxygen levels in water, causing hormonal imbalance.",
      "Endocrine disruptors mimic hormones and interfere with normal reproductive signaling in amphibians.",
      "Frogs are selectively preying on pesticide-contaminated insects, altering trophic levels.",
      "The reduction in biodiversity due to pesticides eliminates all natural frog predators."
    ],
    correctAnswer: 1,
    hint: "These pollutants don’t kill instantly — they interfere with biological signaling systems.",
    explanation: `Step 1: Endocrine disruptors are chemicals that mimic or block hormones, affecting normal signaling.

Step 2: Amphibians are particularly sensitive to changes in hormone levels during development.

Step 3: These chemicals can lead to deformities, sterility, and population declines in aquatic ecosystems.

Final Answer: B. Endocrine disruptors mimic hormones and interfere with normal reproductive signaling in amphibians.`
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