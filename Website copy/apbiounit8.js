const questions = [
{
  question: `<p>Meerkats live together in groups to help raise and protect their offspring. Meerkat pups are most vulnerable when they are away from their burrow foraging for food. Adult meerkats exhibit sentinel behavior, standing upright and making alarm calls to warn other members in the group that predators are nearby.<br><br>
In a study of meerkat behaviors, scientists observed meerkat foraging groups and recorded the presence or absence of pups along with the frequency of adult sentinel behavior. The scientists determined that sentinel behavior increased when pups were present in the foraging group.<br><br>
Which of the following correctly identifies the dependent and independent variables in the described study?</p>`,
  choices: [
    "The frequency of sentinel behavior is the independent variable, and the presence of pups is the dependent variable.",
    "The presence of pups is the independent variable, and the frequency of sentinel behavior is the dependent variable.",
    "The number of predators is the independent variable, and the presence of pups is the dependent variable.",
    "The distance from the burrow is the independent variable, and the number of predators is the dependent variable."
  ],
  correctAnswer: 1,
  hint: "The independent variable is what the researchers changed or observed as a condition; the dependent variable is what changed as a result.",
  explanation: `<p>Step 1: Understand the definitions. The independent variable is the variable the researchers manipulate or categorize the data by, and the dependent variable is what is measured as a result.<br><br>
Step 2: Identify what researchers recorded. They observed the presence or absence of pups and measured the frequency of sentinel behavior.<br><br>
Step 3: Determine which is which. The presence of pups is the condition that may influence behavior, while the sentinel behavior is the outcome being measured.<br><br>
Step 4: Therefore, the presence of pups is the independent variable, and the frequency of sentinel behavior is the dependent variable.</p>`
},
{
  question: `<p>Bt corn varieties are genetically modified to produce a toxin that specifically kills corn borers, a type of insect that eats and damages corn crops. Insects that are not closely related to corn borers are not affected by the toxin. Figure 1 shows the increasing production of Bt corn varieties and the change in the use of broad-spectrum pesticides that were the primary means of killing corn borers before the invention of Bt corn.<br><br>
<img src="https://i.ibb.co/5Xc9n7y0/Screen-Shot-2025-07-06-at-6-21-24-PM.png" width="600"><br>
How do the data in Figure 1 support the alternative hypothesis that increased use of Bt corn reduces the impact of corn farming on the natural environment?</p>`,
  choices: [
    "The increased use of Bt corn will result in rapid mutation in corn borers.",
    "The toxin in Bt corn kills only the corn pests, leaving other insects unharmed.",
    "Other insect species will replace corn borers and require additional applications of insecticides.",
    "Since Bt corn is not natural like non-Bt corn, it will not interact with the rest of the environment."
  ],
  correctAnswer: 1,
  hint: "Focus on what the graph suggests about pesticide use and what kinds of organisms the Bt toxin affects.",
  explanation: `<p>Step 1: Understand the hypothesis. The hypothesis states that Bt corn reduces the environmental impact of farming.<br><br>
Step 2: Analyze the data. Figure 1 shows that as the use of Bt corn increased, the use of insecticides decreased.<br><br>
Step 3: Connect to selectivity. The text says the Bt toxin only affects corn borers, not other insects. Broad-spectrum pesticides, however, harm many species.<br><br>
Step 4: Therefore, the correct conclusion is that Bt corn allows pests to be controlled with fewer negative side effects on other species—supporting the alternative hypothesis.</p>`
},
{
  question: `<p>Bison in Yellowstone National Park have a food-limited carrying capacity that determines how their population grows. If the population grows too large, some bison will either starve or migrate to search for more food. The park is able to support a maximum population of 4,500 bison. Park conservation officials must watch the population and prevent the bison from overpopulating, since they would migrate to nearby farms, causing agricultural damage and creating hazards to drivers. The bison begin to migrate when the population reaches 4,000 because of competition for food.<br><br>
If the current population size of bison is 3,652 and the maximum growth rate of the population is 0.28, calculate the population size after one year and determine whether the park will need to take measures to control the population.</p>`,
  choices: [
    "The population will be 3,845 after a year. The bison will not pose a problem until the following year, and no conservation action will need to take place.",
    "The population will be 4,675 after a year. Some bison will need to be removed to prevent migration, since they will surpass the resource availability.",
    "The population will be 1,023 after a year, since the growth rate is too low. Conservation efforts will need to focus on increasing the bison population.",
    "The population will be 4,500 after a year. The bison cannot exceed the carrying capacity, so they will stop reproducing. Some bison will need to be removed."
  ],
  correctAnswer: 1,
  hint: "Use the formula for exponential growth: Final = Initial × (1 + growth rate). Then check whether the new population exceeds 4,000.",
  explanation: `<p>Step 1: Apply the population growth formula. We multiply the current population by the growth factor.<br>
Final population = 3,652 × (1 + 0.28) = 3,652 × 1.28 = 4,673. This rounds to about 4,675.<br><br>
Step 2: Compare the result to the migration threshold. Since 4,675 is greater than 4,000, bison will begin migrating.<br><br>
Step 3: Apply the context. Because migration at high populations causes damage, the park will need to intervene.<br><br>
Therefore, the correct answer is that the population will be 4,675, and conservation measures will be required.</p>`
},
{
  question: `<p>Students in a class were divided into five groups to analyze community structure. Each group of students assessed the species of plants in four environments and determined the Simpson's Diversity Index for each environment. The Simpson's Diversity Index takes into account the number of species present as well as the abundance of each species. The index values are shown in Figure 1.<br><br>
<img src="https://i.ibb.co/qSX383R/Screen-Shot-2025-07-06-at-6-25-15-PM.png" width="600"><br><br>
Based on the data in Figure 1, which of the following statements is most accurate about the species diversity of the four different environments that the students analyzed?</p>`,
  choices: [
    "The light, moist environment is the most ideal environment for plants.",
    "The most diverse environment is the dark, dry environment because plants are best able to protect themselves from drying out during the summer months.",
    "Based on the data, there is no statistically significant difference between the species diversity of plants in the light, moist environment and in the dark, moist environment.",
    "Based on the data, there is no statistically significant difference between the species diversity of plants in light, dry and dark, dry environments."
  ],
  correctAnswer: 2,
  hint: "Pay attention to the error bars in the graph—they suggest whether differences are statistically significant.",
  explanation: `<p>Step 1: Interpret the graph. The y-axis shows Simpson’s Diversity Index; higher values indicate greater species diversity.<br><br>
Step 2: Compare environments. The bars for “Light, Moist” and “Dark, Moist” have overlapping error bars, suggesting no statistically significant difference.<br><br>
Step 3: Understand what statistical significance means. Overlapping error bars indicate that any difference may be due to chance rather than a real effect.<br><br>
Step 4: Apply this to the answer choices. Only the statement comparing light, moist and dark, moist environments with mention of “no statistically significant difference” aligns with the data shown.<br><br>
Therefore, the correct conclusion is that species diversity is not significantly different between those two environments.</p>`
},
{
question: `<p>In a study of energy flow, the following data were collected: 
 <ul class="bullet-list">
        <li>Each human requires 55 grams of protein per day.</li>
        <li>An acre of soybeans produced 200,000 grams of protein per year.</li>
        <li>A cow grazing on one acre of land produced 19,000 grams of protein per year.</li>
      </ul>
<p>Based on these data, an acre of land would support:</p>
<ul class="bullet-list">
        <li>10 humans per year on a diet of soy, or</li>
        <li>0.9 human per year on a diet of beef.</li>
      </ul>
<p>Which of the following statements best explains these relationships in terms of energy transfer?</p></p>`,
choices: [
"Humans are better adapted to make efficient use of soy protein than beef protein, so they can extract more energy from a gram of soy protein than from a gram of beef protein.",
"A cow can harvest energy only at a certain rate, so adding another cow to the acre of land would double the number of humans supported by the acre.",
"Preparing meat for human consumption takes more energy per gram than preparing soy for consumption.",
"Only 10% of the energy on each level of the trophic pyramid is available for use by the next level. The rest is lost as heat or used for growth and repair."
],
correctAnswer: 3, 
correctAnswer: 3,
  hint: "Think about how much energy is retained when moving up trophic levels in a food chain.",
  explanation: `<p>Step 1: Understand the data. One acre of soy can support 10 humans per year, while the same land used to raise cattle only supports about 0.9 humans per year.<br><br>
Step 2: Consider the trophic pyramid. When energy moves from producers (like soybeans) to primary consumers (like cows), only a small fraction—about 10%—of the energy is transferred to the next level. Most of it is lost as heat or used by the animal for life processes like respiration, movement, and growth.<br><br>
Step 3: Apply this concept to the question. Humans eating soy are consuming energy directly from the producer level. Humans eating beef are getting energy from a higher trophic level (after the cow has consumed the plants), which is far less efficient.<br><br>
Step 4: Eliminate incorrect choices. The lower human yield from beef is not about digestive efficiency, food preparation, or adding more cows. It's a fundamental rule of energy transfer across trophic levels.<br><br>
Therefore, the best explanation is the energy loss at each level of the trophic pyramid—only about 10% of energy is passed on.</p>`
},
{
  question: `<p>The marine iguana, Amblyrhynchus cristatus, is endemic to the Galápagos Islands and is especially vulnerable to El Niño events. These iguanas feed on red and green algae. During an El Niño climate event, surface waters and their currents in the central and eastern Pacific Ocean become significantly warmer than usual. Also during El Niño years, land masses experience increased rainfall.<br><br>
A researcher suggests that El Niño conditions cause a significant decrease in the size of the Galápagos marine iguana population. Which of the following would best support this alternative hypothesis?</p>`,
  choices: [
    "Increased rainfall on land leads to increased nutrient runoff into the ocean and increased food resources for marina iguanas.",
    "Warm surface water contains fewer nutrients needed by red and green algae than cooler surface waters does.",
    "Warm surface water shortens the incubation time of marine iguana embryos.",
    "Cool surface water decreases the metabolic rate of marine iguanas, so they need more food to compensate for the lowered metabolic rate."
  ],
  correctAnswer: 1,
  hint: "Focus on how warm surface water influences nutrient availability and the algae that marine iguanas depend on.",
  explanation: `Step 1: Recognize that marine iguanas feed primarily on red and green algae.<br><br>
Step 2: El Niño causes warming of surface ocean water, which disrupts upwelling—reducing the availability of deep-sea nutrients that support algal growth.<br><br>
Step 3: If less nutrient-rich water is available, algal populations decline. That means marine iguanas lose their food source.<br><br>
Step 4: The hypothesis being tested is whether El Niño reduces iguana population. A valid support would connect El Niño to reduced food supply.<br><br>
Therefore, the correct answer is that warm surface water contains fewer nutrients, reducing algae and food availability for the iguanas.`
},
{
  question: `<p>Sea otters living along the Pacific coast were hunted to near extinction in the nineteenth century. After being protected from hunting in the early 1900s, a remnant population of otters near Adak Island, Alaska, recovered rapidly. Otters did not return to the environmentally similar nearby island, Alaid Island. Sea otters eat sea urchins, which eat kelp, a brown alga. Researchers surveyed both islands in 1988, to measure sea urchin biomass and kelp density. The data are presented in Table 1.<br>
<img src="https://i.ibb.co/WpRXhWTK/Screen-Shot-2025-07-06-at-6-26-30-PM.png" width="700"><br><br>
In 1991, researchers at Adak Island observed the first attack by a killer whale on a sea otter in historical times. The researchers hypothesized that the population sizes of the larger marine mammals that the killer whales normally prey on declined, so the killer whales were starting to prey on different prey, including the smaller sea otters.<br><br>
Which of the following best predicts the effects of an increase in killer whale predation on sea otters on the Adak Island ecosystem?</p>`,
  choices: [
    "Both the sea urchin population and the kelp population will increase, leading to greater total biomass and diversity in the Adak Island ecosystem.",
    "Both the sea urchin population and the kelp population will decrease, leading to reduced total biomass and diversity in the Adak Island ecosystem.",
    "The sea urchin population will increase and the kelp population will decrease, leading to greater total biomass and diversity in the Adak Island ecosystem.",
    "The sea urchin population will increase and the kelp population will decrease, leading to reduced total biomass and diversity in the Adak Island ecosystem."
  ],
  correctAnswer: 3,
  hint: "Sea otters control urchin populations. What happens when their predators reduce otter numbers?",
  explanation: `<p>Step 1: Establish the food web. Sea otters eat sea urchins. Sea urchins eat kelp. Kelp supports biomass and biodiversity in the ecosystem.<br><br>
Step 2: Understand the effect of killer whales. When killer whales start eating sea otters, the otter population declines.<br><br>
Step 3: Predict the urchin response. With fewer otters to control them, sea urchin populations rise.<br><br>
Step 4: Predict the kelp response. More sea urchins lead to more grazing on kelp, reducing kelp biomass.<br><br>
Step 5: Apply this to the ecosystem. Reduced kelp leads to lower overall biomass and less habitat for other organisms—so diversity also declines.<br><br>
Therefore, killer whale predation leads to more urchins, less kelp, and ultimately reduced total biomass and diversity.</p>`
},
{
  question: `<p>Soluble reactive phosphate (SRP) is a term used to describe the amount of phosphate available for uptake by living things. A study of river plants species and water phosphate levels was completed in Great Britain. Recently, in a section of one of the rivers studied, a population of fennel-leaved pondweed was replaced by spiked water-milfoil, even though these two plants are associated with different environmental conditions as indicated in the table below.<br>
<img src="https://i.ibb.co/6Jys7f3z/Screen-Shot-2025-07-06-at-6-27-19-PM.png" width="700"><br>
A group of researchers suggest that the concentration of available phosphate in this particular section of the British river does not have a significant impact on which plant species grow.<br>
Alternatively, another group of researchers hypothesize that levels of available phosphate do affect which plant species grow at this location.<br>
Which of the following observations would best support this alternative hypothesis?</p>`,
  choices: [
    "Reforestation efforts in Britain near this section of the river have caused changes in the plant community structure.",
    "Increased fertilizer use near this section of the river has led to increased runoff of phosphates into the river.",
    "Spiked water-milfoil adapted to lower phosphorous conditions has been observed to outcompete fennel-leaved pondweed in this section of the river.",
    "Measured levels of SRP in this section of the river have remained constant over a period of time."
  ],
  correctAnswer: 1,
  hint: "The hypothesis being tested is whether phosphate levels are influencing which plants grow. Look for a statement that supports this relationship.",
  explanation: `<p>Step 1: Understand the hypothesis. One group believes phosphate levels influence plant species presence; the other thinks they don't.<br><br>
Step 2: Examine the table. Fennel-leaved pondweed typically grows in areas with lower SRP levels, while spiked water-milfoil grows where SRP is >1.0 mg/L.<br><br>
Step 3: Consider what supports a phosphate-driven change. The observed plant shift from fennel-leaved pondweed to spiked water-milfoil suggests a change in phosphate levels.<br><br>
Step 4: Look for a cause-and-effect option. Increased fertilizer use would raise SRP levels via runoff, providing a direct reason for the observed species change.<br><br>
Step 5: Eliminate other choices. The reforestation choice is unrelated to phosphate. Adaptation of water-milfoil to lower phosphorus contradicts the data. Constant SRP does not support change.<br><br>
Therefore, increased fertilizer runoff into the river best supports the hypothesis that phosphate levels affect which species grow.</p>`
},
{
question: `<p>In the mid-1920s, gray wolves, Canis Lupus, were eliminated from Yellowstone National Park in the northwestern United States. Over the course of 1995 and 1996, 31 wolves from Canada were relocated to the park. Researchers have tracked the growth of the wolf population from 21 in 1995 to 108 at the end of the study in 2016 (Figure 1).<br><img src="https://i.ibb.co/4Zb2m3s6/Screen-Shot-2025-07-06-at-6-23-58-PM.png" width="500"><br>The wolves prey on large herbivores, primarily elk. The caracasses of wolf kills are a valuable food source for coyotes, Canis Latrans. When coyotes are feeding on carcasses, they may be chased off the carcass and/or killed by wolves. Coyotes also hunt small mammals for food.<br>Researchers were studying the effect of wolves' presence on the behavior of coyotes. Researchers observed coyotes in a specific area of Yellowstone National Park and recorded the proportion of the coyotes' time spent on five different activiteies when wolves were present in the study area and when wolves were absent (Figure 2).<br><img src="https://i.ibb.co/JWx7ZScr/Screen-Shot-2025-07-06-at-6-24-17-PM.png" width="500"><br>Based on the information in Figure 1, which of the following is closest to the annual growth rate of the wolf population in Yellowstone National Park from 1996 to 2004?</p>`,
choices: [
"4 wolves per year",
"17 wolves per year",
"87 wolves per year",
"135 wolves per year"
],
correctAnswer: 1, 
 hint: "Use the formula: growth rate = (final population - initial population) ÷ number of years.",
  explanation: `<p>Step 1: Identify the years and population sizes from Figure 1.<br>
In 1996, the population was about 31 wolves. In 2004, the population reached around 167 wolves.<br><br>

Step 2: Calculate the change in population.<br>
167 wolves (in 2004) − 31 wolves (in 1996) = 136 wolves gained.<br><br>

Step 3: Calculate the number of years between 1996 and 2004.<br>
2004 − 1996 = 8 years.<br><br>

Step 4: Divide total increase by number of years to find average annual growth.<br>
136 ÷ 8 = 17 wolves per year.<br><br>

Therefore, the average annual growth rate of the wolf population during this time was approximately 17 wolves per year.</p>`
},
{
question: `<p>In the mid-1920s, gray wolves, Canis Lupus, were eliminated from Yellowstone National Park in the northwestern United States. Over the course of 1995 and 1996, 31 wolves from Canada were relocated to the park. Researchers have tracked the growth of the wolf population from 21 in 1995 to 108 at the end of the study in 2016 (Figure 1).<br><img src="https://i.ibb.co/4Zb2m3s6/Screen-Shot-2025-07-06-at-6-23-58-PM.png" width="500"><br>The wolves prey on large herbivores, primarily elk. The caracasses of wolf kills are a valuable food source for coyotes, Canis Latrans. When coyotes are feeding on carcasses, they may be chased off the carcass and/or killed by wolves. Coyotes also hunt small mammals for food.<br>Researchers were studying the effect of wolves' presence on the behavior of coyotes. Researchers observed coyotes in a specific area of Yellowstone National Park and recorded the proportion of the coyotes' time spent on five different activiteies when wolves were present in the study area and when wolves were absent (Figure 2).<br><img src="https://i.ibb.co/JWx7ZScr/Screen-Shot-2025-07-06-at-6-24-17-PM.png" width="500"><br>Based on the data in the figure, a student claimed that since 2007, the carrying capacity of wolves in Yellowstone National Park has been 100 wolves, and the maximum annual per capita growth rate of gray wolves is 0.6 wolves per wolf per year.<br>Which of the following is closest to the calculated wolf population size in 2017 based on the student's claim?</p>`,
choices: [
"100",
"103",
"113",
"173"
],
correctAnswer: 1,
hint: "Use the logistic growth equation: ΔN = rN(1 - N/K). Plug in the given values for r, N (2016 population), and K.",
explanation: `Step 1: Understand the model the student is using. The logistic growth equation is:<br>
ΔN = rN(1 - N/K)<br>
Where:
<ul>
  <li>r = per capita growth rate</li>
  <li>N = population size in current year (2016 = 108 wolves)</li>
  <li>K = carrying capacity (student claims K = 100)</li>
</ul><br>

Step 2: Plug in the known values:<br>
r = 0.6<br>
N = 108<br>
K = 100<br>
ΔN = 0.6 × 108 × (1 - 108/100)<br><br>

Step 3: Calculate the growth term:<br>
(1 - 108/100) = (1 - 1.08) = -0.08<br>
ΔN = 0.6 × 108 × -0.08 = -5.184<br><br>

Step 4: Apply ΔN to the population:<br>
Population in 2017 = 108 + (-5.184) ≈ 103 wolves<br><br>

Therefore, based on the student’s logistic model, the predicted population for 2017 is closest to 103 wolves.`
},
{
  question: `<p>Following the reintroduction of wolves to Yellowstone National Park, researchers measured the mean height of young aspen trees in upland and streamside areas.<br>
<img src="https://i.ibb.co/VpQhmh9L/Screen-Shot-2025-07-06-at-6-24-52-PM.png" width="400"><br>
Which of the following is the most likely cause of the change in mean aspen height from 1998 to 2010?</p>`,
  choices: [
    "The reintroduction of wolves led to a decrease in the population of elk, allowing aspen trees to grow taller.",
    "The reintroduction of wolves led to a decrease in the population of small mammals, allowing aspen trees to grow taller.",
    "The reintroduction of wolves led to an increase in the number of carcasses that provided fertilizer for young aspen trees.",
    "The reintroduction of wolves led to an increase in the number of carcasses, so coyotes no longer ate young aspen trees."
  ],
  correctAnswer: 0,
  hint: "Think about the indirect effects of predator-prey relationships and how herbivore pressure on plants might change.",
  explanation: `<p>Step 1: Observe the data. Aspen height increased significantly from 1998 to 2010 in both upland and streamside areas.<br><br>
Step 2: Understand the ecosystem. Wolves are predators of elk, which are herbivores that eat young aspen.<br><br>
Step 3: Make the connection. When wolves were reintroduced, elk populations decreased or changed their behavior, leading to less browsing of young aspen.<br><br>
Step 4: Apply the conclusion. With fewer elk or reduced grazing pressure, the aspen were able to grow taller.<br><br>
Thus, the reintroduction of wolves reduced elk pressure, allowing aspen growth to increase.</p>`
},
{
  question: `<p>Figure 1 shows the population fluctuations of phytoplankton and zooplankton in the eastern Pacific Ocean over the course of six years. The major dip in phytoplankton was attributed to a lack of nutrients for phytoplankton.<br><br>
<img src="https://i.ibb.co/xK4dWV92/Screen-Shot-2025-07-06-at-6-21-53-PM.png" width="500"><br><br>
Of the following, which explains why the zooplankton also dipped during the same year and then seemed to cycle over the next three years?</p>`,
  choices: [
    "The zooplankton rely on the same nutrients for energy harvesting as the phytoplankton, so their population was also unable to acquire the necessary energy to maintain their population level. After that major dip there were enough nutrients for both categories of plankton.",
    "Zooplankton are more temperature-sensitive than the phytoplankton, so the annual seasonal changes will affect their population sizes in a cyclical fashion. There was a sudden, extreme temperature change in the first dip that also affected the phytoplankton.",
    "A migration of whales was blown off course by a storm one year and ate most of the phytoplankton and zooplankton. In the following years the whales returned to their normal migration route.",
    "The reduction in the phytoplankton population meant that the zooplankton’s energy source was drastically reduced, leading to the decrease in the zooplankton population size. After the dip, the phytoplankton provided a steady energy source, and the zooplankton population fluctuated around its carrying capacity."
  ],
  correctAnswer: 3,
  hint: "Consider the food chain: What happens to a consumer population if its primary energy source drops suddenly?",
  explanation: `<p>Step 1: Identify the relationship. Zooplankton are consumers that feed on phytoplankton. This means the population of zooplankton depends on the availability of phytoplankton.<br><br>
Step 2: Interpret the graph. There is a sharp drop in both phytoplankton and zooplankton around 1998. The phytoplankton dip was due to a nutrient shortage.<br><br>
Step 3: Apply logical reasoning. If phytoplankton populations crash, zooplankton lose their primary food source. This leads to a corresponding drop in the zooplankton population.<br><br>
Step 4: Explain the cycling behavior. After the dip, phytoplankton levels recover and stabilize, allowing the zooplankton to resume fluctuating near their carrying capacity, likely influenced by natural boom-and-bust consumer cycles.<br><br>
Thus, the most accurate explanation is that the zooplankton decline followed the phytoplankton decline because their food source was reduced, and the population later stabilized as phytoplankton availability returned.</p>`
},
{
  question: `<p>Climate change can affect oceanic ecosystems and their food webs. In the East China Sea (<b>ECS</b>), three major climatic events were considered:
 <ul class="bullet-list">
        <li>the Pacific Decadal Oscillation (<b>PDO</b>)</li>
        <li>the East Asia winter monsoon (<b>EAWM</b>)l</li>
        <li>the El Niño Southern Oscillation</li>
      </ul>
<p>Figure 1 shows the relationships among these climatic events, surface sea temperature (<b>SST</b>), amount of phytoplankton, and copepod abundance. Copepods are important primary consumers in this ecosystem, and many species of fish depend on copepods as a food source. Solid arrows on the diagram indicate a statistically significant effect. The thicker the arrow, the greater the effect. Dashed arrows indicate statistically insignificant relationships.</p>
<img src="https://i.ibb.co/mVYkMZjX/Screen-Shot-2025-07-06-at-6-22-33-PM.png" width="300"><br><br>
<p>What do the data in Figure 1 suggest about a null hypothesis that the East China Sea ecosystem is unaffected by climatic events?</p></p>`,
  choices: [
    "The null hypothesis is rejected since there are significant effects of EAWM and PDO on surface sea temperature and copepod abundance.",
    "The null hypothesis is rejected because the El Niño Southern Oscillation has a significant impact on the abundance of copepods in the ECS.",
    "The null hypothesis is rejected because the EAWM and PDO do not have significant effects on the abundance of copepods and phytoplankton in the ECS.",
    "The null hypothesis is rejected because the El Niño Southern Oscillation does not have a significant impact on the abundance of copepods in the ECS."
  ],
  correctAnswer: 0,
  hint: "Look for solid arrows in the diagram—they represent statistically significant effects that directly contradict the null hypothesis.",
  explanation: `<p>Step 1: Understand the null hypothesis. It suggests that the East China Sea ecosystem is unaffected by climatic events like PDO, EAWM, and El Niño.<br><br>
Step 2: Examine the figure. Solid arrows represent statistically significant effects, while dashed arrows are insignificant.<br><br>
Step 3: Trace the solid arrows. The EAWM and PDO both show significant effects—especially on SST and copepods (EAWM → SST → Copepods and PDO → SST → Copepods).<br><br>
Step 4: Apply statistical reasoning. Since multiple climatic factors have significant effects, the null hypothesis is contradicted.<br><br>
Step 5: Eliminate wrong answers. The El Niño Southern Oscillation only has dashed connections (statistically insignificant), so any explanation focused on it is incorrect.<br><br>
Therefore, the correct answer is that the null hypothesis is rejected due to the significant effects of EAWM and PDO.</p>`
},
{
  question: `<p>Researchers were studying the effects of microbes on the growth of the yellow bedstraw plant, <i>Galium verum</i>. They grew yellow bedstraw plants under four treatments: in the presence of soil bacteria only, arbuscular mycorrhizal (<b>AM</b>) fungi only, both bacteria and <b>AM</b> fungi, or neither. After 6 months, they measured the biomass of the plants (Figure 1).<br><img src="https://i.ibb.co/m5xV0FPF/Screen-Shot-2025-07-06-at-6-23-20-PM.png" width="500"><br>Which of the following best describes a statistically significant relationship indicated in Figure 1?</p>`,
  choices: [
    "Yellow bedstraw plants grow significantly more in the presence of both soil bacteria and AM fungi (treatment 4) than in the presence of soil bacteria alone (treatment 2).",
    "Yellow bedstraw plants, in the presence of AM fungi (treatment 3), grow significantly more if soil bacteria (treatment 4) are also present.",
    "Yellow bedstraw plants grow significantly more when soil bacteria (treatment 2) are present compared to when there are no soil bacteria (treatment 1).",
    "Yellow bedstraw plants grown in soil without bacteria and AM fungi (treatment 1) grow significantly more than when only AM fungi is present in the soil (treatment 3)."
  ],
  correctAnswer: 0,
  hint: "Look at how the plant biomass changes between treatment 2 and treatment 4. Consider error bars and overlaps.",
  explanation: `<p><b>Step 1:</b> The question presents four treatments varying soil microbes and measures plant biomass. Focus on comparing bar heights and error bars in the graph.</p>
  <p><b>Step 2:</b> Treatment 4 (both AM fungi and soil bacteria) shows the tallest bar with biomass ~750–800 mg. Treatment 2 (soil bacteria only) shows a very short bar with biomass ~100 mg.</p>
  <p><b>Step 3:</b> Since the error bars for treatments 2 and 4 do not overlap, this indicates a statistically significant difference in growth between these two treatments.</p>
  <p><b>Step 4:</b> Biologically, this shows a synergistic effect — the presence of both AM fungi and soil bacteria together enhances plant growth more than either alone. AM fungi improve water and phosphorus uptake, while bacteria assist with nitrogen cycling.</p>
  <p><b>Step 5:</b> Other choices are incorrect: Choice B describes a trend but not a statistically significant one; Choice C is wrong because treatment 2 had low biomass; and Choice D is incorrect because error bars for treatments 1 and 3 overlap.</p>
  <p><b>Conclusion:</b> Treatment 4 resulted in significantly more growth than treatment 2, supporting the idea that the microbes work best in combination.</p>`
},
{
  question: `<p>A study recorded changes in the distribution of some commercial marine species off the East Coast of the United States over a period of several decades. The results of the study are summarized in Figure 1.<br><img src="https://i.ibb.co/RZz8sC1/Screen-Shot-2025-07-06-at-6-26-08-PM.png" width="500"><br>Some researchers link changes in the distribution of these species to warming of the oceans due to climate change. Which of the following pieces of data best supports this alternative hypothesis?</p>`,
  choices: [
    "Decreased acidity of ocean water in the more southern latitudes caused a migration of these species northward.",
    "These species evolved new adaptations over time, allowing them to survive in warmer ocean environments.",
    "The prey of these species require colder waters to survive, and owing to warming in the oceans, they are moving farther north, to higher latitudes, where the water is colder.",
    "Diseases devastated the prey of these species, forcing them to move northward as insufficient food was available in their original range."
  ],
  correctAnswer: 2,
  hint: "Consider how the distribution of prey might be influenced by temperature, and how that would affect predator movement.",
  explanation: `<p><b>Step 1:</b> The graph shows a northward shift (higher latitude) in the center of harvesting for three species: lobster, red hake, and summer flounder. This means these species are increasingly being found farther north over time.</p>
  <p><b>Step 2:</b> The question asks which explanation best supports the idea that ocean warming is driving this trend. Choice C suggests that the prey of these species prefer colder water and are moving north as oceans warm — a direct link to climate change and a logical cause for predator migration.</p>
  <p><b>Step 3:</b> Choice A mentions acidity, but the graph doesn’t reference pH data or acidity-related effects. It doesn’t support the climate warming hypothesis directly.</p>
  <p><b>Step 4:</b> Choice B talks about evolutionary adaptation, which implies staying put and adapting — not consistent with the observed shift in latitude.</p>
  <p><b>Step 5:</b> Choice D brings up disease, but again there’s no evidence from the data showing a pattern of disease or food shortages — just a consistent directional shift in range.</p>
  <p><b>Conclusion:</b> The best-supported answer is C. As ocean temperatures rise, prey species move north to maintain their optimal habitat, and their predators — including commercially harvested marine species — follow.</p>`
},
{
  question: `<p>Baker’s yeast, <i>Saccharomyces cerevisiae</i>, is the species of yeast that is commonly used in baking, brewing, and making wine. It is a single-celled organism; each cell is capable of undergoing asexual reproduction by mitosis and sexual reproduction by meiosis, forming spores that combine with other spores.<br><br>
To find out if energy and nutritional resource availability determines which form of reproduction is used, researchers grew twenty yeast colonies on an agar medium plate providing ideal nutrient environments. Each colony was composed of a population of yeast that originated from a single yeast cell that had reproduced asexually to form a population of millions of yeast clones. That plate was used to produce replicate plates of yeast colonies. Each replicate plate was a mirror image of the original cultures, so each colony could be subjected to each treatment group. The replicate plates contained different media as follows:
 <ul class="bullet-list">
        <li>Robust media: Contains all nutrients required by yeast in excess amounts</li>
        <li>Complete media: Contains all nutrients at a level promoting exponential growth at \\( r_{{max}} \\)</li>
        <li>Minimal media: Nutrients available at a low level, allowing growth, but stressing the yeast colonies</li>
        <li>Deficient media: Nutrient content less than what is needed to sustain growth, extreme stress on yeast colonies</li>
      </ul>
<p>Eight replicate plates were made, two plates of each media, and all plates were incubated at 30°C for 24 hours. Yeast from each colony were observed through a microscope and their means of reproduction determined. Table 1 summarizes the results.</p>
<img src="https://i.ibb.co/k6Ws6xG8/Screen-Shot-2025-07-06-at-6-26-58-PM.png" width="500"><br>
<p>Which of the following best explains the data in Table 1?</p>`,
  choices: [
    "All forty colonies are genetically identical. Differences in stress responses are due to experimental error.",
    "Asexual reproduction allows stressed colonies to divide rapidly and compete for limited resources with other colonies.",
    "Mild nutritional stress does not trigger a change in reproductive strategy among yeast cultures.",
    "Yeast respond to nutritional stress with sexual reproduction, producing new genetic combinations, or dormancy."
  ],
  correctAnswer: 3,
  hint: "Think about how organisms respond to environmental stress—do they favor a mode of reproduction that increases genetic diversity?",
  explanation: `<p>Step 1: Understand the role of reproduction type. Asexual reproduction is efficient but produces identical offspring. Sexual reproduction is more energy-intensive but produces genetic diversity, which is advantageous under stress.<br><br>
Step 2: Examine the data. Under ideal (Robust) conditions, all colonies reproduce asexually (38) or not at all (2); sexual reproduction is 0. Under adequate (Complete) conditions, only 2 colonies switched to sexual reproduction. Under mild stress (Minimal), 24 out of 40 colonies switched to sexual reproduction. Under extreme stress (Deficient), 28 colonies reproduced sexually, and 11 did not reproduce at all.<br><br>
Step 3: Interpret the trend. As environmental stress increases (less nutrition), the number of colonies reproducing sexually increases. This suggests yeast activate sexual reproduction as a survival strategy when conditions worsen.<br><br>
Step 4: Choose the correct answer. The best explanation is that yeast respond to stress with sexual reproduction, creating genetically varied offspring or entering dormancy—this is reflected in the increase in sexual reproduction and colonies showing no reproduction at all under high stress.<br><br>
Final Answer: D </p>`
},
{
  question: `<p>Zebra mussels, <i>Dreissena polymorpha</i>, were introduced into the Great Lakes on shipping vessels, first appearing in Lake St. Clair in the 1980s. Since that time, they have rapidly expanded in range, as shown in Figure 1.</p>
<img src="https://i.ibb.co/TDd839mc/Screen-Shot-2025-07-06-at-6-28-07-PM.png" width="500"><br>
<p>Which of the following best supports the alternate hypothesis that zebra mussels display characteristics of an invasive species?</p>`,
  choices: [
    "Lacking natural predators and able to outcompete native species of mussels and other freshwater species for food, zebra mussels have experienced exponential population growth and rapid expansion into new habitats.",
    "Since their arrival, zebra mussels have undergone rapid adaptive radiation, producing new species in many different habitats.",
    "Throughout their current range, zebra mussels coexist with native mussel species, whose populations have been unaffected by the arrival of zebra mussels.",
    "Zebra mussels can crossbreed with native mussels, producing hybrids that are better adapted in the range shown in Figure 1."
  ],
  correctAnswer: 0,
  hint: "Think about what makes an invasive species successful in a new environment, especially in the absence of predators.",
  explanation: `<p>Step 1: Recall the characteristics of invasive species. Invasive species often spread rapidly, outcompete native organisms for resources, and are not controlled by predators or natural factors in their new environment.<br><br>
Step 2: Interpret the map. The map shows that zebra mussels have spread far from their initial introduction point in Lake St. Clair to many parts of the U.S., suggesting successful colonization and expansion.<br><br>
Step 3: Evaluate the answer choices. Choice A explicitly describes two hallmark features of invasive species: lack of natural predators and ability to outcompete native species. It also connects these features to the observed expansion.<br><br>
Choices B, C, and D discuss mechanisms not supported by the figure or established invasive species theory. There is no mention of adaptive radiation (B), no evidence of neutral coexistence (C), and no support for hybridization (D).<br><br>
Final Answer: A </p>`
},
  {
    question: `<p>Researchers studying migratory bird populations in a fragmented forest ecosystem noticed that over a 15-year period, the average clutch size and hatching success decreased while adult survival increased. They also found a strong positive correlation between food availability and reproductive output, but a negative correlation between reproductive output and population density. Which of the following conclusions is most consistent with principles of population ecology?</p>`,
    choices: [
      "The population has reached carrying capacity, and density-dependent factors are limiting reproduction.",
      "The population is undergoing exponential growth due to reduced predation and increased adult survival.",
      "The birds have entered a bottleneck event, leading to decreased genetic diversity and clutch size.",
      "The observed changes are likely the result of density-independent factors such as climate fluctuations."
    ],
    correctAnswer: 0,
    hint: "Think about how population density influences birth and death rates as a population nears carrying capacity.",
    explanation: `As population density increases and approaches carrying capacity (K), density-dependent factors such as limited food, nesting space, and competition reduce reproductive output, even if adult survival remains high. This aligns with logistic growth models in population ecology. The strong negative correlation between reproductive output and density indicates resource limitation, which is a hallmark of density-dependent regulation.`
  },
  {
    question: `<p>In a long-term ecological study of a grassland ecosystem, ecologists added nitrogen fertilizer to plots and recorded changes in plant biomass and species richness over time. After five years, plots with added nitrogen had 50% more biomass but 40% fewer plant species. Based on ecological principles, which of the following best explains this result?</p>`,
    choices: [
      "Increased nitrogen levels reduce the availability of light, suppressing photosynthesis in most plants.",
      "Nitrogen addition enhances productivity but favors fast-growing species, leading to competitive exclusion of slower-growing ones.",
      "Excess nitrogen leads to an increase in herbivory, which selectively removes more diverse plant species.",
      "Higher biomass reduces soil pH, causing toxic conditions for many species and resulting in biodiversity loss."
    ],
    correctAnswer: 1,
    hint: "How do nutrient-enriched environments affect competition among plant species?",
    explanation: `The addition of nitrogen increases primary productivity but creates a competitive imbalance. Fast-growing species, often those already dominant, outcompete slower-growing or nitrogen-sensitive species. This leads to reduced species richness due to competitive exclusion, even though total biomass increases. This is a well-documented outcome in nutrient addition experiments and reflects shifts in community composition.`
  },
  {
    question: `<p>To evaluate the effect of an invasive predator on native amphibian populations, scientists introduced a species of predatory fish into a series of isolated freshwater ponds containing frogs and salamanders. Over the next three years, frog populations declined by 80%, salamander populations remained stable, and aquatic insect biomass increased. Which of the following best explains these results?</p>`,
    choices: [
      "Frogs were more vulnerable to the invasive predator due to differences in behavior or morphology.",
      "The invasive fish released salamanders from predation pressure by targeting aquatic insects instead.",
      "The predator increased biodiversity by selectively reducing frog populations and allowing insect growth.",
      "Salamanders competitively excluded frogs after the introduction of the fish."
    ],
    correctAnswer: 0,
    hint: "Why might one species decline while another remains stable in response to a common predator?",
    explanation: `The selective decline of frogs suggests species-specific vulnerability to the invasive fish. Frogs may have more aquatic life stages, more conspicuous movement, or less effective anti-predator defenses than salamanders. The stable salamander population and rise in aquatic insect biomass further support a predator-driven trophic shift rather than direct competition or predation release effects.`
  },
  {
    question: `<p>Two populations of herbivorous insects live on neighboring mountain slopes that differ in vegetation and altitude. Population A experiences fluctuating temperatures and varied plant species, while Population B resides in a stable, homogeneous habitat. After a fire destroys part of Population A’s habitat, it recovers rapidly while Population B’s population remains low for several years after a similar disturbance. Which of the following best explains this difference in recovery rates?</p>`,
    choices: [
      "Population B’s individuals have lower genetic diversity due to long-term environmental stability.",
      "Population A's insects evolved greater reproductive rates to compensate for harsher conditions.",
      "The fire acted as a density-independent factor for Population A but a density-dependent one for Population B.",
      "Population A has greater phenotypic plasticity due to its exposure to environmental variability."
    ],
    correctAnswer: 3,
    hint: "How might environmental variability influence a population’s ability to respond to disturbances?",
    explanation: `Populations that experience greater environmental variability often develop broader tolerance ranges and phenotypic plasticity. This allows them to recover from disturbances more effectively. In contrast, populations in stable environments may be more specialized and less resilient. Population A’s rapid recovery suggests adaptation to change, while Population B’s delayed rebound indicates a lack of plasticity.`
  },
  {
    question: `<p>In a coastal ecosystem, researchers tracked energy flow through a four-tier food chain: phytoplankton → zooplankton → small fish → large fish. The net primary productivity (NPP) of phytoplankton was measured at 800 kcal/m²/year. Only 10% of energy transferred between trophic levels was incorporated into biomass. What is the estimated energy available to large fish in this ecosystem?</p>`,
    choices: [
      "800 kcal/m²/year",
      "80 kcal/m²/year",
      "8 kcal/m²/year",
      "0.8 kcal/m²/year"
    ],
    correctAnswer: 2,
    hint: "Apply the 10% rule of energy transfer across three trophic steps.",
    explanation: `Energy transfer efficiency between trophic levels is typically around 10%. Starting with 800 kcal/m²/year at the producer level:  
    → Zooplankton: 10% of 800 = 80  
    → Small fish: 10% of 80 = 8  
    → Large fish: 10% of 8 = 0.8  
    However, the large fish are the third consumer level (three transfers), so they receive 0.1 × 0.1 × 0.1 × 800 = 0.8 kcal/m²/year. The correct answer is therefore 0.8 kcal/m²/year.`
  },
 {
    question: `<p>In a coastal ecosystem, a population of mussels experiences increased predation by sea stars due to warming ocean temperatures. Over time, researchers notice that the mussel population density decreases, and the diversity of algae species attached to the rocky shore increases. Which of the following best explains the observed change in algae diversity in the context of community dynamics?</p>`,
    choices: [
      "The sea stars are directly competing with the algae for space, reducing mussel interference.",
      "The decreased mussel population reduces grazing pressure, allowing more algae species to thrive.",
      "Algae species are using chemical signaling to repel mussels, increasing diversity.",
      "The presence of sea stars stimulates algae reproduction through direct trophic interactions."
    ],
    correctAnswer: 1,
    hint: "Think about how the decline of one species may indirectly affect other species in a community.",
    explanation: `<p>Step 1: Mussels often dominate intertidal zones and can outcompete algae by occupying space.<br>
Step 2: Sea stars are predators of mussels, and warming ocean temperatures have intensified their feeding activity.<br>
Step 3: As sea stars reduce mussel numbers, the physical space and resources become available for algae species.<br>
Step 4: This is an example of a trophic cascade, where a change in one trophic level influences others indirectly.<br>
Conclusion: The correct answer is B because the decline in mussel density reduces competition for space, allowing more algae species to colonize and increase overall diversity.<p>`
  },
  {
    question: `<p>A researcher investigates the productivity of a freshwater lake by measuring gross primary productivity (GPP) and cellular respiration (R) of autotrophs over the course of a week. The lake's net primary productivity (NPP) is calculated as \\( GPP - R \\). If the GPP is measured at 1800 kJ/m²/day and the respiration rate is 900 kJ/m²/day, which of the following best represents the lake’s NPP and what it implies about energy flow?</p>`,
    choices: [
      "NPP = 2700 kJ/m²/day; energy input exceeds biological demand.",
      "NPP = 900 kJ/m²/day; autotrophs capture more energy than they use.",
      "NPP = 1800 kJ/m²/day; all energy captured is stored.",
      "NPP = 0; the ecosystem is in energetic equilibrium."
    ],
    correctAnswer: 1,
    hint: "Remember the equation for net primary productivity.",
    explanation: `<p>Step 1: The formula for net primary productivity (NPP) is NPP = GPP - R.<br>
Step 2: Substituting in the given values: NPP = 1800 - 900 = 900 kJ/m²/day.<br>
Step 3: This value represents the energy available to consumers in the ecosystem.<br>
Step 4: Since some energy is stored after accounting for respiration, it means the system is producing excess energy.<br>
Conclusion: The correct answer is B because the net productivity (900) reflects positive energy flow from producers to higher trophic levels.</p>`
  },
  {
    question: `<p>A grassland ecosystem experiences a prolonged drought, reducing plant biomass and herbivore populations. Subsequently, populations of carnivores that rely on these herbivores also decline. Which ecological principle does this scenario best exemplify?</p>`,
    choices: [
      "Bottom-up control of ecosystem structure",
      "Top-down regulation of plant productivity",
      "Competitive exclusion among primary producers",
      "Carrying capacity exceeding environmental limits"
    ],
    correctAnswer: 0,
    hint: "Is the structure of the ecosystem being influenced by the availability of lower trophic levels?",
    explanation: `<p>Step 1: The drought impacts primary producers (plants), which are at the base of the food web.<br>
Step 2: With less plant biomass, herbivore populations decline due to lack of food.<br>
Step 3: Carnivore populations that rely on herbivores also decrease, showing a cascade effect.<br>
Step 4: This sequence demonstrates bottom-up control—where ecosystem structure is determined by resource availability at the lowest trophic levels.<br>
Conclusion: The correct answer is A, illustrating how a change in primary production affects higher trophic levels.</p>`
  },
  {
    question: `<p>A group of scientists studies two populations of the same rodent species living in adjacent grassland and forest ecosystems. They observe that the grassland population exhibits more aggressive territorial behavior and higher reproductive rates, while the forest population shows slower growth and more parental care. What ecological factor most likely contributes to this difference in behavior and reproductive strategy?</p>`,
    choices: [
      "Increased exposure to light in the grassland enhances metabolic rates.",
      "Differences in r- and K-selection strategies due to population density and resource availability.",
      "Predator avoidance drives parental care behavior in all environments.",
      "Genetic drift has randomly altered the reproductive behaviors in one population."
    ],
    correctAnswer: 1,
    hint: "Consider how r-strategists and K-strategists differ in population ecology.",
    explanation: `<p>Step 1: Grassland rodents reproduce more frequently and show less parental care—traits typical of r-strategists.<br>
Step 2: Forest rodents reproduce slowly and invest more in offspring—traits of K-strategists.<br>
Step 3: R-strategists thrive in environments with less competition and more variable conditions (e.g., grasslands).<br>
Step 4: K-strategists evolve under more stable conditions with high competition (e.g., forests).<br>
Conclusion: The correct answer is B, as differences in resource availability and density influence selection pressures, affecting life history traits.</p>`
  },
  {
    question: `<p>Over the last several decades, a temperate forest ecosystem has experienced increased nitrogen deposition due to industrial pollution. Researchers note a marked increase in fast-growing tree species and a decrease in slow-growing, nitrogen-fixing shrubs. Which of the following best explains this observed shift in plant community structure?</p>`,
    choices: [
      "Fast-growing species emit chemical signals that inhibit nitrogen fixation in shrubs.",
      "Nitrogen deposition reduces the reliance on nitrogen-fixing plants, giving a competitive edge to fast-growers.",
      "Slow-growing shrubs produce less oxygen and cannot compete for sunlight.",
      "Fast-growing trees absorb pollutants, detoxifying the environment for all species."
    ],
    correctAnswer: 1,
    hint: "Think about how nitrogen availability affects plant competition and symbiosis.",
    explanation: `<p>Step 1: Nitrogen-fixing shrubs are typically adapted to low-nitrogen environments and allocate energy toward symbiotic nitrogen fixation.<br>
Step 2: Increased nitrogen from pollution reduces the ecological advantage of these shrubs.<br>
Step 3: Fast-growing trees that do not invest in nitrogen fixation can now outcompete the shrubs for space and light.<br>
Step 4: This results in a shift in dominance from nitrogen-fixing species to non-fixing species.<br>
Conclusion: The correct answer is B because the change in nutrient availability alters competitive dynamics in favor of fast-growing species.</p>`
  },
  {
    question: `<p>In a savanna ecosystem, elephants act as ecosystem engineers by uprooting small trees and trampling saplings. Over several decades, ecologists observe that in areas with high elephant activity, grassland biodiversity increases, while in areas where elephants are excluded, woody shrubs dominate and grass species decline. Which of the following best explains the ecological role of elephants in this system?</p>`,
    choices: [
      "Elephants are apex predators that prevent tree overpopulation through herbivory.",
      "Elephants increase biomass by stimulating tree growth through nutrient cycling.",
      "Elephants are keystone species that maintain grassland structure by suppressing tree growth.",
      "Elephants decrease biodiversity by reducing plant cover through trampling."
    ],
    correctAnswer: 2,
    hint: "Think about how large herbivores influence community composition and habitat structure.",
    explanation: `<p>Step 1: Elephants remove trees and saplings, which prevents the ecosystem from transitioning into woodland.<br>
Step 2: This maintains open grasslands, which support diverse herbaceous plants and grazers.<br>
Step 3: A keystone species is one whose influence on community structure is disproportionately large relative to its abundance.<br>
Step 4: Elephants perform a regulating function, and their removal leads to ecological shifts (more shrubs, fewer grasses).<br>
Conclusion: The correct answer is C because elephants maintain ecosystem structure, which increases grassland biodiversity.</p>`
  },
  {
    question: `<p>In an experiment, researchers exposed coral reef ecosystems to increasing water temperatures to simulate global warming. They measured rates of coral bleaching, fish species richness, and algal overgrowth. Over time, coral bleaching increased significantly, fish diversity declined, and algae colonized empty coral skeletons. Which of the following conclusions is most consistent with the data?</p>`,
    choices: [
      "Bleaching triggers increased fish reproduction, reducing algal colonization.",
      "Algae protect coral from thermal stress, increasing biodiversity.",
      "Thermal stress reduces mutualistic symbiosis in corals, destabilizing the community.",
      "Warmer temperatures increase coral photosynthesis, promoting reef expansion."
    ],
    correctAnswer: 2,
    hint: "How does temperature affect coral symbiosis and the rest of the ecosystem?",
    explanation: `<p>Step 1: Coral bleaching occurs when thermal stress causes corals to expel their symbiotic zooxanthellae.<br>
Step 2: Without zooxanthellae, corals cannot photosynthesize efficiently and may die.<br>
Step 3: Dead coral provides space for fast-growing algae to colonize, outcompeting reef organisms.<br>
Step 4: This disrupts the habitat that fish rely on, reducing biodiversity.<br>
Conclusion: The correct answer is C because thermal stress breaks mutualistic interactions, collapsing the reef ecosystem.</p>`
  },
  {
    question: `<p>Researchers monitor a population of deer in a fenced reserve over ten years. Initially, the population grows rapidly, then plateaus around 320 individuals. This stabilization occurs despite constant birth and death rates. Which of the following most likely explains the observed trend in population size?</p>`,
    choices: [
      "The deer population has reached the environmental carrying capacity.",
      "Deer evolved traits that stop reproduction when crowded.",
      "Random mutations caused deer fertility to decline.",
      "The deer population is undergoing exponential growth without limit."
    ],
    correctAnswer: 0,
    hint: "What causes population growth to level off in logistic models?",
    explanation: `<p>Step 1: Exponential growth occurs when there are abundant resources and minimal constraints.<br>
Step 2: As population density increases, resources like food and space become limited.<br>
Step 3: Carrying capacity (K) is the maximum population size an environment can sustain over time.<br>
Step 4: Once carrying capacity is reached, population growth levels off due to density-dependent factors.<br>
Conclusion: The correct answer is A because the deer population has stabilized at the carrying capacity of the reserve.</p>`
  },
  {
    question: `<p>Aquatic ecologists study a lake into which nitrogen-rich fertilizer runoff enters from nearby farms. Over the next year, they observe algal blooms, decreased oxygen levels, and fish die-offs. Which process best explains the sequence of events?</p>`,
    choices: [
      "Bioaccumulation of fertilizer in fish tissues caused poisoning.",
      "Eutrophication from nutrient input caused oxygen depletion by decomposers.",
      "Fish could not digest fertilizer-bound nitrogen, leading to starvation.",
      "Trophic efficiency increased, depleting oxygen at higher trophic levels."
    ],
    correctAnswer: 1,
    hint: "What happens when nutrients like nitrogen overload aquatic systems?",
    explanation: `<p>Step 1: Fertilizer runoff increases nitrogen and phosphorus in the water, promoting algal blooms.<br>
Step 2: When algae die, decomposers break them down, consuming oxygen in the process.<br>
Step 3: The resulting hypoxic (low oxygen) conditions cause fish and other aerobic organisms to die.<br>
Step 4: This sequence is known as eutrophication—a major ecological impact of nutrient pollution.<br>
Conclusion: The correct answer is B because eutrophication explains the connection between nutrient input and oxygen depletion.</p>`
  },
  {
    question: `<p>Scientists study bee communication by recording the waggle dance used to convey distance and direction to flower patches. When patches are nearby, the dance is short and straight. For distant or resource-rich patches, the dance is longer and more angled. How does this behavior best contribute to colony success?</p>`,
    choices: [
      "It helps individual bees avoid predators when foraging.",
      "It improves mating success between different hives.",
      "It coordinates foraging efforts, increasing food acquisition efficiency.",
      "It enables bees to defend their territory from rival hives."
    ],
    correctAnswer: 2,
    hint: "What benefit does intraspecific communication provide in foraging animals?",
    explanation: `<p>Step 1: Bee waggle dances convey location-specific information about food sources.<br>
Step 2: This allows for efficient recruitment of foragers to the best flower patches.<br>
Step 3: Efficient foraging increases the colony’s energy intake and reproductive output.<br>
Step 4: Behavioral communication enhances coordination and overall fitness of the hive.<br>
Conclusion: The correct answer is C because the dance improves food-gathering efficiency and colony survival.</p>`
  },
  {
    question: `<p>Researchers studying invasive zebra mussels in a freshwater river system noted that within five years of colonization, populations of native filter-feeding clams declined by over 90%. At the same time, water clarity increased, and plankton biomass decreased. Which of the following best explains these observed ecological impacts?</p>`,
    choices: [
      "Zebra mussels reduce nitrogen levels in the water, preventing plankton growth.",
      "Zebra mussels are more efficient at filtering water, reducing food availability for native clams.",
      "Native clams were parasitized by mussels and could not reproduce.",
      "Zebra mussels produce toxins that eliminate both clams and plankton."
    ],
    correctAnswer: 1,
    hint: "Consider how invasive filter feeders might compete with native species and impact food webs.",
    explanation: `<p>Step 1: Zebra mussels are highly efficient filter feeders, able to remove large amounts of plankton from the water.<br>
Step 2: This reduces available food for native clams, leading to competitive exclusion and population decline.<br>
Step 3: The reduction in plankton biomass leads to increased water clarity due to fewer suspended particles.<br>
Step 4: Invasive species often disrupt ecosystems by outcompeting natives and altering energy flow.<br>
Conclusion: The correct answer is B because zebra mussels’ high filtration efficiency limits food availability for native clams and disrupts the aquatic food web.</p>`
  },
  {
    question: `<p>Ecologists track the spread of an invasive plant species introduced into a temperate forest. Over time, it forms dense stands that shade out native groundcover plants and alter soil nutrient cycling. Which of the following outcomes is most likely if the invasive plant continues to spread unchecked?</p>`,
    choices: [
      "Increased soil biodiversity due to improved plant-microbe interactions.",
      "Stabilization of native plant populations due to niche differentiation.",
      "Loss of native biodiversity and long-term disruption of community dynamics.",
      "Adaptation of native species through hybridization with the invasive plant."
    ],
    correctAnswer: 2,
    hint: "What is a common long-term impact of invasive plant dominance in ecosystems?",
    explanation: `<p>Step 1: Invasive plants often grow aggressively and displace native vegetation by monopolizing light, water, or nutrients.<br>
Step 2: The dense cover created by the invader limits germination and growth of other plant species.<br>
Step 3: This alters community structure and can reduce biodiversity over time.<br>
Step 4: Changes in soil chemistry and nutrient cycling can also affect microbial and animal communities.<br>
Conclusion: The correct answer is C because invasive plant dominance can disrupt multiple ecosystem functions and decrease native species richness.</p>`
  },
  {
    question: `<p>In a tundra ecosystem, a shift in seasonal temperature has led to earlier melting of snowpacks. As a result, migratory birds that rely on specific insect populations for feeding their young are arriving after insect populations have peaked. What ecological principle is most directly illustrated by this scenario?</p>`,
    choices: [
      "Resource partitioning among migratory bird species",
      "Phenological mismatch due to climate change",
      "Adaptive radiation among cold-adapted insect species",
      "Increased trophic efficiency in colder ecosystems"
    ],
    correctAnswer: 1,
    hint: "How does climate change affect the timing of biological events between species?",
    explanation: `<p>Step 1: Phenology is the study of the timing of seasonal events like migration, flowering, and hatching.<br>
Step 2: Climate change can alter environmental cues (like snowmelt or temperature), leading to shifts in timing.<br>
Step 3: If different species respond differently to those cues, mismatches can occur between predator and prey or pollinators and plants.<br>
Step 4: In this case, the birds’ arrival is no longer synchronized with peak insect availability.<br>
Conclusion: The correct answer is B because this represents a phenological mismatch, disrupting energy transfer and reproductive success.</p>`
  },
  {
    question: `<p>Two lakes are located in a national park. Lake A is oligotrophic, with low nutrient levels, high oxygen content, and low primary productivity. Lake B is eutrophic, with high nutrient content, frequent algal blooms, and low dissolved oxygen. Which of the following best explains why biodiversity is typically higher in oligotrophic lakes?</p>`,
    choices: [
      "Eutrophic lakes favor evolution of new species through increased competition.",
      "Oligotrophic lakes have clearer water, allowing more photosynthesis at deeper levels.",
      "High nutrient levels in eutrophic lakes support more niches and greater diversity.",
      "Low oxygen levels in eutrophic lakes limit aerobic organisms and reduce biodiversity."
    ],
    correctAnswer: 3,
    hint: "What role does oxygen play in supporting diverse aquatic life?",
    explanation: `<p>Step 1: Oligotrophic lakes have low nutrient input but high oxygen and good water clarity, supporting a variety of aerobic species.<br>
Step 2: Eutrophic lakes often suffer from hypoxia (low oxygen), especially during decomposition of algal blooms.<br>
Step 3: Low oxygen levels reduce habitat quality for fish, invertebrates, and other aerobic organisms.<br>
Step 4: Biodiversity declines as only tolerant species survive, reducing community complexity.<br>
Conclusion: The correct answer is D because low oxygen in eutrophic lakes limits survival of many aerobic organisms, decreasing overall biodiversity.</p>`
  },
  {
    question: `<p>Scientists evaluate the effect of environmental noise pollution on bird song communication. In noisy urban areas, birds adjust their song pitch and volume compared to the same species in quiet forest habitats. Which of the following best explains how this behavioral plasticity benefits the population?</p>`,
    choices: [
      "It increases territorial aggression, discouraging predators.",
      "It allows individuals to signal reproductive readiness despite environmental change.",
      "It enables birds to suppress competitors with louder calls.",
      "It results in speciation between urban and forest populations."
    ],
    correctAnswer: 1,
    hint: "Why would animals modify communication behaviors in noisy environments?",
    explanation: `Step 1: Behavioral plasticity refers to an organism's ability to change behavior in response to environmental conditions.<br>
Step 2: In urban environments, ambient noise can interfere with acoustic signals used for mating and territory defense.<br>
Step 3: By adjusting pitch and volume, birds ensure their signals are still received by mates and rivals.<br>
Step 4: This flexibility maintains reproductive success and social cohesion despite environmental disruptions.<br>
Conclusion: The correct answer is B because the birds adjust their calls to maintain effective communication, supporting fitness in changing habitats.`
  },
  {
    question: `<p>Ecologists studying a population of wolves in a northern boreal forest note that when moose populations decline, wolf numbers follow a similar pattern. However, when moose populations rebound, wolf numbers increase more slowly. Which of the following best explains the lag in wolf population recovery relative to moose availability?</p>`,
    choices: [
      "Wolves switch to plant-based diets, slowing their population growth.",
      "Wolves migrate out of the area permanently after prey loss.",
      "Wolves reproduce slowly and require multiple years to rebuild population numbers.",
      "Wolves evolve rapidly in response to changes in prey population size."
    ],
    correctAnswer: 2,
    hint: "Consider population growth limitations for K-strategists like wolves.",
    explanation: `<p>Step 1: Wolves are K-selected species, characterized by low reproductive rates, long parental care, and fewer offspring.<br>
Step 2: When moose numbers fall, wolf populations decrease due to food scarcity.<br>
Step 3: Even when moose rebound, wolves cannot rapidly increase their population because of slow reproductive cycles and limited litter sizes.<br>
Step 4: This results in a time lag between resource recovery and predator population rebound.
Conclusion: The correct answer is C because wolves, as K-strategists, are limited in how fast they can repopulate even when food is abundant.</p>`
  },
  {
    question: `<p>Researchers investigate the ecological effects of removing invasive cane toads from an Australian wetland ecosystem. In the years following their removal, native frog populations increase, insect prey abundance stabilizes, and water quality improves. Which of the following best describes why removing the invasive species had such widespread positive effects?</p>`,
    choices: [
      "Cane toads are decomposers that outcompete native species for nutrients.",
      "Cane toads disrupted food webs through competition and toxicity, which affected multiple trophic levels.",
      "Cane toads caused eutrophication by excreting nitrogen compounds into the water.",
      "Cane toads were pollinators that displaced native flowering plants, reducing plant diversity."
    ],
    correctAnswer: 1,
    hint: "Think about the mechanisms by which invasive species can affect native food webs.",
    explanation: `<p>Step 1: Cane toads are highly toxic and can poison predators that attempt to consume them, reducing native predator populations.<br>
Step 2: They also compete with native frogs for food and breeding sites.<br>
Step 3: By removing cane toads, native frogs regain access to resources and predation pressures return to normal, balancing the ecosystem.<br>
Step 4: This illustrates how an invasive species can disrupt multiple trophic levels and ecological processes.
Conclusion: The correct answer is B because cane toads disrupted the food web through competition and toxicity, and their removal restored balance.</p>`
  },
  {
    question: `<p>Over time, a formerly abandoned agricultural field undergoes natural ecological succession. Initially dominated by grasses and weedy species, the area transitions to shrubs and eventually a hardwood forest. Animal species also shift, from small rodents and ground birds to deer and canopy-nesting birds. What does this pattern of change illustrate?</p>`,
    choices: [
      "Primary succession, due to lack of existing soil and life",
      "Directional succession driven by abiotic disturbance and climax community development",
      "Genetic drift within plant populations shaping ecosystem structure",
      "Negative feedback preventing long-term community stability"
    ],
    correctAnswer: 1,
    hint: "This is a typical example of natural recovery. Is it primary or secondary succession?",
    explanation: `<p>Step 1: The field was previously used for agriculture, meaning soil and seed banks still exist — this rules out primary succession.<br>
Step 2: The gradual transition from pioneer species to shrubs and trees reflects a predictable pattern of species replacement.<br>
Step 3: This pattern is known as directional (or secondary) succession, where one community type transitions toward another over time.<br>
Step 4: The concept of a climax community reflects a relatively stable endpoint in ecological succession, assuming no major disturbances.<br>
Conclusion: The correct answer is B because the pattern describes directional, secondary succession leading toward a mature community.</p>`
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