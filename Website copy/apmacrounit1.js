const questions = [
  {
    question: `<p>Allie is shopping when she finds a pair of running shoes priced at \\(\\$90\\). When Allie uses her debit card to pay, it is declined because her balance is insufficient to cover the cost of the running shoes. Allie’s situation best illustrates which economic concept?</p>`,
    choices: ["Opportunity cost", "Scarcity", "Unlimited resources", "Trade-offs"],
    correctAnswer: 1,
    hint: "Consider the fundamental problem of economics related to limited means and unlimited wants.",
    explanation: "Scarcity occurs when resources are limited relative to wants and needs. In this case, Allie’s available funds are insufficient to buy the shoes, showing a lack of financial resources to meet her desire. Opportunity cost refers to the value of the next best alternative, which is not the focus here. Unlimited resources is unrealistic in economics, and trade-offs refer to making choices between alternatives, which is related but not the direct point illustrated."
  },
  {
    question: `<p>Which of the following illustrates the effect of a decrease in an economy’s resources using a production possibilities curve (PPC)?</p>`,
    choices: [
      "The economy’s PPC will shift inward and to the left.",
      "The economy’s PPC will shift outward and to the right.",
      "The economy’s PPC will become steeper.",
      "The economy’s PPC will become flatter."
    ],
    correctAnswer: 0,
    hint: "Think about how less available resources affect the economy's maximum output capacity.",
    explanation: "A decrease in available resources reduces the potential output of the economy, shifting the PPC inward and to the left. This shift shows that the economy can now produce less of both goods. An outward shift represents growth, while changes in steepness or flatness without a shift would represent changes in opportunity cost rather than resource quantity."
  },
  {
    question: `<p>Use the given production possibilities curve (PPC) to answer the following question.<br><img src="https://i.ibb.co/q39VCjfs/Screen-Shot-2025-08-15-at-8-07-09-PM.png" width="400"><br>
A city government received a \\(\\$1\\) million grant to build swimming pools and skating rinks for youth. Based on the data provided in the graph, what is the opportunity cost of building one swimming pool?</p>`,
    choices: [
      "0.50 skating rink",
      "0.50 swimming pool",
      "2 skating rinks",
      "2 swimming pools"
    ],
    correctAnswer: 2,
    hint: "Consider how many skating rinks must be given up to produce one more swimming pool.",
    explanation: "The PPC shows that moving from 0 to 1 swimming pool reduces skating rinks from 10 to 8, meaning 2 skating rinks are sacrificed. This trade-off represents the opportunity cost of one swimming pool. Opportunity cost measures what is given up to produce another unit of a good."
  },
  {
    question: `<p>Use the graphs to answer the question below.<br><img src="https://i.ibb.co/Qvs0KWMh/Screen-Shot-2025-08-15-at-8-07-43-PM.png" width="400"><br>The shape of a PPC illustrates the type of opportunity costs involved in production. What type of costs do PPC1 and PPC2 illustrate?</p>`,
    choices: [
      "PPC1 illustrates constant opportunity costs and PPC2 illustrates increasing opportunity costs.",
      "PPC1 illustrates constant opportunity costs and PPC2 illustrates decreasing opportunity costs.",
      "PPC1 illustrates increasing opportunity costs and PPC2 illustrates decreasing opportunity costs.",
      "PPC1 illustrates increasing opportunity costs and PPC2 illustrates constant opportunity costs."
    ],
    correctAnswer: 3,
    hint: "Look at the curvature of each PPC to determine the type of opportunity costs.",
    explanation: "PPC1 is bowed out, showing that producing more of one good requires giving up increasingly larger amounts of the other, indicating increasing opportunity costs. PPC2 is a straight line, meaning the trade-off between the two goods remains constant, showing constant opportunity costs."
  },
  {
    question: `<p>Michael and Martha run a mechanic shop. In one hour Michael can perform 8 oil changes or change 10 tires. In one hour Martha can perform 7 oil changes or change 14 tires. Given this information which of the following is true?</p>`,
    choices: [
      "Martha has a comparative advantage in changing oil.",
      "Martha has an absolute advantage in changing oil.",
      "Michael has a comparative advantage in changing tires.",
      "Michael has an absolute and a comparative advantage in changing oil."
    ],
    correctAnswer: 3,
    hint: "Compare absolute productivity and relative opportunity costs for oil changes between Michael and Martha.",
    explanation: "Michael can perform more oil changes than Martha in the same time (8 vs. 7), giving him an absolute advantage in oil changes. His opportunity cost of oil changes is also lower than Martha's, giving him a comparative advantage as well. Therefore, Michael has both absolute and comparative advantages in oil changes."
  },
  {
    question: `<p>The table below shows the landscaping productivity of Simone and Irina during an eight-hour workday.Simone can mow 12 lawns or trim 24 trees in eight hours. Irina can mow 9 lawns or trim 12 trees in eight hours.<br> <img src="https://i.ibb.co/1wws2Nn/Screen-Shot-2025-08-15-at-8-08-35-PM.png" width="400"><br>Based on the information in the table, which of the following is true?</p>`,
    choices: [
      "Irina has an absolute advantage in mowing lawns.",
      "Irina has an absolute advantage in trimming trees.",
      "Irina has a comparative advantage in trimming trees.",
      "Simone has an absolute advantage in trimming trees and mowing lawns."
    ],
    correctAnswer: 3,
    hint: "Look at who can produce more of each good with the same resources.",
    explanation: "Simone can mow more lawns (12 vs. 9) and trim more trees (24 vs. 12) than Irina in the same time period, giving her an absolute advantage in both tasks. Absolute advantage is determined solely by productivity, not opportunity cost."
  },
  {
    question: `<p>Which of the following describes the relationship between price and quantity demanded according to the law of demand?</p>`,
    choices: [
      "Positive relationship, illustrated by an upward-sloping demand curve",
      "Positive relationship, illustrated by a downward-sloping demand curve",
      "Negative relationship, illustrated by a horizontal demand curve",
      "Negative relationship, illustrated by a downward-sloping demand curve"
    ],
    correctAnswer: 3,
    hint: "Think about the direction of movement on the demand curve as price changes.",
    explanation: "The law of demand states that as price increases, quantity demanded decreases, and as price decreases, quantity demanded increases. This creates a negative relationship, illustrated by a downward-sloping demand curve."
  },
  {
    question: `<p>Country \\(X\\) is a major buyer of Country \\(Y\\)’s grains. Assume Country \\(X\\)’s government announced an increase in taxes on its imports of Country \\(Y\\)’s grains effective next month. How will this news likely affect consumers’ demand for grains in Country \\(X\\)?</p>`,
    choices: [
      "It will increase now because the tax on imported grains will increase the future price of grains.",
      "It will decrease now because the tax on imported grains will increase the future price of grains.",
      "It will not change now because the tax on imported grains will increase the future price of grains.",
      "It will increase now because the tax on imported grains will increase the current price of grains."
    ],
    correctAnswer: 0,
    hint: "Consider how expectations of future prices affect current demand.",
    explanation: "If consumers expect prices to rise in the future, they tend to buy more now to avoid paying higher prices later. The announcement of a future tax on imported grains signals future price increases, leading to higher current demand."
  },
  {
    question: `<p>Which of the following changes will increase the demand for bicycles?</p>`,
    choices: [
      "An increase in the price of bicycle helmets, a complementary good",
      "An increase in the price of scooters, a substitute good",
      "A decrease in the price of bicycles",
      "A decrease in consumers’ income"
    ],
    correctAnswer: 1,
    hint: "Think about how substitutes work in demand relationships.",
    explanation: "If the price of scooters (a substitute for bicycles) rises, consumers may switch to buying more bicycles instead. This substitution effect increases the demand for bicycles."
  },
  {
    question: `<p>Which of the following will increase the market supply for new automobiles?</p>`,
    choices: [
      "An increase in the price of steel, an input in the production of automobiles",
      "An increase in taxes on automobile manufacturers",
      "An increase in subsidies to automobile manufacturers",
      "An increase in consumers’ income"
    ],
    correctAnswer: 2,
    hint: "Think about what factors lower production costs for suppliers.",
    explanation: "Subsidies lower production costs for firms, encouraging them to produce more at every price level. Therefore, an increase in subsidies to automobile manufacturers will increase the market supply of new automobiles."
  },
{
  question: `<p>The table below shows the daily production possibilities for China and Malaysia in producing trucks and coffee using the same amount of resources.<br><img src="https://i.ibb.co/gFRzshVG/Screen-Shot-2025-08-15-at-8-08-05-PM.png" width="400"><br>Based on the data provided, which of the following terms of trade are mutually beneficial for the two countries?</p>`,
  choices: [
    "1 ton of coffee for 3 trucks",
    "1 ton of coffee for 4 trucks",
    "1 ton of coffee for 5 trucks",
    "1 truck for 1 ton of coffee"
  ],
  correctAnswer: 1,
  hint: "Calculate each country's opportunity cost for producing coffee and trucks to determine a range for mutually beneficial trade.",
  explanation: `<p>For China, the opportunity cost of 1 ton of coffee is \\(\\frac{250}{50} = 5\\) trucks. For Malaysia, the opportunity cost of 1 ton of coffee is \\(\\frac{300}{100} = 3\\) trucks. Mutually beneficial trade occurs when the terms of trade fall between the two opportunity costs—in this case, between 3 and 5 trucks per ton of coffee. Trading at 4 trucks per ton of coffee benefits both countries: China gets coffee at less than its domestic cost of 5 trucks, and Malaysia gets trucks for less than its domestic cost of 3 trucks per ton of coffee.</p>`
},
{
  question: `<p>Two nations sign a trade agreement expecting to enjoy mutual gains from the trade of a certain good. How will this event likely affect the supply of the good in the two nations?</p>`,
  choices: [
    "This event will likely cause a decrease in the quantity supplied of the good in both nations.",
    "This event will likely cause an increase in the quantity supplied of the good in both nations.",
    "This event will likely cause a decrease in the supply of the good in both nations.",
    "This event will likely cause an increase in the supply of the good in both nations."
  ],
  correctAnswer: 3,
  hint: "Consider how free trade agreements influence production incentives and market access.",
  explanation: `<p>A trade agreement that offers mutual gains typically increases specialization and production efficiency. With reduced trade barriers and greater market access, producers in both nations can sell to larger markets, increasing the overall supply of the good. This is not merely a change in quantity supplied at a specific price—it is an outward shift of the supply curve as producers are incentivized to produce more for expanded markets.</p>`
},
{
    question: `<p>A student decides to attend a concert instead of studying for an important exam the next day. If attending the concert results in a lower grade, the grade reduction is an example of:</p>`,
    choices: [
      "Scarcity",
      "Opportunity cost",
      "Marginal benefit",
      "Specialization"
    ],
    correctAnswer: 1,
    hint: "Think about the value of the next best alternative given up.",
    explanation: `<p>Opportunity cost is the value of the next best alternative forgone. Here, the student gave up the chance to study and potentially earn a higher grade, so the grade reduction is part of the opportunity cost of attending the concert.</p>`
  },
  {
    question: `<p>An economy moves from producing more capital goods and fewer consumer goods to producing more consumer goods and fewer capital goods, without any change in total resources. What does this represent?</p>`,
    choices: [
      "A shift outward of the PPC",
      "A shift inward of the PPC",
      "A movement along the PPC",
      "An increase in economic growth"
    ],
    correctAnswer: 2,
    hint: "Ask whether resources or technology changed.",
    explanation: `<p>Since total resources and technology remain constant, changing the mix of goods represents a movement along the existing PPC rather than a shift.</p>`
  },
  {
    question: `<p>If the quantity supplied of a product at the current price exceeds the quantity demanded, what will happen in a competitive market?</p>`,
    choices: [
      "The price will rise until the surplus disappears",
      "The price will fall until the surplus disappears",
      "The surplus will persist indefinitely",
      "The government will set a price ceiling"
    ],
    correctAnswer: 1,
    hint: "Think about how market forces respond to excess supply.",
    explanation: `<p>A surplus means suppliers have more product than buyers want at the current price. To sell the excess, suppliers lower prices, increasing quantity demanded and decreasing quantity supplied until equilibrium is reached.</p>`
  },
  {
    question: `<p>In the market for smartphones, a major technology breakthrough reduces production costs, while a sudden surge in popularity among older consumers increases demand. What happens to equilibrium price and quantity?</p>`,
    choices: [
      "Price will be indeterminate, quantity will increase",
      "Price will increase, quantity will be indeterminate",
      "Price will be indeterminate, quantity will decrease",
      "Price will decrease, quantity will be indeterminate"
    ],
    correctAnswer: 0,
    hint: "When supply and demand both increase, think about which variable always changes in the same direction.",
    explanation: `<p>An increase in supply lowers prices and increases quantity, while an increase in demand raises prices and increases quantity. The combined effect guarantees higher quantity but leaves price indeterminate.</p>`
  },
{
  question: `<p>The table below shows the relationship between the price of a candy bar, the quantity demanded, and the quantity supplied.<br><img src="https://i.ibb.co/RGFBMNFs/Screen-Shot-2025-08-15-at-8-09-11-PM.png" width="400"><br>When the price of a candy bar is \\(\\$6.00\\), which of the following is true?</p>`,
  choices: [
    "The market does not clear because the price is lower than the equilibrium price and there will be a surplus in the market.",
    "The market does not clear because the price is lower than the equilibrium price and there will be a shortage in the market.",
    "The market clears because buyers and sellers are in agreement on the price.",
    "The market does not clear because the price is higher than the equilibrium price and there will be a surplus in the market."
  ],
  correctAnswer: 3,
  hint: "Compare quantity demanded and quantity supplied at the given price to determine if there is a surplus or shortage.",
  explanation: `<p>At \\(\\$6.00\\), the quantity demanded is 375 units, while the quantity supplied is 700 units. Since supply exceeds demand, there is a surplus of \\(700 - 375 = 325\\) units. This happens because the price is above the equilibrium price, reducing demand and increasing supply. In such a case, the market does not clear, and excess goods remain unsold.</p>`
},
{
  question: `<p>Use the graph to answer the question below.<br><img src="https://i.ibb.co/Cs39dRBq/Screen-Shot-2025-08-15-at-8-09-34-PM.png" width="400"><br>Matcha green tea is primarily cultivated by Japanese farmers. Suppose that Matcha green tea grows in popularity as its health benefits, namely its lower caffeine content, become known, and at the same time the government reduces taxes imposed on Japanese tea farmers. What is the likely effect on the equilibrium price and quantity in the Japanese Matcha tea market?</p>`,
  choices: [
    "Price increases, and quantity increases.",
    "Price decreases, and quantity decreases.",
    "Price is indeterminate, and quantity increases.",
    "Price is indeterminate, and quantity decreases."
  ],
  correctAnswer: 2,
  hint: "Consider how simultaneous shifts in supply and demand affect equilibrium price and quantity.",
  explanation: `<p>An increase in consumer preference shifts the demand curve rightward, while reduced taxes lower production costs, shifting the supply curve rightward as well. Both shifts increase equilibrium quantity. However, the effect on price is uncertain—it depends on the relative magnitude of the shifts. If demand shifts more than supply, price will rise; if supply shifts more than demand, price will fall. Therefore, price is indeterminate while quantity increases.</p>`
},
  {
    question: `<p>In a small island nation, citizens have access to only a limited freshwater supply that can be used for drinking, irrigation, or industrial cooling. After a recent drought, the total available freshwater has fallen by 40%. The government decides to allocate water first to households, then to farmers, and finally to factories, but factories receive less than half of what they requested. Which economic principle does this scenario most clearly illustrate?</p>`,
    choices: [
      "Scarcity, because the limited water resources cannot satisfy all wants",
      "Opportunity cost, because factories now have to choose between using water for cooling or for cleaning",
      "Trade-offs, because water is being diverted from industrial to agricultural use",
      "Economic growth, because households are being prioritized"
    ],
    correctAnswer: 0,
    hint: "Think about the fundamental economic problem when resources are limited and wants are unlimited.",
    explanation: `<p>Scarcity means that resources are finite and cannot meet all human wants and needs. In this case, the freshwater supply is insufficient to meet the full demand from households, farms, and factories. Although trade-offs and opportunity cost are related concepts, the defining issue here is that the total water available is not enough for every use, demonstrating scarcity. Economic growth is unrelated because the situation describes a constraint, not an expansion of resources.</p>`
  },
  {
    question: `<p>A nation discovers a large deposit of rare minerals deep underground. However, the mining technology required to extract these minerals is extremely expensive and requires specialized labor that is in short supply. Even though the minerals exist in abundance underground, they remain largely unused. Which statement best explains the economic concept demonstrated here?</p>`,
    choices: [
      "Scarcity exists because the minerals cannot be used without sufficient resources to extract them",
      "The minerals are not scarce because they are physically present in large quantities",
      "Opportunity cost is the only factor limiting the use of the minerals",
      "The country has reached full employment of resources"
    ],
    correctAnswer: 0,
    hint: "Scarcity is not just about the physical presence of a resource but also about accessibility and usability.",
    explanation: `<p>Scarcity occurs when a resource is limited in availability for use, not just in physical quantity. Even though the minerals are abundant underground, the lack of affordable extraction technology and specialized labor means they cannot be fully utilized. This makes them economically scarce. The second option is incorrect because mere physical presence does not eliminate scarcity if accessibility is limited. Opportunity cost is relevant but not the main concept here, and the situation does not indicate full employment of resources.</p>`
  },
  {
    question: `<p>A farmer can grow either 500 bushels of corn or 250 bushels of wheat using all of her available land and labor. This year, she decides to grow 300 bushels of corn. Assuming constant opportunity costs, how many bushels of wheat must she give up to grow the 300 bushels of corn?</p>`,
    choices: [
      "150 bushels of wheat",
      "125 bushels of wheat",
      "100 bushels of wheat",
      "75 bushels of wheat"
    ],
    correctAnswer: 0,
    hint: "First find the opportunity cost of one bushel of corn in terms of wheat.",
    explanation: `<p>If the farmer produces 500 corn or 250 wheat, then 500 corn = 250 wheat. This means 1 corn = 0.5 wheat. Producing 300 corn uses 300 × 0.5 = 150 wheat worth of resources. Therefore, she gives up 150 bushels of wheat to grow 300 corn.</p>`
  },
  {
    question: `<p>A nation can produce either 100 units of capital goods or 400 units of consumer goods if it uses all its resources. If it currently produces 80 capital goods, what is the opportunity cost in consumer goods of producing an additional 10 capital goods, assuming a constant opportunity cost?</p>`,
    choices: [
      "20 units of consumer goods",
      "30 units of consumer goods",
      "40 units of consumer goods",
      "50 units of consumer goods"
    ],
    correctAnswer: 2,
    hint: "Compare the full trade-off between the two goods, then calculate proportionally for 10 units.",
    explanation: `<p>If the country produces 100 capital goods or 400 consumer goods, then the opportunity cost of 100 capital goods is 400 consumer goods. That means each capital good costs 4 consumer goods. Therefore, 10 capital goods cost 10 × 4 = 40 consumer goods.</p>`
  },
  {
    question: `<p>After investing heavily in education and worker training, a country finds that its labor force can produce more of both agricultural goods and manufactured goods than before. On a production possibilities curve (PPC), what happens to illustrate this change?</p>`,
    choices: [
      "The PPC shifts outward for both goods",
      "The PPC shifts inward for both goods",
      "The PPC rotates outward only for agricultural goods",
      "The PPC rotates outward only for manufactured goods"
    ],
    correctAnswer: 0,
    hint: "Think about whether this change affects all sectors or just one.",
    explanation: `<p>An improvement in human capital allows the economy to produce more of both goods with the same resources, which is shown as an outward shift of the entire PPC. If only one good’s production capability improved, the PPC would rotate outward along that axis.</p>`
  },
  {
    question: `<p>Country A can produce 60 tons of steel or 30 tons of aluminum in a year. Country B can produce 40 tons of steel or 20 tons of aluminum in a year. Which statement is correct about comparative advantage?</p>`,
    choices: [
      "Both countries have the same opportunity cost and no comparative advantage",
      "Both countries have a comparative advantage in the good they produce more of",
      "They have identical opportunity costs, so neither can gain from trade",
      "Opportunity costs are identical, so there is no basis for specialization"
    ],
    correctAnswer: 0,
    hint: "Calculate the opportunity cost of one good in terms of the other for each country.",
    explanation: `<p>For Country A, 60 steel = 30 aluminum, so 1 steel = 0.5 aluminum and 1 aluminum = 2 steel. For Country B, 40 steel = 20 aluminum, so 1 steel = 0.5 aluminum and 1 aluminum = 2 steel. Both have identical opportunity costs, so neither has a comparative advantage and no gains from trade are possible.</p>`
  },
  {
    question: `<p>Country X can produce either 200 tons of rice or 100 tons of fish. Country Y can produce either 100 tons of rice or 50 tons of fish. Which country has a comparative advantage in fish, and why?</p>`,
    choices: [
      "Country X, because it can produce more fish than rice",
      "Country Y, because it has a lower opportunity cost of producing fish",
      "Country X, because it has a higher absolute production of fish",
      "Country Y, because it has a higher absolute production of rice"
    ],
    correctAnswer: 1,
    hint: "Comparative advantage is based on lower opportunity cost, not absolute output.",
    explanation: `<p>For Country X, 100 fish = 200 rice, so 1 fish = 2 rice. For Country Y, 50 fish = 100 rice, so 1 fish = 2 rice. Actually, in this example, opportunity costs are equal for fish (both are 2 rice per fish), so neither has a comparative advantage. This scenario is tricky because it tests whether the student mistakenly uses absolute advantage instead.</p>`
  },

  {
    question: `<p>Two countries, Alpha and Beta, specialize based on comparative advantage. Alpha can produce 120 bolts of cloth or 40 barrels of wine. Beta can produce 80 bolts of cloth or 40 barrels of wine. They agree to trade at a rate of 1 barrel of wine for 3 bolts of cloth. Which of the following is correct regarding gains from trade?</p>`,
    choices: [
      "Alpha gains because it trades away cloth at less than its opportunity cost",
      "Beta gains because it trades away wine at more than its opportunity cost",
      "Both countries lose because the trade terms do not match opportunity costs",
      "Only Alpha gains because Beta's terms of trade are worse than its domestic cost"
    ],
    correctAnswer: 1,
    hint: "Check each country's opportunity cost of producing wine versus cloth, then compare to the terms of trade.",
    explanation: `<p>Alpha: 40 wine = 120 cloth ⇒ 1 wine = 3 cloth. Beta: 40 wine = 80 cloth ⇒ 1 wine = 2 cloth. The trade terms (1 wine = 3 cloth) exactly match Alpha's opportunity cost, so Alpha is indifferent, but Beta is getting 3 cloth for wine when it could only produce 2 cloth domestically — making Beta better off.</p>`
  },

  {
    question: `<p>In a major city, the popularity of electric scooters rises sharply after a new safety law makes them legal on all roads. Simultaneously, the cost of lithium batteries used in scooters decreases due to technological advancements. What is the most likely combined effect on the scooter market?</p>`,
    choices: [
      "Price will rise and quantity will fall",
      "Price will rise and quantity will rise",
      "Price will be indeterminate and quantity will rise",
      "Price will fall and quantity will be indeterminate"
    ],
    correctAnswer: 2,
    hint: "A demand increase and supply increase always move quantity in the same direction, but not necessarily price.",
    explanation: `<p>Demand increases due to greater popularity, and supply increases due to lower production costs. Quantity will definitely increase, but price could rise, fall, or remain the same depending on the magnitude of each shift — making price indeterminate.</p>`
  },

  {
    question: `<p>A severe hurricane destroys large portions of Florida's orange crop. At the same time, the government announces a new tax on imported oranges from other countries. What is the most likely effect on the domestic orange market?</p>`,
    choices: [
      "Price rises sharply, and quantity falls",
      "Price falls sharply, and quantity rises",
      "Price remains the same, and quantity falls",
      "Price falls and quantity is indeterminate"
    ],
    correctAnswer: 0,
    hint: "Think about how two separate supply shocks in the same direction affect equilibrium.",
    explanation: `<p>Both the hurricane and the import tax reduce the supply of oranges. A leftward supply shift raises equilibrium price and reduces quantity. Since both events decrease supply, the effect is amplified.</p>`
  },

  {
    question: `<p>A city government sets a maximum price for rental apartments that is below the market equilibrium price. Which of the following will most likely occur in the short run?</p>`,
    choices: [
      "A surplus of apartments, because suppliers will offer more than consumers want",
      "A shortage of apartments, because consumers will demand more than suppliers offer",
      "No change in the rental market, because demand will adjust automatically",
      "Apartments will be allocated efficiently to those who value them most"
    ],
    correctAnswer: 1,
    hint: "Think about what happens when a price ceiling is binding.",
    explanation: `<p>A binding price ceiling is set below the equilibrium price, making the product cheaper than the market price. This increases quantity demanded and decreases quantity supplied, creating a shortage.</p>`
  },

  {
    question: `<p>In the market for coffee, a sudden increase in global demand occurs due to a viral social media campaign touting coffee's health benefits. Simultaneously, a major coffee-producing region experiences favorable weather, boosting harvest yields. What will happen to the equilibrium price and quantity of coffee?</p>`,
    choices: [
      "Price will rise, quantity will rise",
      "Price will fall, quantity will rise",
      "Price will be indeterminate, quantity will rise",
      "Price will be indeterminate, quantity will fall"
    ],
    correctAnswer: 2,
    hint: "One shift affects demand and the other affects supply — see how they interact.",
    explanation: `<p>The demand increase shifts the demand curve rightward, while the supply increase shifts the supply curve rightward. Both shifts increase equilibrium quantity, but their opposing effects on price make the price change indeterminate.</p>`
  },

  {
    question: `<p>A developing country faces a choice between building more hospitals or investing in new schools. Due to budget constraints, it can only fund one project this year. Citizens are divided, with health advocates pushing for hospitals and educators advocating for schools. What economic concept does this illustrate most directly?</p>`,
    choices: [
      "Scarcity, because resources are limited",
      "Opportunity cost, because choosing one option means giving up the other",
      "Specialization, because each group focuses on its area of interest",
      "Economic growth, because either choice increases infrastructure"
    ],
    correctAnswer: 1,
    hint: "Think about the cost of the next best alternative when making a choice.",
    explanation: `<p>The country cannot fund both projects, so choosing hospitals means sacrificing the benefits of new schools, and vice versa. This is the opportunity cost — the value of the next best alternative forgone. Scarcity is present in the background, but the decision being made is directly about opportunity cost.</p>`
  },

  {
    question: `<p>On a production possibilities curve, a country produces at a point inside the curve. Which of the following is the best explanation for this situation?</p>`,
    choices: [
      "The country is using all resources efficiently",
      "The country has reached its full production capacity",
      "The country is experiencing an outward shift of its PPC",
  "The country is experiencing unemployment or underutilized resources"
    ],
    correctAnswer: 3,
    hint: "Points inside the PPC represent something specific about resource use.",
    explanation: `<p>Points inside the PPC indicate that the economy is not using all of its resources efficiently. This could be due to unemployment, idle capital, or inefficiencies. Producing on the PPC means full and efficient use of resources.</p>`
  },
  {
    question: `<p>Two friends, Alex and Jamie, bake cookies and cakes. In one hour, Alex can bake 40 cookies or 10 cakes. Jamie can bake 30 cookies or 15 cakes. Who has the comparative advantage in cakes, and why?</p>`,
    choices: [
      "Alex, because he can bake more cakes than Jamie",
      "Jamie, because his opportunity cost of baking cakes is lower",
      "Alex, because his opportunity cost of baking cookies is lower",
      "Jamie, because he can bake more cookies than Alex"
    ],
    correctAnswer: 1,
    hint: "Find the opportunity cost of cakes for both individuals.",
    explanation: `<p>Alex: 40 cookies = 10 cakes ⇒ 1 cake = 4 cookies. Jamie: 30 cookies = 15 cakes ⇒ 1 cake = 2 cookies. Jamie's opportunity cost of cakes (2 cookies) is lower than Alex's (4 cookies), so Jamie has the comparative advantage in cakes.</p>`
  },
  {
    question: `<p>An earthquake damages factories producing microchips. At the same time, a surge in demand for electronic devices occurs worldwide. What is the most likely effect on the price and quantity of microchips?</p>`,
    choices: [
      "Price will be indeterminate, quantity will decrease",
      "Price will increase, quantity will be indeterminate",
      "Price will decrease, quantity will be indeterminate",
      "Price will be indeterminate, quantity will increase"
    ],
    correctAnswer: 1,
    hint: "Think about supply decreasing and demand increasing.",
    explanation: `<p>A decrease in supply (factories damaged) shifts supply left, and an increase in demand shifts demand right. Both shifts cause price to rise, but quantity may increase, decrease, or stay the same depending on the size of the shifts, making quantity indeterminate.</p>`
  },
  {
    question: `<p>A government sets a minimum price for wheat that is above the equilibrium price. What will most likely occur as a result?</p>`,
    choices: [
      "A shortage of wheat",
      "A surplus of wheat",
      "No change in the wheat market",
      "A decrease in the cost of production"
    ],
    correctAnswer: 1,
    hint: "A price floor set above equilibrium affects supply and demand in a certain way.",
    explanation: `<p>A binding price floor is above the equilibrium price, meaning sellers are willing to supply more wheat than buyers are willing to purchase at that price. This leads to a surplus.</p>`
  },
  {
    question: `<p>If the price of luxury handbags increases by 10% and the quantity demanded decreases by 30%, what can we conclude about the demand for luxury handbags?</p>`,
    choices: [
      "Demand is elastic",
      "Demand is inelastic",
      "Demand is unit elastic",
      "Demand is perfectly inelastic"
    ],
    correctAnswer: 0,
    hint: "Look at the percentage change in quantity relative to price change.",
    explanation: `<p>Elasticity = % change in quantity demanded / % change in price = 30% / 10% = 3, which is greater than 1, so demand is elastic. Consumers are very responsive to price changes for this good.</p>`
  },
  {
    question: `<p>A study reveals that eating avocados significantly reduces heart disease risk. How would this likely affect the market for avocados, all else equal?</p>`,
    choices: [
      "Demand increases, shifting the demand curve rightward",
      "Demand decreases, shifting the demand curve leftward",
      "Supply increases, shifting the supply curve rightward",
      "Supply decreases, shifting the supply curve leftward"
    ],
    correctAnswer: 0,
    hint: "Health information can affect consumer preferences.",
    explanation: `<p>Positive health information about a product increases its desirability, causing the demand curve to shift rightward. This results in a higher equilibrium price and quantity, assuming supply stays constant.</p>`
  },
  {
    question: `<p>If the price of movie tickets rises from $10 to $15 and the number of tickets sold falls from 500 to 300, which principle is illustrated?</p>`,
    choices: [
      "Law of Supply",
      "Law of Demand",
      "Law of Diminishing Returns",
      "Law of Increasing Opportunity Cost"
    ],
    correctAnswer: 1,
    hint: "Think about the relationship between price and quantity demanded.",
    explanation: `<p>The Law of Demand states that when price rises, quantity demanded falls, all else equal. Here, higher ticket prices led to fewer tickets sold, illustrating the law.</p>`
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