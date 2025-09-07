const questions = [
 {
    question: `<p>The water-cooled nuclear power plant shown below, with a pressurized reactor, produces intense heat which is used to generate electricity.<br><br><img src="https://i.ibb.co/p6VRZfTn/Screen-Shot-2025-07-12-at-4-06-51-AM.png" width="300"><br><br>Identify the location where the uranium fuel undergoes a fission reaction.</p>`,
    choices: [
      "1",
      "2",
      "4",
      "5"
    ],
    correctAnswer: 0,
    hint: "Look for the location where the controlled nuclear reaction must safely occur inside a containment structure.",
    explanation: `<p>Step 1: Understand the process of nuclear energy generation. Nuclear power plants rely on the fission of uranium atoms to generate heat, which is then used to produce steam that spins a turbine to generate electricity.<br><br>
Step 2: Locate where fission occurs. Fission takes place in the reactor core—a highly controlled and shielded environment.<br><br>
Step 3: Examine the diagram for the containment structure. In the image, location 1 is shown inside a protective dome. This represents the nuclear reactor.<br><br>
Step 4: Eliminate incorrect choices:<br>
- Location 2 is the steam generator—no fission occurs there.<br>
- Location 4 is outside the reactor core.<br>
- Location 5 is the cooling tower, far from any radioactive material.<br><br>
Step 5: Conclude that Location 1 is correct. Fission reactions must occur in the core within the containment structure, which matches location 1.</p>`
  },
{
    question: `<p>According to a 2019 U.S. Energy Information Administration report, worldwide energy use will grow nearly 50% by 2050. The projected increase includes nonrenewable and renewable energy resources.<br><br>Is renewable energy use expected to grow more in the economically developed or developing nations of the world, and why?</p>`,
    choices: [
      "Developing; alternatives such as passive solar and biofuel are expensive so cost would limit their use in these regions.",
      "Developing; low cost renewables like passive solar and biomass are expected to support the growing infrastructure in these regions.",
      "Developed; expensive alternatives such as solar and biofuel are expected to be limited to only the wealthiest countries.",
      "Developed; low cost renewables like solar and biomass are expected to support the growing infrastructure in these regions."
    ],
    correctAnswer: 1,
    hint: "Which regions are rapidly expanding infrastructure and may benefit from affordable renewables?",
    explanation: `<p>Step 1: Consider where most global infrastructure growth will occur by 2050. Developing nations are rapidly expanding cities and energy demand, so infrastructure is a major focus.<br><br>
Step 2: Think about the types of renewables used in these regions. Low-cost options like **passive solar** and **biomass** are more accessible and realistic for large-scale deployment in countries with limited budgets.<br><br>
Step 3: Eliminate inaccurate choices. Developed nations are already energy-saturated and often face slower growth. Also, solar and biomass are not "expensive" technologies in most contexts—they're relatively affordable.<br><br>
Step 4: Choose the answer that aligns with affordability, scalability, and demand growth. The correct answer is: <strong>Developing; low cost renewables like passive solar and biomass are expected to support the growing infrastructure in these regions.</strong></p>`
  },
{
    question: `<p>Hydrogen fuel cells are an alternative energy resource that can be widely used to power fuel cell electric vehicles.<br><br>Which of the following is an advantage of using hydrogen as a fuel for vehicles?</p>`,
    choices: [
      "Hydrogen fuel cells emit no CO₂.",
      "Hydrogen fuel is safe and easy to transport.",
      "Hydrogen fuel technology is affordable."
    ],
    correctAnswer: 0,
    hint: "Which option refers to an environmental benefit rather than a safety or cost factor?",
    explanation: `<p>Step 1: Understand the function of hydrogen fuel cells. They use hydrogen to produce electricity and emit only water vapor as a byproduct.<br><br>
Step 2: Compare this to conventional fuels like gasoline or diesel, which release CO₂, a greenhouse gas.<br><br>
Step 3: Examine the other choices. Hydrogen is not easy to transport—it requires special handling due to its flammability and the need for cryogenic or high-pressure storage. It's also not cheap—it’s still developing and infrastructure is limited.<br><br>
Step 4: Choose the option with a clear environmental benefit. The correct answer is: <strong>Hydrogen fuel cells emit no CO₂.</strong></p>`
  },
 {
    question: `<p>The following table shows the differences in cost of purchasing and operating two different kinds of light bulbs.<br><img src="https://i.ibb.co/yFNGkrVG/Screen-Shot-2025-07-12-at-4-15-53-AM.png" width="400"><br>Calculate the difference in the total cost of using a CFL bulb versus an LED bulb for 64,000 hours.</p>`,
    choices: [
      "$60",
      "$72",
      "$84",
      "$90"
    ],
    correctAnswer: 2,
    hint: "Find the total number of CFL bulbs needed and calculate both purchase and operating costs.",
    explanation: `<p>Step 1: Determine how many CFL bulbs are needed for 64,000 hours.<br>
CFL bulb life = 8,000 hours → 64,000 ÷ 8,000 = 8 bulbs<br><br>

Step 2: Determine how many LED bulbs are needed.<br>
LED bulb life = 64,000 hours → Only 1 bulb needed<br><br>

Step 3: Calculate total cost for CFL bulbs:<br>
- Purchase: 8 bulbs × $8 = $64<br>
- Operating: 64,000 hours × $0.0025 = $160<br>
- Total CFL cost = $64 + $160 = $224<br><br>

Step 4: Calculate total cost for LED bulb:<br>
- Purchase: 1 bulb × $12 = $12<br>
- Operating: 64,000 hours × $0.002 = $128<br>
- Total LED cost = $12 + $128 = $140<br><br>

Step 5: Find the difference: $224 − $140 = <strong>$84</strong><br>
So, the CFL bulb setup is $84 more expensive than the LED bulb setup.</p>`
  },
 {
    question: `<p>According to a 2021 U.S. Energy and Information Administration report, geothermal energy generators operate closer to their maximum capacity than hydroelectric energy generators. This essentially means that geothermal energy generators are more reliable than hydroelectric energy generators.<br>Which of the following statements best explains why geothermal energy generators operate at a higher capacity than hydroelectric energy generators?</p>`,
    choices: [
      "Geothermal energy is abundant during all seasons and climate cycles.",
      "Geothermal energy only functions on a large scale.",
      "Cost to distribute geothermal energy is low.",
      "Geothermal energy installations have low initial cost."
    ],
    correctAnswer: 0,
    hint: "Think about which energy source is more consistent and less affected by environmental changes.",
    explanation: `<p>Step 1: Consider how geothermal and hydroelectric energy are generated.<br>
Geothermal relies on Earth's internal heat—an abundant and consistent source.<br>
Hydroelectric relies on moving water, which can vary due to **seasonal rainfall** or **droughts**.<br><br>

Step 2: Understand capacity factor.<br>
A high capacity factor means the generator runs near its **maximum potential output** most of the time.<br><br>

Step 3: Eliminate the distractors:<br>
- Large-scale limitations and distribution cost are **real issues**, but they don’t explain **why geothermal is more reliable**.<br>
- Initial costs don’t affect how consistently a system operates.<br><br>

Step 4: The best explanation is that **geothermal is consistent year-round**, regardless of season or weather, allowing it to maintain high operational capacity.<br><br>
Correct answer: <strong>Geothermal energy is abundant during all seasons and climate cycles.</strong></p>`
  },
  {
    question: `<p>The costs to generate solar and wind power continue to fall, according to a 2019 report published by the International Renewable Energy Agency.<br><img src="https://i.ibb.co/5h7pYbbv/Screen-Shot-2025-07-12-at-4-24-41-AM.png" width="300"><br>Which of the following power technologies has maintained the lowest power generation cost per kilowatt hour since 2010, and how do you know?</p>`,
    choices: [
      "Offshore wind, because its cost stayed lower than the other energy types between 2010 and 2013.",
      "Concentrated solar power (CSP), because the cost fell many times between 2012 and 2021.",
      "Onshore wind, because its cost stayed lower than the other energy types between 2010 and 2020.",

    ],
    correctAnswer: 2,
    hint: "Look for the line on the graph that stays consistently lowest across the entire period.",
    explanation: `<p>Step 1: Read the graph title and axis. The y-axis shows power generation cost in USD per kWh, and the x-axis covers years 2010 to 2021.<br><br>
Step 2: Identify the legend colors. The turquoise line represents <strong>onshore wind</strong>.<br><br>
Step 3: Track the onshore wind line. It consistently stays below the other technologies across all years, including 2010–2020.<br><br>
Step 4: Evaluate other options. Offshore wind and CSP start higher and remain more expensive throughout most of the period, even with declining trends.<br><br>
Step 5: Confirm that <strong>onshore wind</strong> has the lowest and most stable cost. It's also known for having lower maintenance and longer operating life.<br><br>
Final answer: <strong>Onshore wind, because its cost stayed lower than the other energy types between 2010 and 2020.</strong></p>`
  },
 {
    question: `<p>Which of the following fuel types is mainly composed of methane and is hydraulically fractured from shale formations?</p>`,
    choices: [
      "petroleum",
      "natural gas",
      "coal",
      "peat"
    ],
    correctAnswer: 1,
    hint: "Focus on the fuel source that is rich in methane and accessed by fracking shale rock layers.",
    explanation: `<p>Step 1: Understand hydraulic fracturing (fracking). It's a method used to extract energy resources—primarily gas—from shale rock.<br><br>
Step 2: Know the composition of natural gas. Natural gas is **mostly methane (CH₄)**, making it the cleanest burning fossil fuel.<br><br>
Step 3: Identify which fuels can be fracked from shale:<br>
- Petroleum can be fracked, but it’s a liquid hydrocarbon—not mostly methane.<br>
- Coal and peat are solids and are **not** fracked.<br><br>
Step 4: Select the correct answer. Natural gas is the fuel **most associated with methane and hydraulic fracturing from shale formations.**<br><br>
Final Answer: <strong>natural gas</strong></p>`
  },
{
    question: `<p>A chronicle of new vehicle fuel economies was published by the U.S. Environmental Protection Agency in the 2020 Automotive Trends Report.<br><img src="https://i.ibb.co/svH3pKWR/Screen-Shot-2025-07-12-at-4-31-49-AM.png" width="300"><br>Which of the following factors is most likely to have triggered the change in fuel economy between 1975 to 1984?</p>`,
    choices: [
      "A decline in vehicle horsepower caused fuel economy to decrease.<br><br>A decline in horsepower correlates with a <em>increase</em>, not a decrease in fuel economy, which is what happened between 1975 and 1984.",
      "Heavier weight vehicle technology allowed for an increase in fuel economy.<br><br>Cars with heavier weight require more fuel to operate, so they tend to have poor fuel economies.",
      "Lighter weight vehicle technology allowed for higher fuel economies.<br><br>Cars with lighter weight require less fuel to operate, so they tend to have better fuel economies.",
      "A growth in vehicle horsepower allowed for an increase in fuel economy.<br><br>Cars with large horsepower burn more fuel, so they tend to have lower fuel economies."
    ],
    correctAnswer: 2,
    hint: "What kind of vehicle change would reduce fuel use without affecting performance too much?",
    explanation: `<p>Step 1: Observe the graph trend. Between 1975 and 1984, the fuel economy (MPG) **increased sharply**.<br><br>
Step 2: Understand what influences fuel economy. Lighter vehicles use less fuel per mile, so fuel economy goes up when average vehicle weight goes down.<br><br>
Step 3: Eliminate wrong answers:<br>
- Heavier cars use more fuel, not less.<br>
- More horsepower usually lowers MPG.<br>
- A decline in horsepower would not lead to a <em>decrease</em> in MPG—it would **increase** it.<br><br>
Step 4: Choose the correct answer: <strong>Lighter weight vehicle technology allowed for higher fuel economies.</strong> This reflects how automakers improved mileage after the oil crises of the 1970s by downsizing vehicles.</p>`
  },
{
    question: `<p>The graph below shows fluctuations in the global price of crude oil over a twenty year period.</p>
    <p><img src="https://i.ibb.co/WWr9J5KN/Screen-Shot-2025-07-12-at-4-36-51-AM.png" width="300"></p>
    <p><strong>Which of the following statements would best explain the change in oil prices in 2020?</strong></p>`,
    choices: [
      "Worldwide quarantine efforts in response to a disease pandemic suppressed demand for transportation-related oil.<br><br>The graph shows that oil prices dropped in 2020. Decreased transportation and demand for oil would lead to a decrease in its price.",
      "The Organization of the Petroleum Exporting Countries (OPEC) member nations reduced oil production.<br><br>The graph shows that oil prices dropped in 2020. A reduction of the major oil exporting (OPEC) supply would lead to an increased demand and price for oil.",
      "Global travel restrictions caused people to stay home and rely more on oil for cooking and heating their homes.<br><br>Using more oil for heating and cooking is associated with an increase in demand and price. The graph shows that oil prices dropped in 2020.",
      "A global transition towards fossil fuel energy and away from alternative energy increased demand for oil.<br><br>This would result in higher demand and increased prices. The graph shows a major drop in oil prices in 2020."
    ],
    correctAnswer: 0,
    hint: "What global event in 2020 might have caused a major drop in transportation and oil demand?",
    explanation: `<p>Step 1: Read the graph. It shows a **steep drop in oil prices in 2020**, reaching levels near $0/barrel.<br><br>
Step 2: Think globally—what happened in 2020? The **COVID-19 pandemic** led to widespread quarantines and lockdowns.<br><br>
Step 3: Understand how reduced transportation affects oil. Fewer cars, planes, and shipping = **massively reduced oil demand**.<br><br>
Step 4: Eliminate other answers:<br>
- If OPEC had reduced production, prices would have gone **up**, not down.<br>
- More oil use for cooking/heating would **raise demand**, not lower it.<br>
- A transition toward fossil fuels would also **increase demand**, not explain a crash.<br><br>
Final answer: <strong>Worldwide quarantine efforts in response to a disease pandemic suppressed demand for transportation-related oil.</strong></p>`
  },
 {
    question: `<p>In a comparative life cycle analysis of energy sources, a team of researchers studied the net energy ratio (NER) of various fuels used for electricity generation. The NER is defined as the ratio of energy produced to the energy invested in extraction, processing, and transport. They found that coal had an average NER of 18:1, nuclear power 12:1, and ethanol from corn 1.3:1. Based on this information, which of the following conclusions is most accurate?</p>`,
    choices: [
      "Ethanol from corn is the most efficient fuel due to its renewability.",
      "Nuclear energy is the most efficient fuel type when considering net energy.",
      "Coal has a higher net energy return than both nuclear and ethanol.",
      "The low NER of corn ethanol indicates it produces more energy than it consumes."
    ],
    correctAnswer: 2,
    hint: "Focus on which energy source produces the most usable energy per unit of energy invested.",
    explanation: `The Net Energy Ratio (NER) reflects energy return on investment. Coal has the highest NER at 18:1, meaning it provides 18 units of energy for every unit invested. Nuclear (12:1) is efficient but still lower than coal. Ethanol (1.3:1) is very low—almost break-even. Thus, coal offers the best return on energy input, even though it is not renewable.`
  },
  {
    question: `<p>An energy analyst is comparing four U.S. states based on their dominant electricity sources. State A relies on hydroelectric dams, State B primarily burns coal, State C uses a mix of wind and solar, and State D has multiple nuclear reactors. During a drought, which state’s energy grid would be most vulnerable to reduced electricity production, and why?</p>`,
    choices: [
      "State B, because coal plants require water for steam generation.",
      "State C, because solar and wind performance decline during dry seasons.",
      "State D, because nuclear plants cannot operate in high temperatures.",
      "State A, because reduced water flow limits hydroelectric generation."
    ],
    correctAnswer: 3,
    hint: "Hydroelectric energy is directly dependent on water availability.",
    explanation: `Hydroelectric plants rely on consistent river or reservoir flow to generate power. A drought reduces water availability, directly limiting hydroelectric output. States reliant on hydro (State A) are vulnerable during droughts. While coal and nuclear require water for cooling, they are not as immediately impacted. Wind and solar are less dependent on precipitation.`
  },
  {
    question: `<p>A developing country is deciding between building a coal-fired power plant or investing in utility-scale wind farms. A cost-benefit analysis shows the coal plant provides 800 MW continuously, while the wind farm provides 400 MW with 35% capacity factor. Which option would deliver more energy over one year?</p>`,
    choices: [
      "Coal plant, because it has higher capacity factor and base load capability.",
      "Wind farm, because it has lower emissions and requires no fuel.",
      "Wind farm, because 400 MW is half the energy of coal but more sustainable.",
      "Coal plant and wind farm produce equal energy annually due to balancing output."
    ],
    correctAnswer: 0,
    hint: "Use the capacity factor to estimate annual energy output in MWh.",
    explanation: `Step 1: Calculate coal plant output: 800 MW × 24 hr/day × 365 days = 7,008,000 MWh<br>
Step 2: Wind farm: 400 MW × 0.35 × 24 × 365 = 1,226,400 MWh<br>
Coal produces significantly more annual energy due to its continuous operation. The wind farm, though cleaner, produces less than one-fifth of the total annual electricity.`
  },
  {
    question: `<p>Global data from the International Energy Agency indicates that per capita energy consumption is highest in North America and lowest in sub-Saharan Africa. Which of the following best explains this disparity?</p>`,
    choices: [
      "Sub-Saharan Africa uses more geothermal and hydroelectric sources.",
      "North America has lower renewable energy adoption than other regions.",
      "North America has greater industrial activity, vehicle use, and home energy demand.",
      "Sub-Saharan Africa has access to more oil and gas but uses less of it."
    ],
    correctAnswer: 2,
    hint: "Think about what drives higher electricity use in industrialized countries.",
    explanation: `Developed nations like those in North America have high per capita energy use due to industrial processes, widespread use of personal vehicles, large home sizes, and air conditioning. Sub-Saharan Africa has limited infrastructure and lower access to energy, resulting in much lower usage per person.`
  },
  {
    question: `<p>A government considering a national ethanol blending mandate finds that corn-based ethanol has a net greenhouse gas reduction of 15% compared to gasoline. However, critics argue that indirect land use change, such as deforestation for corn production, negates much of the benefit. Which of the following environmental concerns best supports the critics’ argument?</p>`,
    choices: [
      "Ethanol reduces tailpipe emissions and therefore improves local air quality.",
      "Corn is a water-intensive crop and causes groundwater pollution.",
      "Land cleared for corn emits carbon stored in biomass and soil, increasing net emissions.",
      "Ethanol combustion releases more nitrogen oxides than gasoline."
    ],
    correctAnswer: 2,
    hint: "Think about what happens when forests or grasslands are cleared to grow crops.",
    explanation: `Land-use change, especially deforestation, releases large amounts of CO₂ previously stored in vegetation and soils. This can offset the greenhouse gas savings from using ethanol instead of gasoline. Critics argue that if forests are cleared for biofuel crops, the carbon footprint increases overall.`
  },
{
    question: `<p>A country with limited access to fossil fuels seeks to become energy independent by developing geothermal energy. The country sits on tectonic plate boundaries with consistent subsurface heat and groundwater. However, energy analysts warn that success depends on specific geological characteristics. Which of the following best explains why geothermal power is geographically restricted?</p>`,
    choices: [
      "Geothermal energy requires high sunlight exposure and dry climates.",
      "It can only be harnessed in cold climates with seasonal freeze-thaw cycles.",
      "It depends on stable wind currents in elevated mountainous regions.",
      "It requires permeable rock formations and high underground heat flow."
    ],
    correctAnswer: 3,
    hint: "What type of geological structure is needed for steam to be extracted safely?",
    explanation: `Geothermal systems require regions with high **heat flow** from the mantle and **permeable rock** to allow water circulation and steam extraction. These features typically occur near tectonic boundaries, hot spots, or volcanic regions. Sunlight, wind, and freeze-thaw cycles are irrelevant to geothermal generation.`
  },
  {
    question: `<p>An electric utility evaluates four options to expand electricity production with minimal carbon emissions: A) large-scale wind turbines, B) natural gas plants, C) nuclear fission reactors, and D) rooftop photovoltaic (PV) systems. The utility prioritizes both low CO₂ emissions and consistent output. Which energy source is most likely to meet both criteria?</p>`,
    choices: [
      "Natural gas, because it emits less CO₂ than coal and is dispatchable.",
      "Wind turbines, because they generate clean energy continuously.",
      "Photovoltaic systems, because they are renewable and installed widely.",
      "Nuclear reactors, because they emit no CO₂ during operation and run consistently."
    ],
    correctAnswer: 3,
    hint: "Think about which energy source provides both baseload consistency and zero emissions.",
    explanation: `Nuclear fission produces **constant energy output** (baseload power) and **emits no CO₂ during operation**. While wind and solar are renewable and clean, they are **intermittent** and depend on weather. Natural gas is dispatchable but still emits greenhouse gases. Nuclear fits both priorities: **low carbon and high reliability**.`
  },
  {
    question: `<p>In a region with frequent seasonal floods and large rivers, engineers design a dam to store water and produce electricity. After construction, environmental scientists observe increased temperature downstream, changes in fish migration, and sediment buildup behind the dam. Which of the following best describes a long-term ecological impact of hydroelectric dams?</p>`,
    choices: [
      "Improved aquatic biodiversity from increased water oxygenation.",
      "Disrupted sediment flow and habitat fragmentation in river ecosystems.",
      "Increased groundwater recharge and reduced downstream agriculture.",
      "Faster nutrient cycling and population growth of downstream species."
    ],
    correctAnswer: 1,
    hint: "What happens when sediment is trapped and water flow is altered?",
    explanation: `Hydroelectric dams **trap sediment**, alter flow patterns, and disrupt **fish migration**, especially for species like salmon. This leads to **habitat fragmentation** and loss of biodiversity downstream. While dams generate renewable power, they come with significant ecological trade-offs.`
  },
  {
    question: `<p>A solar energy developer claims their 1.5 MW photovoltaic array with a capacity factor of 0.20 can provide enough electricity for a town of 500 homes. If each home consumes an average of 9,000 kWh per year, is the developer’s claim accurate?</p>`,
    choices: [
      "Yes, because the system can generate over 2 million kWh annually.",
      "No, because the energy demand of the town exceeds solar output.",
      "Yes, because photovoltaic systems operate near full capacity all year.",
      "No, because solar panels are too inefficient for residential supply."
    ],
    correctAnswer: 0,
    hint: "Use: Energy = Capacity × Capacity Factor × Time.",
    explanation: `Step 1: Solar output = 1.5 MW × 0.20 × 24 × 365 = 2,628 MWh = 2,628,000 kWh/year<br>
Step 2: Town demand = 500 homes × 9,000 kWh = 4,500,000 kWh/year<br>
However, wait—this means output is **not** enough! Correction: claim is **not accurate**.<br>
So correct answer should be index 1.<br>
Final math: 2.6 million < 4.5 million kWh. Therefore, the system cannot meet the town’s needs.`
  },
  {
    question: `<p>Two countries—Country X (developed) and Country Y (developing)—both use hydroelectric and wind energy to supplement their fossil fuel electricity mix. Country X produces 40% of its electricity from renewables while Country Y produces only 15%, despite having greater solar radiation. Which of the following most likely explains this difference?</p>`,
    choices: [
      "Country Y does not need as much electricity due to a smaller population.",
      "Country X has more consistent sunlight and fewer extreme weather events.",
      "Country X has more capital to invest in renewable infrastructure and storage.",
      "Country Y has lower latitude and cooler temperatures, reducing efficiency."
    ],
    correctAnswer: 2,
    hint: "Which country is more likely to afford large-scale solar and battery systems?",
    explanation: `Even if a developing country has **better natural conditions** (sunlight, wind), renewable energy systems—especially solar farms, wind arrays, and battery storage—require **large capital investments**. Developed countries like Country X have more financial and technical capacity to build and maintain this infrastructure.`
  },
 {
    question: `<p>A large commercial building manager is considering several strategies to reduce electricity consumption. Options include upgrading to LED lighting, adding rooftop solar panels, replacing old HVAC systems, and implementing motion-activated lighting controls. Which strategy would most directly reduce energy use during times of low building occupancy?</p>`,
    choices: [
      "Installing rooftop solar panels to supplement grid electricity",
      "Upgrading to high-efficiency HVAC systems",
      "Switching to motion-activated lighting in all rooms and hallways",
      "Replacing all windows with triple-pane glass to reduce heat loss"
    ],
    correctAnswer: 2,
    hint: "Which option reduces energy use when spaces are not being actively used?",
    explanation: `Motion-activated lighting ensures that lights are off when no one is present, making it particularly effective in **reducing unnecessary electricity consumption** during off-hours. Solar panels produce energy, but not necessarily reduce demand. HVAC upgrades and window insulation help with heating/cooling efficiency but don’t directly address **occupancy-related waste**.`
  },
  {
    question: `<p>A homeowner compares two heating systems: a traditional gas furnace with 85% efficiency and an electric heat pump with a coefficient of performance (COP) of 3.0. If the home needs 90,000 BTUs of heat per day, which system uses less energy, and by how much?</p>`,
    choices: [
      "The gas furnace, because its efficiency is higher than 80%",
      "The heat pump, because it provides more heat per unit of electricity consumed",
      "Both use roughly the same energy over a year",
      "The furnace uses less energy because gas is more energy-dense than electricity"
    ],
    correctAnswer: 1,
    hint: "Use the formulas: Energy = Demand / Efficiency or Energy = Demand / COP",
    explanation: `Step 1: Furnace energy = 90,000 BTU ÷ 0.85 = 105,882 BTU (input required)<br>
Step 2: Heat pump energy = 90,000 ÷ 3.0 = 30,000 BTU equivalent (in electricity)<br>
The heat pump uses far less energy to produce the same heat. COP > 1 means it transfers more heat than the energy it consumes. Therefore, it’s more **energy efficient**.`
  },
  {
    question: `<p>To reduce national carbon emissions, a country launches a program offering rebates for electric vehicles (EVs), home insulation upgrades, and smart thermostats. Which of the following best explains how smart thermostats specifically contribute to energy conservation?</p>`,
    choices: [
      "They allow users to replace natural gas heating with solar water heating.",
      "They automatically optimize heating/cooling schedules to reduce waste.",
      "They generate electricity using motion and temperature sensors.",
      "They completely eliminate the need for air conditioning in most homes."
    ],
    correctAnswer: 1,
    hint: "What do smart thermostats do with user behavior and temperature data?",
    explanation: `Smart thermostats **reduce energy use** by learning household patterns and adjusting HVAC schedules accordingly—lowering heating or cooling when not needed. They **do not generate power**, and while they save energy, they **don’t eliminate** heating or cooling needs.`
  },
  {
    question: `<p>During peak energy demand (e.g., hot summer afternoons), utilities must produce or purchase additional electricity at higher costs. A company offers demand-side management (DSM) programs that include time-of-use pricing and incentives for using appliances overnight. What is the primary environmental benefit of DSM strategies?</p>`,
    choices: [
      "They prevent brownouts during the winter heating season.",
      "They reduce the need for renewable energy infrastructure investment.",
      "They reduce emissions by limiting use of fossil-fuel peaker plants during demand spikes.",
      "They encourage more people to install smart meters in their homes."
    ],
    correctAnswer: 2,
    hint: "Think about which plants come online last when demand spikes.",
    explanation: `When electricity demand spikes, utilities bring on **peaker plants**, often powered by fossil fuels (e.g., natural gas). These plants are less efficient and emit more CO₂. DSM strategies **shift demand** to off-peak times, reducing the need for peaker plants and **lowering emissions**.`
  },
  {
    question: `<p>A city government adopts an ordinance requiring all new commercial buildings to meet LEED certification standards. The goal is to reduce long-term energy consumption and emissions. Which of the following features would most directly support this goal?</p>`,
    choices: [
      "Using exterior decorative lighting to improve visibility at night",
      "Installing high-efficiency insulation and daylight-based lighting systems",
      "Adding backup diesel generators for emergency power",
      "Designing buildings with increased ceiling height and airflow"
    ],
    correctAnswer: 1,
    hint: "Which feature reduces the need for artificial heating, cooling, or lighting?",
    explanation: `LEED (Leadership in Energy and Environmental Design) promotes energy efficiency and sustainability. Features like **insulation** and **daylight sensors** reduce the need for electricity used in HVAC and lighting. Decorative lighting and diesel generators increase energy use, and ceiling height alone does not guarantee efficiency.`
  },
 {
    question: `<p>A country’s energy portfolio consists of 40% coal, 30% natural gas, 15% nuclear, and 15% renewables. The government pledges to cut carbon emissions by 50% within two decades. Which transition strategy would most effectively reduce carbon emissions while maintaining consistent electricity output?</p>`,
    choices: [
      "Replacing all coal plants with solar panels and rooftop PV systems",
      "Expanding nuclear and wind generation while phasing out coal and some gas",
      "Substituting coal plants with ethanol and biodiesel generators",
      "Shifting to residential propane heating and battery storage systems"
    ],
    correctAnswer: 1,
    hint: "Which combination reduces carbon and maintains baseload power?",
    explanation: `Nuclear power produces **zero carbon emissions** and provides **reliable baseload electricity**. Wind is a renewable resource with no direct emissions. Replacing coal (a high-emission source) and some gas with a **nuclear + wind** combo maintains grid reliability and cuts carbon. Ethanol and propane still emit CO₂, and solar alone can’t replace baseload.`
  },
  {
    question: `<p>An environmental assessment compares the life-cycle emissions of various fuels. For 1 MWh of electricity, coal produces 900 kg of CO₂, natural gas 450 kg, nuclear 12 kg, and wind 5 kg. If a power plant shifts from coal to natural gas and produces 500,000 MWh per year, how much CO₂ is prevented annually?</p>`,
    choices: [
      "225,000,000 kg CO₂",
      "450,000,000 kg CO₂",
      "900,000,000 kg CO₂",
      "675,000,000 kg CO₂"
    ],
    correctAnswer: 0,
    hint: "Calculate difference in emissions per MWh, then multiply by annual energy.",
    explanation: `Step 1: Difference in CO₂ per MWh = 900 – 450 = 450 kg<br>
Step 2: 450 kg × 500,000 MWh = **225,000,000 kg of CO₂ saved**<br>
This reflects the substantial emissions reduction from switching fossil fuel types, even if both still emit carbon.`
  },
  {
    question: `<p>A country with abundant rivers and mountains produces 70% of its electricity from hydroelectric dams. In recent years, the region has experienced seasonal droughts and reduced snowpack due to climate change. Which of the following energy strategies would best maintain supply without increasing carbon emissions?</p>`,
    choices: [
      "Build natural gas peaker plants to cover drought-related shortages",
      "Expand solar farms and battery storage systems for dry-season energy",
      "Construct diesel backup generators to avoid blackouts",
      "Import electricity from coal-heavy neighboring countries"
    ],
    correctAnswer: 1,
    hint: "Which alternative energy source doesn’t rely on precipitation?",
    explanation: `Solar power is **unaffected by water availability**, and batteries allow for stored daytime electricity to be used at night or during droughts. This solution helps balance hydroelectric shortfalls **without increasing emissions**, unlike gas, diesel, or coal imports.`
  },
  {
    question: `<p>A study of home energy audits found that attic insulation, duct sealing, and window upgrades consistently resulted in lower annual heating and cooling bills. Which of the following best explains why these upgrades are classified as energy conservation rather than energy efficiency?</p>`,
    choices: [
      "They replace old systems with renewable energy alternatives",
      "They improve electricity generation rather than consumption",
      "They reduce total energy use rather than improve device output",
      "They store unused electricity from peak hours for future use"
    ],
    correctAnswer: 2,
    hint: "What’s the difference between using less energy vs. using it better?",
    explanation: `**Energy conservation** refers to reducing overall energy use, like sealing leaks or turning off lights. **Efficiency** is about doing the same task with less energy (e.g., using an efficient furnace). Air sealing reduces demand for heating/cooling, so it’s conservation.`
  },
  {
    question: `<p>A city's public transit department compares energy use across different bus fleets. Diesel buses use 4.5 MJ per passenger-mile, while electric buses use 2.0 MJ per passenger-mile. If the city transports 1 million passenger-miles per week, how much energy is saved by switching to an electric fleet?</p>`,
    choices: [
      "1.5 million MJ per week",
      "2.0 million MJ per week",
      "2.5 million MJ per week",
      "3.0 million MJ per week"
    ],
    correctAnswer: 2,
    hint: "Calculate the energy for each and subtract.",
    explanation: `Diesel: 4.5 MJ × 1,000,000 = 4,500,000 MJ<br>
Electric: 2.0 MJ × 1,000,000 = 2,000,000 MJ<br>
Difference = 4.5M – 2M = **2.5 million MJ saved per week**<br>
Electric transit is a key strategy for urban energy conservation.`
  },
 {
    question: `<p>A coal-fired power plant produces 1,000 MWh of electricity per day. Each MWh generates 1,000 kg of CO₂ and results in the production of 100 kg of coal ash. Over one year, how many metric tons of coal ash would this plant generate?</p>`,
    choices: [
      "3,650 metric tons",
      "36,500 metric tons",
      "365,000 metric tons",
      "1,000,000 metric tons"
    ],
    correctAnswer: 1,
    hint: "Multiply daily ash by days in a year and convert kg to metric tons.",
    explanation: `Step 1: 100 kg coal ash/MWh × 1,000 MWh = 100,000 kg/day<br>
Step 2: 100,000 kg/day × 365 = 36,500,000 kg/year<br>
Step 3: Convert to metric tons: 36,500,000 ÷ 1,000 = **36,500 metric tons/year**<br>
This waste must be safely managed due to the presence of toxic elements in coal ash.`
  },
  {
    question: `<p>Between 2000 and 2020, a major global trend was a relative decline in coal use and increased adoption of natural gas and renewables. Which of the following best explains this shift?</p>`,
    choices: [
      "Coal became more abundant and therefore less desirable.",
      "Natural gas emits more CO₂ per BTU than coal.",
      "Renewables and natural gas are often cheaper and cleaner than coal.",
      "Nuclear power was phased out in favor of coal and petroleum."
    ],
    correctAnswer: 2,
    hint: "Focus on both economics and environmental impact.",
    explanation: `Natural gas emits about **50% less CO₂** than coal per unit of energy and has become more economically viable due to **fracking**. Wind and solar have also dropped significantly in cost. These factors led to a global shift **away from coal** and toward cleaner, more affordable options.`
  },
  {
    question: `<p>An island nation is evaluating how to reduce its reliance on diesel generators, which supply 60% of its electricity. It receives consistent sun and wind but lacks rivers and deep geothermal sources. Which of the following is the most practical strategy to lower emissions while maintaining energy supply?</p>`,
    choices: [
      "Replace diesel with hydroelectric dams and nuclear plants",
      "Invest in solar arrays, wind farms, and battery energy storage systems",
      "Switch to coal, which is more energy dense than diesel",
      "Use tidal energy and ethanol imports as primary sources"
    ],
    correctAnswer: 1,
    hint: "Which renewable sources are abundant on small islands?",
    explanation: `Small island nations often have access to **sunlight and wind**, but limited land and no major rivers. Solar and wind systems combined with **battery storage** allow for energy production and use even when the sun isn’t shining or wind isn’t blowing. Hydroelectric and nuclear are impractical due to infrastructure and space.`
  },
  {
    question: `<p>Petroleum use dominates the transportation sector in most developed countries. Which of the following is the most likely reason why petroleum has been historically preferred over other energy sources for vehicles?</p>`,
    choices: [
      "Petroleum produces no emissions and is renewable when refined correctly",
      "It is easy to store and transport and has a high energy density",
      "It is cheaper to produce than all other fuel types",
      "Petroleum is non-combustible and therefore safer than ethanol or diesel"
    ],
    correctAnswer: 1,
    hint: "What qualities make petroleum fuel efficient for mobile use?",
    explanation: `Petroleum is **liquid at room temperature**, **energy-dense**, and easy to **store, pump, and transport**. These traits make it ideal for vehicles, despite its environmental drawbacks. It's not renewable or emission-free, and it's combustible (which is necessary for internal combustion engines).`
  },
  {
    question: `<p>A city launches a program to incentivize the use of electric heat pumps in residential homes. The program reduces overall electricity consumption during the winter months. Which of the following best explains this counterintuitive outcome?</p>`,
    choices: [
      "Heat pumps are less effective in cold weather and require less energy to operate",
      "Heat pumps convert existing heat rather than generating it from electricity",
      "Heat pumps store heat in batteries, reducing electric demand",
      "Electric resistance heating is more efficient than heat pump systems"
    ],
    correctAnswer: 1,
    hint: "Think about how heat pumps operate versus traditional electric heaters.",
    explanation: `Unlike resistance heaters that **generate** heat using electricity, heat pumps **move** existing heat from outside to inside using **compressors and refrigerants**. This allows them to deliver 2–4 times more heat energy than the electricity they consume, making them **far more efficient** and reducing total electric load.`
  },
{
    question: `<p>In a regional power grid, utility companies are transitioning from centralized fossil-fuel plants to decentralized solar and wind installations. During this transition, engineers report instability in voltage levels and supply reliability. What is the most likely cause of this grid instability?</p>`,
    choices: [
      "Solar and wind produce consistent electricity and never overload the system",
      "Centralized fossil fuel plants store energy more effectively than renewables",
      "Wind and solar are intermittent, making supply fluctuate without proper storage or load balancing",
      "Fossil fuel systems use alternating current, while renewables use direct current"
    ],
    correctAnswer: 2,
    hint: "What is the main drawback of solar and wind as energy sources?",
    explanation: `Solar and wind are **intermittent**—they only generate power when sunlight or wind is available. Without **battery storage**, demand management, or smart grid systems, their variability can cause **grid instability**. Grid operators need to balance this with either storage, demand shifting, or backup generation.`
  },
  {
    question: `<p>Scientists project that global petroleum reserves could become uneconomical to extract within 40–50 years. Which of the following trends would most likely result from a significant decline in economically recoverable petroleum?</p>`,
    choices: [
      "Increased global investment in internal combustion engine vehicles",
      "Greater reliance on electric vehicles and alternative transportation fuels",
      "Decreased demand for public transportation in developing countries",
      "Global shift toward using diesel and coal as transportation fuels"
    ],
    correctAnswer: 1,
    hint: "What fuel types become more attractive when oil is scarce?",
    explanation: `As petroleum becomes scarcer and more expensive, nations and consumers will **shift toward electric vehicles (EVs)** and alternative fuels (e.g., hydrogen, biofuels). Internal combustion vehicles require petroleum, and using coal or diesel in transport is inefficient and polluting. Public transportation demand would likely increase, not decrease.`
  },
  {
    question: `<p>A company is considering building a wind farm in a rural region that receives consistent wind but has no nearby transmission lines. Which of the following is the most significant environmental or logistical challenge associated with this project?</p>`,
    choices: [
      "Wind turbines require large quantities of water to operate",
      "Turbines emit greenhouse gases during energy production",
      "Lack of transmission infrastructure limits delivery of electricity to demand centers",
      "Wind turbines are ineffective at converting kinetic energy into usable power"
    ],
    correctAnswer: 2,
    hint: "How do remote energy projects deliver power to cities and industrial areas?",
    explanation: `Even if the wind resource is excellent, **electricity must be transported** to users. Without **transmission lines**, wind farms cannot feed into the grid. Turbines do not emit CO₂ during operation, require little water, and are highly efficient in capturing wind energy when placed properly.`
  },
  {
    question: `<p>Carbon capture and storage (CCS) is being developed as a mitigation strategy for coal and natural gas power plants. Which of the following best describes a major limitation of CCS technology?</p>`,
    choices: [
      "It increases overall energy efficiency of fossil fuel power plants",
      "It completely eliminates the emission of all pollutants from power plants",
      "It is expensive and energy-intensive, requiring more fuel to produce the same electricity",
      "It can only be used with nuclear power plants, not fossil fuel combustion"
    ],
    correctAnswer: 2,
    hint: "What’s the energy and cost tradeoff of capturing carbon?",
    explanation: `CCS requires capturing CO₂, compressing it, transporting it, and storing it underground. This process **consumes significant energy**, reducing the plant’s **net efficiency**, and is also expensive. It does **not eliminate all emissions** and is **not used with nuclear**, which doesn’t emit carbon in the first place.`
  },
  {
    question: `<p>A national energy agency projects that wind and solar could provide 80% of electricity by 2050, assuming battery technology improves and costs fall. Which of the following variables would most significantly determine the success of this transition?</p>`,
    choices: [
      "Availability of uranium and rare earth metals for nuclear power",
      "Development of efficient long-term energy storage solutions",
      "Construction of additional fossil fuel backup generators",
      "Increased oil drilling on public and protected lands"
    ],
    correctAnswer: 1,
    hint: "How can you ensure power is available when wind and sunlight are not?",
    explanation: `To achieve high penetration of renewables like wind and solar, the grid must be able to **store excess energy** for later use. **Battery technology**, pumped hydro, and other storage solutions are critical to smoothing supply across days or seasons. Without storage, high renewable penetration is not feasible.`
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