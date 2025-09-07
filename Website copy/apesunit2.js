const questions = [
{
    question: `<p>A study is conducted on two island ecosystems: Island A is small and isolated, while Island B is large and located near a mainland. Over the course of 50 years, scientists observe that Island A has fewer total species and a greater rate of species extinction compared to Island B. Which of the following best explains the difference in biodiversity between the two islands?</p>`,
    choices: [
      "Island A has lower resource availability, leading to more intense competition.",
      "Island A's isolation reduces immigration rates, limiting species diversity.",
      "Island B's proximity to the mainland reduces its carrying capacity.",
      "Island B has higher levels of anthropogenic disturbances that increase diversity."
    ],
    correctAnswer: 1,
    hint: "Think about how isolation affects immigration and colonization of species.",
    explanation: "Island biogeography theory states that species richness is affected by island size and distance from a mainland. Island A is small and far, leading to lower immigration and higher extinction due to limited resources and fewer colonists. Island B, being large and near, receives more immigrants and can support more species. Thus, the correct answer is B."
  },
  {
    question: `<p>An ecologist is evaluating the resilience of a coastal wetland ecosystem following a major hurricane. The ecosystem shows a rapid return to its original vegetation structure and nutrient cycling within two years. This is most likely a result of:</p>`,
    choices: [
      "High ecological resistance and low productivity",
      "Low biodiversity and high resilience",
      "High biodiversity and strong ecosystem services",
      "Low ecological tolerance and rapid disturbance recovery"
    ],
    correctAnswer: 2,
    hint: "Diverse ecosystems tend to have more overlapping functional roles.",
    explanation: "Resilience is the ability of an ecosystem to return to its original state after a disturbance. High biodiversity increases the chances that some species can maintain functions while others recover. This buffering capacity leads to faster recovery, especially in ecosystems like wetlands that provide key regulating and supporting services. So, C is correct."
  },
  {
    question: `<p>A grassland ecosystem experiences a prolonged drought due to changing climate conditions. Over time, some species are able to survive by shifting their water-use efficiency, while others die out. This phenomenon can best be explained by:</p>`,
    choices: [
      "Ecological succession following a primary disturbance",
      "A change in ecosystem services from supporting to provisioning",
      "Ecological tolerance differences among species",
      "Loss of keystone species altering trophic structure"
    ],
    correctAnswer: 2,
    hint: "Not all species have the same capacity to survive environmental stressors.",
    explanation: "Ecological tolerance refers to the range of environmental conditions that a species can endure. During a drought, species with wider tolerance ranges for water availability are more likely to persist. This explains the observed shifts in species presence, making choice C the correct answer."
  },
  {
    question: `<p>Researchers are studying two forest plots to evaluate the biodiversity of each. They calculate the Simpson’s Diversity Index for both. Plot A has a Simpson’s Index of 0.72, and Plot B has a Simpson’s Index of 0.33. What does this indicate about the forest plots?</p>`,
    choices: [
      "Plot A has higher species richness and greater evenness than Plot B.",
      "Plot B has more species but lower diversity than Plot A.",
      "Plot A has less biodiversity than Plot B due to dominant species.",
      "Plot B has equal richness but lower Simpson’s Index due to lower evenness."
    ],
    correctAnswer: 0,
    hint: "A higher Simpson’s Index reflects greater diversity, accounting for both richness and evenness.",
    explanation: "The Simpson’s Diversity Index accounts for both the number of species (richness) and their relative abundance (evenness). A higher index means greater biodiversity. Since Plot A has a higher value, it must have either more species or a more even distribution, or both. Thus, choice A is correct."
  },
  {
    question: `<p>After a wildfire, a temperate forest begins to regenerate over several decades. Initially, fast-growing grasses and shrubs dominate. Later, pine saplings and deciduous trees take over. This process is best described as:</p>`,
    choices: [
      "Primary succession following a volcanic eruption",
      "Secondary succession following a disturbance",
      "Evolutionary adaptation through natural selection",
      "Ecological tolerance shifting after a disaster"
    ],
    correctAnswer: 1,
    hint: "The presence of soil is a key clue here.",
    explanation: "Secondary succession occurs after a disturbance in an area that already has soil, such as after wildfires, floods, or storms. The early colonizers (grasses) are replaced by more competitive species (trees) as the ecosystem rebuilds. Thus, choice B is correct."
  },
  {
    question: `<p>A mountain ecosystem is impacted by a volcanic eruption that covers the land in hardened lava rock. Over the next century, lichen and mosses are observed growing on the rock, followed by small shrubs and eventually coniferous trees. What is the best classification of this process?</p>`,
    choices: [
      "Secondary succession with minimal disturbance",
      "Primary succession due to total loss of soil",
      "Climax community formation through natural selection",
      "Ecosystem tolerance shift caused by ecological resilience"
    ],
    correctAnswer: 1,
    hint: "Ask whether or not soil was present at the beginning.",
    explanation: "Primary succession begins in areas with no soil or biological legacy, such as lava flows. Lichens and mosses are pioneer species that help create soil. Over time, more complex organisms can establish. This matches the definition of primary succession, so B is correct."
  },
  {
    question: `<p>A small lake receives increased input of phosphorus from agricultural runoff. Over time, this results in a decrease in fish diversity and massive algal blooms. This change primarily reflects:</p>`,
    choices: [
      "A loss of provisioning services due to increased biodiversity",
      "A disruption in supporting services from an excess of limiting nutrients",
      "An increase in ecosystem resistance due to eutrophication",
      "A shift from regulating to cultural services in the lake ecosystem"
    ],
    correctAnswer: 1,
    hint: "Too much of a limiting nutrient can destabilize ecosystems.",
    explanation: "Phosphorus is often a limiting nutrient in aquatic ecosystems. When it is added in excess, it causes eutrophication—leading to algal blooms, hypoxia, and fish die-offs. Supporting services like nutrient cycling are disrupted, so choice B is correct."
  },
  {
    question: `<p>An invasive insect species is introduced to a tropical rainforest. Within a decade, several native plant species have declined due to changes in pollination and herbivory rates. This example illustrates:</p>`,
    choices: [
      "The increase in biodiversity due to ecological resilience",
      "The natural succession of disturbed ecosystems",
      "A disruption to ecosystem services caused by non-native species",
      "The increased ecological tolerance of native plant species"
    ],
    correctAnswer: 2,
    hint: "Invasive species tend to outcompete or disrupt existing interactions.",
    explanation: "Invasive species often reduce biodiversity by outcompeting native species or altering mutualistic interactions (e.g., pollination). This can severely impact provisioning and supporting ecosystem services. Choice C correctly identifies the disruption."
  },
  {
    question: `<p>A biome experiences a strong hurricane every 15 years, yet the species within it are adapted to this cycle. Which concept best explains how these species persist over long periods despite repeated disturbances?</p>`,
    choices: [
      "High resistance and tolerance ranges within the population",
      "Rapid secondary succession and low biodiversity",
      "Evolutionary bottleneck and adaptive radiation",
      "Low ecological tolerance and limited disturbance regime"
    ],
    correctAnswer: 0,
    hint: "Species that survive repeated stressors must have broad adaptive ranges.",
    explanation: "Species in frequently disturbed environments tend to evolve broader ecological tolerance. They can survive a range of environmental conditions, contributing to their long-term persistence. High resistance and tolerance explain this success, so A is correct."
  },
  {
    question: `<p>A research team measures the species richness and evenness of five temperate forest patches to estimate biodiversity. Their data are shown below:<br><br>
    <strong>Patch A:</strong> 8 species, equal abundance<br>
    <strong>Patch B:</strong> 10 species, one species dominates<br>
    <strong>Patch C:</strong> 6 species, fairly even abundance<br>
    <strong>Patch D:</strong> 9 species, two dominant species<br>
    <strong>Patch E:</strong> 5 species, highly uneven abundance<br><br>
    Which patch likely has the highest biodiversity?</p>`,
    choices: [
      "Patch A, because it has high evenness and moderate richness",
      "Patch B, because it has the most species",
      "Patch C, because evenness compensates for low richness",
      "Patch E, because its dominance ensures stability"
    ],
    correctAnswer: 0,
    hint: "Biodiversity is a function of both richness and evenness—not just one.",
    explanation: "Biodiversity accounts for both species richness and the evenness of their distribution. Patch A has high evenness and decent richness, making it more biodiverse than a patch with more species but less evenness. Thus, A is correct."
  },
 {
    question: `<p>In a long-term ecological study, two similar islands, Island X and Island Y, are monitored for biodiversity. Island X is 100 km from the mainland, while Island Y is only 10 km away. Over 30 years, Island Y maintains a stable species richness while Island X suffers from frequent local extinctions. Which principle from the theory of island biogeography best explains this outcome?</p>`,
    choices: [
      "Immigration rates are higher for distant islands, increasing competition.",
      "Closer islands have higher immigration rates and lower extinction rates.",
      "Species richness increases with distance due to reduced predation.",
      "Distant islands always support more specialist species."
    ],
    correctAnswer: 1,
    hint: "Think about how isolation affects both colonization and extinction.",
    explanation: "According to island biogeography, islands that are closer to the mainland have higher immigration rates, which helps maintain biodiversity. Distant islands have lower immigration and smaller population sizes, which increases the risk of extinction. Therefore, Island Y is more biodiverse because it's closer, and B is correct."
  },
  {
    question: `<p>Following a glacier retreat in Alaska, a bare landscape is exposed. Over the next 100 years, mosses and lichens appear, followed by grasses, shrubs, and eventually spruce trees. What best explains the changes in vegetation over time?</p>`,
    choices: [
      "Changes in solar energy input caused succession",
      "Natural selection of tolerant species led to a climax community",
      "Primary succession occurred, with pioneer species modifying the environment",
      "Secondary succession followed by intermediate disturbance"
    ],
    correctAnswer: 2,
    hint: "Was there soil or life present at the start?",
    explanation: "Primary succession begins in areas without soil or life. Pioneer species like mosses help build soil and organic matter, paving the way for more complex plants. These changes occur gradually and lead toward a climax community. Thus, C is correct."
  },
  {
    question: `<p>A team of scientists introduces a fast-growing, non-native plant species into a wetland to test its impact on local biodiversity. After five years, the biomass of native grasses declines by 60%, and frog populations drop significantly. This experiment illustrates:</p>`,
    choices: [
      "Positive feedback loops that increase diversity",
      "Disruption of regulating services by an invasive species",
      "A shift in ecological tolerance of native species",
      "Genetic bottlenecks in keystone species"
    ],
    correctAnswer: 1,
    hint: "How do invasive species usually affect native food webs and services?",
    explanation: "Invasive species often disrupt ecosystem services like nutrient cycling and population regulation. The introduced plant altered the habitat, reducing native biomass and harming dependent species. These are regulating service disruptions. B is correct."
  },
  {
    question: `<p>A coastal estuary is impacted by a strong hurricane that removes nearly all vegetation. Within three months, grasses and pioneer shrubs begin to regrow. Which statement best characterizes the ecosystem response?</p>`,
    choices: [
      "The ecosystem experienced primary succession due to topsoil loss.",
      "This is an example of high resistance but low resilience.",
      "The system shows high resilience, recovering quickly from disturbance.",
      "The disturbance reset the community to a climax state."
    ],
    correctAnswer: 2,
    hint: "Look at how quickly and completely the ecosystem returns to its original state.",
    explanation: "Resilience refers to how quickly an ecosystem recovers after a disturbance. Since vegetation rapidly regrew and returned to a similar state, this indicates high resilience. There’s no evidence the soil was removed, so it’s not primary succession. C is correct."
  },
  {
    question: `<p>A researcher models the effect of temperature on the survival of a freshwater fish species. The fish can survive between 5°C and 32°C, but reproduces only between 18°C and 25°C. What term best describes the range of temperatures in which reproduction is possible?</p>`,
    choices: [
      "Optimal range within ecological tolerance",
      "Minimum range of species richness",
      "Limiting factor threshold",
      "Critical thermal maximum"
    ],
    correctAnswer: 0,
    hint: "Reproduction doesn’t always occur across the full range of survival.",
    explanation: "The ecological tolerance range includes all conditions in which an organism can survive, but the optimal range is narrower — where it thrives or reproduces most effectively. Here, reproduction occurs in a narrower band (18–25°C), so A is correct."
  },
  {
    question: `<p>A deciduous forest experiences a disturbance that clears 30% of tree cover. As the forest begins to regrow, species richness temporarily increases before eventually declining as dominant tree species return. Which principle explains this pattern?</p>`,
    choices: [
      "Island biogeography theory",
      "Intermediate disturbance hypothesis",
      "Primary ecological succession",
      "Evolutionary stability model"
    ],
    correctAnswer: 1,
    hint: "Sometimes, moderate disruptions can briefly increase biodiversity.",
    explanation: "The intermediate disturbance hypothesis suggests that moderate disturbances increase biodiversity by creating openings for new species while retaining some established ones. As succession progresses, competitive exclusion can reduce diversity. B is correct."
  },
  {
    question: `<p>A volcanic eruption forms a new island. Scientists observe that small, flying insects colonize the island first, followed by wind-dispersed seeds. Over decades, other plants and animals arrive. This colonization pattern is best explained by:</p>`,
    choices: [
      "Limiting factors and ecological tolerance",
      "Species-area relationships",
      "Disruption of ecosystem services",
      "Dispersal ability and proximity to source populations"
    ],
    correctAnswer: 3,
    hint: "Who gets there first depends on both ability to travel and distance.",
    explanation: "Island colonization begins with species that can disperse over long distances, like insects and seeds carried by wind. These patterns are governed by dispersal ability and proximity to the mainland. Thus, D is correct."
  },
  {
    question: `<p>Researchers measure the nitrogen concentration in two adjacent biomes: a tundra and a boreal forest. After a storm event, the tundra loses 75% of its nitrogen content while the boreal forest retains 85%. Which of the following best explains this difference?</p>`,
    choices: [
      "Boreal forests have higher species richness and soil retention ability.",
      "Tundra ecosystems are more resilient due to lower biomass.",
      "Storms cause primary succession in boreal forests but not in tundras.",
      "Ecological tolerance is greater in tundra soils, reducing erosion."
    ],
    correctAnswer: 0,
    hint: "What makes an ecosystem better at holding nutrients after disturbance?",
    explanation: "Boreal forests have more extensive root systems and organic matter, which help retain nutrients during heavy rains or storms. Tundras have shallow soils with limited plant cover, making them more vulnerable to nutrient loss. A is correct."
  },
  {
    question: `<p>A study tracks a coral reef over 20 years, observing the effects of repeated thermal stress events. Coral bleaching occurs at 29°C, but in recent years, some corals are seen tolerating 30°C. What does this adaptation suggest about the reef?</p>`,
    choices: [
      "Coral species are expanding their provisioning services.",
      "Ecosystem services have shifted from regulating to supporting.",
      "Natural selection is increasing ecological tolerance in the population.",
      "Reefs have reached their maximum biodiversity threshold."
    ],
    correctAnswer: 2,
    hint: "Survival at higher temperatures may indicate evolutionary change.",
    explanation: "When populations repeatedly face environmental stress, natural selection can favor individuals with higher tolerance. The observed thermal shift suggests adaptive change, not simply ecological fluctuation. Thus, C is correct."
  },
  {
    question: `<p>A temperate forest experiences an influx of deer due to migration from a nearby overpopulated grassland. As deer overbrowse saplings, the forest composition shifts toward grassier, open patches. What is the best description of this ecological shift?</p>`,
    choices: [
      "A disruption of ecosystem services due to a keystone species",
      "A natural example of island biogeography in action",
      "A loss of resilience due to decreased primary productivity",
      "A change in species dominance due to external disturbance"
    ],
    correctAnswer: 3,
    hint: "The ecosystem changed because a new dominant pressure was introduced.",
    explanation: "Large herbivore influxes can drastically alter community structure by selectively feeding on certain species. This causes a shift in dominance and succession patterns. Since this shift is disturbance-driven, D is the most accurate answer."
  },
{
    question: `<p>A government agency is evaluating the consequences of removing a large wetland system to build residential housing. Scientists warn that this would reduce water purification, flood regulation, and habitat for migratory birds. Which category of ecosystem services would be most directly impacted by the wetland destruction?</p>`,
    choices: [
      "Provisioning and cultural services",
      "Cultural and genetic services",
      "Regulating and supporting services",
      "Evolutionary and provisioning services"
    ],
    correctAnswer: 2,
    hint: "Water purification and flood prevention are not products, but processes.",
    explanation: "Regulating services include processes like water purification and flood control, while supporting services include habitat provision and nutrient cycling. These are disrupted when wetlands are destroyed. Therefore, C is correct."
  },
  {
    question: `<p>Ecologists notice that certain native plant species only grow in narrow bands of soil with very specific moisture and pH levels. When these environmental conditions change due to deforestation, those species quickly decline in abundance. What concept best explains this observation?</p>`,
    choices: [
      "Ecological resilience",
      "Optimal range within ecological tolerance",
      "Cultural ecosystem services",
      "Genetic drift and speciation"
    ],
    correctAnswer: 1,
    hint: "Not all species thrive across the full range of environmental conditions.",
    explanation: "Species with narrow tolerance ranges are more sensitive to environmental changes. These plants can only thrive in their optimal range. As soil conditions change, they fall outside that range and decline. So B is correct."
  },
  {
    question: `<p>A tropical rainforest is found to have a high species richness and evenness, while a nearby desert ecosystem has far fewer species and highly uneven distributions. Which of the following correctly explains the difference in biodiversity between these two biomes?</p>`,
    choices: [
      "Rainforests have higher biodiversity due to more stable climates and consistent resource availability.",
      "Deserts have higher productivity but lower species richness due to lack of competition.",
      "Rainforests have fewer niches, which limits competition and increases diversity.",
      "Deserts are more biodiverse due to their extreme abiotic conditions."
    ],
    correctAnswer: 0,
    hint: "Stable, productive environments support more species.",
    explanation: "Rainforests have a constant climate, high productivity, and a wide variety of microhabitats, allowing for high biodiversity. Deserts are more extreme and less productive, supporting fewer species. So A is correct."
  },
  {
    question: `<p>Following a landslide, an area of mountainside loses all vegetation but retains intact soil. Over the next few years, grasses and shrubs reestablish, eventually followed by trees. What type of ecological process is this?</p>`,
    choices: [
      "Primary succession due to total habitat loss",
      "Secondary succession due to preserved soil",
      "Ecosystem resistance following disturbance",
      "Island biogeography colonization"
    ],
    correctAnswer: 1,
    hint: "Did the soil get removed or remain intact?",
    explanation: "Secondary succession occurs when an ecosystem is disturbed but the soil remains, allowing for faster regrowth. Since the soil is intact post-landslide, this is secondary succession. B is correct."
  },
  {
    question: `<p>A researcher investigates the impact of agricultural runoff on a freshwater ecosystem. They find elevated nitrogen and phosphorus levels, which leads to algal blooms and fish mortality. Which of the following best explains this ecological outcome?</p>`,
    choices: [
      "A loss of provisioning services due to high productivity",
      "A reduction in cultural services due to recreational loss",
      "Disruption of nutrient cycles leading to eutrophication",
      "Increased ecosystem resistance caused by invasive species"
    ],
    correctAnswer: 2,
    hint: "Nutrient enrichment often causes cascade effects in aquatic systems.",
    explanation: "Excess nitrogen and phosphorus from fertilizers lead to eutrophication: algal blooms, oxygen depletion, and fish kills. This represents a disruption in nutrient cycling — a supporting ecosystem service. So C is correct."
  },
  {
    question: `<p>In a newly restored grassland, plant diversity is measured annually for 15 years. Initially, diversity increases, then levels off and declines slightly as certain species become dominant. Which ecological principle best explains this trend?</p>`,
    choices: [
      "Climax community theory",
      "Island biogeography",
      "Intermediate disturbance hypothesis",
      "Ecological resilience"
    ],
    correctAnswer: 2,
    hint: "A balance of disturbance and competition creates peak diversity.",
    explanation: "The intermediate disturbance hypothesis states that moderate disturbances create space for diverse species. Over time, dominant species may outcompete others, lowering diversity. This trend fits the model, so C is correct."
  },
  {
    question: `<p>A species of amphibian is found only within a narrow band of cloud forest in South America. Climate change raises temperatures and reduces precipitation in the region. As a result, the amphibian population declines rapidly. What does this suggest about the species?</p>`,
    choices: [
      "It has high resistance and resilience",
      "It has broad ecological tolerance",
      "It is a generalist with flexible habitat requirements",
      "It is a specialist with a narrow niche and low tolerance"
    ],
    correctAnswer: 3,
    hint: "How does narrow habitat range affect vulnerability?",
    explanation: "Species that are highly specialized and have narrow ecological niches are more vulnerable to environmental changes. This amphibian's sharp population decline due to climate shifts suggests it is a specialist. D is correct."
  },
  {
    question: `<p>Scientists are studying a community where one predator species maintains the balance of herbivore populations. When this predator is removed, herbivores overconsume vegetation, leading to erosion and habitat loss. What type of species role is this predator fulfilling?</p>`,
    choices: [
      "Pioneer species",
      "Invasive species",
      "Indicator species",
      "Keystone species"
    ],
    correctAnswer: 3,
    hint: "The removal of this species caused ecosystem collapse.",
    explanation: "Keystone species have a disproportionately large effect on their ecosystems. Their removal destabilizes food webs and causes cascading ecological consequences. The predator described is a keystone species, so D is correct."
  },
  {
    question: `<p>After a tsunami impacts a coastal mangrove system, scientists observe a significant decline in crab and fish populations. However, within five years, many of the original species have returned. What does this indicate about the ecosystem?</p>`,
    choices: [
      "It has low ecological resistance and low resilience",
      "It is highly resilient despite low resistance to disturbance",
      "It is undergoing primary succession due to complete loss of soil",
      "It experienced a permanent shift in ecosystem services"
    ],
    correctAnswer: 1,
    hint: "Did it bounce back even though it was badly damaged?",
    explanation: "Resilience refers to an ecosystem’s ability to recover after disturbance. The mangrove system was heavily impacted (low resistance), but species returned within a few years (high resilience). So B is correct."
  },
  {
    question: `<p>Ecologists introduce a non-native insect species into a temperate forest to study ecosystem dynamics. Over time, the insect outcompetes local pollinators, leading to a sharp decline in flowering plant species. What best describes the insect's impact?</p>`,
    choices: [
      "It enhanced genetic diversity through hybridization",
      "It created a bottleneck effect through parasitism",
      "It reduced regulating and supporting services by displacing natives",
      "It acted as an indicator species for ecological resilience"
    ],
    correctAnswer: 2,
    hint: "What happens when a non-native species displaces natives and disrupts services?",
    explanation: "The non-native insect disrupted pollination, a regulating and supporting ecosystem service. By outcompeting native pollinators, it reduced flowering plant survival. These changes reflect ecosystem disruption, so C is correct."
  },
{
    question: `<p>Researchers monitor two populations of frogs—one in a pristine wetland and one in a fragmented agricultural landscape. Over time, the population in the fragmented area suffers lower reproductive success and a decrease in genetic diversity. Which ecological concept best explains this outcome?</p>`,
    choices: [
      "Ecosystem resilience",
      "Island biogeography",
      "Habitat fragmentation and reduced gene flow",
      "Increased provisioning services due to edge effects"
    ],
    correctAnswer: 2,
    hint: "What happens when populations are isolated from one another?",
    explanation: "Habitat fragmentation can isolate populations, limiting gene flow and leading to inbreeding or lower reproductive success. This reduction in genetic diversity is common in fragmented ecosystems. So C is correct."
  },
  {
    question: `<p>Which of the following ecosystems would be expected to show the highest resilience following a large-scale natural disturbance, such as a wildfire or flood?</p>`,
    choices: [
      "A monoculture plantation forest",
      "A highly diverse tropical rainforest",
      "A desert with low primary productivity",
      "An alpine tundra with short growing seasons"
    ],
    correctAnswer: 1,
    hint: "Biodiversity increases functional redundancy.",
    explanation: "Ecosystems with high biodiversity have multiple species that can perform similar roles. This allows them to maintain function or recover more quickly after disturbance. Tropical rainforests, with high richness and redundancy, are more resilient. So B is correct."
  },
  {
    question: `<p>In a restored wetland, the number of plant species increases gradually over time. However, invasive reed species begin to dominate, outcompeting native species and reducing overall richness. Which ecological concept best explains this outcome?</p>`,
    choices: [
      "Ecological tolerance",
      "Ecosystem resistance",
      "Competitive exclusion principle",
      "Cultural service displacement"
    ],
    correctAnswer: 2,
    hint: "When one species dominates, others are pushed out.",
    explanation: "The competitive exclusion principle states that no two species can occupy the exact same niche indefinitely. The invasive reed outcompetes natives for light and nutrients, leading to a decline in diversity. Thus, C is correct."
  },
  {
    question: `<p>A volcanic island forms in the Pacific Ocean. Initially barren, the island is colonized over time by lichens, mosses, grasses, and eventually small shrubs. What is the best explanation for this observed pattern of ecological change?</p>`,
    choices: [
      "Evolutionary selection for drought-resistant traits",
      "Ecological succession beginning with pioneer species",
      "Disruption of supporting services by wind erosion",
      "Anthropogenic restoration of nutrient cycles"
    ],
    correctAnswer: 1,
    hint: "What is the process called when life builds up from bare rock?",
    explanation: "This is classic primary succession — the development of an ecosystem from barren conditions. Pioneer species like lichens begin the process by breaking down rock, allowing for soil formation and more complex colonizers later. B is correct."
  },
  {
    question: `<p>Which of the following events would most likely cause a population bottleneck in a keystone species?</p>`,
    choices: [
      "A gradual shift in seasonal rainfall patterns",
      "A sharp drop in genetic diversity due to a wildfire",
      "An increase in ecosystem services from a nutrient pulse",
      "Increased tolerance range following a mass migration"
    ],
    correctAnswer: 1,
    hint: "A bottleneck involves a rapid decrease in population size.",
    explanation: "A population bottleneck occurs when a species experiences a rapid decline, often due to a natural disaster or sudden environmental change. Wildfires can kill off most of a population, reducing genetic variation. So B is correct."
  },
  {
    question: `<p>In an alpine ecosystem, plant species are limited by temperature, soil depth, and sunlight. When the tree line shifts upward due to warming temperatures, new species begin to colonize previously uninhabitable zones. What is this best an example of?</p>`,
    choices: [
      "Expansion of ecological niches due to climate change",
      "Increased provisioning services caused by albedo shifts",
      "Anthropogenic succession in undisturbed landscapes",
      "High ecological resistance leading to habitat stability"
    ],
    correctAnswer: 0,
    hint: "The tree line moved because new conditions allowed more species to thrive.",
    explanation: "Warming temperatures expanded the range of tolerance for plant growth at higher elevations. This allowed new species to colonize these zones, indicating expansion of ecological niches. A is correct."
  },
  {
    question: `<p>A country enacts a conservation policy to protect coral reefs because they support fisheries, buffer coastlines, and attract ecotourism. Which categories of ecosystem services are being protected under this policy?</p>`,
    choices: [
      "Provisioning, supporting, and genetic",
      "Cultural, provisioning, and regulating",
      "Cultural, provisioning, and evolutionary",
      "Regulating, genetic, and recreational"
    ],
    correctAnswer: 1,
    hint: "Tourism is cultural. Coastal buffering is regulating. Fisheries are provisioning.",
    explanation: "Coral reefs support provisioning services (fisheries), regulating services (storm buffering), and cultural services (tourism). These are the most directly relevant ecosystem service categories. So B is correct."
  },
  {
    question: `<p>A freshwater ecosystem experiences a sudden spike in dissolved salt concentrations due to nearby road deicing operations. Fish mortality increases and aquatic plant diversity declines. What is the most likely explanation for these changes?</p>`,
    choices: [
      "The increased salinity fell within all species' optimal ranges",
      "Road salt enhanced supporting services by limiting competition",
      "The change exceeded many species' ecological tolerance ranges",
      "The ecosystem showed high resistance to the disturbance"
    ],
    correctAnswer: 2,
    hint: "When a new condition exceeds a species' threshold, survival drops.",
    explanation: "Each species has an ecological tolerance range for abiotic factors like salinity. When salt levels exceed those limits, species experience stress, lower fitness, or mortality. This explains the decline in plants and fish. So C is correct."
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