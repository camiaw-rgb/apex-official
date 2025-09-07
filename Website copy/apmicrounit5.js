const questions = [
{
  question: `<p>Blammo Inc. produces greeting cards in a perfectly competitive market. The table below shows the total number of greeting cards produced using different amounts of labor. The market price for a greeting card is $4. <br><img src="https://i.ibb.co/KxvRthfz/Screen-Shot-2025-08-23-at-5-32-54-PM.png" width="400"><br>What is the marginal revenue product of labor (MRP<sub>L</sub>) for the fifth worker?</p>`,
  choices: [
    "$60",
    "$0",
    "$4",
    "$160"
  ],
  correctAnswer: 3,
  hint: "Use the formula MRP<sub>L</sub> = P × MP<sub>L</sub>. First find the 5th worker’s marginal product.",
  explanation: `<p>The correct answer is <strong>$160</strong>. The marginal product of the 5th worker is the change in output from 4 to 5 workers: 400 − 360 = 40. Multiply this by the price: 40 × 4 = 160. Choice A ($60) is wrong because it multiplies incorrectly. Choice B ($0) confuses the 6th worker’s MRP with the 5th. Choice C ($4) is just the unit price without considering output. The proper formula is MRP = P × MP.</p>`
},
{
  question: `<p>The graph illustrates the market for labor that is used to produce board games. <br><img src="https://i.ibb.co/TqKqCgRm/Screen-Shot-2025-08-23-at-5-53-20-PM.png" width="400"><br>Which of the following changes would most likely cause this shift from D₁ to D₂?</p>`,
  choices: [
    "Large portions of the population retire.",
    "An increase in the preference for leisure.",
    "There is an increase in unskilled labor available in this market.",
    "The demand for board games decreases."
  ],
  correctAnswer: 3,
  hint: "Labor demand is a derived demand. If the product’s price or sales fall, firms’ \(MRP_L = P \times MP_L\) falls, shifting labor demand left.",
  explanation: `<p>The correct answer is <strong>D</strong>. Labor demand is <em>derived</em> from the demand for the good workers help produce. If consumers want fewer board games, the product price and firms’ marginal revenue fall, so each worker’s marginal revenue product \(MRP_L = P \\times MP_L\) declines. That reduces the value of hiring labor at every quantity, shifting the labor demand curve left from D₁ to D₂ and lowering both the equilibrium wage (from \(W_1\) to \(W_2\)) and employment (from \(L_1\) to \(L_2\)).</p>
  <p><strong>Why the others are wrong:</strong> Retirements (A) and increased preference for leisure (B) reduce the <em>supply</em> of labor, not demand. An increase in unskilled labor (C) increases labor <em>supply</em>, shifting S right, not demand left. Only a fall in product demand explains the leftward shift of labor demand.</p>`
},
{
  question: `<p>The table below gives output, marginal product, and average product of a firm producing novelty T-shirts using different numbers of workers. The firm produces t-shirts in a perfectly competitive market where the price of a t-shirt is $10:<br><img src="https://i.ibb.co/HTWBfHYt/Screen-Shot-2025-08-23-at-5-54-29-PM.png" width="400"><br>What is the marginal revenue product of labor (
\[MRP_L\]) of the fourth worker?</p>`,
  choices: [
    "$400",
    "$700",
    "$500",
    "$1300"
  ],
  correctAnswer: 1,
  hint: "Use MRP_L = P × MP_L. Read the 4th worker’s MP from the table, then multiply by the $10 price.",
  explanation: `<p>The correct answer is <strong>$700</strong>. In a perfectly competitive output market, MRP<sub>L</sub> equals price times marginal product: \(MRP_L = P \\times MP_L\). The 4th worker’s marginal product is 70 shirts, so \(MRP_L = 10 \\times 70 = 700\). The other amounts come from multiplying the wrong marginal product or confusing average product with marginal product.</p>`
},
  // 1 — Derived demand and shifts
  {
    question: `<p>A small bakery hires workers only because they help produce cupcakes that it can sell to customers. Suppose a popular food blogger suddenly gives the bakery a bad review that makes demand for the bakery’s cupcakes fall for several weeks. The bakery’s output price falls as a result, even though nothing about worker skills or the number of available workers in town has changed. Thinking carefully about where a firm’s demand for labor comes from, what happens to the bakery’s demand for workers in the short run if its goal is still to maximize profit?</p>`,
    choices: [
      "The demand for labor shifts left because the value created by each worker falls when the cupcake price falls.",
      "There is a movement down along the bakery’s labor demand curve because worker productivity falls, even though the cupcake price is unchanged.",
      "The demand for labor shifts right because lower cupcake prices attract more customers and the firm always needs more workers when it sells more units.",
      "The market supply of labor shifts left because workers leave the market after hearing the bad review, which raises the bakery’s wage."
    ],
    correctAnswer: 0,
    hint: "Ask why a firm wants workers in the first place. If the output price falls, the dollar value of what a worker adds falls even if the physical units they can produce do not change.",
    explanation: `<p>Labor demand is derived from the demand for the product. A worker’s value to the firm is measured by marginal revenue product, which equals marginal product times output price in perfect competition. When the cupcake price falls, the value of each extra cupcake falls, so the dollar value of an extra worker’s contribution falls. That is a shift of the labor demand curve to the left, not a movement along it. Choice A states exactly that. Choice B confuses a change in productivity with a change in price. Choice C mixes up effects because lower prices here come from a negative demand shock, not a good one that raises quantity demanded at every price. Choice D talks about supply of labor, which the prompt never changed.</p>`
  },

  // 2 — Hiring rule in a perfectly competitive factor market
  {
    question: `<p>A perfectly competitive firm sells each unit of output for $10. The marginal product of labor for the first six workers is 6, 5, 4, 3, 2, and 1 units of output respectively. The market wage is a constant $26 per worker. The firm can freely hire any number of workers at the market wage and wants to maximize profit. Based on the hiring rule that compares what the next worker earns for the firm to what the next worker costs the firm, how many workers will the firm hire?</p>`,
    choices: [
      "2 workers",
      "3 workers",
      "4 workers",
      "5 workers"
    ],
    correctAnswer: 2,
    hint: "Compute marginal revenue product for each worker as price times marginal product. Hire up to the last worker whose marginal revenue product is at least the wage.",
    explanation: `<p>Marginal revenue product equals price times marginal product in perfect competition. That gives values of $60, $50, $40, $30, $20, and $10. The wage is $26. The firm hires as long as the last worker adds at least $26. The first four workers add $60, $50, $40, and $30, which all meet or exceed $26. The fifth worker adds only $20, which is below cost. So the profit maximizing quantity of labor is 4 workers. The correct choice is 4 workers. Stopping earlier gives up positive net gains from the third and fourth workers. Hiring the fifth worker would reduce profit because their marginal benefit is less than their marginal cost.</p>`
  },

  // 3 — Movement along vs shift of labor demand
  {
    question: `<p>A landscaping company faces a downward sloping labor demand curve because of diminishing marginal product and a constant output price. One morning the market wage rises from $18 to $22 per hour due to unrelated changes in the overall economy, but the company’s output price is unchanged and the productivity schedule for each additional worker is unchanged. If the company is a wage taker and still maximizes profit, what happens to the quantity of labor it demands in the short run and why?</p>`,
    choices: [
      "Quantity of labor demanded falls as a movement up along the firm’s labor demand curve because the cost of hiring each additional worker rose.",
      "Quantity of labor demanded increases as a shift right of the firm’s labor demand curve because higher wages attract more applicants.",
      "Quantity of labor demanded is unchanged because productivity did not change.",
      "Quantity of labor demanded falls as a leftward shift of the firm’s labor demand curve because the wage changed."
    ],
    correctAnswer: 0,
    hint: "Decide whether a change in wage causes a movement along the labor demand curve or a shift of it when productivity and output price are fixed.",
    explanation: `<p>The firm’s labor demand curve reflects marginal revenue product at each quantity of labor. A change in the wage does not change marginal revenue product if the output price and productivity schedule are unchanged. Therefore the labor demand curve itself does not shift. Instead, the firm moves along its labor demand curve to the point where marginal revenue product equals the new higher wage. That means it hires fewer workers. Choice A describes this movement. Choices B and D incorrectly call it a shift. Choice C ignores the change in the hiring rule caused by the higher wage.</p>`
  },

  // 4 — Effect of an output price increase on labor hiring
  {
    question: `<p>A gourmet food truck sells sandwiches in a perfectly competitive output market. Initially the price per sandwich is $10 and the market wage is $35. The marginal product schedule for the first six workers is 5, 4, 3, 2.5, 2, and 1 sandwiches. A successful festival marketing campaign doubles the sandwich price to $20 while the wage and the marginal product schedule are unchanged. Using the profit maximizing hiring rule, by how much does the firm’s profit maximizing employment change?</p>`,
    choices: [
      "It increases by 3 workers.",
      "It increases by 1 worker.",
      "It is unchanged.",
      "It falls by 1 worker."
    ],
    correctAnswer: 0,
    hint: "Compute marginal revenue product before and after the price change and compare to the $35 wage.",
    explanation: `<p>Marginal revenue product equals price times marginal product. At $10 the values are $50, $40, $30, $25, $20, and $10, so the firm hires 2 workers because the third adds only $30 which is less than $35. At $20 the values double to $100, $80, $60, $50, $40, and $20, so the firm hires 5 workers because the sixth adds only $20 which is less than $35. Employment rises from 2 to 5 workers, an increase of 3 workers. That is choice A. The other answers miscount the new hires.</p>`
  },

  // 5 — Technology that raises productivity
  {
    question: `<p>A printing shop adopts a new layout and software that make every worker more effective at each task without changing the market wage or the price of printed materials. The new process increases each worker’s marginal product at every quantity of labor. If the shop continues to maximize profit, what is the predicted change to the firm’s labor demand and hiring in the short run?</p>`,
    choices: [
      "Labor demand shifts right because the marginal revenue product rises at every quantity, so the firm hires more workers.",
      "Labor demand shifts left because the firm can accomplish the same work with fewer workers, so it always hires fewer workers.",
      "There is a movement along the labor demand curve because a productivity change is the same as a wage change.",
      "Labor demand is unchanged because the output price did not change."
    ],
    correctAnswer: 0,
    hint: "Think about marginal revenue product when marginal product rises and output price stays the same.",
    explanation: `<p>When technology raises marginal product at every quantity, marginal revenue product rises at every quantity if the output price is unchanged. That is a rightward shift of labor demand. A profit maximizing firm will hire more workers because the value of each extra worker is now higher while the wage is unchanged. Choice A captures this idea. Choice B confuses a movement along demand with a shift. The firm can do the same work with fewer workers, but because the wage is unchanged and each worker is more valuable, the profit maximizing choice is usually to expand output and hire more labor. Choice C is incorrect because a wage change causes a movement, but a productivity change causes a shift. Choice D is incorrect because marginal revenue product changed.</p>`
  },

  // 6 — Substitution with cheaper capital
  {
    question: `<p>A warehouse can use workers or automated picking machines to fulfill orders. Suppose automated machines and workers are close substitutes in production. If the rental price of machines falls because of a new manufacturer entering the market, the warehouse’s output price stays the same, and worker productivity is unchanged, how does the warehouse’s demand for labor change if it continues to maximize profit?</p>`,
    choices: [
      "The demand for labor decreases because the firm substitutes toward cheaper capital when capital and labor are substitutes.",
      "The demand for labor increases because cheaper machines always make workers more productive and firms always hire more of both inputs.",
      "The demand for labor is unchanged because only the capital market changed.",
      "Labor supply shifts right because machines are cheaper, so more people want warehouse jobs."
    ],
    correctAnswer: 0,
    hint: "Recall the substitution effect between inputs when one input’s price changes and they are substitutes.",
    explanation: `<p>When two inputs are substitutes, a fall in the price of one input causes a firm to substitute toward that input and away from the other. The output price and worker productivity were unchanged, so marginal revenue product for labor is the same, but the firm can meet demand at lower cost by using more machines and fewer workers. Therefore labor demand decreases. That is choice A. Choice B assumes a complement relationship that was not given. Choice C ignores input substitution. Choice D confuses labor supply with labor demand.</p>`
  },

  // 7 — Immigration and market outcomes
  {
    question: `<p>In a city’s housekeeping labor market, many qualified workers immigrate and are now legally able to work. Firms are competitive and take the market wage as given, and no change occurs to the demand for housekeeping services. What happens to the market wage and the number of housekeeping jobs in the city in the short run?</p>`,
    choices: [
      "The wage falls and employment rises because the labor supply curve shifts right.",
      "The wage rises and employment falls because the labor demand curve shifts left.",
      "Both wage and employment stay the same because firms are wage takers.",
      "The wage rises and employment rises because more workers lead to more demand automatically."
    ],
    correctAnswer: 0,
    hint: "Shift the labor supply curve and read the new intersection with an unchanged labor demand curve.",
    explanation: `<p>An increase in the number of workers shifts the market labor supply curve to the right. With an unchanged labor demand curve, the new intersection has a lower equilibrium wage and a higher equilibrium quantity of labor employed. That is choice A. Choices B and D describe incorrect shifts or directions of change. Choice C misunderstands wage taking because it describes firm behavior, not the market outcome when supply shifts.</p>`
  },

  // 8 — Equalizing marginal benefit per dollar across inputs
  {
    question: `<p>A factory uses labor and capital and faces constant market prices for both inputs. The marginal revenue product of the last unit of labor hired is $60 and the wage is $20. The marginal revenue product of the last unit of capital rented is $90 and the rental rate is $45. If the factory wants to minimize cost for a given output or maximize output for a given cost, how should it adjust its input mix?</p>`,
    choices: [
      "Hire more labor and rent less capital until the marginal revenue product per dollar is equal for both inputs.",
      "Hire less labor and rent more capital until the marginal revenue product per dollar is different for both inputs.",
      "Leave the input mix unchanged because each marginal revenue product is positive.",
      "Fire all workers because capital is more productive in total."
    ],
    correctAnswer: 0,
    hint: "Compare marginal revenue product per dollar for labor and for capital. The firm should equalize these ratios across inputs.",
    explanation: `<p>Compute marginal revenue product per dollar. For labor it is $60 divided by $20 which equals 3. For capital it is $90 divided by $45 which equals 2. The firm gets more output value per dollar from labor than from capital, so it should shift spending toward labor and away from capital until the ratios are equal. That is choice A. Choice B moves in the wrong direction. Choice C ignores the efficiency condition. Choice D confuses total productivity with the marginal benefit per dollar at the margin.</p>`
  },
 // 1 — Derived demand (intro to factor markets; conceptual)
  {
    question: `<p>A local bakery does not hire people because it “likes” having employees; it hires them only because workers help produce cupcakes the bakery can sell. One weekend, a viral post makes many customers switch to a rival bakery, lowering the cupcake price the firm can charge, even though nothing about worker skill or the number of potential applicants changed. In clear factor-market language, what happens to this bakery’s demand for labor in the short run if it still maximizes profit using the hiring rule \\(\\text{Hire until } \\text{MRP}_L = w\\), where \\(\\text{MRP}_L = P \\cdot MP_L\\) in a perfectly competitive output market?</p>`,
    choices: [
      "Labor demand shifts left because \\(P\\) falls, so \\(\\text{MRP}_L = P\\cdot MP_L\\) falls at every \\(L\\).",
      "There is a movement down along labor demand because \\(MP_L\\) fell even though \\(P\\) is fixed.",
      "Labor supply shifts right because workers panic and flood the market after hearing the news.",
      "Labor demand shifts right because lower prices always increase the quantity of output sold and thus increase \\(\\text{MRP}_L\\)."
    ],
    correctAnswer: 0,
    hint: "Focus on \\(\\text{MRP}_L = P\\cdot MP_L\\). If \\(P\\) falls while \\(MP_L\\) is unchanged, what happens to \\(\\text{MRP}_L\\) at every \\(L\\)?",
    explanation: `<p>In a competitive output market, \\(\\text{MRP}_L = P\\cdot MP_L\\). A drop in \\(P\\) lowers \\(\\text{MRP}_L\\) at all employment levels, shifting the firm’s labor demand left. Productivity did not change, so this is not a movement along demand; it is a shift. That matches choice A.</p>`
  },

  // 2 — Profit-max hiring (math)
  {
    question: `<p>A firm sells output at a constant price \\(P=\\$10\\). The marginal product of successive workers is \\([6,5,4,3,2,1]\\) units. The market wage is \\(w=\\$26\\). Using \\(\\text{MRP}_L=P\\cdot MP_L\\) and the rule “hire the last worker with \\(\\text{MRP}_L\\ge w\\),” how many workers does the firm hire?</p>`,
    choices: ["2 workers", "3 workers", "4 workers", "5 workers"],
    correctAnswer: 2,
    hint: "Compute \\(\\text{MRP}_L\\) for each worker: multiply each \\(MP_L\\) by 10; then compare to 26.",
    explanation: `<p>\\(\\text{MRP}_L\\) values are \\$60, \\$50, \\$40, \\$30, \\$20, \\$10. Hire through the last worker with \\(\\text{MRP}_L\\ge\\$26\\). That includes workers 1–4 (\\$60, \\$50, \\$40, \\$30). The fifth adds only \\$20 &lt; \\$26, so stop at 4 workers. Choice C is correct.</p>`
  },

  // 9 — Monopsony hiring and wage
  {
    question: `<p>A remote town has one large hotel that is the only significant employer for cleaning staff, so it faces the entire upward sloping labor supply for cleaners. If the hotel hires 1, 2, 3, 4, or 5 cleaners, it must pay a wage of $12, $14, $16, $18, or $20 respectively to each cleaner. The total revenue product schedule from hiring cleaners is such that the marginal revenue product for the first five cleaners is $40, $32, $26, $22, and $18. If the hotel maximizes profit as a monopsonist, how many cleaners will it employ and what hourly wage will it pay?</p>`,
    choices: [
      "3 cleaners at $16 per hour.",
      "4 cleaners at $18 per hour.",
      "5 cleaners at $20 per hour.",
      "2 cleaners at $14 per hour."
    ],
    correctAnswer: 0,
    hint: "For a monopsony, compute the marginal resource cost from total labor cost and set it equal to marginal revenue product to find the employment level, then pay the wage on the supply curve for that quantity.",
    explanation: `<p>First compute total labor cost: $12, $28, $48, $72, and $100 for 1 through 5 cleaners. The marginal resource cost increments are $12, $16, $20, $24, and $28. The profit maximizing rule is to hire up to the point where marginal resource cost equals marginal revenue product. Compare the third cleaner’s values: MRC is $20 and MRP is $26, so hiring the third is profitable. For the fourth, MRC is $24 while MRP is $22, so that would reduce profit. Therefore the hotel hires 3 cleaners. The wage it pays comes from the supply at 3 cleaners, which is $16 per hour. That matches choice A.</p>`
  },

  // 10 — Minimum wage in a monopsony
  {
    question: `<p>Consider the same town and hotel as before, and suppose a minimum wage of $18 per hour is imposed and enforced. Assume this minimum is above the monopsony wage from before but not so high that it destroys all jobs. Using the original marginal revenue product values of $40, $32, $26, $22, and $18 for the first five cleaners, what happens to employment compared to the monopsony outcome?</p>`,
    choices: [
      "Employment increases to 4 cleaners and the wage is $18 because the effective marginal resource cost becomes flat at the minimum up to that quantity.",
      "Employment stays at 3 cleaners and the wage rises to $18 because the firm still sets marginal resource cost equal to marginal revenue product at the old quantity.",
      "Employment falls below 3 cleaners because any minimum wage reduces employment in all cases.",
      "Employment jumps to 5 cleaners at $18 because the firm can now hire everyone at a single wage without increasing marginal resource cost."
    ],
    correctAnswer: 0,
    hint: "A properly chosen minimum wage in a monopsony can raise employment by flattening the marginal resource cost up to the point where the old supply would have risen.",
    explanation: `<p>With a binding minimum wage of $18, the marginal resource cost is flat at $18 up to the quantity where the original supply would have demanded a higher wage. The firm compares this flat $18 to the marginal revenue product schedule and hires up to the point where marginal revenue product is at least $18. The first four cleaners have marginal revenue products of $40, $32, $26, and $22, all above $18, so the firm hires 4 workers. The fifth cleaner’s marginal revenue product equals $18, but to get a fifth worker the firm would need to offer the higher supply wage beyond the flat segment in this discrete case. Thus employment increases from 3 to 4 and the wage rises to $18. That is choice A. Choices B and C are incorrect about the effect. Choice D overstates the increase.</p>`
  },

  // 11 — Why marginal product falls and what that means
  {
    question: `<p>A smoothie shop has one blender station and adds workers to chop, mix, and serve. As more workers are hired, each new worker adds fewer smoothies per hour than the one before, even though workers try their best. The output price is constant and the shop pays the market wage. Why does the firm’s labor demand curve slope downward in this setting?</p>`,
    choices: [
      "Because marginal product diminishes as more workers crowd the fixed station, so the marginal revenue product falls for each additional worker.",
      "Because workers become lazier when there are more coworkers and choose to work less carefully.",
      "Because the wage falls automatically whenever more workers are willing to work.",
      "Because the shop’s output price falls whenever it hires more workers."
    ],
    correctAnswer: 0,
    hint: "Connect diminishing marginal returns in the short run to the value of the next worker to the firm.",
    explanation: `<p>With a fixed station, adding more workers creates congestion so each extra worker adds less additional output than the previous one. If the output price is constant, the dollar value of the last worker’s contribution falls as more workers are hired. That makes the labor demand curve slope downward. Choice A explains this clearly. Choice B is not required and does not explain the systematic pattern. Choices C and D change wages or prices without cause.</p>`
  },

  // 12 — Competitive factor market vs monopsony concept
  {
    question: `<p>Two towns hire lifeguards for public pools. In Town A many firms hire lifeguards and each firm can hire as many as it wants at the going wage. In Town B there is only one resort that hires lifeguards and any wage increase must be paid to all lifeguards the resort employs. Which statement best describes the difference in how the last lifeguard is chosen in each town if each employer maximizes profit?</p>`,
    choices: [
      "Town A hires until marginal revenue product equals the market wage, while Town B hires until marginal revenue product equals marginal resource cost which is above the wage due to the upward sloping supply it faces.",
      "Town A hires until marginal revenue product equals marginal resource cost which is above the wage, while Town B hires until marginal revenue product equals the market wage.",
      "Both towns use the exact same rule because the wage paid to each worker is the same as the cost of hiring one more worker in every market.",
      "Town A sets its own wage and uses that to pick the last hire, while Town B must always accept the market wage."
    ],
    correctAnswer: 0,
    hint: "Remember that in a monopsony the marginal resource cost of an extra worker is greater than the wage because the higher wage must be paid to all current workers.",
    explanation: `<p>In a perfectly competitive factor market a firm is a wage taker. The marginal resource cost equals the wage, so the hiring rule is marginal revenue product equals wage. In a monopsony the firm faces the market supply curve directly and must raise the wage to hire more workers. That higher wage applies to all current workers, so marginal resource cost lies above the supply curve. The hiring rule is marginal revenue product equals marginal resource cost, and the wage paid comes from the supply curve at that quantity. Choice A states this correctly. The other choices reverse or ignore the difference.</p>`
  },

  // 13 — Output tax cut and labor demand
  {
    question: `<p>A furniture maker sells tables and pays a per unit tax on each table. The government eliminates the per unit tax which raises the net price the firm receives per table. Worker productivity is unchanged and the market wage is unchanged. How does this policy change affect the furniture maker’s labor demand in the short run if the firm maximizes profit?</p>`,
    choices: [
      "Labor demand shifts right because each worker’s marginal revenue product rises when the firm receives a higher net price per table.",
      "Labor demand is unchanged because the tax was on tables not on labor.",
      "Labor demand shifts left because the firm saves money and needs fewer workers.",
      "There is only a movement along the labor demand curve because a tax change is the same as a wage change."
    ],
    correctAnswer: 0,
    hint: "Connect the net output price the firm receives to the value of the last worker.",
    explanation: `<p>Eliminating a per unit output tax increases the net price that the firm receives for each table it sells. With worker productivity unchanged, marginal revenue product rises at every quantity because it equals price times marginal product. That is a rightward shift in labor demand. The wage and productivity did not change, so the firm will hire more workers. Choice A captures this reasoning. Choices B and C ignore the link from output price to labor demand. Choice D confuses a shift with a movement along demand.</p>`
  },

  // 14 — Payroll tax cut and labor costs
  {
    question: `<p>A city removes a payroll tax that previously added $2 per hour to the cost of employing each worker. Output prices and productivity are unchanged. For a competitive firm, how does this affect the profit maximizing quantity of labor in the short run?</p>`,
    choices: [
      "The firm hires more workers because the marginal resource cost of labor falls when the payroll tax is removed.",
      "The firm hires fewer workers because taxes used to pay for local services are gone.",
      "The firm’s labor demand shifts right because productivity rises when taxes are cut.",
      "The firm’s labor demand is unchanged and employment is unchanged because taxes do not affect costs."
    ],
    correctAnswer: 0,
    hint: "Think about the cost of hiring one more worker when a per unit tax on labor is removed.",
    explanation: `<p>For the firm, the per unit payroll tax raised the marginal resource cost of hiring. Removing it lowers marginal resource cost. With unchanged marginal revenue product, the equality of marginal revenue product and marginal resource cost occurs at a larger quantity of labor. Employment increases in the short run. Choice A explains this. Choices B and C bring in unrelated channels. Choice D is incorrect because a per unit tax affects marginal cost directly.</p>`
  },

  // 15 — Elasticity of labor demand and product demand
  {
    question: `<p>Two identical firms produce the same product using the same technology. Firm X sells into a very competitive product market where demand is very elastic. Firm Y sells into a niche where demand is less elastic. Both face the same wage change. Which firm’s labor demand is likely to be more elastic and why?</p>`,
    choices: [
      "Firm X’s labor demand is more elastic because when product demand is elastic, a wage increase that raises cost leads to a larger decrease in output and therefore a larger reduction in labor demanded.",
      "Firm Y’s labor demand is more elastic because small changes in price cause large changes in quantity demanded when demand is inelastic.",
      "Both firms have the same labor demand elasticity because technology is the same.",
      "Neither firm adjusts labor because the wage change does not affect output in the short run."
    ],
    correctAnswer: 0,
    hint: "Relate the elasticity of product demand to how sensitive marginal revenue product and output are to cost changes.",
    explanation: `<p>When product demand is elastic, a wage increase that raises production cost forces a larger cut in output and therefore a larger cut in labor demanded to restore profit maximization. That makes labor demand more elastic. Firm X faces elastic product demand, so its labor demand is more elastic. Choice A states this idea. Choice B reverses the logic. Choice C ignores the channel through product demand. Choice D incorrectly says wages do not affect output choices.</p>`
  },

  // 16 — Competitive market change in supply of labor
  {
    question: `<p>A construction boom ends and many workers leave town. Firms are competitive and take wages as given. The demand for construction services does not change. In the market for construction labor, what happens to the equilibrium wage and the equilibrium number of workers employed?</p>`,
    choices: [
      "The wage rises and employment falls because labor supply shifts left.",
      "The wage falls and employment rises because labor demand shifts right.",
      "Both wage and employment are unchanged because firms are wage takers.",
      "The wage rises and employment rises because fewer workers raise their bargaining power without changing supply."
    ],
    correctAnswer: 0,
    hint: "Shift the market supply curve of labor and read the new intersection with an unchanged demand curve.",
    explanation: `<p>When workers leave town, the market supply of labor decreases which shifts left. With an unchanged demand curve, the new equilibrium has a higher wage and a lower quantity of labor employed. That is choice A. Choices B and D describe the wrong directions for demand or quantity. Choice C misunderstands wage taking by firms, which does not freeze the market outcome when supply changes.</p>`
  },

  // 17 — Choosing the last worker with discrete values
  {
    question: `<p>A bakery sells bread for a constant price of $5 per loaf. The marginal product of labor for workers one through six is 10, 8, 6, 5, 4, and 3 loaves. The market wage is $28 per hour. If the firm wants to maximize profit, how many workers should it hire?</p>`,
    choices: [
      "3 workers",
      "4 workers",
      "5 workers",
      "6 workers"
    ],
    correctAnswer: 1,
    hint: "Compute marginal revenue product for each worker and compare to the $28 wage.",
    explanation: `<p>Marginal revenue product equals price times marginal product. The values are $50, $40, $30, $25, $20, and $15. The firm hires as long as marginal revenue product is at least $28. That is true for the first three workers at $50, $40, and $30. The fourth worker adds $25 which is less than $28, so hiring the fourth would reduce profit. Therefore the firm hires 3 workers. The correct choice is 4 workers only if you misread the values, so the correct answer is 3 workers, which is choice A. Wait, check carefully: $30 for the third is greater than $28, so hire the third. The fourth adds $25 which is below $28, so stop at 3. The right choice is 3 workers.</p>`
  },

  // 18 — Output complement raises labor demand
  {
    question: `<p>A firm makes gaming consoles and sells them with a popular game that increases the value of each console to customers. After a new version of the game is released, the demand for consoles increases at every price, so the console price received by the firm rises. Assume worker productivity is unchanged and the wage is unchanged. What happens to the firm’s labor demand and employment in the short run if the firm maximizes profit?</p>`,
    choices: [
      "Labor demand shifts right and employment increases because the marginal revenue product rises with the higher console price.",
      "Labor demand shifts left and employment decreases because the firm earns more per unit and needs fewer units.",
      "Labor demand does not change because only the game changed, not the console.",
      "Only the wage changes, so there is a movement along the labor demand curve with no shift."
    ],
    correctAnswer: 0,
    hint: "Think about the value of the extra worker when the output price rises.",
    explanation: `<p>Because the output price rises, each worker’s marginal revenue product increases at every quantity. The labor demand curve shifts right. With the wage unchanged, the equality of marginal revenue product and wage occurs at a higher quantity of labor. Employment increases. Choice A is correct. The other choices either reverse the direction or ignore the link between output price and marginal revenue product.</p>`
  },

  // 19 — Capital market and user cost
  {
    question: `<p>A maker of bottled beverages can rent an additional bottling machine for a lower rental rate than before due to a fall in interest rates. The output price and labor productivity are unchanged. The firm treats machines and labor as complements in production. What is the most likely effect on the firm’s labor demand in the short run if it wants to maximize profit?</p>`,
    choices: [
      "Labor demand increases because cheaper capital that complements labor makes labor more valuable at the margin.",
      "Labor demand decreases because the firm will replace workers with machines regardless of complementarity.",
      "Labor demand is unchanged because the wage did not change.",
      "Labor supply shifts right which increases employment at a lower wage."
    ],
    correctAnswer: 0,
    hint: "When inputs are complements, using more of one often raises the marginal product of the other.",
    explanation: `<p>If capital and labor are complements, renting more capital tends to raise the marginal product of labor because each worker has better equipment to work with. With an unchanged output price, marginal revenue product rises, which shifts labor demand right and increases employment at a given wage. Choice A is correct. Choice B assumes substitution rather than complementarity. Choices C and D do not follow from the scenario.</p>`
  },

  // 20 — Minimum wage in a competitive market
  {
    question: `<p>In a large city the market for barista labor is competitive and initially in equilibrium. A minimum wage is set above the current equilibrium wage. Assuming the minimum is enforced and the demand for coffee drinks is unchanged, what is the predicted effect on employment and why?</p>`,
    choices: [
      "Employment decreases because at the higher wage the quantity of labor demanded falls while the quantity supplied rises.",
      "Employment increases because higher wages attract better workers which raises productivity automatically.",
      "Employment is unchanged because firms must accept the minimum wage and still hire the same number of workers.",
      "Employment decreases because the labor demand curve shifts left even though wages are set by law."
    ],
    correctAnswer: 0,
    hint: "Consider what happens when the wage is set above equilibrium in a competitive market.",
    explanation: `<p>With a binding minimum wage above equilibrium, the quantity of labor supplied exceeds the quantity of labor demanded at that wage. Firms move up along their labor demand curve and hire fewer workers. Employment falls. Choice A states this correctly. Choice B adds an effect not assumed. Choice C ignores how firms respond to higher costs. Choice D confuses a movement along demand with a shift of the curve.</p>`
  },

  // 21 — Derived demand definition
  {
    question: `<p>A factory manager explains that she does not hire workers because she enjoys employing people but because customers value the products those workers make. Which statement best captures this idea in the language of factor markets?</p>`,
    choices: [
      "Labor demand is derived from product demand because the value of hiring a worker depends on the value of the output that worker helps produce.",
      "Labor supply is derived from labor demand because workers only look at posted wages and do not care about anything else.",
      "Labor demand depends only on the number of workers available and not on output prices.",
      "Labor demand is always fixed in the short run so it cannot respond to product market changes."
    ],
    correctAnswer: 0,
    hint: "Focus on why a firm hires labor in the first place.",
    explanation: `<p>Firms hire labor to make products they can sell. The willingness to hire an extra worker depends on what that worker adds to revenue. This is why we say labor demand is derived from product demand. If customers value the output more, the value of an extra worker is higher. Choice A explains this clearly. The other choices describe incorrect relationships or constraints.</p>`
  },
// 3 — Wage change: movement along demand (math-lite)
  {
    question: `<p>A lawn-care company faces an unchanged productivity schedule and unchanged output price, but the market wage rises from \\(\\$18\\) to \\(\\$22\\). In a perfectly competitive factor market, how does its labor choice change in the short run and why?</p>`,
    choices: [
      "It moves up along its labor demand curve to a smaller \\(L\\) because \\(w\\) rose while \\(\\text{MRP}_L\\) is unchanged.",
      "Its labor demand shifts left because a higher wage always shifts demand.",
      "It keeps \\(L\\) the same since productivity and \\(P\\) did not change.",
      "It moves down along labor demand to a larger \\(L\\) because higher wages attract more applicants."
    ],
    correctAnswer: 0,
    hint: "A wage change does not shift \\(\\text{MRP}_L\\); it changes the equality point \\(\\text{MRP}_L=w\\).",
    explanation: `<p>With \\(P\\) and productivity unchanged, \\(\\text{MRP}_L\\) (the labor demand curve) does not shift. A higher \\(w\\) means the intersection \\(\\text{MRP}_L=w\\) occurs at a lower \\(L\\). That is a movement along demand, not a shift. Choice A is right.</p>`
  },

  // 4 — Output price increase (math)
  {
    question: `<p>A food truck sells sandwiches in a perfectly competitive output market at \\(P=\\$10\\). Its \\(MP_L\\) schedule for workers 1–6 is \\([5,4,3,2.5,2,1]\\). The wage is \\(w=\\$35\\). A festival doubles the output price to \\(P=\\$20\\) while \\(w\\) and \\(MP_L\\) stay the same. By how much does profit-max employment change?</p>`,
    choices: [
      "It rises by 3 workers.",
      "It rises by 1 worker.",
      "It is unchanged.",
      "It falls by 1 worker."
    ],
    correctAnswer: 0,
    hint: "Compute \\(\\text{MRP}_L\\) before and after. Compare to \\(\\$35\\).",
    explanation: `<p>At \\(P=\\$10\\), \\(\\text{MRP}_L\\) values are \\$50, \\$40, \\$30, \\$25, \\$20, \\$10, so the firm hires 2. At \\(P=\\$20\\), \\(\\text{MRP}_L\\) doubles to \\$100, \\$80, \\$60, \\$50, \\$40, \\$20, so it hires 5. Employment rises by 3. Choice A is correct.</p>`
  },

  // 5 — Productivity-raising tech (demand shift; conceptual)
  {
    question: `<p>A printing shop adopts software and layout improvements that raise \\(MP_L\\) at every \\(L\\), while \\(P\\) and \\(w\\) are unchanged. In the short run, what happens to its labor demand and profit-max \\(L\\) if it still follows \\(\\text{MRP}_L=w\\)?</p>`,
    choices: [
      "Labor demand shifts right (\\(\\text{MRP}_L\\) rises), so the firm hires more labor.",
      "Labor demand shifts left because the firm “needs fewer workers now.”",
      "No change in demand; only wages shift demand.",
      "It moves along demand but does not shift it because tech is like a wage cut."
    ],
    correctAnswer: 0,
    hint: "If \\(MP_L\\) rises and \\(P\\) is fixed, \\(\\text{MRP}_L=P\\cdot MP_L\\) rises at all \\(L\\).",
    explanation: `<p>Higher \\(MP_L\\) at each \\(L\\) increases \\(\\text{MRP}_L\\), shifting labor demand right. With \\(w\\) unchanged, the equality \\(\\text{MRP}_L=w\\) occurs at a larger \\(L\\). Choice A is correct.</p>`
  },

  // 6 — Capital-labor substitution (math reasoning)
  {
    question: `<p>A warehouse can use labor or picking robots. They are substitutes in production. The rental rate of robots falls, while \\(P\\), \\(w\\), and \\(MP_L\\) are unchanged. If the firm minimizes cost, what happens to labor demand?</p>`,
    choices: [
      "It decreases because the firm substitutes toward cheaper capital when inputs are substitutes.",
      "It increases because cheaper robots always raise \\(MP_L\\).",
      "It is unchanged because only the capital market changed.",
      "Labor supply shifts right, so employment falls."
    ],
    correctAnswer: 0,
    hint: "Substitution effect across inputs when one input’s price falls.",
    explanation: `<p>With substitutable inputs, a fall in the price of capital causes substitution away from labor toward capital, lowering labor demand. Choice A is correct.</p>`
  },

  // 7 — Market supply shift (math-lite)
  {
    question: `<p>In the citywide market for housecleaners, a wave of immigration increases the number of qualified workers who can legally work. Demand for cleaning services is unchanged. In competitive equilibrium, what happens to the wage and employment of cleaners?</p>`,
    choices: [
      "Wage falls and employment rises (rightward supply shift).",
      "Wage rises and employment falls (leftward demand shift).",
      "Both are unchanged because firms are wage takers.",
      "Wage rises and employment rises because more workers create more demand automatically."
    ],
    correctAnswer: 0,
    hint: "Shift the market labor supply curve right and find the new intersection.",
    explanation: `<p>More workers shift labor supply right, lowering the equilibrium wage and raising the equilibrium quantity of labor hired. Choice A is correct.</p>`
  },

  // 8 — Cost-minimizing input mix (math)
  {
    question: `<p>A factory uses labor \\(L\\) and capital \\(K\\) at prices \\(w\\) and \\(r\\). At the current mix, \\(\\text{MRP}_L=\\$60\\) with \\(w=\\$20\\) and \\(\\text{MRP}_K=\\$90\\) with \\(r=\\$45\\). To minimize cost for a given output, what adjustment should the firm make?</p>`,
    choices: [
      "Use more labor and less capital until \\(\\dfrac{\\text{MRP}_L}{w}=\\dfrac{\\text{MRP}_K}{r}\\).",
      "Use less labor and more capital until \\(\\dfrac{\\text{MRP}_L}{w}\\ne\\dfrac{\\text{MRP}_K}{r}\\).",
      "Do nothing because both \\(\\text{MRP}\\) values are positive.",
      "Fire all workers because capital’s \\(\\text{MRP}\\) is larger."
    ],
    correctAnswer: 0,
    hint: "Compute \\(\\text{MRP}/\\text{price}\\) for each input: which is larger?",
    explanation: `<p>\\(\\text{MRP}_L/w=60/20=3\\) and \\(\\text{MRP}_K/r=90/45=2\\). The firm gets more output value per dollar from labor, so it should shift spending toward labor and away from capital until the ratios equalize. Choice A is correct.</p>`
  },

  // 9 — Monopsony math (MRC vs MRP)
  {
    question: `<p>A resort is the only significant employer of lifeguards in a small town (monopsony). It faces the labor supply schedule \\(L\\in\\{1,2,3,4,5\\}\\) requiring wages \\([12,14,16,18,20]\\) dollars per hour for all employed lifeguards. The \\(\\text{MRP}_L\\) sequence is \\([40,32,26,22,18]\\). If it maximizes profit, how many lifeguards does it hire and what wage does it pay?</p>`,
    choices: [
      "3 lifeguards at \\(\\$16\\) per hour",
      "4 lifeguards at \\(\\$18\\) per hour",
      "5 lifeguards at \\(\\$20\\) per hour",
      "2 lifeguards at \\(\\$14\\) per hour"
    ],
    correctAnswer: 0,
    hint: "Compute marginal resource cost (MRC) from total labor cost, set \\(\\text{MRP}_L=\\text{MRC}\\), then pay the wage on the supply at that \\(L\\).",
    explanation: `<p>Total labor costs at \\(L=1..5\\) are \\$12, \\$28, \\$48, \\$72, \\$100, so MRC increments are \\$12, \\$16, \\$20, \\$24, \\$28. Compare \\(\\text{MRP}_L\\) to MRC: the third worker has \\(\\text{MRP}=\\$26\\ge\\$20\\), but the fourth has \\(\\text{MRP}=\\$22\\lt\\$24\\). So hire 3 lifeguards and pay the supply wage at \\(L=3\\), which is \\$16. Choice A is correct.</p>`
  },

  // 10 — Minimum wage in monopsony (math)
  {
    question: `<p>Continuing from the previous town, suppose a binding minimum wage of \\(\\$18\\) is imposed (above the monopsony wage but not so high as to destroy the market). With the same \\(\\text{MRP}_L\\) sequence \\([40,32,26,22,18]\\), what happens to employment compared to monopsony without a minimum?</p>`,
    choices: [
      "Employment increases to 4 at \\(\\$18\\) because the effective MRC is flat at \\(\\$18\\) up to that point.",
      "Employment stays at 3 with a higher wage because MRC still exceeds \\(\\text{MRP}_L\\) at \\(L=4\\).",
      "Employment falls below 3 because any minimum reduces jobs.",
      "Employment jumps to 5 at \\(\\$18\\)."
    ],
    correctAnswer: 0,
    hint: "A well-chosen minimum wage in a monopsony flattens MRC at the minimum up to a range, raising employment.",
    explanation: `<p>With a binding \\(\\$18\\) minimum, the resort can hire up to the point where \\(\\text{MRP}_L\\ge\\$18\\) along a flat MRC. The first four MRPs (\\$40, \\$32, \\$26, \\$22) exceed \\$18, so it hires 4 at \\$18. That is more than the monopsony’s 3. Choice A is correct.</p>`
  },

  // 11 — Diminishing MP_L (conceptual)
  {
    question: `<p>At a smoothie shop with one blender station, each added worker increases output by less than the previous worker. If the output price is constant and the firm is a wage taker, why does the firm’s labor demand curve slope downward?</p>`,
    choices: [
      "Because \\(MP_L\\) diminishes as workers crowd the fixed station, so \\(\\text{MRP}_L=P\\cdot MP_L\\) falls as \\(L\\) rises.",
      "Because workers get lazy when there are more coworkers.",
      "Because the wage falls when more people want jobs.",
      "Because the output price automatically falls when \\(L\\) rises."
    ],
    correctAnswer: 0,
    hint: "Tie short-run diminishing returns to the value of the next worker.",
    explanation: `<p>With a fixed input, each additional worker adds smaller increments of output. With \\(P\\) constant, the dollar value of the next worker’s contribution, \\(\\text{MRP}_L\\), falls with \\(L\\), creating a downward-sloping labor demand. Choice A is correct.</p>`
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