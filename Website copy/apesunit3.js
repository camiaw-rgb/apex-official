const questions = [
{
  question: `<p>The demographic transition model hypothesizes that as countries become industrialized, they have predictable patterns of population change. The demographic transition model is shown below.<br><br><img src="https://i.ibb.co/V0vNf7S3/Screen-Shot-2025-07-11-at-10-23-08-PM.png" width="500"><br><br>
  Which of the following is most likely to explain why a country’s death rate declines during Stage 2?</p>`,
  choices: [
    "The country experiences a period of economic depression.",
    "The country improves its public education system.",
    "The country falls into military conflict and war within its borders.",
    "The country improves food and nutrition access."
  ],
  correctAnswer: 3,
  hint: "Focus on which factor most directly affects death rates—especially infant and child mortality.",
  explanation: `Step 1: Understand the demographic transition model. Stage 2 is the transitional phase when death rates begin to decline rapidly while birth rates remain high, causing a population boom.<br><br>
  
  Step 2: Consider what causes death rates to drop. Major factors include improvements in food supply, sanitation, clean water, and basic healthcare—especially access to vaccinations and nutrition.<br><br>
  
  Step 3: Evaluate the answer choices:
  - A) Economic depression is generally associated with increased hardship, hunger, and mortality. This would likely increase, not decrease, the death rate.
  - B) While public education is important, it typically expands in later stages of development. In Stage 2, a country may still lack widespread access to education.
  - C) Military conflict and war almost always increase death rates, not reduce them.
  - D) Improving food and nutrition access directly addresses causes of high mortality, especially infant and child deaths, which leads to a sharp drop in death rate.<br><br>

  Step 4: Confirm the most appropriate answer. Improved nutrition leads to better immune function, reduced disease, and overall higher survival rates.<br><br>

  Correct Answer: D. The country improves food and nutrition access.<br><br>
  Death rates typically decrease as individuals have more medical, nutrition, and food access.`
},
{
  question: `<p>A group of scientists collected data about the size of a deer population over 40 years. The data is shown in the following graph.<br><br><img src="https://i.ibb.co/VYr9T6Pf/Screen-Shot-2025-07-11-at-10-14-37-PM.png" width="500"><br><br>
  During which years can the deer population best be described as being at the carrying capacity of its environment?</p>`,
  choices: [
    "1972–1978",
    "1986–1992",
    "1998–2010",
"1992-1998"
  ],
  correctAnswer: 2,
  hint: "Carrying capacity is when the population stays relatively constant over time after growth.",
  explanation: `Step 1: Understand what carrying capacity means. It’s the maximum number of individuals that an environment can sustain over time without environmental degradation.<br><br>

  Step 2: Examine the graph. From 1972–1978, the population was steadily rising. This indicates it had not yet reached its limit, so that period cannot represent carrying capacity.<br><br>

  Step 3: From 1986–1992, the deer population peaked and then dropped significantly, suggesting it overshot the carrying capacity and couldn’t be sustained.<br><br>

  Step 4: From 1998–2010, the population remained stable around 1200 deer. This stability after the earlier fluctuation indicates that the environment had reached its carrying capacity and was able to support the population at that size over time.<br><br>

  Correct Answer: 1998–2010<br>
  A population can be described as being at carrying capacity when it remains at the maximum size that can be supported by its environment. From 1998 to 2010, the deer population stabilized and remained relatively constant, suggesting that the population was at the maximum size that could be supported by its environment.`
},
{
  question: `<p>A group of researchers tracked the size of a mockingbird population over time. Their results are shown in the graph below.<br><br><img src="https://i.ibb.co/B5m7H9z3/Screen-Shot-2025-07-11-at-10-22-46-PM.png" width="300"><br><br>
  Which part of the graph represents the point where fecundity sharply increases, and mortality is low?</p>`,
  choices: [
    "I",
    "II",
    "III",
    "IV"
  ],
  correctAnswer: 1,
  hint: "Look for the part of the graph where the population is growing most rapidly.",
  explanation: `Step 1: Define the key terms. Fecundity means high reproductive output or fertility. Low mortality means that fewer individuals are dying, allowing population size to grow.<br><br>

  Step 2: Examine Part I. It shows a slow increase, suggesting moderate growth and not the peak of fecundity.<br><br>

  Step 3: Examine Part II. This is where the graph steeply increases, showing exponential population growth. That implies that birth rates are very high (high fecundity), and death rates are low.<br><br>

  Step 4: Examine Parts III and IV. III is the leveling-off phase where growth slows due to limited resources. IV shows decline, possibly due to overshoot and resource depletion.<br><br>

  Correct Answer: II<br>
  Fecundity refers to high fertility. Part II of the graph represents a phase of exponential growth during which the population is not limited by resource availability, so fecundity sharply increases, and mortality is low.`
},
 {
    question: `<p>In a protected savanna ecosystem, researchers observe that giraffe populations remain fairly stable over time. In contrast, termite populations experience sharp seasonal fluctuations, doubling in size during the wet season and crashing during the dry season. Based on survivorship and reproductive strategies, which of the following best characterizes the difference between these populations?</p>`,
    choices: [
      "Giraffes exhibit Type II survivorship and are generalists, while termites exhibit Type III survivorship and are specialists.",
      "Giraffes exhibit Type I survivorship and are K-selected, while termites exhibit Type III survivorship and are r-selected.",
      "Termites are K-selected generalists with a Type II curve, while giraffes are r-selected with Type III survivorship.",
      "Termites and giraffes are both generalists, but termites are K-selected while giraffes are r-selected."
    ],
    correctAnswer: 1,
    hint: "Think about how lifespan and offspring number differ between large mammals and insects.",
    explanation: `Step 1: Giraffes live long lives, reproduce slowly, and care for few offspring — characteristics of K-selected species with Type I survivorship.
Step 2: Termites reproduce rapidly with many offspring and little parental care — traits of r-selected species with Type III survivorship.
Step 3: The seasonal population crashes of termites are typical for r-strategists.
Correct answer: Giraffes exhibit Type I survivorship and are K-selected, while termites exhibit Type III survivorship and are r-selected.`
  },

  {
    question: `<p>A developing country has a crude birth rate (CBR) of 36 per 1,000 and a crude death rate (CDR) of 14 per 1,000. Assuming no net migration, what is the approximate annual population growth rate of the country?</p>`,
    choices: [
      "0.22%",
      "1.4%",
      "2.2%",
      "3.6%"
    ],
    correctAnswer: 2,
    hint: "Use the formula: (CBR - CDR) ÷ 10 = population growth rate.",
    explanation: `Step 1: Subtract CDR from CBR: 36 - 14 = 22.
Step 2: Divide by 10 to convert to a percentage: 22 ÷ 10 = 2.2%.
So, the annual population growth rate is 2.2%.`
  },

  {
    question: `<p>Which of the following best explains why r-selected species can recover more quickly from population bottlenecks than K-selected species?</p>`,
    choices: [
      "R-selected species have long gestation periods and invest heavily in each offspring.",
      "K-selected species have fewer reproductive events, leading to faster genetic adaptation.",
      "R-selected species reproduce in large numbers and reach maturity quickly, increasing the rate of population recovery.",
      "K-selected species generally occupy broader niches, giving them better access to resources after disturbances."
    ],
    correctAnswer: 2,
    hint: "Focus on how life history traits affect rebound after a decline.",
    explanation: `Step 1: R-selected species have high fecundity and short reproductive cycles.
Step 2: This means they can repopulate quickly after a crash.
Step 3: K-selected species produce fewer offspring and mature slowly, making recovery slower.
Correct answer: R-selected species reproduce in large numbers and reach maturity quickly, increasing the rate of population recovery.`
  },

  {
    question: `<p>A biologist compares two populations of fish: one that lays thousands of eggs with little survival and another that lays fewer eggs but provides parental care. Which of the following is most likely true of the second population in terms of survivorship curve and reproductive strategy?</p>`,
    choices: [
      "Type II survivorship and r-selected strategy",
      "Type III survivorship and K-selected strategy",
      "Type I survivorship and r-selected strategy",
      "Type I survivorship and K-selected strategy"
    ],
    correctAnswer: 3,
    hint: "Which curve matches low juvenile mortality and high parental investment?",
    explanation: `Step 1: Parental care improves survival of offspring, especially early in life.
Step 2: This aligns with Type I survivorship (low early mortality).
Step 3: Few offspring and care indicate a K-selected strategy.
Correct answer: Type I survivorship and K-selected strategy.`
  },

  {
    question: `<p>A country experiences a significant decrease in total fertility rate (TFR) over a 30-year period, but its population continues to grow for several decades. Which of the following best explains this phenomenon?</p>`,
    choices: [
      "A decrease in immigration offset the drop in TFR.",
      "Population momentum due to a large reproductive-age population.",
      "Higher infant mortality rates increased replacement births.",
      "Increased life expectancy reduced population turnover."
    ],
    correctAnswer: 1,
    hint: "Think about how age structure can drive growth even with lower birth rates.",
    explanation: `Step 1: TFR is declining, but the population still grows.
Step 2: If many people are still of childbearing age, births can remain high — this is population momentum.
Step 3: Immigration and life expectancy can affect size but not momentum directly.
Correct answer: Population momentum due to a large reproductive-age population.`
  },

  {
    question: `<p>Which of the following most accurately describes the difference in survivorship curves between generalist species like raccoons and specialist species like koalas?</p>`,
    choices: [
      "Generalist species tend to follow a Type I curve due to consistent environments, while specialists follow Type III curves due to variability.",
      "Generalist species follow a Type II curve and have constant mortality, while specialist species tend to follow Type I or III depending on niche stability.",
      "Generalist species follow Type III curves because they produce more offspring, while specialists follow Type II due to competition.",
      "Generalist species follow Type II curves due to consistent predation, while specialist species follow Type III curves due to high early mortality."
    ],
    correctAnswer: 1,
    hint: "Think about how niche breadth relates to survivorship patterns.",
    explanation: `Step 1: Generalists like raccoons experience steady mortality — a Type II pattern.
Step 2: Specialists like koalas are vulnerable to early-life mortality or environmental change — often Type I or III depending on conditions.
Step 3: The survivorship curve depends on species' niche sensitivity and reproductive strategy.
Correct answer: Generalist species follow a Type II curve and have constant mortality, while specialist species tend to follow Type I or III depending on niche stability.`
  },

  {
    question: `<p>A researcher analyzing a country's demographic transition finds that birth and death rates are both low, and the country has a slightly declining population. Which stage of the demographic transition model is this country most likely in?</p>`,
    choices: [
      "Stage 1: Pre-industrial",
      "Stage 2: Transitional",
      "Stage 3: Industrial",
      "Stage 4: Post-industrial"
    ],
    correctAnswer: 3,
    hint: "Population decline occurs only after both birth and death rates drop significantly.",
    explanation: `Step 1: Stage 4 of the demographic transition model is marked by low birth and death rates.
Step 2: Population may decline if the TFR falls below replacement level.
Step 3: This stage is typical of post-industrial nations like Japan or Germany.
Correct answer: Stage 4: Post-industrial.`
  },
{
  question: `<p>In South Korea, the total fertility rate has fallen 20% since the 1970’s. The population’s growth is stabilizing.<br><br>
  Which of the following is most likely to explain South Korea’s falling fertility rate?</p>`,
  choices: [
    "Birth rates have increased, but high infant mortality has slowed population growth.",
    "Community groups have campaigned successfully for access to reproductive education and family planning.",
    "Community groups have campaigned against increased access to educational opportunities for females.",
    "Maternal care at hospitals is increasingly difficult to access, so more women rely on midwives and family members."
  ],
  correctAnswer: 1,
  hint: "What kind of interventions give people more control over their family size?",
  explanation: `Step 1: Focus on the trend — fertility rate is declining, and population growth is stabilizing. This indicates families are having fewer children, likely by choice.<br><br>

  Step 2: Eliminate distractors:
  - A) High infant mortality usually leads to higher fertility rates, not lower, because families try to compensate for loss.
  - C) Campaigning against female education would lead to higher fertility, not lower.
  - D) Lack of access to hospital care affects maternal/infant health, not necessarily fertility.<br><br>

  Step 3: Consider choice B — access to reproductive education and family planning directly empowers families to choose when and how many children to have. This is a major driver of reduced fertility rates.<br><br>

  Correct Answer: Community groups have campaigned successfully for access to reproductive education and family planning.<br>
  Increased access to reproductive education and family planning generally decreases fertility rates because it allows families to plan the timing of pregnancies and to obtain prenatal care.`
},
{
  question: `<p><img src="https://i.ibb.co/hxcNkhHS/Screen-Shot-2025-07-11-at-10-34-35-PM.png" width="500"><br>Which of the following best explains what factor limits the population growth of K-selected species?</p>`,
  choices: [
    "carrying capacity, that is the maximum reproductive capacity of the organisms",
    "carrying capacity, that is access to food, shelter, and mates",
    "biotic growth potential, that is access to food, shelter, and mates",
    "biotic growth potential, that is maximum reproductive capacity"
  ],
  correctAnswer: 1,
  hint: "K-selected species experience population stabilization as they approach environmental limits.",
  explanation: `Step 1: Understand K-selected species. These are organisms like elephants and humans that have low reproductive rates, high parental care, and populations that stabilize near carrying capacity.<br><br>

  Step 2: Consider what limits their growth. K-selected species are not limited by how fast they reproduce (unlike r-selected species), but by available environmental resources like food, water, shelter, and mates.<br><br>

  Step 3: Eliminate the distractors:
  - A) Maximum reproductive capacity is related to r-selected species, not K-selected ones.
  - C and D) Biotic potential describes maximum possible growth, but K-selected species don’t typically experience unchecked growth — their populations stabilize instead.<br><br>

  Step 4: Recognize that environmental limits (carrying capacity) are the primary constraint for K-selected species.<br><br>

  Correct Answer: carrying capacity, that is access to food, shelter, and mates<br>
  The population growth curve is limited by carrying capacity, and this is due to factors such as access to food, shelter, and mates.`
},
{
  question: `<p>Golden mussels were introduced to the rivers of South America in the 1990s to help filter water and remove algae. Golden mussels are aggressive filter-feeders that clog water intake pipes and rapidly outcompete native mollusks. They reach reproductive age in less than a year, and each female can release hundreds of thousands of eggs every spawning season.<br><br>
  Would golden mussel species likely be categorized as r-selected or K-selected, and why are they so effective as invasive species?</p>`,
  choices: [
    "Golden mussels are r-selected, and they are an effective invasive because they do not reach reproductive age until mid-life.",
    "Golden mussels are K-selected, and they are an effective invasive because they can outcompete native species.",
    "Golden mussels are K-selected, and they are an effective invasive because they were introduced to the region.",
    "Golden mussels are r-selected, and they are an effective invasive because females produce up to a million eggs each year."
  ],
  correctAnswer: 3,
  hint: "Which reproductive strategy involves large numbers of offspring and rapid population growth?",
  explanation: `Species that are r-selected produce many offspring at once, allowing their populations to grow faster than many native species.`
},
{
  question: `<p>A group of scientists collected data about the size of an elk population over 15 years. The data is shown in the following graph.<br><br><img src="https://i.ibb.co/fd12p3B8/Screen-Shot-2025-07-11-at-10-45-36-PM.png" width="500"><br><br>
  Which of the following best describes the pattern of growth for the elk population from approximately 1999 to 2005, and the reason for that pattern?</p>`,
  choices: [
    "There was no overall population growth because the population had reached the carrying capacity of its environment.",
    "There was an overall decrease in the size of the population because the population had exceeded the carrying capacity of its environment.",
    "There was an overall increase in the size of the population because its size was below the carrying capacity of the environment.",
    "There was a steady increase in the population because predators had been completely eliminated."
  ],
  correctAnswer: 0,
  hint: "Look closely at the trend after 1999. Is the population growing, declining, or remaining stable?",
  explanation: `Step 1: Observe the graph closely from 1999 to 2005. The population size fluctuates around 1,000 elk but shows no significant upward or downward trend.<br><br>

  Step 2: Consider what it means to reach carrying capacity. This is when a population stabilizes because resources such as food, water, or space become limiting.<br><br>

  Step 3: Evaluate the choices:
  - A) Correct. The elk population stabilizes, indicating it reached carrying capacity.
  - B) Incorrect. A decrease would show a consistent downward trend, which is not seen.
  - C) Incorrect. An increasing population would trend upward — this graph shows stabilization.
  - D) Incorrect. While predator absence can increase population size, the graph shows stabilization, not continued growth, and the question gives no info about predator dynamics.<br><br>

  Correct Answer: There was no overall population growth because the population had reached the carrying capacity of its environment.<br>
  The overall growth of a population tends to slow or stop when the population is at the carrying capacity of its environment. From 1999 to 2005, the elk population hovered at around 1,000 individuals, suggesting the population had reached carrying capacity.`
},
{
  question: `<p>The raccoon is a highly adaptable mammal native to North America. Raccoon kits remain with their mother for several months and learn to forage before becoming independent. Raccoons are nocturnal and will eat nearly anything available, including fruits, insects, small animals, fish, and human food waste.<br><br>
  Is the raccoon a generalist or specialist species, and why?</p>`,
  choices: [
    "Generalist, because they are native to North America",
    "Specialist, because they eat a variety of foods including fruits, insects, and garbage",
    "Generalist, because they eat a variety of foods including fruits, insects, and garbage",
    "Specialist, because they raise young in maternal dens"
  ],
  correctAnswer: 2,
  hint: "A generalist can survive in many environments and eat a wide range of foods.",
  explanation: `Raccoons consume a wide variety of food sources, from natural foods like fruits and fish to human food waste. This dietary flexibility allows them to thrive in diverse habitats, including urban areas, which is a key trait of generalist species.`
},
{
  question: `<p>A group of researchers tracked the size of a mockingbird population over time. Their results are shown in the graph below.<br><img src="https://i.ibb.co/zVLMb5j1/Screen-Shot-2025-07-12-at-12-35-28-AM.png" width="300"></p>
  <p><strong>Which part of the graph represents dieback in the population, such as could be due to lack of food and nesting sites?</strong></p>`,
  choices: [
    "I",
    "II",
    "III",
    "IV"
  ],
  correctAnswer: 3,
  hint: "Look for the part of the graph where population declines, not increases or stabilizes.",
  explanation: `<p><strong>Step 1:</strong> Understand the concept of dieback.<br>
  Dieback refers to a sharp decline in population size after a population exceeds the carrying capacity and faces resource shortages.</p>

  <p><strong>Step 2:</strong> Examine the graph carefully.<br>
  The graph has four labeled phases. Phases I, II, and III show increasing or stable trends in population size. Only phase IV shows a decline.</p>

  <p><strong>Step 3:</strong> Connect the decline with ecological reasoning.<br>
  After rapid growth, a population may overshoot carrying capacity. If food and nesting sites become limited, this leads to a decline—called dieback.</p>

  <p><strong>Step 4:</strong> Choose the correct section.<br>
  Phase IV is the only segment that displays a decreasing population, indicating it best represents dieback.</p>

  <p><strong>Correct Answer: IV.</strong></p>`
},
{
  question: `<p>Changes in the size of a population of elk are shown in the table below.<br><img src="https://i.ibb.co/jZxRtpMB/Screen-Shot-2025-07-12-at-12-37-25-AM.png" width="300"><br>
  What is the most likely explanation for population changes between 1993 and 1994?</p>`,
  choices: [
    "The elk population overshot the carrying capacity of the environment, and lack of resources led to famine and disease.",
    "Gray wolves, which prey on elk, were removed from the area in 1993, and without predators, the elk migrated to nearby areas.",
    "Heavy rainfall in 1993 increased the number of plants in the region.",
    "As the elk population approached the carrying capacity of the environment, they produced fewer offspring to avoid famine and disease."
  ],
  correctAnswer: 0,
  hint: "Look for patterns of rapid growth followed by sharp decline — what ecological concept explains this type of fluctuation?",
  explanation: `Step 1: Observe the data. The elk population increases rapidly from 1990 to 1993, peaking at 26,364 in 1993. However, it then drops significantly to 20,681 in 1994.
Step 2: Understand ecological terms. When a population overshoots the carrying capacity, it may face resource shortages that lead to dieback.
Step 3: Eliminate incorrect answers. Predator removal or increased food should not cause a decline; and fewer offspring alone wouldn’t cause this large a drop.
Step 4: Therefore, the most likely explanation is that the elk population exceeded the environment’s carrying capacity, resulting in insufficient resources, famine, and disease, leading to population decline.`
},
{
    question: `<p>In a recently monitored coastal ecosystem, scientists observed that two species of seabirds have overlapping nesting sites. One species has a narrow diet consisting solely of a particular shellfish found in the intertidal zone, while the other consumes fish, mollusks, crustaceans, and scavenges human waste. During a season of unusually low shellfish availability, only one species experienced a drastic population decline. Based on this information, which of the following statements most accurately categorizes the feeding behavior of the two bird species and predicts their long-term resilience to environmental change?</p>`,
    choices: [
      "Both species are generalists, but the one that scavenges waste is more vulnerable due to competition.",
      "The shellfish-eating bird is a generalist and therefore more adaptable to resource fluctuation.",
      "The scavenging bird is a generalist and more resilient, while the shellfish-eating bird is a specialist and more vulnerable.",
      "Neither species is a specialist because they both rely on animal-based diets."
    ],
    correctAnswer: 2,
    hint: "Think about the range of dietary options each species has.",
    explanation: `The bird that eats shellfish only is a specialist, relying on a narrow range of food. The other bird has a broad diet and can adapt more easily to changes in food availability, making it a generalist. During a shellfish shortage, the specialist is more impacted.`
  },
  {
    question: `<p>A population of large herbivores was monitored over 30 years. Initially, survival rates were low during early life stages due to predation and disease. However, after surviving infancy, most individuals lived into old age before dying. Which type of survivorship curve best describes this population, and what ecological strategy does this imply?</p>`,
    choices: [
      "Type III; organisms invest heavily in parental care and have high survivorship into old age.",
      "Type I; organisms experience low early-life mortality and survive long into adulthood.",
      "Type II; organisms have a constant risk of death throughout life.",
      "Type III; organisms produce many offspring, but most die early with few surviving to maturity."
    ],
    correctAnswer: 3,
    hint: "Consider what happens when early mortality is high, but those who survive early life live long.",
    explanation: `This describes a Type III curve: high early mortality, but high survivorship for those who survive the juvenile stage. These organisms produce many offspring, but few make it to reproductive age.`
  },
  {
    question: `<p>An age structure diagram for Country X shows a wide base and sharply narrowing top, with a high proportion of the population under age 15. Which of the following predictions is most accurate based on this age structure?</p>`,
    choices: [
      "Country X is likely experiencing population decline due to high mortality rates.",
      "Country X will likely have a stable population in the coming decades.",
      "Country X will likely experience rapid population growth as the young population reaches reproductive age.",
      "Country X is in the post-industrial stage with low birth and death rates."
    ],
    correctAnswer: 2,
    hint: "Think about what happens when a large portion of the population is about to enter reproductive age.",
    explanation: `A wide base indicates a large youth population. As this group reaches reproductive age, the number of births is likely to increase, leading to a population boom. This is typical of developing countries with high birth rates.`
  },
  {
    question: `<p>Country Y has an age structure diagram that is narrow at the base and wider at the middle and top. The government is concerned about labor shortages and increased demand for elderly care services. Based on this information, which of the following is most likely true about Country Y's demographic transition stage and future challenges?</p>`,
    choices: [
      "Country Y is in Stage 1, facing both high birth and death rates.",
      "Country Y is in Stage 2, transitioning from high birth rates to lower birth rates.",
      "Country Y is in Stage 3, with slowing population growth and stable age distribution.",
      "Country Y is in Stage 4, with low birth rates, low death rates, and an aging population."
    ],
    correctAnswer: 3,
    hint: "An aging population and declining birth rate suggest a late demographic transition stage.",
    explanation: `A narrow base with a wide top implies an aging population and declining birth rate, characteristic of Stage 4 (post-industrial) where death and birth rates are both low. Labor shortages and aging-care issues are typical of this stage.`
  },
  {
    question: `<p>In a closed habitat of 10 square kilometers, a population of 1,000 birds is observed. Scientists estimate the habitat can support a maximum of 1,500 birds. What is the current population density, and how close is the population to its carrying capacity?</p>`,
    choices: [
      "Population density is 100 birds/km²; the population is at carrying capacity.",
      "Population density is 150 birds/km²; the population is above carrying capacity.",
      "Population density is 100 birds/km²; the population is below carrying capacity.",
      "Population density is 150 birds/km²; the population is below carrying capacity."
    ],
    correctAnswer: 2,
    hint: "Population density = population ÷ area. Carrying capacity is 1,500 birds.",
    explanation: `Density = 1,000 ÷ 10 = 100 birds/km². Since carrying capacity is 1,500, the current population is below capacity. The correct match of values and interpretation is choice C.`
  },
  {
    question: `<p>A population of rodents in a grassland ecosystem undergoes exponential growth until it reaches 8,000 individuals. After a harsh winter and decreased plant productivity, the population suddenly crashes to 3,000. Which of the following most accurately explains this pattern?</p>`,
    choices: [
      "The population reached its carrying capacity and stabilized.",
      "The population overshot its carrying capacity and experienced dieback due to limited resources.",
      "The population declined due to increased predation from invasive species.",
      "The population adapted and reduced its birth rate in response to winter."
    ],
    correctAnswer: 1,
    hint: "Think about what happens when a population exceeds its resource base.",
    explanation: `This is a classic overshoot-dieback scenario. The rodent population grew beyond what the environment could sustain, and when resources became scarce (e.g., due to winter and low productivity), the population rapidly declined.`
  },
  {
    question: `<p>A developing country has a total fertility rate (TFR) of 4.1, and its population has been growing at 2.7% annually. If the replacement fertility rate is 2.1, what does this suggest about the country’s stage of demographic transition and long-term population trends?</p>`,
    choices: [
      "The country is in Stage 1 with high death rates and stable population size.",
      "The country is in Stage 2 with high birth rates and declining death rates.",
      "The country is in Stage 3 with decreasing birth rates and approaching zero growth.",
      "The country is in Stage 4 with low TFR and negative population growth."
    ],
    correctAnswer: 1,
    hint: "TFR significantly above 2.1 and rapid growth suggest an early demographic stage.",
    explanation: `High TFR and high growth indicate Stage 2 of the demographic transition, where birth rates remain high but death rates are declining due to improved medicine, sanitation, and food supply. This leads to rapid population increase.`
  },
  {
    question: `<p>Scientists studying a generalist mammal species find that it survives in a variety of climates, consumes diverse food sources, and shows minimal reproductive specialization. Which of the following advantages would this species likely have over a specialist species in a rapidly changing environment?</p>`,
    choices: [
      "Greater reproductive rate but lower genetic diversity.",
      "Narrower ecological niche but higher reproductive success.",
      "Broader ecological tolerance and higher adaptability.",
      "More limited range but greater efficiency in one habitat."
    ],
    correctAnswer: 2,
    hint: "Generalists are flexible across many environmental variables.",
    explanation: `Generalist species thrive in a range of conditions and exploit various food sources. This makes them more resilient in changing conditions, unlike specialists, who are highly sensitive to habitat or dietary changes.`
  },
  {
    question: `<p>Country Z has a current population of 5 million and a growth rate of 3.5% per year. Using the Rule of 70, estimate the doubling time for Country Z’s population, and explain what this implies about future resource demands.</p>`,
    choices: [
      "Doubling time is 20 years, implying low pressure on future resources.",
      "Doubling time is 70 years, implying very gradual population increase.",
      "Doubling time is 2 years, implying exponential growth pressure.",
      "Doubling time is 20 years, implying significant strain on future resources."
    ],
    correctAnswer: 3,
    hint: "Use the Rule of 70: Doubling Time = 70 ÷ growth rate.",
    explanation: `Doubling Time = 70 ÷ 3.5 = 20 years. A 20-year doubling period is extremely rapid for a nation. It suggests that unless resources scale accordingly, major strains on housing, food, and infrastructure are likely.`
  },
  {
    question: `<p>After a volcanic eruption, a new island begins to be colonized by species. Initially, only a few hardy insects and birds establish populations. Over time, more species arrive, but those with narrow diets fail to persist. Which of the following best explains the pattern of species success?</p>`,
    choices: [
      "Specialist species dominate early because they require fewer resources.",
      "Generalist species colonize and persist better due to their resource flexibility.",
      "All species colonize equally, and success is random.",
      "Endemic species evolve rapidly in the early stages of colonization."
    ],
    correctAnswer: 1,
    hint: "Which types of species are better at surviving harsh and variable conditions?",
    explanation: `Generalist species can survive with fewer resource constraints and adapt to new environments. In early succession or disturbed environments, generalists thrive because they aren’t limited by specific food or habitat needs.`
  },
{
    question: `<p>A region of Southeast Asia has recently undergone rapid urbanization, resulting in widespread deforestation and habitat fragmentation. Scientists have noticed a significant decline in the population of the Indochinese tiger, while populations of feral dogs and raccoons have expanded. Which of the following best explains this pattern in terms of ecological strategies?</p>`,
    choices: [
      "The Indochinese tiger is a generalist species and thrives in fragmented landscapes, whereas raccoons and feral dogs are specialists.",
      "The Indochinese tiger is a K-selected generalist species, while raccoons and feral dogs are r-selected specialists.",
      "The Indochinese tiger is a K-selected specialist species, while raccoons and feral dogs are r-selected generalists.",
      "The Indochinese tiger is an r-selected species limited by density-independent factors, while raccoons are K-selected."
    ],
    correctAnswer: 2,
    hint: "Consider how specialization and reproductive strategy impact species' resilience to rapid environmental change.",
    explanation: `Step 1: Identify traits of the Indochinese tiger — it has a narrow niche, requires large territories, reproduces slowly, and is sensitive to habitat loss. These are traits of a K-selected specialist.
Step 2: Raccoons and feral dogs can adapt to many environments and reproduce quickly — traits of r-selected generalists.
Step 3: Urbanization favors generalist, fast-reproducing species over specialists.
Thus, the correct answer is: The Indochinese tiger is a K-selected specialist species, while raccoons and feral dogs are r-selected generalists.`
  },

  {
    question: `<p>A country has an age structure diagram shaped like a true pyramid, with a wide base and narrow top. Which of the following is most likely to occur in the next several decades if current conditions persist?</p>`,
    choices: [
      "A decrease in population growth as the country transitions into stage 4 of the demographic transition model.",
      "A rapid increase in population size due to a large pre-reproductive population entering reproductive age.",
      "A stabilized population due to high infant mortality and emigration rates.",
      "A population decline caused by a high death rate among elderly individuals."
    ],
    correctAnswer: 1,
    hint: "What happens when a large number of individuals reach reproductive age in the near future?",
    explanation: `Step 1: A pyramid-shaped age structure shows a high birth rate and a young population.
Step 2: As this large pre-reproductive group ages into reproductive age, more births are expected.
Step 3: This causes a population explosion even if fertility rates decline slightly.
Step 4: Stabilization only occurs later if birth and death rates both decrease.
Correct answer: A rapid increase in population size due to a large pre-reproductive population entering reproductive age.`
  },
{
    question: `<p>A population of 2000 people lives in a region with limited freshwater resources. Over a decade, the population grows to 3000. During that time, water usage per person remains constant. Which of the following best explains the environmental implication of this population growth?</p>`,
    choices: [
      "The per capita water availability increases due to infrastructure development.",
      "Freshwater availability becomes a limiting factor, potentially leading to resource conflict and degradation.",
      "Increased population leads to higher biodiversity as water sources are shared.",
      "A larger population creates more efficient use of water due to group behavior."
    ],
    correctAnswer: 1,
    hint: "Think about the relationship between population size and finite resources.",
    explanation: `Step 1: The population increased by 50% (from 2000 to 3000), but water usage per person stayed the same.
Step 2: This means total water demand also increased by 50%.
Step 3: If the water supply did not increase, then per capita availability decreased.
Step 4: This can strain resources and lead to competition, overuse, and ecosystem stress.
Correct answer: Freshwater availability becomes a limiting factor, potentially leading to resource conflict and degradation.`
  },

  {
    question: `<p>Country X has a population with a narrow base in its age structure diagram. Which of the following is most likely true of this country’s future population dynamics?</p>`,
    choices: [
      "It will experience exponential growth in the next few decades.",
      "It is likely to experience population aging and eventual decline.",
      "It will maintain a constant birth rate due to balanced structure.",
      "It will transition into Stage 2 of the demographic transition model."
    ],
    correctAnswer: 1,
    hint: "What does a narrow base mean in terms of young individuals?",
    explanation: `Step 1: A narrow base means there are relatively few children.
Step 2: Fewer young people today leads to fewer births in the future.
Step 3: This suggests an aging population, possibly shrinking over time.
Correct answer: It is likely to experience population aging and eventual decline.`
  },

  {
    question: `<p>Which of the following best describes a country in Stage 2 of the demographic transition model?</p>`,
    choices: [
      "High birth rates and high death rates with stable population",
      "Declining birth rates and low death rates with slow growth",
      "High birth rates and rapidly declining death rates with rapid population growth",
      "Low birth rates and high death rates with declining population"
    ],
    correctAnswer: 2,
    hint: "Focus on the impact of improvements in healthcare and sanitation.",
    explanation: `Step 1: Stage 2 is marked by a medical or sanitation revolution.
Step 2: Death rates drop due to better healthcare, while birth rates stay high.
Step 3: This results in rapid population growth.
Correct answer: High birth rates and rapidly declining death rates with rapid population growth.`
  },

  {
    question: `<p>Which of the following population characteristics is most closely associated with r-selected species?</p>`,
    choices: [
      "High parental care and long lifespan",
      "Low fecundity and narrow ecological niche",
      "Rapid maturity and short generation time",
      "Stable population size and density-dependent regulation"
    ],
    correctAnswer: 2,
    hint: "Think about insects and weeds as classic examples.",
    explanation: `Step 1: R-selected species reproduce quickly and in large numbers.
Step 2: They mature rapidly and often live short lives.
Step 3: These traits allow for population booms in unpredictable environments.
Correct answer: Rapid maturity and short generation time.`
  },

  {
    question: `<p>In a human population with a total fertility rate (TFR) of 1.6 and a replacement level fertility of 2.1, which of the following outcomes is most likely over time if immigration is negligible?</p>`,
    choices: [
      "The population will double in size.",
      "The population will remain stable.",
      "The population will gradually decrease.",
      "The population will grow slowly but continuously."
    ],
    correctAnswer: 2,
    hint: "TFR below replacement level has long-term implications.",
    explanation: `Step 1: A TFR of 2.1 is needed to replace each generation.
Step 2: If the TFR is 1.6, fewer children are being born than needed to maintain the population.
Step 3: With no immigration, this leads to a shrinking population.
Correct answer: The population will gradually decrease.`
  },

  {
    question: `<p>Which of the following would most likely occur in a specialist species if its preferred habitat is significantly altered?</p>`,
    choices: [
      "Rapid expansion into new environments",
      "Stable population due to niche flexibility",
      "Population decline due to narrow niche requirements",
      "Increase in genetic diversity to adapt quickly"
    ],
    correctAnswer: 2,
    hint: "Specialist species rely on very specific conditions.",
    explanation: `Step 1: Specialist species are adapted to a narrow range of environmental conditions.
Step 2: When their habitat changes, they may not be able to adapt or relocate.
Step 3: This often results in population decline or extinction.
Correct answer: Population decline due to narrow niche requirements.`
  },

  {
    question: `<p>Which of the following human activities has had the greatest impact on changing survivorship curves in developing nations?</p>`,
    choices: [
      "Expansion of wilderness preserves",
      "Improved sanitation and healthcare infrastructure",
      "Reforestation of agricultural land",
      "Increased ecotourism and education programs"
    ],
    correctAnswer: 1,
    hint: "Think about why fewer infants and children die today than 100 years ago.",
    explanation: `Step 1: Type III curves are associated with high infant mortality.
Step 2: In developing nations, improvements in water treatment, sanitation, and medical care lower child mortality.
Step 3: This shifts survivorship curves toward Type I or II.
Correct answer: Improved sanitation and healthcare infrastructure.`
  },

  {
    question: `<p>A country experiences a net migration rate of +5 per 1,000 individuals and a natural increase rate (births - deaths) of 10 per 1,000. What is the overall population growth rate?</p>`,
    choices: [
      "1.0%",
      "1.5%",
      "0.5%",
      "2.0%"
    ],
    correctAnswer: 3,
    hint: "Add migration and natural increase, then divide by 10.",
    explanation: `Step 1: Natural increase = 10/1,000 = 1.0%.
Step 2: Net migration = 5/1,000 = 0.5%.
Step 3: Total = 1.0% + 0.5% = 1.5%.
Correct answer: 1.5%.`
  },

  {
    question: `<p>Which of the following best explains why generalist species may thrive in urban environments compared to specialists?</p>`,
    choices: [
      "Urban environments offer consistent climate conditions year-round.",
      "Generalists can exploit a variety of food sources and habitats, increasing adaptability.",
      "Specialists reproduce more rapidly and dominate over generalists in cities.",
      "Urban areas lack predators, favoring specialist strategies."
    ],
    correctAnswer: 1,
    hint: "Think about diet, nesting sites, and resource flexibility.",
    explanation: `Step 1: Generalists can use many food types and shelter options.
Step 2: Cities offer diverse but unpredictable conditions — good for generalists.
Step 3: Specialists are more likely to be harmed by fragmentation and change.
Correct answer: Generalists can exploit a variety of food sources and habitats, increasing adaptability.`
  },

  {
    question: `<p>Which of the following best describes the expected shape of an age structure diagram for a stable population?</p>`,
    choices: [
      "A wide base tapering quickly to a narrow top",
      "A rectangular shape with similar width from base to top",
      "An inverted pyramid with the widest part at the top",
      "A shape with very narrow base and bulging middle"
    ],
    correctAnswer: 1,
    hint: "What does a balanced age distribution look like over time?",
    explanation: `Step 1: Stable populations have roughly equal numbers in each age cohort.
Step 2: This results in a rectangular age structure.
Step 3: A wide base indicates growth, while an inverted pyramid suggests decline.
Correct answer: A rectangular shape with similar width from base to top.`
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