const questions = [
{
    question: `<p><img src="https://i.ibb.co/SD3pHP16/Screen-Shot-2025-08-22-at-4-16-50-PM.png" width="350"><br>If the price of an apple is $0.50, the marginal utility per dollar spent on the fifth apple is:</p>`,
    choices: ["20", "30", "40", "60"],
    correctAnswer: 3,
    hint: "Use the change in total utility from the fourth to the fifth apple and divide by the apple’s price.",
    explanation: `<p>From the table, total utility at 4 apples is 220 and at 5 apples is 250, so the marginal utility of the 5th apple is 250 − 220 = 30 utils. Marginal utility per dollar equals MU ÷ Price = 30 ÷ 0.50 = 60 utils per dollar. Therefore the correct choice is 60.</p>`
  },
  {
    question: `<p>The marginal utility per dollar spent on the last orange consumed is 75. If the price of an apple is $0.50, how many apples would Johnny have to consume before he considers purchasing another orange?</p>`,
    choices: ["2", "3", "4", "5"],
    correctAnswer: 2,
    hint: "Apply the equal marginal principle: keep buying apples while their marginal utility per dollar exceeds 75.",
    explanation: `<p>From the apple table: MU of the 3rd, 4th, 5th, 6th, and 7th apples are 50, 40, 30, 20, and 10. Dividing by the $0.50 price gives MU per dollar values of 100, 80, 60, 40, and 20. Johnny keeps buying apples while MU/$ (apples) &gt; 75. After 4 apples, the next apple would yield 60 MU/$, which is below 75, so he would switch back to oranges at that point. Therefore he must have consumed 4 apples before considering another orange.</p>`
  },
  {
    question: `<p>Which of the following best explains why individuals and societies must make choices when presented with alternatives?</p>`,
    choices: [
      "People possess limited knowledge.",
      "Resources are scarce.",
      "People cannot agree on societal goals.",
      "Resources are not fully employed."
    ],
    correctAnswer: 1,
    hint: "Think about the foundational condition that creates trade-offs for everyone, everywhere.",
    explanation: `<p>Economics is based on scarcity: limited resources relative to unlimited wants. Scarcity forces individuals and societies to choose among alternatives. Limited knowledge, disagreements about goals, or unemployment may affect choices, but they are not the fundamental reason choices are necessary. Hence, “Resources are scarce.”</p>`
  },
  {
    question: `<p>Which of the following is the best example of a scarce factor of production?</p>`,
    choices: ["Money", "Food", "Air", "Airplanes"],
    correctAnswer: 3,
    hint: "Identify a capital input used to produce other goods that is limited in availability.",
    explanation: `<p>Factors of production are land, labor, capital, and entrepreneurship. Airplanes are capital goods used to produce transportation services and are scarce. Money is not a factor of production; it is a financial instrument. Food is an output rather than an input, and air is generally not scarce in economic models. Therefore, airplanes are the best example.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/dwHCJCFD/Screen-Shot-2025-08-22-at-4-17-32-PM.png" width="400"><br>A city is considering building playgrounds in city parks located near residential areas. The city planner presented to the township the following cost and benefit estimates to help the city council decide how many playgrounds to build. What is the optimal number of playgrounds to maximize net benefits?</p>`,
    choices: ["6", "5", "4", "3"],
    correctAnswer: 2,
    hint: "Compute total benefit minus total cost at each quantity and select the maximum.",
    explanation: `<p>Net benefits: 1 → 30,000 − 20,000 = 10,000; 2 → 70,000 − 50,000 = 20,000; 3 → 105,000 − 80,000 = 25,000; 4 → 140,000 − 110,000 = 30,000; 5 → 150,000 − 160,000 = −10,000; 6 → 165,000 − 170,000 = −5,000. The highest net benefit is 30,000 at 4 playgrounds. Therefore, 4 is optimal.</p>`
  },
{
question: `<p>The PPC below shows how many airplanes and pizzas Country A and Country B can produce with a certain number of workers.<br><img src="https://i.ibb.co/W4jnXg9t/Screen-Shot-2025-08-22-at-5-00-44-PM.png" width="400"><br>Which country has comparative advantage in pizza?</p>`,
choices: ["Country A", "Country B", "Both Country A and B", "Neither Country A or B"],
correctAnswer: 0,
hint: "The country that has comparative advantage in pizza is the one that gives up fewer airplanes.",
explanation: `<p>Country A has a lower opportunity cost of pizza-one million airplanes more pizza-than Country B-1.5 million airplanes per pizza. Therefore Country A has comparative advantage in producing pizza.</p>`
},
{
question: `<p>The graph below represents a change in the production possibilities curve (PPC) for the nation of Delta.<br><img src="" width="400"><br>Which of the following statements about the change shown in this PPC are true?</p>`,
choices: [
"Delta has fewer resources or technology to produce fruit smoothies and fast cars",
"Delta's resources or technology have not changed",
"Delta now has more resources or technology available to produce more fast cars, but not fruit smoothies",
"Delta now has more resources or technology available that can produce either fast cars or fruit smoothies"
],
correctAnswer: 2,
hint: "Look at the PPC.",
explanation: `<p>If the country devotes all of its resources to making fast cars, it can make more fast cars, but if it devotes all of its resource to making smoothies the amount they can make hasn't changed, which means only the resources or technology for making cars have increased.</p>`
},
{
    question: `<p>A coastal city council is debating whether to devote a large parcel of waterfront land to a public wetlands restoration project that provides long-run storm protection and biodiversity benefits, or to lease the same land to a private developer to construct restaurants and a marina that would generate near-term jobs and tax revenue. Public meetings reveal that residents strongly desire both outcomes, but the parcel can be used for only one of them. Which fundamental economic condition best explains why the community must make a choice in this situation at all?</p>`,
    choices: [
      "Equity as a policy goal that prioritizes fairness over efficiency",
      "Scarcity of resources relative to unlimited wants",
      "Inflation that erodes purchasing power of city tax revenues",
      "Perfect information that reveals all costs and benefits"
    ],
    correctAnswer: 1,
    hint: "The land cannot simultaneously support both projects; the need to choose comes from a universal constraint facing all societies.",
    explanation: `<p>The city confronts limited waterfront land that has competing valuable uses. Because resources are limited compared with society’s many wants, choices must be made and every choice involves a trade-off. That universal reality is scarcity. Inflation and information conditions may complicate decisions, and debates about equity versus efficiency are important, but they do not by themselves force a choice; scarcity does.</p>`
  },
  {
    question: `<p>An island community organizes production and distribution through customs that have existed for generations. Families inherit occupations, elders assign access to grazing fields, and prices play little role in coordinating decisions. A small tourist market exists, but most goods are produced and allocated according to long-standing rules. Which description best characterizes the island’s economic system?</p>`,
    choices: [
      "Market economy coordinated primarily by prices",
      "Command economy coordinated by centralized state directives",
      "Mixed economy with dominant market allocation and limited government",
      "Traditional economy where customs and roles determine allocation"
    ],
    correctAnswer: 3,
    hint: "Focus on how production roles and resource access are determined rather than on whether money is used.",
    explanation: `<p>Economic systems differ by how resources are allocated. A traditional economy relies on customs, social roles, and historical precedent to determine who produces what and who receives goods. Market economies rely on prices and voluntary exchange; command economies use central planning; mixed economies combine market allocation with significant government roles. The stem emphasizes inherited roles and elder assignments, matching a traditional economy.</p>`
  },
 {
    question: `<p><img src="https://i.ibb.co/FbmSt8CD/Screen-Shot-2025-08-22-at-4-18-19-PM.png" width="400"><br>The above data describes a bakery’s daily production possibilities curve for doughnuts and sweet rolls. Which of the following is true about the PPC?</p>`,
    choices: [
      "The PPC illustrates decreasing opportunity cost.",
      "The PPC illustrates increasing opportunity cost.",
      "The PPC illustrates constant opportunity cost.",
      "Producing 100 doughnuts and 10 sweet rolls illustrates efficiency in production."
    ],
    correctAnswer: 1,
    hint: "Track how many doughnuts are given up each time sweet rolls increase by the same amount.",
    explanation: `<p>Moving along the table: from (140,0) to (120,10) the bakery gives up 20 doughnuts for 10 sweet rolls (2 per sweet roll); then 30 for the next 10 (3 per), then 40 (4 per), then 50 (5 per). The cost in doughnuts per additional sweet roll rises as sweet rolls increase, so the PPC shows increasing opportunity cost. The point (100 doughnuts, 10 sweet rolls) is inside the frontier since the maximum doughnuts at 10 sweet rolls is 120, so it is not efficient.</p>`
  },
  {
    question: `<p>A region can produce only two broad categories of output: high-tech medical devices and organic food. Land especially suited to agriculture yields large food output but contributes little to medical device production, and engineers specialized in design add a great deal to medical devices but not to farming. If the region plots a production possibilities curve (PPC) with medical devices on one axis and organic food on the other, what shape will best represent the trade-offs implied by these specialized resources, and why?</p>`,
    choices: [
      "A straight-line PPC because opportunity cost is constant due to perfect substitutability of resources",
      "A PPC bowed outward from the origin because increasing amounts of one good require giving up ever larger amounts of the other",
      "A PPC bowed inward because of decreasing marginal opportunity cost as production expands",
      "A vertical line because medical devices require no food resources"
    ],
    correctAnswer: 1,
    hint: "Think about how suitability of inputs for one use versus the other affects the opportunity cost as the mix changes.",
    explanation: `<p>With specialized resources, the first units of each good are produced using inputs best suited for that good. As production of one good expands, less-suited resources must be reallocated, raising the amount of the other good that must be sacrificed for each additional unit. This pattern produces increasing opportunity cost and a PPC that is concave to the origin (bowed outward). A straight line would require constant opportunity costs, which is inconsistent with the description.</p>`
  },
  {
    question: `<p>A school district can produce classroom technology kits and printed textbooks using existing staff and equipment. At a particular time, a bundle of 120 technology kits and 120 textbooks is attainable but leaves some 3D printers idle and some press time unused even though, with the same resources, the district could produce 150 technology kits while still producing 120 textbooks. How should the bundle of 120 technology kits and 120 textbooks be classified on the production possibilities diagram, and why?</p>`,
    choices: [
      "Efficient, because the combination lies on the PPC",
      "Inefficient, because resources are underutilized",
      "Unattainable, because it lies beyond the PPC",
      "Only attainable with future economic growth"
    ],
    correctAnswer: 1,
    hint: "Consider whether any resources are idle at the stated bundle.",
    explanation: `<p>If some printers and press time are idle at the 120–120 bundle, the district could reallocate those idle resources to produce more of at least one good without producing less of the other. That means the bundle lies inside the PPC and is inefficient. Points on the PPC are efficient (no idle resources), and points beyond are unattainable given current resources and technology.</p>`
  },
  {
    question: `<p>A manufacturing town experiences a surge in rehiring as previously idle workers return to jobs and mothballed equipment is restarted. Technology and the total stock of machinery are unchanged. On the town’s production possibilities diagram for goods and services, what happens to the economy’s position relative to the PPC?</p>`,
    choices: [
      "The economy moves from a point inside the PPC to a point on the PPC",
      "The PPC shifts outward in a parallel fashion",
      "The PPC rotates inward around one axis",
      "The economy moves to a point beyond the PPC"
    ],
    correctAnswer: 0,
    hint: "No change in technology or total resources occurred; only utilization changed.",
    explanation: `<p>When idle labor and capital are brought back into use, the economy increases output by moving from an inefficient point inside the frontier to an efficient point on the PPC. There is no outward shift of the PPC because that would require more resources or better technology. Points beyond the PPC remain unattainable with current resources and technology.</p>`
  },
  {
    question: `<p>Two nations, Arbor and Boreal, can each dedicate all resources to producing either coffee or timber. If Arbor can produce 100 units of coffee or 200 units of timber, while Boreal can produce 80 units of coffee or 120 units of timber, which nation has the comparative advantage in producing coffee?</p>`,
    choices: [
      "Arbor, because it has the higher absolute output in coffee",
      "Arbor, because its opportunity cost of coffee is lower",
      "Boreal, because its opportunity cost of coffee is lower",
      "Neither, because both face identical opportunity costs"
    ],
    correctAnswer: 2,
    hint: "Compute coffee’s cost in terms of timber for each nation; lower cost indicates comparative advantage.",
    explanation: `<p>Arbor’s opportunity cost of 1 coffee is 2 timber (giving up 200 timber to get 100 coffee). Boreal’s opportunity cost of 1 coffee is 1.5 timber (giving up 120 timber to get 80 coffee). Boreal sacrifices less timber for each unit of coffee, so Boreal has the comparative advantage in coffee even though Arbor has the higher absolute output in both goods.</p>`
  },
  {
    question: `<p>Using the scenario from the previous problem, policymakers propose a trade where Arbor gives Boreal 1 unit of coffee in exchange for timber. Which terms of trade would make both nations better off compared with autarky, given Arbor’s opportunity cost of coffee is 2 timber and Boreal’s is 1.5 timber?</p>`,
    choices: [
      "1 coffee for 1.2 timber",
      "1 coffee for 1.7 timber",
      "1 coffee for 2.2 timber",
      "1 coffee for 2.8 timber"
    ],
    correctAnswer: 1,
    hint: "Mutually beneficial trade requires a price between the two nations’ opportunity costs.",
    explanation: `<p>Arbor will export coffee only if it can obtain more than its opportunity cost of 2 timber per coffee; Boreal will import coffee only if it can pay less than its own opportunity cost of 1.5 timber per coffee. Any trading price strictly between 1.5 and 2 timber per coffee benefits both. Of the options, 1.7 timber per coffee lies in that interval, so both gain.</p>`
  },
  {
    question: `<p>Two students, Alex and Brooke, can spend an afternoon producing either solved math proofs or original poems. If Alex can complete 12 proofs or 24 poems, and Brooke can complete 10 proofs or 30 poems with the same time, which specialization pattern maximizes total output if the students then trade?</p>`,
    choices: [
      "Alex should specialize in poems and Brooke in proofs",
      "Alex should specialize in proofs and Brooke in poems",
      "Both should split time evenly between proofs and poems",
      "Neither should specialize because each has an absolute advantage in only one activity"
    ],
    correctAnswer: 1,
    hint: "Compute each person’s opportunity cost of proofs in poems and compare.",
    explanation: `<p>Alex’s opportunity cost of 1 proof is 2 poems (24÷12). Brooke’s opportunity cost of 1 proof is 3 poems (30÷10). The lower cost of proofs belongs to Alex, so Alex has comparative advantage in proofs. By symmetry, Brooke has comparative advantage in poems. Specializing accordingly maximizes combined output and creates gains from trade.</p>`
  },
  {
    question: `<p>A public library is deciding how many additional evening hours to keep the building open during exam week. The estimated marginal benefit of the first through fifth extra hours to students is 100, 80, 60, 40, and 20 points of community benefit, respectively. The marginal cost to the library for those hours is 30, 40, 50, 60, and 70. Using cost–benefit analysis, how many extra hours should the library add?</p>`,
    choices: [
      "Two hours",
      "Three hours",
      "Four hours",
      "Five hours"
    ],
    correctAnswer: 1,
    hint: "Choose the largest number of hours for which marginal benefit is at least as large as marginal cost.",
    explanation: `<p>Compare hour by hour: 1st hour MB=100 exceeds MC=30; 2nd hour MB=80 exceeds MC=40; 3rd hour MB=60 exceeds MC=50; 4th hour MB=40 is less than MC=60; 5th hour MB=20 is also less than MC=70. The library should add the first three hours and stop before the fourth, because that is where MB first falls below MC. Thus, three hours maximize net benefits.</p>`
  },
  {
    question: `<p>After buying a nonrefundable concert ticket, a student becomes ill on the concert day and derives essentially zero enjoyment from attending. Transportation and parking would add small additional costs. From the perspective of rational decision-making, what principle should guide the student’s choice to stay home or go anyway?</p>`,
    choices: [
      "Ignore sunk costs and compare only the additional benefits and additional costs of attending",
      "Attend to avoid wasting the money already spent on the ticket",
      "Attend because the average cost per hour will be high if they stay home",
      "Stay home because the total cost already exceeds the total benefit paid"
    ],
    correctAnswer: 0,
    hint: "Costs that cannot be recovered should not affect a current marginal decision.",
    explanation: `<p>The ticket expense is a sunk cost—it cannot be recovered whether the student attends or not. The rational rule is to compare marginal benefit and marginal cost from this point forward. If expected benefit while sick is near zero and additional costs (time, discomfort, travel) are positive, staying home is optimal. Avoid reasoning based on “not wasting” past expenditures or on averages.</p>`
  },
  {
    question: `<p>A consumer is deciding whether to purchase another slice of pizza or another salad. At the current bundle, the marginal utility of the next slice of pizza is 24 utils and pizza costs $2, while the marginal utility of the next salad is 24 utils and a salad costs $3. According to the utility-maximizing rule, what should the consumer do next?</p>`,
    choices: [
      "Buy pizza because the marginal utility per dollar from pizza exceeds that of salad",
      "Buy salad because the marginal utility is the same for both goods",
      "Be indifferent because the total utility from both goods is identical",
      "Buy neither because the law of diminishing marginal utility implies both are inferior at the margin"
    ],
    correctAnswer: 0,
    hint: "Compare marginal utility per dollar for the next unit of each good.",
    explanation: `<p>Compute MU per dollar: pizza yields 24÷2 = 12 utils per dollar; salad yields 24÷3 = 8 utils per dollar. Because the next dollar spent on pizza yields more utility, the consumer should purchase pizza and reallocate spending toward equalizing MU per dollar across goods. Equal marginal utilities alone do not imply indifference when prices differ.</p>`
  },
  {
    question: `<p>At a utility-maximizing bundle where a consumer buys positive quantities of coffee and muffins, which condition must hold given prices are fixed and the consumer’s budget is fully spent?</p>`,
    choices: [
      "Marginal utility of coffee equals marginal utility of muffins",
      "Marginal utility per dollar spent on coffee equals marginal utility per dollar spent on muffins",
      "Total utility from coffee equals total utility from muffins",
      "Average utility of coffee equals average utility of muffins"
    ],
    correctAnswer: 1,
    hint: "The equalization condition involves marginal utility and prices rather than totals or averages.",
    explanation: `<p>The equimarginal principle states that, for goods purchased in positive amounts, the last dollar spent on each good yields the same additional utility: \\(MU_c/P_c = MU_m/P_m\\). If one good offered higher marginal utility per dollar, the consumer could increase total utility by buying more of it and less of the other until equality is restored. Equality of totals or of raw marginal utilities is not required.</p>`
  },
  {
    question: `<p>A country experiences a technological improvement that raises productivity only in the smartphone industry while leaving the clothing industry unchanged. On a production possibilities diagram with smartphones on the horizontal axis and clothing on the vertical axis, how will the frontier change?</p>`,
    choices: [
      "It shifts outward in a parallel fashion, maintaining the same intercepts",
      "It rotates outward, increasing the smartphone intercept while the clothing intercept remains the same",
      "It rotates inward around the clothing axis because resources move into smartphones",
      "It does not change; only a movement along the existing frontier occurs"
    ],
    correctAnswer: 1,
    hint: "Think about which maximum output changes when technology improves in only one sector.",
    explanation: `<p>Industry-specific technological progress increases the maximum potential output of smartphones but does not change the maximum clothing output if clothing technology is unchanged. The PPC therefore rotates outward around the clothing intercept, which stays fixed. A parallel shift would require a general improvement in both sectors.</p>`
  },
  {
    question: `<p>A small farm can grow corn and beans. Moving from a bundle that yields 100 bushels of corn and 50 bushels of beans to a new bundle that yields 80 bushels of corn and 70 bushels of beans, what is the opportunity cost of the 20 additional bushels of beans?</p>`,
    choices: [
      "20 bushels of corn",
      "10 bushels of corn",
      "50 bushels of beans",
      "Zero because total output is unchanged"
    ],
    correctAnswer: 0,
    hint: "Opportunity cost is measured in the quantity of the next best alternative given up.",
    explanation: `<p>To obtain 20 more bushels of beans (from 50 to 70), the farm sacrifices 20 bushels of corn (from 100 to 80). The opportunity cost of the additional beans is therefore 20 bushels of corn. Beans themselves are not the sacrificed alternative, and the fact that total physical output may or may not change is irrelevant to the definition.</p>`
  },
  {
    question: `<p>On a PPC that is bowed outward due to specialization of inputs, explain why the opportunity cost of one good tends to rise as the economy produces more of it.</p>`,
    choices: [
      "Because diminishing marginal utility raises people’s willingness to pay",
      "Because progressively less-suited resources must be reallocated, reducing the other good at an increasing rate",
      "Because prices of both goods must rise in a competitive market",
      "Because unemployment always increases as production increases"
    ],
    correctAnswer: 1,
    hint: "Focus on how input suitability changes as production shifts further toward one good.",
    explanation: `<p>When resources are better suited to producing certain goods, the early units of a good are produced using inputs most compatible with that good. As production expands, producers must reassign inputs that are less well suited, causing larger and larger sacrifices of the other good. This rising sacrifice is increasing opportunity cost, which gives the PPC its concave shape.</p>`
  },
  {
    question: `<p>Country X initially can produce either 50 tons of steel or 100 tons of wheat. After investing in better blast furnaces, it can produce either 75 tons of steel or 150 tons of wheat. Country Y’s product possibilities are unchanged. Assuming the technologies scale proportionally in both goods for Country X, how does this investment affect which country has comparative advantage in steel?</p>`,
    choices: [
      "Comparative advantage shifts to Country X because its absolute advantage rose",
      "Comparative advantage remains unchanged because X’s opportunity cost ratio did not change",
      "Comparative advantage shifts to Country Y because X focuses on wheat",
      "Comparative advantage disappears because both countries now have identical opportunity costs"
    ],
    correctAnswer: 1,
    hint: "If maximum outputs rise by the same factor for both goods, the trade-off rate is unaffected.",
    explanation: `<p>Country X’s original opportunity cost of 1 ton of steel was 2 tons of wheat (100/50). After the upgrade, the opportunity cost remains 2 (150/75). Because the ratio is unchanged, X’s comparative advantage status does not change even though its absolute productivity rose. Comparative advantage depends on relative, not absolute, costs.</p>`
  },
  {
    question: `<p>In a competitive market operating without externalities or price controls, what condition characterizes the allocatively efficient level of output?</p>`,
    choices: [
      "The marginal benefit to consumers equals the marginal cost to producers",
      "Total revenue equals total cost for firms",
      "Average cost equals marginal cost",
      "Producer surplus equals consumer surplus"
    ],
    correctAnswer: 0,
    hint: "Think about the equality of marginal willingness to pay and marginal opportunity cost at the market outcome.",
    explanation: `<p>Allocative efficiency occurs where the marginal benefit to society from the last unit equals the marginal cost of producing it. In a competitive market without distortions, the demand curve (marginal benefit) intersects the supply curve (marginal cost) at equilibrium, satisfying \\(MB=MC\\). Equalities involving totals or averages are not the defining condition of allocative efficiency.</p>`
  },
  {
    question: `<p>A student can either work at a campus job that pays $15 per hour or volunteer at a community clinic. The student chooses to volunteer for three hours on Saturday. At minimum, what is the opportunity cost of this decision in dollar terms, ignoring any benefits from volunteering and any nonwage costs of working?</p>`,
    choices: [
      "$15",
      "$30",
      "$45",
      "$60"
    ],
    correctAnswer: 2,
    hint: "Opportunity cost is the value of the next best alternative forgone.",
    explanation: `<p>The best alternative use of the student’s time is the campus job paying $15 per hour. Volunteering for three hours implies forgoing earnings of \\(3\\times\\$15=\\$45\\). That foregone income is the opportunity cost, measured in the value of the next best alternative.</p>`
  },
  {
    question: `<p>A city considers two flood-prevention projects. Project A costs $120 million and yields benefits valued at $200 million. Project B costs $200 million and yields benefits valued at $260 million. The projects are mutually exclusive and similar in risk. Using cost–benefit analysis focused on net benefits, which project should the city undertake?</p>`,
    choices: [
      "Undertake Project A because its net benefit is larger",
      "Undertake Project B because its total benefit is larger",
      "Undertake both because each has positive total benefits",
      "Undertake neither because each has high total cost"
    ],
    correctAnswer: 0,
    hint: "Compare total benefits minus total costs for each project rather than comparing totals alone.",
    explanation: `<p>Net benefit for A is \\$200−\\$120=\\$80 million. Net benefit for B is \\$260−\\$200=\\$60 million. When projects are mutually exclusive, choose the one with the higher net benefit, which is Project A. Selecting based on total benefits alone can mislead if costs differ.</p>`
  },
  {
    question: `<p>A university cafeteria sells sandwiches and soups. At the current bundle, the marginal utility of the next sandwich is 30 utils and its price is $6, while the marginal utility of the next bowl of soup is 18 utils and its price is $3. The student has enough budget to buy one more item. According to marginal analysis of consumer choice, what should the student purchase next?</p>`,
    choices: [
      "A sandwich, because it provides 5 utils per dollar compared with soup’s 6",
      "A soup, because it provides 6 utils per dollar compared with sandwich’s 5",
      "Either good, because the marginal utilities are not directly comparable",
      "Neither, because marginal utilities are positive but diminishing"
    ],
    correctAnswer: 1,
    hint: "Calculate marginal utility per dollar for each good; higher MU per dollar guides the next purchase.",
    explanation: `<p>MU per dollar for a sandwich is 30/6 = 5. MU per dollar for soup is 18/3 = 6. Because the next dollar spent on soup yields more utility, the student should buy soup to move toward the condition of equal marginal utility per dollar across goods.</p>`
  },
  {
    question: `<p>A policymaker claims that imposing identical production quotas on every firm in an industry will improve fairness without sacrificing efficiency, because each firm is treated the same. Assuming firms differ in their costs, which outcome is most likely for allocative efficiency?</p>`,
    choices: [
      "Efficiency improves because equality across firms ensures the lowest costs",
      "Efficiency falls because quotas ignore differences in marginal cost across firms",
      "Efficiency is unchanged because consumers pay the same price as before",
      "Efficiency rises because quotas eliminate market power"
    ],
    correctAnswer: 1,
    hint: "Think about how the marginal cost of producing the last unit varies across heterogeneous firms.",
    explanation: `<p>When firms differ in their marginal costs, a uniform quota forces high-cost and low-cost producers to produce the same amount, which generally moves output away from the point where marginal benefit equals the lowest possible marginal cost. Allocative efficiency falls because society could reallocate production toward lower-cost firms to produce the same total output at lower total cost. Equal treatment of firms does not guarantee efficiency.</p>`
  },
  {
    question: `<p>Two neighbors can each bake bread or make jam in a day. Dana can produce 12 loaves of bread or 6 jars of jam. Eli can produce 8 loaves of bread or 8 jars of jam. Who has the comparative advantage in jam, and what trade would make both better off if one jar of jam trades for loaves of bread?</p>`,
    choices: [
      "Dana has the comparative advantage in jam; both gain if 1 jar trades for 1.2 loaves",
      "Eli has the comparative advantage in jam; both gain if 1 jar trades for 1.2 loaves",
      "Dana has the comparative advantage in jam; both gain if 1 jar trades for 2.2 loaves",
      "Eli has the comparative advantage in jam; both gain if 1 jar trades for 2.2 loaves"
    ],
    correctAnswer: 1,
    hint: "Compute each person’s opportunity cost of jam in loaves; then pick a price between the two costs.",
    explanation: `<p>Dana’s opportunity cost of 1 jar of jam is 2 loaves (12/6). Eli’s opportunity cost of 1 jar is 1 loaf (8/8). Eli gives up fewer loaves per jar, so Eli has comparative advantage in jam. Mutually beneficial terms require a price between 1 and 2 loaves per jar. Trading 1.2 loaves per jar falls in that interval and benefits both; 2.2 does not.</p>`
  },
  {
    question: `<p>A state considers adding one more lane to a congested highway. Traffic analysts estimate the additional lane’s marginal benefit at $35 million per year at current traffic levels, while the marginal cost of constructing and maintaining the lane is $28 million per year. Which decision rule is consistent with efficient cost–benefit analysis?</p>`,
    choices: [
      "Proceed because marginal benefit exceeds marginal cost",
      "Do not proceed because average cost per lane-mile is high",
      "Proceed only if total benefits exceed total costs by at least 25%",
      "Do not proceed because construction costs are sunk once started"
    ],
    correctAnswer: 0,
    hint: "Efficiency relies on marginal comparisons at the decision margin, not averages or arbitrary thresholds.",
    explanation: `<p>The efficient rule is to undertake the project if \\(MB \\ge MC\\). Here, $35 million &gt; $28 million, so adding the lane increases net benefits. Average costs, arbitrary percentage margins, and claims about sunk costs are not the correct decision criteria at the margin.</p>`
  },
  {
    question: `<p>A consumer spends an afternoon choosing among streaming plans. Plan Basic costs $10 and yields 40 utils of monthly enjoyment; Plan Plus costs $14 and yields 52 utils; Plan Premium costs $18 and yields 60 utils. The consumer can buy only one plan. Using marginal analysis, which plan maximizes net benefit measured as utility per dollar?</p>`,
    choices: [
      "Basic, because it yields 4 utils per dollar",
      "Plus, because it yields approximately 3.71 utils per dollar",
      "Premium, because it yields approximately 3.33 utils per dollar",
      "Basic and Plus tie because they both yield exactly the same utils per dollar"
    ],
    correctAnswer: 0,
    hint: "Compute utility per dollar for each plan and compare.",
    explanation: `<p>Utility per dollar: Basic = 40/10 = 4; Plus ≈ 52/14 ≈ 3.71; Premium ≈ 60/18 ≈ 3.33. The Basic plan provides the highest utility per dollar, so it maximizes net benefit in this simplified framework where the consumer selects exactly one option.</p>`
  },
  {
    question: `<p>A government strengthens property rights and reduces uncertainty about contract enforcement in a previously unstable region. Over time, entrepreneurs invest more, and the variety of goods and services increases. How will these institutional improvements most likely show up on a production possibilities diagram and in resource allocation?</p>`,
    choices: [
      "A movement along a fixed PPC due to reallocation without growth",
      "An inward shift of the PPC due to reduced government control",
      "An outward shift of the PPC as productive capacity expands",
      "No change in the PPC because institutions do not affect production possibilities"
    ],
    correctAnswer: 2,
    hint: "Secure property rights encourage investment and innovation that expand the ability to produce.",
    explanation: `<p>Improved institutions reduce risk and encourage investment in capital and innovation, increasing the economy’s capacity to produce goods and services. On a PPC, that appears as an outward shift. This is not simply a movement along the curve; it reflects growth in productive potential.</p>`
  },
  {
    question: `<p>Consider a consumer choosing between digital books and specialty coffee with a fixed weekly budget. Suppose the price of digital books falls while coffee’s price and the consumer’s preferences remain the same. In the new optimum (assuming both goods are still purchased), what statement must be true regarding marginal utility per dollar?</p>`,
    choices: [
      "MU per dollar for digital books rises above MU per dollar for coffee in the new optimum",
      "MU per dollar for coffee rises while MU per dollar for books falls in the new optimum",
      "MU per dollar for digital books equals MU per dollar for coffee in the new optimum after the consumer adjusts purchases",
      "MU per dollar for each good equals its total utility in the new optimum"
    ],
    correctAnswer: 2,
    hint: "The consumer reoptimizes to restore the equality condition across goods purchased in positive amounts.",
    explanation: `<p>When the price of books falls, the initial MU per dollar of books rises relative to coffee, prompting the consumer to buy more books and (if needed) less coffee. The adjustment continues until \\(MU_{books}/P_{books} = MU_{coffee}/P_{coffee}\\) once again at the new optimum. The equality of MU per dollar, not totals, characterizes the optimum when both goods are purchased.</p>`
  },
  {
    question: `<p>A farmer can produce apples and pears. At one point on the PPC, the marginal trade-off is such that gaining 1 more crate of apples requires giving up 2 crates of pears. Which interpretation is correct?</p>`,
    choices: [
      "The slope of the PPC at that point equals −2 pears per apple in absolute value",
      "The PPC must be a straight line with slope −2 everywhere",
      "Apples are inferior goods because they require more pears to produce",
      "The farmer faces constant opportunity cost between apples and pears"
    ],
    correctAnswer: 0,
    hint: "Opportunity cost at a point is read from the slope of the PPC at that point.",
    explanation: `<p>The opportunity cost of an additional apple is 2 pears, which is the absolute value of the PPC’s slope at that bundle: \\(|slope| = \\Delta pears/\\Delta apples = 2\\). This does not imply the slope is the same everywhere (constant costs) unless the curve is linear, which is not stated. Inferiority of goods is unrelated to PPC slopes.</p>`
  },
  {
    question: `<p>Two countries, Mesa and Sierra, each can produce tortillas and avocados. Mesa can produce 60 tortillas or 30 avocados; Sierra can produce 40 tortillas or 50 avocados. Which statement is correct regarding comparative advantage and a mutually beneficial trade price measured in tortillas per avocado?</p>`,
    choices: [
      "Mesa has comparative advantage in avocados; a price of 0.5 tortilla per avocado benefits both",
      "Sierra has comparative advantage in avocados; a price of 0.5 tortilla per avocado benefits both",
      "Sierra has comparative advantage in tortillas; a price of 1.6 tortillas per avocado benefits both",
      "Mesa has comparative advantage in tortillas; a price of 1.6 tortillas per avocado benefits both"
    ],
    correctAnswer: 3,
    hint: "Compute each country’s cost of one avocado in tortillas and select a price between those costs.",
    explanation: `<p>Mesa’s cost of 1 avocado is 2 tortillas (60/30). Sierra’s cost of 1 avocado is 0.8 tortilla (40/50). Sierra has the lower cost in avocados, so Sierra has comparative advantage in avocados and Mesa in tortillas. A mutually beneficial price in tortillas per avocado must lie between 0.8 and 2. A price of 1.6 fits this; 0.5 does not.</p>`
  },
  {
    question: `<p>A household is currently purchasing a bundle where the marginal utility per dollar from streaming video is higher than the marginal utility per dollar from music downloads, and the household buys positive amounts of both. Ignoring corner solutions, what adjustment will increase the household’s total utility?</p>`,
    choices: [
      "Buy more streaming and less music until MU per dollar equalizes",
      "Buy more music and less streaming until total utilities are equal",
      "Buy equal dollar amounts of both goods regardless of marginal utilities",
      "Stop buying the good with lower marginal utility per dollar entirely"
    ],
    correctAnswer: 0,
    hint: "The equimarginal principle guides the direction of reallocation across goods.",
    explanation: `<p>When \\(MU_{stream}/P_{stream} &gt; MU_{music}/P_{music}\\), reallocating spending toward streaming and away from music raises total utility until the marginal utilities per dollar are equalized. Equalizing totals or spending equal dollar amounts is not required, and dropping one good completely is unnecessary unless the optimum lies at a corner.</p>`
  },
  {
    question: `<p>A city’s emergency services department evaluates whether to add one more ambulance during peak hours. The marginal benefit of reduced response times is estimated at $1.2 million per year, while the marginal cost of the additional ambulance and crew is $1.0 million per year. Which statement reflects efficient decision-making, assuming estimates are accurate and there are no significant externalities?</p>`,
    choices: [
      "Add the ambulance because marginal benefit exceeds marginal cost",
      "Do not add the ambulance because average cost per call remains high",
      "Add the ambulance only if total benefits are at least twice total costs",
      "Do not add the ambulance because the purchase cost is a sunk cost once paid"
    ],
    correctAnswer: 0,
    hint: "Efficiency at the margin compares the additional benefit to the additional cost.",
    explanation: `<p>The efficient rule is \\(MB \\ge MC\\). Here, $1.2 million &gt; $1.0 million, so the additional unit increases net benefits. Average cost, arbitrary benefit–cost ratios, and sunk-cost reasoning are not appropriate criteria for a marginal decision.</p>`
  },
  {
    question: `<p>In a market economy, which mechanism most directly coordinates the decentralized decisions of millions of buyers and sellers about what to produce, how to produce it, and for whom it is produced?</p>`,
    choices: [
      "The price system that transmits information and incentives",
      "Legislative committees allocating budgets to each firm",
      "Random allocation through lotteries for all goods and services",
      "Inheritance customs that assign occupations across generations"
    ],
    correctAnswer: 0,
    hint: "Think about the signal and incentive that moves resources toward higher-valued uses without central direction.",
    explanation: `<p>In market economies, prices adjust based on supply and demand, conveying information about relative scarcity and providing incentives to producers and consumers. This price mechanism coordinates decisions without central direction. Legislatures, lotteries, and inheritance customs can allocate resources, but they are not the defining coordinating mechanism of a market economy.</p>`
  },
  {
    question: `<p>An entrepreneur evaluates whether to add a second shift to a small factory. The second shift would increase monthly output by 600 units and raise monthly cost by $9,000. Market research suggests it would increase monthly revenue by $8,400 at current prices. Ignoring strategic effects, what does marginal analysis recommend?</p>`,
    choices: [
      "Do not add the shift because marginal revenue is less than marginal cost",
      "Add the shift because average cost per unit will fall",
      "Add the shift because total profit will rise as long as output rises",
      "Indifferent because total revenue and total cost both increase"
    ],
    correctAnswer: 0,
    hint: "Compare the revenue associated with the last increment of output to the cost of that increment.",
    explanation: `<p>The decision compares marginal revenue (\\$8,400) to marginal cost (\\$9,000). Because \\(MR &lt; MC\\), adding the shift would reduce profit. Average cost behavior is irrelevant to the marginal decision, and rising totals do not guarantee higher profit.</p>`
  },
  {
    question: `<p>A household faces a weekly grocery budget of $60. Apples cost $2 each and yogurts cost $3 each. At the current consumption bundle, the marginal utility of the next apple is 12 utils and the marginal utility of the next yogurt is 21 utils, and the household buys positive amounts of both. What should the household do to move toward a utility-maximizing allocation?</p>`,
    choices: [
      "Buy more apples and fewer yogurts because apples have higher MU per dollar",
      "Buy more yogurts and fewer apples because yogurts have higher MU per dollar",
      "Maintain the current bundle because marginal utilities are positive",
      "Spend the budget evenly across the two goods regardless of MU per dollar"
    ],
    correctAnswer: 1,
    hint: "Compute MU per dollar for each good to determine the direction of reallocation.",
    explanation: `<p>MU per dollar: apples = 12/2 = 6 utils per dollar; yogurts = 21/3 = 7 utils per dollar. Because yogurt provides more marginal utility per dollar at the margin, the household should buy more yogurt and fewer apples until \\(MU_{apple}/P_{apple} = MU_{yogurt}/P_{yogurt}\\).</p>`
  },
  {
    question: `<p>Which statement about a straight-line (linear) production possibilities curve is correct, assuming it is drawn between two goods with all else constant?</p>`,
    choices: [
      "It implies increasing opportunity cost as production shifts between goods",
      "It implies constant opportunity cost due to perfectly adaptable resources at the margin",
      "It implies decreasing opportunity cost as more of one good is produced",
      "It implies that one of the goods can be produced costlessly"
    ],
    correctAnswer: 1,
    hint: "Relate the PPC’s shape to how the trade-off rate changes as production moves along the curve.",
    explanation: `<p>A straight-line PPC has a constant slope, meaning the opportunity cost of one good in terms of the other is the same at every point. That condition arises when resources are, at the margin, equally adaptable between the two goods. Bowed-out curves reflect increasing costs; bowed-in would reflect decreasing costs, which is uncommon for aggregate PPCs.</p>`
  },
  {
    question: `<p>A nation faces a sudden influx of working-age immigrants who quickly integrate into the labor force without immediate changes in technology. What is the most likely effect on the nation’s production possibilities curve and current production point in the short run?</p>`,
    choices: [
      "Outward shift of the PPC due to a larger labor endowment, with a movement toward but not necessarily onto the new frontier",
      "No change to the PPC because the stock of capital is unchanged",
      "Inward shift of the PPC because wages fall",
      "Rotation of the PPC around the capital-goods axis only"
    ],
    correctAnswer: 0,
    hint: "Consider how an increase in available labor affects maximum feasible output sets.",
    explanation: `<p>An increase in available labor expands the set of feasible output combinations even if technology and capital are unchanged, shifting the PPC outward. In the short run, the economy may move toward the new frontier as employment rises, but there is no reason to assume it instantly lands on the frontier. Wage changes do not shift the PPC by themselves.</p>`
  },
  {
    question: `<p>A small nation that previously produced all of its own clothing and electronics begins to specialize and trade after discovering that its opportunity cost of clothing is lower than its trading partner’s, and its opportunity cost of electronics is higher. Which outcome is most consistent with gains from trade for this nation?</p>`,
    choices: [
      "Specialize in clothing, export clothing, import electronics, and consume beyond its pretrade PPC",
      "Specialize in electronics, export electronics, and import clothing at any terms of trade",
      "Maintain self-sufficiency because absolute advantage determines gains from trade",
      "Specialize in both goods equally to diversify risk and remain on its PPC"
    ],
    correctAnswer: 0,
    hint: "Comparative advantage, not absolute advantage, guides specialization patterns that create gains.",
    explanation: `<p>With lower opportunity cost in clothing, the nation has comparative advantage in clothing and should specialize more in clothing and export it, importing electronics for which it has higher opportunity cost. With favorable terms of trade, the nation can reach a consumption point outside its autarky PPC. Absolute advantage is not the criterion for gains from trade.</p>`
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