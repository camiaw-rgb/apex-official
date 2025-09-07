const questions = [
{
  question: `<p>Four soil types are described by the table below.<br><img src="https://i.ibb.co/Ldg2XRBf/Screen-Shot-2025-07-12-at-1-45-20-AM.png" width="600">
 <br>A gardener is deciding which kind of soil to plant vegetables in. They read that for the vegetables to grow well, the soil should provide good support for growth of aerobic bacteria and other aerobic processes.<br>
Which soil type will likely provide the best support for aerobic processes?</p>`,
  choices: [
    "clay",
    "loam",
    "sandy",
    "sandy loam"
  ],
  correctAnswer: 2,
  hint: "Aerobic bacteria need oxygen to survive. Which soil type has the most air spaces to support oxygen flow?",
  explanation: `<p>Aerobic processes require airspaces, and the table tells us that sandy soil has a high level of airspaces. The more airspaces in the soil, the more oxygen is available for aerobic bacteria and other aerobic processes to function. Although clay holds more nutrients and water, its low airspace makes it less suitable. Loam and sandy loam are moderate but not the best for aerobic support. So, sandy soil will likely provide the best support for these processes.</p>`
},
{
  question: `<p>The San Andreas Fault Zone is a portion of the boundary between the Pacific and North American Plates that runs through part of California in the United States. The relative motion of these plates is shown by the map below.<br><img src="https://i.ibb.co/yn59xxQL/Screen-Shot-2025-07-12-at-1-54-58-AM.png" width="400"><br>Which geologic event is common near the San Andreas fault?</p>`,
  choices: [
    "Mountain building and eruptions are associated with this transform boundary.",
    "Volcanic eruptions are associated with this convergent boundary.",
    "Sea-floor spreading and rift valleys are associated with this transform boundary.",
    "Earthquakes are associated with this transform boundary."
  ],
  correctAnswer: 3,
  hint: "Think about what happens when tectonic plates slide past each other instead of colliding or spreading apart.",
  explanation: `<p>The correct answer is <strong>Earthquakes are associated with this transform boundary</strong>.<br><br>
  <strong>Step 1:</strong> The San Andreas Fault is a transform boundary, meaning the Pacific Plate and North American Plate slide past one another.<br>
  <strong>Step 2:</strong> Unlike convergent boundaries (where mountains form) or divergent boundaries (where seafloor spreading occurs), transform boundaries are known for the stress that builds up as the plates slide.<br>
  <strong>Step 3:</strong> This stress is released suddenly in the form of an earthquake when the plates shift.<br>
  <strong>Conclusion:</strong> Earthquakes are the most common geologic event along the San Andreas Fault due to its transform plate boundary characteristics.</p>`
},
{
  question: `<p>The Red Sea is a long narrow inlet that lies between Egypt and Saudi Arabia. The sea began forming about 20 million years ago as the Nubian and Arabian plates began pulling apart. This motion still occurs today, although at just a few millimeters per year.<br>Where is the Red Sea located?</p>`,
  choices: [
    "at the convergent boundary of an island arc",
    "at the convergent boundary of a rift valley",
    "at the divergent boundary of a rift valley",
    "at the divergent boundary of an island arc"
  ],
  correctAnswer: 2,
  hint: "Think about the plate movement direction at rift valleys versus island arcs and convergent boundaries.",
  explanation: `The correct answer is <strong>at the divergent boundary of a rift valley</strong>. The Red Sea is part of a rift valley, which forms at divergent plate boundaries where tectonic plates are moving away from one another. As the Nubian and Arabian plates pull apart, the space between them forms a valley, which fills with seawater over time. This geological activity began around 20 million years ago and continues today. The other choices are incorrect because convergent boundaries involve plates moving toward each other, forming mountain ranges or island arcs, not rift valleys.`
},
  {
    question: `<p>The diagram below features the Earth at four positions within its orbit around the sun.<br><img src="https://i.ibb.co/xKzsM9LH/Screen-Shot-2025-07-12-at-2-02-40-AM.png" width="300"><br>Which of the following positions represents summer in Earth’s northern hemisphere?</p>`,
    choices: [
      "A",
      "B",
      "C",
      "D"
    ],
    correctAnswer: 1,
    hint: "Summer occurs when the northern hemisphere is tilted toward the Sun.",
    explanation: `In position B, the northern hemisphere is tilted most directly toward the Sun, receiving the greatest intensity of solar energy. This alignment defines summer in the northern hemisphere. In contrast, positions A and D show it angled away, and position C is near the equinox.`
  },
{
    question: `<p>The prevailing winds in the region shown below blow over the sea, then up and over a coastal mountain.<br>
    <img src="https://i.ibb.co/vRXdyVn/Screen-Shot-2025-07-12-at-2-07-07-AM.png" width="300"><br>Which geographic area is likely to experience the least precipitation?</p>`,
    choices: ["I", "II", "III", "IV"],
    correctAnswer: 3,
    hint: "Think about where the air descends and warms after losing its moisture.",
    explanation: "Area IV is on the leeward (downwind) side of the mountain where dry air descends, warms up, and becomes less likely to condense into precipitation. This is known as the rain shadow effect."
  },
  {
    question: `<p>Earth’s arctic regions lie within the polar latitudes between 66° and 90° north and 66° and 90° south.<br>Which of the following best explains why the polar latitudes generally experience cold temperatures?</p>`,
    choices: [
      "Solar radiation is retained for less time by Earth’s surface toward the poles.",
      "The curvature of the Earth causes the sun's energy to spread over larger areas at higher latitudes.",
      "The curvature of the Earth causes the poles to be a closer distance to the sun than other latitudes.",
      "The arctic has many fewer hours of daylight compared to other latitudes."
    ],
    correctAnswer: 1,
    hint: "Think about how sunlight hits the surface at high latitudes.",
    explanation: `The sun's rays strike the polar regions at an oblique angle, spreading the same amount of solar energy over a larger surface area. This results in less heating per unit area, causing cold temperatures. Distance from the sun and daylight hours are secondary effects.`
  }, 
 {
    question: `<p>The generalized soil profile below shows a soil with four horizons.<br><img src="https://i.ibb.co/wNdppCMP/Screen-Shot-2025-07-12-at-2-17-22-AM.png" width="300"><br>Which of the following horizons in this soil profile contains the highest concentration of parent material?></p>`,
    choices: [
      "A",
      "B",
      "C",
      "O"
    ],
    correctAnswer: 2,
    hint: "Parent material refers to the rock and minerals from which soil develops.",
    explanation: "The C horizon contains the highest concentration of parent material. It is composed of partially disintegrated rock from which the upper soil layers eventually form. The A and O horizons contain more organic material, while the B horizon accumulates leached materials."
  },
{
  question: `<p>Different watersheds are characterized by their area, slope, and soil. The table below compares two adjoining watersheds.<br><img src="https://i.ibb.co/hx0MYTzj/Screen-Shot-2025-07-12-at-1-42-30-AM.png" width="400"><br>Which watershed is more likely to experience flash-flooding, and why?</p>`,
  choices: [
    "Watershed A, because its land area is smaller.",
    "Watershed B, because its land area is larger.",
    "Watershed A, because its soils are impermeable.",
    "Watershed B, because its soils are highly permeable."
  ],
  correctAnswer: 2,
  hint: "Flash flooding is influenced more by infiltration rates than by land area.",
  explanation: `Flash floods occur when rainwater cannot infiltrate the ground and instead runs off rapidly. 
  <br><br>
  <strong>Step 1:</strong> Examine the slope — both watersheds have gradual slopes, so slope isn’t a major factor here.
  <br><strong>Step 2:</strong> Compare the soil — Watershed A has <em>impermeable</em> soils, which means rainwater cannot soak in and is more likely to run off, increasing flash flood risk. Watershed B has <em>high permeability</em>, which allows water to infiltrate into the ground.
  <br><strong>Step 3:</strong> Area doesn’t significantly affect flash-flooding risk unless it affects water collection volume. The infiltration rate is more critical.
  <br><br>
  <strong>Conclusion:</strong> Watershed A is more likely to experience flash flooding because its impermeable soil prevents infiltration, leading to rapid surface runoff.`
},
  {
    question: `<p>The chart below shows the length of daylight (in hours) in the northern hemisphere. The chart includes three different latitudes and four different times of year.<br><img src="https://i.ibb.co/CpP4W2WQ/Screen-Shot-2025-07-12-at-2-34-36-AM.png" width="300"><br>Which statement best explains the change occurring at 60°N latitude between March and June?</p>`,
    choices: [
      "Day length is becoming longer because summer is approaching.",
      "Day length is becoming longer because winter is approaching.",
      "Day length is becoming shorter because winter is approaching.",
      "Day length is becoming shorter because summer is approaching."
    ],
    correctAnswer: 0,
    hint: "What season begins around June 21st in the northern hemisphere?",
    explanation: "Between March and June, the northern hemisphere tilts more toward the sun, leading to longer days. At 60°N, this causes daylight to increase significantly—from 12 hours in March to 19 hours in June—as summer approaches."
  },
 {
    question: `<p>Deforestation in tropical rainforests can lead to which of the following long-term atmospheric effects?</p>`,
    choices: [
      "Increased cloud cover due to higher soil moisture",
      "Decreased carbon dioxide levels and lower global temperatures",
      "Higher atmospheric CO₂ concentrations and enhanced greenhouse effect",
      "More localized rainfall due to increased plant transpiration"
    ],
    correctAnswer: 2,
    hint: "Trees store carbon. What happens when they're removed or burned?",
    explanation: `Tropical forests act as major carbon sinks. When deforested, stored carbon is released as CO₂, increasing atmospheric greenhouse gas levels. This enhances the greenhouse effect, contributing to long-term climate warming.`
  },
  {
    question: `<p>A soil sample from a temperate deciduous forest has a dark, rich top layer and supports robust plant growth. Which of the following best describes this horizon and why it’s important?</p>`,
    choices: [
      "The B horizon; rich in clay and supports primary production",
      "The A horizon; contains organic matter and nutrients essential for plants",
      "The O horizon; made of bedrock and minerals",
      "The C horizon; absorbs most precipitation and releases it to roots"
    ],
    correctAnswer: 1,
    hint: "This layer is where plants grow and roots are active.",
    explanation: `The A horizon (topsoil) is rich in decomposed organic material and nutrients, supporting plant roots. It is darker due to humus content and is critical for agriculture and ecosystem productivity.`
  },
  {
    question: `<p>Which of the following describes the typical atmospheric conditions over the Pacific Ocean during a normal (non–El Niño) year?</p>`,
    choices: [
      "Warm water builds near South America, with strong convection over Peru",
      "Trade winds push warm water westward, promoting upwelling near South America",
      "Surface currents move west to east, reducing precipitation in Southeast Asia",
      "Jet streams intensify, leading to snow accumulation in Australia"
    ],
    correctAnswer: 1,
    hint: "Think about the typical direction of trade winds and ocean currents.",
    explanation: `In a normal year, trade winds push warm water westward toward Asia, and cold water upwells near South America. This creates dry conditions along the South American coast and wet, stormy weather in Southeast Asia.`
  },
  {
    question: `<p>Soil compaction from heavy machinery is a common issue in agriculture. What is the most likely consequence of compacted soil on plant growth?</p>`,
    choices: [
      "Increased nitrogen levels leading to plant overgrowth",
      "Enhanced percolation of water, improving root hydration",
      "Reduced gas exchange and water infiltration, limiting root development",
      "Greater microbial activity due to smaller pore spaces"
    ],
    correctAnswer: 2,
    hint: "Compaction affects pore space — what do roots need?",
    explanation: `Compacted soil reduces the size and number of pores, hindering oxygen flow and water infiltration. Roots struggle to penetrate and receive nutrients, leading to poor plant development and crop yield reduction.`
  },
  {
    question: `<p>A region located near 30° latitude experiences persistent dry conditions. Which atmospheric phenomenon best explains this pattern?</p>`,
    choices: [
      "Descending dry air in the Hadley cell circulation creates high pressure zones.",
      "Strong El Niño conditions force rainfall away from these latitudes.",
      "Magnetic field interactions limit atmospheric convection at this latitude.",
      "Polar air masses descend due to the Coriolis effect at this region."
    ],
    correctAnswer: 0,
    hint: "What causes deserts to form around 30° N and S?",
    explanation: `Hadley cells involve air rising at the equator and sinking at around 30°. Descending air is dry and creates high-pressure zones, resulting in arid climates found in deserts like the Sahara and Australian Outback.`
  },
{
  question: `<p>Two cities in North America are shown on the map below.<br><img src="https://i.ibb.co/jPq3CjnM/Screen-Shot-2025-07-12-at-2-39-21-AM.png" width="400"><br>In Virginia Beach, the average daily high temperature is 11°C during winter, while in Wichita, it is 9°C.<br>Which of the following statements best explains why winter temperatures tend to be warmer in Virginia Beach than in Wichita?</p>`,
  choices: [
    "Virginia Beach has a more inland location.",
    "Virginia Beach is closer to the equator.",
    "Virginia Beach is on the coast.",
    "Virginia Beach is farther from the equator."
  ],
  correctAnswer: 2,
  hint: "Consider how proximity to large bodies of water affects temperature variation.",
  explanation: `Virginia Beach is located near the ocean, which has a moderating effect on temperature. Water heats and cools more slowly than land, so coastal areas like Virginia Beach tend to have milder winters and cooler summers compared to inland locations like Wichita. Even though both cities are at similar latitudes, the coastal proximity makes a significant difference in temperature stability.`
},
{
  question: `<p>The San Andreas Fault Zone is a portion of the boundary between the Pacific and North American Plates that runs through part of California in the United States. The relative motion of these plates is shown by the map below.<br><img src="https://i.ibb.co/kgdZ2GHc/Screen-Shot-2025-07-12-at-2-41-45-AM.png" width="500"><br>Which of the following best describes the San Andreas fault?</p>`,
  choices: [
    "It is a rift zone where plates are diverging.",
    "It is a boundary where plates slide past one another.",
    "It is a mountain chain where plates are diverging.",
    "It is a boundary where plates are converging."
  ],
  correctAnswer: 1,
  hint: "Think about how transform faults differ from convergent and divergent boundaries.",
  explanation: `The San Andreas Fault is a classic example of a transform plate boundary, where two tectonic plates slide past one another. In this case, the Pacific Plate is moving northwest while the North American Plate is moving southeast. Unlike divergent boundaries, where plates move apart, or convergent boundaries, where they move toward each other, transform boundaries involve lateral motion. This side-by-side movement is responsible for frequent earthquakes in California. The map shows arrows indicating this relative horizontal motion, confirming that the San Andreas Fault is not a rift or mountain-forming zone, but a transform boundary.`
},
{
  question: `<p>Large global wind systems distribute Earth’s heat and moisture.<br><br>
  <img src="https://i.ibb.co/9mpjFw35/Screen-Shot-2025-07-12-at-2-51-06-AM.png" width="400"><br>
  Which of the following is a primary cause of the rising and sinking air in the Hadley cells shown in the diagram?</p>`,
  choices: [
    "air density differences due to uneven solar heating at different latitudes",
    "ocean temperature differences due to the locations of continents",
    "changing seasons due to the Earth’s spin and tilt on its axis",
    "the Earth’s revolution around the sun due to inertia"
  ],
  correctAnswer: 0,
  hint: "Focus on what causes warm air to rise and cool air to sink in global atmospheric circulation patterns.",
  explanation: `<p>The correct answer is: <strong>air density differences due to uneven solar heating at different latitudes</strong>.<br><br>
  Step 1: The sun heats the Earth unevenly—equatorial regions receive more direct sunlight than higher latitudes.<br>
  Step 2: This uneven heating causes differences in air temperature and density. Warm air near the equator becomes less dense and rises.<br>
  Step 3: As warm air rises, it cools and eventually sinks at around 30° latitude, creating a convection loop—this is known as a Hadley cell.<br>
  Step 4: These rising and sinking motions form the basis of global atmospheric circulation.<br><br>
  Therefore, it is the solar heating differences that primarily cause the vertical movement in Hadley cells.</p>`
},
{
  question: `<p>Four soil types are described by the table below.<br><img src="https://i.ibb.co/8gTC6Tzx/Screen-Shot-2025-07-12-at-2-53-02-AM.png" width="500">
  <br>A crop farmer is deciding which kind of soil is best for growing a variety of crops. The crops will need to be able to remain somewhat damp between weekly waterings, but the soil should not be saturated the entire time.
<br>Which of the following soil types is best for the farmer’s crops to remain damp but not saturated?</p>`,
  choices: [
    "sandy",
    "clay",
    "sandy loam",
    "loam"
  ],
  correctAnswer: 3,
  hint: "Look for the soil with a balanced water-holding capacity that won't stay too wet or too dry.",
  explanation: `The table indicates that <b>loam</b> has a <i>moderate</i> water holding capacity and <i>moderate</i> nutrient content. This makes it the best choice for staying damp between weekly waterings without becoming saturated. In contrast, sandy soil dries too quickly, sandy loam holds less water, and clay retains too much water, leading to saturation.`
},
{
    question: `<p>Scientists studying the formation of tectonic plate boundaries observed that new oceanic crust forms at mid-ocean ridges while older crust is subducted at trenches. Over time, this process influences the distribution of volcanic and seismic activity across Earth's surface. Which of the following best explains how this process supports the theory of plate tectonics and accounts for the age difference in oceanic crust?</p>`,
    choices: [
      "Older oceanic crust moves toward mid-ocean ridges where it is uplifted and recycled.",
      "Oceanic crust is denser than continental crust and accumulates at divergent boundaries.",
      "New oceanic crust forms at mid-ocean ridges and is pushed outward, while older crust is subducted at convergent boundaries.",
      "Earthquakes and volcanoes cause the crust to break apart at random, creating varying ages of oceanic crust."
    ],
    correctAnswer: 2,
    hint: "Consider the processes occurring at divergent and convergent boundaries and how they affect crustal age.",
    explanation: `New oceanic crust forms at divergent boundaries such as mid-ocean ridges through seafloor spreading. As magma rises and solidifies, it creates new crust that is progressively pushed away from the ridge over time. This crust eventually reaches convergent boundaries where it is subducted beneath continental or other oceanic plates. This explains why crust near mid-ocean ridges is younger than crust near trenches, supporting the plate tectonic theory.`
  },
  {
    question: `<p>A region near the equator experiences a sudden and prolonged cooling of surface ocean temperatures in the eastern Pacific. Local fishermen report decreased fish populations, while nearby coastal ecosystems experience disruptions in rainfall patterns. Which global atmospheric phenomenon is most likely responsible for these changes?</p>`,
    choices: [
      "An increase in monsoonal circulation due to Earth's rotation.",
      "A shift from El Niño to La Niña, strengthening trade winds and increasing upwelling.",
      "The weakening of the Coriolis effect, preventing cloud formation in coastal zones.",
      "A warming of the western Pacific due to volcanic ash blocking solar radiation."
    ],
    correctAnswer: 1,
    hint: "Think about which event strengthens trade winds and enhances nutrient-rich upwelling in the eastern Pacific.",
    explanation: `La Niña is characterized by stronger-than-normal trade winds that push warm surface water westward, allowing cold, nutrient-rich water to upwell along the coast of South America. This upwelling supports marine life but also causes cooler ocean surface temperatures and global shifts in weather patterns, such as increased droughts and changes in precipitation. The observed drop in fish populations and rainfall disruption aligns with a La Niña event.`
  },
  {
    question: `<p>A soil scientist is evaluating a plot of land in a mountainous region where slope erosion is a significant concern. The soil has high clay content, poor drainage, and low airspace availability. The scientist recommends adding organic matter and using contour plowing. What is the main reason these recommendations would help mitigate erosion?</p>`,
    choices: [
      "Organic matter increases wind resistance in the soil, and contour plowing reduces evaporation.",
      "Adding organic matter increases soil porosity, while contour plowing reduces runoff velocity along slopes.",
      "Contour plowing increases airspace and allows faster water absorption, while organic matter binds clay particles tightly.",
      "Both techniques decrease weathering rates of parent rock and increase nutrient release."
    ],
    correctAnswer: 1,
    hint: "Think about how water runoff behaves on slopes and how soil structure affects erosion.",
    explanation: `High clay content leads to compacted soils with limited permeability, making them prone to erosion via surface runoff. Adding organic matter improves soil structure by increasing porosity, which enhances water infiltration and root penetration. Contour plowing slows the flow of water by following the natural contours of the land, reducing the speed and erosive force of runoff. Together, these methods help stabilize the soil and reduce erosion risk.`
  },
  {
    question: `<p>The Coriolis effect significantly influences wind patterns on Earth. In which of the following scenarios is the Coriolis effect most evident, and how does it alter global circulation patterns?</p>`,
    choices: [
      "In a small lake where wind direction is consistent and unaffected by Earth's rotation.",
      "In the equatorial doldrums, where warm air converges and the Coriolis effect strengthens trade winds.",
      "In large-scale atmospheric movements, causing deflection of winds to the right in the Northern Hemisphere and to the left in the Southern Hemisphere.",
      "In mountain valleys, where the Coriolis effect redirects air between peaks and slopes."
    ],
    correctAnswer: 2,
    hint: "Focus on large-scale patterns of wind deflection across hemispheres.",
    explanation: `The Coriolis effect is a result of Earth's rotation and affects large-scale wind patterns by causing deflection: to the right in the Northern Hemisphere and to the left in the Southern Hemisphere. This deflection helps shape global circulation cells such as Hadley, Ferrel, and Polar cells. It is most noticeable in systems like trade winds and jet streams, not in small-scale or local systems like lakes or valleys.`
  },
  {
    question: `<p>During an El Niño event, the eastward movement of warm surface waters across the Pacific Ocean leads to a decrease in upwelling off the coast of South America. Which of the following environmental consequences is most likely to occur?</p>`,
    choices: [
      "Increased ocean productivity due to higher surface temperatures.",
      "Decreased precipitation in the eastern Pacific and increased nutrient concentrations.",
      "Collapse of local fisheries due to reduction in nutrient availability and disruption of food chains.",
      "A decrease in sea surface temperatures and strengthened trade winds along the equator."
    ],
    correctAnswer: 2,
    hint: "How does reduced upwelling affect marine ecosystems?",
    explanation: `Upwelling brings cold, nutrient-rich water from the deep ocean to the surface, supporting phytoplankton growth, which forms the base of marine food webs. El Niño suppresses this process by spreading warm surface waters eastward, reducing the availability of nutrients. This leads to reduced productivity, collapsing fisheries, and significant impacts on organisms that depend on upwelled nutrients.`
  },
  {
    question: `<p>At a tectonic boundary where an oceanic plate collides with a continental plate, geologists record frequent earthquakes and volcanic eruptions. Over time, a trench forms offshore while a volcanic arc develops inland. What type of boundary is most consistent with these observations?</p>`,
    choices: [
      "Transform boundary, where plates slide past each other with little volcanic activity.",
      "Divergent boundary, where new oceanic crust forms as plates separate.",
      "Convergent boundary, where the denser oceanic plate subducts beneath the continental plate, creating trenches and volcanic arcs.",
      "Passive boundary, where plates move in the same direction at the same speed and generate no deformation."
    ],
    correctAnswer: 2,
    hint: "Look at the features: trench, subduction, volcanic arc. Which boundary creates those?",
    explanation: `A convergent boundary involving an oceanic and a continental plate leads to subduction of the denser oceanic plate. This results in the formation of a trench at the subduction zone and magma generation that creates a volcanic arc on the overriding plate. Earthquakes occur frequently due to the immense pressure and friction at this boundary.`
  },
  {
    question: `<p>A team of atmospheric scientists uses weather balloons to track changes in temperature, pressure, and gas concentration with increasing altitude. They find that temperature initially decreases with altitude but then increases in the stratosphere. Which gas and atmospheric process best explain the temperature inversion observed in the stratosphere?</p>`,
    choices: [
      "Carbon dioxide trapping longwave radiation from Earth's surface.",
      "Oxygen undergoing photosynthesis to release energy in the stratosphere.",
      "Ozone absorbing ultraviolet radiation, causing warming in the upper stratosphere.",
      "Methane reacting with water vapor to produce exothermic heat."
    ],
    correctAnswer: 2,
    hint: "Which atmospheric gas interacts strongly with UV light?",
    explanation: `In the stratosphere, ozone (O₃) absorbs high-energy ultraviolet (UV) radiation from the sun, converting it into heat. This process causes a temperature inversion, with increasing temperature at higher altitudes within the stratosphere. This inversion helps create a stable layer that protects life on Earth from harmful UV radiation.`
  },
  {
    question: `<p>A farmer observes that water runs off the surface of a recently tilled hillside rather than soaking into the soil. The farmer tests the soil and finds a compacted layer with low porosity and poor water infiltration. Which agricultural method would best reduce surface runoff and promote infiltration?</p>`,
    choices: [
      "Tilling more frequently to loosen soil and promote evaporation.",
      "Installing subsurface drainage pipes to redirect runoff.",
      "Implementing no-till farming with cover crops to increase organic matter and soil structure.",
      "Switching to clay-based soils with higher water retention capacity."
    ],
    correctAnswer: 2,
    hint: "Think about what improves infiltration while preventing erosion.",
    explanation: `No-till farming minimizes soil disturbance, preserving soil structure and porosity. Cover crops increase organic matter, improving soil texture and allowing water to infiltrate instead of running off. These practices also reduce erosion and improve long-term soil fertility and water availability.`
  },
  {
    question: `<p>Over a span of 5 years, climatologists measure a consistent change in the Intertropical Convergence Zone (ITCZ) position due to anomalous ocean heating. This shift alters global precipitation patterns. Which statement best explains how El Niño contributes to this phenomenon?</p>`,
    choices: [
      "El Niño weakens the Hadley cell and causes drought in polar regions.",
      "The warm ocean water during El Niño causes the ITCZ to shift eastward, redistributing rainfall and disrupting normal wind patterns.",
      "El Niño strengthens the Coriolis effect, which pulls warm water southward along the coasts.",
      "El Niño increases the tilt of Earth's axis, shifting climate zones poleward."
    ],
    correctAnswer: 1,
    hint: "El Niño affects ocean temperatures and wind—what effect does this have on global convection zones?",
    explanation: `El Niño involves a warming of surface waters in the eastern tropical Pacific, which shifts the ITCZ eastward. Since the ITCZ is a region of rising air and precipitation, this shift leads to abnormal rainfall in typically dry regions and droughts in areas that usually receive rain. The disruption also impacts wind and pressure systems globally, altering climate patterns.`
  },
  {
    question: `<p>A volcanic eruption emits large quantities of ash and sulfur dioxide into the stratosphere. Scientists observe a global decrease in surface temperatures for two years following the event. Which of the following best explains this observation?</p>`,
    choices: [
      "Volcanic gases increase the greenhouse effect, trapping more heat and reducing temperatures.",
      "The ash particles absorb solar radiation and warm the stratosphere, cooling the troposphere.",
      "Sulfur dioxide combines with water vapor to form aerosols that reflect sunlight, reducing solar energy reaching Earth's surface.",
      "Ozone destruction increases after eruptions, allowing more ultraviolet radiation to cool the surface."
    ],
    correctAnswer: 2,
    hint: "What do aerosols formed from volcanic eruptions do to incoming sunlight?",
    explanation: `Sulfur dioxide from volcanic eruptions reacts with water in the stratosphere to form sulfate aerosols. These aerosols reflect incoming solar radiation, reducing the amount of energy reaching Earth's surface and leading to temporary global cooling. The 1991 eruption of Mount Pinatubo is a notable example of this effect.`
  },
{
    question: `<p>A geologist studies the Ring of Fire and notes that this region has high volcanic activity, frequent earthquakes, and subduction zones. What is the best explanation for the presence of these geologic events in this region?</p>`,
    choices: [
      "The Ring of Fire is located along a divergent boundary between two oceanic plates.",
      "The region includes numerous transform boundaries that build up friction and cause volcanic eruptions.",
      "It is an area where oceanic plates are subducting beneath continental plates, forming trenches and volcanic arcs.",
      "Continental crust is rifting apart, which allows magma to rise easily to the surface."
    ],
    correctAnswer: 2,
    hint: "Focus on subduction and how it relates to trench and volcano formation.",
    explanation: `The Ring of Fire surrounds the Pacific Plate, where subduction of oceanic plates under continental plates occurs. This process forms deep trenches and volcanic arcs, and causes frequent earthquakes due to tectonic stress release.`
  },
  {
    question: `<p>After a hurricane, scientists noticed that a barrier island had shifted significantly inland, and the dunes were flattened. Which of the following is the most likely long-term consequence of this event for inland ecosystems?</p>`,
    choices: [
      "Increased salinity of the freshwater aquifers due to saltwater intrusion",
      "Greater protection of inland ecosystems due to new dune formation",
      "Lower erosion rates in the area due to wind deposits",
      "Increased biodiversity due to nutrient deposition from storm surges"
    ],
    correctAnswer: 0,
    hint: "What happens when saltwater moves into freshwater regions?",
    explanation: `When dunes are flattened, coastal barriers are weakened, allowing storm surges and saltwater to penetrate inland. This leads to saltwater intrusion into freshwater aquifers, affecting water quality and freshwater ecosystems.`
  },
  {
    question: `<p>A desert region is undergoing increased soil erosion after years of drought and overgrazing. Which of the following best explains why the erosion is increasing and what method would be most effective in reducing it?</p>`,
    choices: [
      "Low wind speeds and lack of plant roots; use of pesticides to remove invasive weeds",
      "High precipitation and soil saturation; install flood drains",
      "Sparse vegetation and exposed soil; plant windbreaks and reduce grazing intensity",
      "Humid conditions and dense forest canopy; implement selective logging"
    ],
    correctAnswer: 2,
    hint: "Think about how vegetation affects soil stability.",
    explanation: `Vegetation anchors soil with its roots and reduces wind and water erosion. Overgrazing removes vegetation, leaving soil exposed. Windbreaks and reducing grazing allow plant recovery and soil stabilization.`
  },
  {
    question: `<p>Scientists predict that due to changes in atmospheric circulation, the Intertropical Convergence Zone (ITCZ) is shifting northward. What is a likely environmental consequence of this shift?</p>`,
    choices: [
      "Increased precipitation near 30°N and more frequent monsoons",
      "Increased volcanic activity along the equator",
      "Greater desertification near the equator due to rising humidity",
      "Decreased surface temperatures globally due to less solar radiation"
    ],
    correctAnswer: 0,
    hint: "The ITCZ brings rain — what happens when it moves?",
    explanation: `The ITCZ is a belt of low pressure and rising moist air that causes heavy precipitation. A northward shift means regions at higher latitudes will receive more rain, leading to increased flooding or monsoon activity.`
  },
  {
    question: `<p>During a La Niña year, climate data shows a sharp decrease in sea surface temperature in the central Pacific Ocean. Which of the following is the most likely result of this change?</p>`,
    choices: [
      "Decrease in hurricane frequency in the Atlantic",
      "Suppression of upwelling near the Peruvian coast",
      "Drought in the southwestern United States and wetter conditions in Southeast Asia",
      "Increased snowfall in coastal South America due to ocean warming"
    ],
    correctAnswer: 2,
    hint: "Where does moisture shift during La Niña?",
    explanation: `La Niña intensifies the normal pattern: stronger trade winds push warm water west, increasing rainfall in Southeast Asia and causing drought in the southwestern US. Upwelling near Peru increases due to stronger surface winds.`
  },
  {
    question: `<p>A scientist tests three soil samples from different locations and finds that Soil A has high porosity and low nutrient retention, Soil B has medium porosity and high organic content, and Soil C is compact and poorly drained. Which of the following is most likely true about Soil A?</p>`,
    choices: [
      "It is dominated by silt and holds nutrients effectively.",
      "It is primarily sand and drains quickly but loses nutrients easily.",
      "It has high clay content, leading to poor aeration and waterlogging.",
      "It is well-suited for farming due to balanced texture and high CEC."
    ],
    correctAnswer: 1,
    hint: "Porosity is high in larger particles—think texture.",
    explanation: `Sandy soils have large particles, resulting in high porosity and fast drainage. However, they have low nutrient-holding capacity, making them less ideal for agriculture unless amended with organic matter.`
  },
  {
    question: `<p>Which of the following changes in Earth’s atmosphere is most likely to result in increased surface temperatures and altered climate patterns across regions?</p>`,
    choices: [
      "Increased albedo from polar ice melting",
      "Decreased greenhouse gas concentrations",
      "Increased concentrations of water vapor and carbon dioxide",
      "Decreased cloud formation from volcanic aerosols"
    ],
    correctAnswer: 2,
    hint: "Which gases trap infrared radiation?",
    explanation: `Greenhouse gases like CO₂ and water vapor absorb outgoing infrared radiation, trapping heat in the atmosphere. Increases in these gases enhance the greenhouse effect, leading to global warming and altered climate patterns.`
  },
  {
    question: `<p>A tectonic plate is moving over a stationary hotspot in the mantle, creating a chain of volcanic islands. Which of the following best explains the age distribution of these islands?</p>`,
    choices: [
      "All the islands will be the same age since they form from the same hotspot.",
      "The youngest island is located farthest from the hotspot due to reverse plate motion.",
      "The islands increase in age as you move away from the hotspot in the direction of plate motion.",
      "The oldest island is always the largest because it had more time to accumulate magma."
    ],
    correctAnswer: 2,
    hint: "Think about the Hawaiian Islands’ age pattern.",
    explanation: `As the tectonic plate moves over a fixed hotspot, new volcanic islands form above the hotspot. Older islands are progressively farther from the hotspot, indicating the direction and speed of plate motion.`
  },
  {
    question: `<p>A region with seasonal rainfall experiences flash flooding after land use changes, including deforestation and urbanization. Which of the following best explains the increase in flooding?</p>`,
    choices: [
      "Urban areas increase evapotranspiration and promote runoff storage.",
      "Deforestation reduces infiltration and increases surface runoff.",
      "The increase in trees slows water movement and prevents erosion.",
      "Urbanization enhances groundwater recharge through pervious surfaces."
    ],
    correctAnswer: 1,
    hint: "What happens to water movement when trees are removed?",
    explanation: `Trees help absorb and slow down water. Deforestation removes this buffer, reducing infiltration and increasing runoff. Urbanization further adds impervious surfaces like roads, intensifying flood risk.`
  },
  {
    question: `<p>Wind data at the equator shows a consistent east-to-west flow of surface winds. Which atmospheric phenomenon is responsible for this pattern?</p>`,
    choices: [
      "The Coriolis effect and the presence of Hadley cells",
      "Ozone thinning near the poles",
      "Magnetic field interactions with solar radiation",
      "Gravity-induced atmospheric compression"
    ],
    correctAnswer: 0,
    hint: "Think about how Earth’s rotation affects wind.",
    explanation: `The Coriolis effect deflects moving air due to Earth’s rotation, causing easterly trade winds near the equator. These winds are part of the Hadley cell circulation system, which drives major wind patterns in the tropics.`
  },
{
    question: `<p>Following a major El Niño event, a South American fishery saw a drastic decline in catch. Which of the following best explains the ecological mechanism behind this collapse?</p>`,
    choices: [
      "Warmer surface waters during El Niño reduce upwelling, lowering nutrient levels that support the base of the food chain.",
      "La Niña increases hurricane activity that disrupts fish migration patterns in the Southern Hemisphere.",
      "Increased volcanic activity causes mass fish die-offs due to ash deposits in marine environments.",
      "El Niño causes a rise in salinity that increases predator density, decreasing fish populations."
    ],
    correctAnswer: 0,
    hint: "What does El Niño do to ocean currents and nutrients off the South American coast?",
    explanation: `El Niño suppresses upwelling near the South American west coast, which limits nutrient availability in surface waters. This affects phytoplankton populations, which in turn disrupt the entire marine food web and collapse fisheries.`
  },
  {
    question: `<p>Which of the following scenarios best illustrates how the Coriolis effect influences atmospheric circulation?</p>`,
    choices: [
      "Air masses in the Northern Hemisphere are deflected to the right, resulting in clockwise cyclonic patterns.",
      "Earth’s magnetic field diverts high-altitude solar radiation toward the poles.",
      "Jet streams form due to changes in atmospheric pressure at low altitudes.",
      "Ocean gyres flow in circular patterns due to lunar gravitational pull."
    ],
    correctAnswer: 0,
    hint: "Think about air movement direction in each hemisphere due to Earth's rotation.",
    explanation: `The Coriolis effect causes moving air to deflect right in the Northern Hemisphere and left in the Southern Hemisphere. This results in clockwise wind patterns in the north and counterclockwise in the south, especially in large storm systems.`
  },
  {
    question: `<p>A volcanic eruption releases ash and aerosols into the atmosphere. Which of the following is a likely short-term effect on Earth’s climate?</p>`,
    choices: [
      "A temporary decrease in global temperatures due to reflection of solar radiation",
      "A rapid increase in sea level from ash melting glaciers",
      "Formation of persistent low-pressure systems in equatorial zones",
      "Permanent decrease in carbon dioxide levels due to ash absorption"
    ],
    correctAnswer: 0,
    hint: "Think about how atmospheric particles affect sunlight.",
    explanation: `Ash and aerosols increase Earth's albedo by reflecting sunlight back into space, leading to short-term cooling. While volcanic eruptions can emit CO₂, the dominant effect in the short term is cooling from reduced solar radiation reaching Earth’s surface.`
  },
  {
    question: `<p>A tectonic plate boundary is identified as having a trench on one side and a volcanic arc on the other. What type of boundary is this and what process is occurring?</p>`,
    choices: [
      "Transform boundary with horizontal movement of crust",
      "Convergent boundary where oceanic crust subducts beneath continental crust",
      "Divergent boundary where magma forms new crust",
      "Hotspot where lithosphere melts into magma from below"
    ],
    correctAnswer: 1,
    hint: "Trenches and volcanic arcs form under one specific tectonic interaction.",
    explanation: `At a convergent boundary, dense oceanic crust subducts beneath lighter continental crust. This process creates deep oceanic trenches and volcanic arcs on the overriding plate due to rising magma from the subduction zone.`
  },
  {
    question: `<p>A region in India experiences heavy rainfall during the summer due to seasonal wind shifts. What is the term for this type of climate pattern?</p>`,
    choices: [
      "Hadley circulation",
      "Polar vortex",
      "Monsoon",
      "El Niño"
    ],
    correctAnswer: 2,
    hint: "It’s a seasonal pattern linked to wind reversal and precipitation.",
    explanation: `Monsoons are seasonal wind shifts that cause heavy rain in summer and dry conditions in winter. In India, moist oceanic air moves inland in summer, rises over the subcontinent, and brings intense rainfall vital for agriculture.`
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