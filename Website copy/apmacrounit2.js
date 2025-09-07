const questions = [
  {
    question: `<p>The natural rate of unemployment and the current rate of unemployment for 7 years is given in the table below.<br><img src="https://i.ibb.co/spcs5010/Screen-Shot-2025-08-15-at-9-23-47-PM.png" width="400"><br>In which years was Jacksonia real GDP equal to potential GDP?</p>`,
    choices: [
      "2013 and 2016",
      "2017 and 2014",
      "2011, 2012, and 2015",
      "2013, 2014, 2015"
    ],
    correctAnswer: 0,
    hint: "Focus on the years when the actual unemployment rate exactly matches the natural rate.",
    explanation: `<p>Real GDP is equal to potential GDP when the unemployment rate is exactly equal to the natural rate of unemployment. From the table, we see that in 2013, the natural rate is 4% and the actual rate is also 4%. In 2016, both the natural and actual rates are 5%. Therefore, these are the only two years in which the economy was operating at its potential output level. The other choices include years where the actual unemployment was either above or below the natural rate, which implies underperformance or an overheated economy, respectively.</p>`
  },
  {
    question: `<p>Which statement is true about the circular flow diagram of an economy?</p>`,
    choices: [
      "The market for goods and services connects household spending to government spending.",
      "The market for factors of production connects household spending to goods produced by firms.",
      "The market for factors of production connects spending by firms to household income.",
      "The market for goods and services connects labor income to firms as employers."
    ],
    correctAnswer: 2,
    hint: "Think about who supplies and who demands in the market for labor, land, and capital.",
    explanation: `<p>In the circular flow diagram, firms demand inputs (like labor, land, and capital) from households in the factor market. When firms spend money to hire resources, this money becomes income for households in the form of wages, rent, and profits. Therefore, the market for factors of production connects <strong>firm spending</strong> to <strong>household income</strong>. That is why choice C is correct.</p>`
  },
  {
    question: `<p>Given the labor market data below, what are the labor-force participation rate (LFPR) and the unemployment rate (UR)?<br><img src="https://i.ibb.co/SXVQN50v/Screen-Shot-2025-08-15-at-9-45-09-PM.png" width="400"></p>`,
    choices: [
      "The LFPR is 60% and the UR is 6.0%.",
      "The LFPR is 54% and the UR is 6.0%.",
      "The LFPR is 54% and the UR is 10.0%.",
      "The LFPR is 60% and the UR is 10.0%."
    ],
    correctAnswer: 3,
    hint: "Labor force = employed + unemployed. Unemployment rate = unemployed divided by labor force.",
    explanation: `<p>To find the <strong>labor-force participation rate (LFPR)</strong>, first calculate the labor force:<br>\\[\\text{Labor Force} = 135 + 15 = 150 \\text{ million}\\]<br>Then divide by the total population age 16 and older:<br>\\[\\text{LFPR} = \\frac{150}{250} = 0.60 = 60\\%\\]<br>To find the <strong>unemployment rate (UR)</strong>:<br>\\[\\text{UR} = \\frac{15}{150} = 0.10 = 10\\%\\]<br>So the correct answer is: LFPR = 60%, UR = 10%.</p>`
  },
{
    question: `<p>Jan works a 30-hour week for a minimum wage of $10 an hour. Suppose that last year is the base year for the Consumer Price Index (CPI). Which of the following is true about Jan's real wage if at the end of this year the CPI is 125?</p>`,
    choices: [
      "Jan's real wage at the end of this year is $10 an hour because the base year equals 100.",
      "Jan's real wage is $2.50 per hour at the end of the year due to inflation.",
      "Jan's real wage is 25% higher because the CPI increased from 100 to 125.",
      "Jan's real wage is $8 per hour at the end of the year."
    ],
    correctAnswer: 3,
    hint: "Use the formula: real wage = nominal wage divided by CPI (in decimal form).",
    explanation: `<p>Real wage accounts for changes in the purchasing power of money due to inflation. To calculate Jan's real wage at the end of the year, use the formula:<br>\\[\\text{Real Wage} = \\frac{\\text{Nominal Wage}}{\\text{CPI Index}} = \\frac{10}{1.25} = 8\\]<br>So although Jan earns \\$10 per hour in nominal terms, the purchasing power of that wage is equivalent to \\$8 in base year dollars when the CPI is 125. This means Jan's <strong>real wage</strong> has decreased due to inflation.</p>`
  },
{
    question: `<p>Last year, Myron purchased a $10,000 certificate of deposit with a 3% rate of interest from his bank. The government reported that prices, on average, have fallen by 5% during the current year. Which of the following can be concluded as a result of this transaction?</p>`,
    choices: [
      "Myron loses, while the bank gains.",
      "Myron gains, while the bank remains unaffected.",
      "Myron gains, while the bank loses.",
      "Both Myron and the bank equally gain."
    ],
    correctAnswer: 2,
    hint: "Think about what happens to real interest when inflation is negative.",
    explanation: `<p>To find the <strong>real interest rate</strong>, subtract the inflation rate from the nominal interest rate:<br>\\[\\text{Real Interest Rate} = \\text{Nominal Rate} - \\text{Inflation Rate} = 3% - (-5%) = 8%\\]<br>Because deflation occurred (prices fell), the money Myron receives back has greater purchasing power. He effectively earns an 8\\% real return, which is much higher than expected. This benefits the lender (Myron), while the borrower (the bank) loses in real terms. Thus, Myron gains, and the bank loses.</p>`
  },
{
    question: `<p>The table below shows the cost of the same representative basket of goods in the base year 2012 and in 2013, and the average weekly nominal wage rate in 2012 and 2013. If 2012 is the base year, which of the following is true? <br><img src="https://i.ibb.co/wFTJPST0/Screen-Shot-2025-08-15-at-9-51-43-PM.png" width="400"></p>`,
    choices: [
      "The inflation rate from 2012 to 2013 is 10%.",
      "The CPI in year 2013 is 110.",
      "The CPI in year 2013 is 120.",
      "Based on the CPI, the average real weekly wage rate increased by 10% from 2012 to 2013."
    ],
    correctAnswer: 2,
    hint: "The CPI compares current basket cost to the base year cost. CPI = (current / base) × 100.",
    explanation: `<p>To calculate the Consumer Price Index (CPI) for 2013 using 2012 as the base year:<br>\\[\\text{CPI}_{2013} = \\frac{\\$12,000}{\\$10,000} \\times 100 = 120\\]<br>This means that prices have increased by 20% since the base year. So, the CPI in 2013 is 120. The other choices are incorrect because they either miscalculate inflation or misinterpret real wage growth.</p>`
  },
  {
    question: `<p>In a closed economy with no government or international trade, households spend all of their income on goods and services produced by firms. If households earn income by selling their labor and capital to firms, which of the following best describes how gross domestic product (GDP) is generated in this economy?</p>`,
    choices: [
      "GDP is equal to household savings plus government purchases.",
      "GDP is the total value of income earned by households minus imports.",
      "GDP is the value of total expenditures on final goods and services, which equals total income earned from production.",
      "GDP is measured only by the value of goods produced, not services."
    ],
    correctAnswer: 2,
    hint: "GDP can be calculated as total income or total spending — in this economy, they’re the same.",
    explanation: `<p>In a closed, private economy with no government or trade, households earn income from selling factors of production to firms and use that income to buy goods and services from firms. Therefore, the total value of spending (expenditures) on final goods and services equals the total income earned in production. GDP = total income = total spending in this case, making choice C the correct answer.</p>`
  },
  {
    question: `<p>Suppose that a country’s nominal GDP increases by 8% in one year, but the general price level, measured by the Consumer Price Index (CPI), increases by 5%. Which of the following statements is true about the country’s real GDP growth?</p>`,
    choices: [
      "Real GDP has increased by 13%, the sum of nominal GDP and CPI growth.",
      "Real GDP has decreased because the price level increased.",
      "Real GDP has increased by 3%, reflecting growth adjusted for inflation.",
      "Real GDP remained unchanged because inflation offsets nominal growth."
    ],
    correctAnswer: 2,
    hint: "Subtract inflation from nominal GDP growth to find real GDP growth.",
    explanation: `<p>Real GDP adjusts for inflation by removing the effects of rising prices from nominal GDP. To calculate real GDP growth: Real GDP growth = Nominal GDP growth − Inflation rate = 8% − 5% = 3%. This means the economy grew by 3% in real terms, accounting for inflation. Choice C is correct.</p>`
  },
  {
    question: `<p>An economy has an unemployment rate of 9%, a natural rate of unemployment of 5%, and an inflation rate lower than expected. Which of the following is most likely occurring in this economy?</p>`,
    choices: [
      "The economy is operating beyond full employment and experiencing high inflation.",
      "The economy is in a recessionary gap, with cyclical unemployment present.",
      "The economy is in equilibrium at potential output with only frictional unemployment.",
      "The economy has no involuntary unemployment and is experiencing deflation."
    ],
    correctAnswer: 1,
    hint: "Cyclical unemployment exists when actual unemployment exceeds the natural rate.",
    explanation: `<p>The natural rate of unemployment includes frictional and structural unemployment. If the actual unemployment rate is higher than the natural rate, the difference is cyclical unemployment. A 9% rate compared to a 5% natural rate means there is 4% cyclical unemployment, indicating the economy is operating below potential output. This is a recessionary gap, making choice B correct.</p>`
  },
  {
    question: `<p>If the economy of Alandia experiences a contraction that causes many businesses to reduce production, which of the following changes would be most consistent with the downward phase of the business cycle?</p>`,
    choices: [
      "Real GDP decreases, unemployment rises, and inflation increases.",
      "Real GDP increases, unemployment decreases, and inflation remains stable.",
      "Real GDP decreases, unemployment rises, and inflation tends to fall.",
      "Real GDP remains constant, unemployment falls, and inflation spikes upward."
    ],
    correctAnswer: 2,
    hint: "Think about what happens to output, jobs, and prices during a recession.",
    explanation: `<p>During the contraction phase of the business cycle, also known as a recession, production slows, real GDP falls, and unemployment increases as firms lay off workers. Inflation usually decreases or slows because of lower consumer demand. Therefore, choice C is the best description of a recessionary period.</p>`
  },
  {
    question: `<p>Which of the following individuals would be counted as unemployed in the official U.S. unemployment statistics?</p>`,
    choices: [
      "Jackson, who is working part-time but wants a full-time job.",
      "Alicia, who quit her job to travel and is not currently seeking work.",
      "Maria, who has been applying to jobs for three weeks after being laid off.",
      "Kevin, who is attending college full-time and not looking for work."
    ],
    correctAnswer: 2,
    hint: "To be considered unemployed, a person must be actively seeking work.",
    explanation: `<p>To be classified as unemployed, a person must be without a job and actively looking for work. Maria was laid off and has been actively job-hunting, so she meets both criteria. Jackson is employed part-time, Alicia is not seeking work, and Kevin is a full-time student not participating in the labor force. Only Maria is officially unemployed.</p>`
  },
  {
    question: `<p>The nominal value of GDP in a country increased significantly over a 5-year period. However, economists observed that the real GDP remained nearly constant. What can most accurately be inferred about the economy over those years?</p>`,
    choices: [
      "The economy experienced rapid real economic growth.",
      "The economy experienced consistent deflation.",
      "The increase in nominal GDP was primarily due to inflation.",
      "Unemployment must have fallen significantly during this time."
    ],
    correctAnswer: 2,
    hint: "Nominal GDP can increase even if real output doesn’t, depending on prices.",
    explanation: `<p>If real GDP remains constant while nominal GDP rises, the increase must be due to rising prices — in other words, inflation. Real GDP adjusts for inflation, so any nominal GDP change not reflected in real GDP is likely price-based. This means inflation was the main factor behind nominal GDP growth. Choice C is correct.</p>`
  },
  {
    question: `<p>Suppose the Consumer Price Index (CPI) in a country was 120 in one year and rises to 132 the next year. What is the inflation rate over that year, and how does it affect people on fixed incomes?</p>`,
    choices: [
      "Inflation is 12% and it benefits people on fixed incomes.",
      "Inflation is 10% and it reduces the purchasing power of fixed incomes.",
      "Inflation is 132% and it boosts the value of money over time.",
      "Inflation is 12 points and it has no impact on real income levels."
    ],
    correctAnswer: 1,
    hint: "CPI growth percentage tells you inflation, and inflation erodes fixed purchasing power.",
    explanation: `<p>The inflation rate is calculated as the percentage change in the CPI:<br>\\[\\text{Inflation Rate} = \\frac{132 - 120}{120} \\times 100 = \\frac{12}{120} \\times 100 = 10\\%\\]<br>People on fixed incomes (like retirees) suffer because their income doesn’t rise with prices, so they can buy less. Therefore, the correct answer is B.</p>`
  },
  {
    question: `<p>In the nation of Ecodora, the unemployment rate has been falling steadily for three years. However, some economists argue that this trend may not reflect a stronger economy if the labor force participation rate is also declining. Why might the unemployment rate fall even when fewer people are working overall?</p>`,
    choices: [
      "A falling unemployment rate always means job growth is increasing rapidly.",
      "People retiring or giving up looking for work are no longer counted in the labor force, reducing the rate.",
      "Wages are increasing so much that workers no longer need to hold jobs.",
      "The government starts subsidizing all unemployed workers equally, distorting labor data."
    ],
    correctAnswer: 1,
    hint: "Think about who counts in the labor force and who doesn’t.",
    explanation: `<p>The unemployment rate only counts people who are <strong>actively seeking work</strong>. If discouraged workers give up and stop looking, they’re no longer considered part of the labor force — and the unemployment rate can fall, even if total employment doesn’t rise. This can give a misleading impression of economic improvement. That’s why choice B is correct.</p>`
  },
 {
    question: `<p>The economy of Galactica is expanding and the actual unemployment rate exceeds the natural rate of unemployment for which year in the above diagram?</p><img src="https://i.ibb.co/RTVkpwBz/Screen-Shot-2025-08-15-at-9-54-32-PM.png" width="400">`,
    choices: [
      "1992",
      "1996",
      "2002",
      "2007"
    ],
    correctAnswer: 2,
    hint: "When actual GDP is below potential GDP, it reflects unused capacity in the economy.",
    explanation: `<p>In 2002, the diagram shows that <strong>actual real GDP is below potential real GDP</strong>, indicating that the economy is in a recessionary gap. This means there are idle resources — especially labor — and the <strong>actual unemployment rate exceeds the natural rate</strong>. Therefore, 2002 is the correct answer. In contrast, when actual GDP is above potential (like in 2007), unemployment falls below the natural rate.</p>`
  },
  {
    question: `<p>Which of the following best explains why nominal GDP might increase even if there is no actual change in the quantity of goods and services produced in an economy?</p>`,
    choices: [
      "There is a reduction in imports, raising total production.",
      "The price level rises, increasing the dollar value of all output.",
      "Household savings fall, which boosts consumption.",
      "Government spending decreases, causing prices to rise."
    ],
    correctAnswer: 1,
    hint: "Nominal GDP is based on current prices — not adjusted for inflation.",
    explanation: `<p>Nominal GDP is calculated using current prices. So if the price level increases but the quantity of goods and services remains constant, nominal GDP will still rise. This doesn't mean the economy produced more — it just means everything costs more. That's why inflation can increase nominal GDP even without real growth. Choice B is correct.</p>`
  },
  {
    question: `<p>Suppose the economy of Arkania is producing above its potential GDP. Which of the following is the most likely result of this situation in the short run?</p>`,
    choices: [
      "Unemployment increases as firms reduce their output.",
      "Inflationary pressure builds due to excessive demand for resources.",
      "The natural rate of unemployment decreases permanently.",
      "Real GDP falls below nominal GDP because of technological shocks."
    ],
    correctAnswer: 1,
    hint: "What happens when demand exceeds sustainable production?",
    explanation: `<p>When actual GDP is above potential GDP, the economy is in an <strong>inflationary gap</strong>. Firms are using resources more intensively — possibly even overworking labor and capital. This leads to rising prices (inflation) because demand outpaces supply. So, in the short run, producing beyond potential increases inflationary pressure. That's why choice B is correct.</p>`
  },
  {
    question: `<p>Which of the following would be considered part of the natural rate of unemployment in a healthy economy?</p>`,
    choices: [
      "A factory worker who is laid off during a recession and is actively seeking work.",
      "A college graduate searching for her first full-time job after graduation.",
      "A worker laid off due to outsourcing to a foreign country who has stopped searching.",
      "A real estate agent who is temporarily working part-time while looking for full-time work."
    ],
    correctAnswer: 1,
    hint: "Think about types of unemployment that exist even when the economy is at full employment.",
    explanation: `<p>The natural rate of unemployment includes <strong>frictional and structural unemployment</strong>, but not cyclical. A recent graduate searching for a job is an example of <strong>frictional unemployment</strong> — short-term and normal during job transitions. This is expected in a functioning economy. Therefore, choice B is correct.</p>`
  },
  {
    question: `<p>If nominal GDP in a country grows from \\$800 billion to \\$880 billion over one year, and the GDP deflator rises from 100 to 110 in the same period, what is the real GDP growth rate for that year?</p>`,
    choices: [
      "10%",
      "0%",
      "1%",
      "−2%"
    ],
    correctAnswer: 2,
    hint: "Use the formula: \\( \\text{Real GDP} = \\frac{\\text{Nominal GDP}}{\\text{GDP Deflator} / 100} \\)",
    explanation: `<p>To find real GDP in each year:<br>Year 1: \\( \\frac{800}{100/100} = 800 \\)<br>Year 2: \\( \\frac{880}{110/100} = \\frac{880}{1.1} = 800 \\)<br>So real GDP didn't increase — it stayed the same. That means real GDP growth is 0%. So choice B is correct.</p>`
  },
  {
    question: `<p>What is the primary difference between the GDP deflator and the Consumer Price Index (CPI) when measuring inflation?</p>`,
    choices: [
      "The GDP deflator only includes imported goods, while CPI includes all goods produced.",
      "CPI adjusts for changes in production levels, but GDP deflator does not.",
      "The CPI focuses only on household consumption, while the GDP deflator includes all final goods and services.",
      "The GDP deflator is used only during recessions, while the CPI is used during expansions."
    ],
    correctAnswer: 2,
    hint: "Who is the CPI trying to measure prices for?",
    explanation: `<p>The CPI measures the average change in prices paid by <strong>consumers</strong> for a fixed basket of goods. It does not account for changes in business investment or government purchases. In contrast, the GDP deflator covers <strong>all final goods and services</strong> produced domestically — including consumption, investment, government spending, and net exports. That’s why choice C is correct.</p>`
  },
  {
    question: `<p>During a recession, which of the following best explains why real GDP falls and unemployment rises?</p>`,
    choices: [
      "Consumers and firms increase spending and borrowing, leading to inflation.",
      "Output and income decline due to reduced demand, which causes layoffs and lower production.",
      "The labor force shrinks due to increased retirement and educational enrollment.",
      "Wages increase faster than productivity, making employment less efficient."
    ],
    correctAnswer: 1,
    hint: "Recessions are caused by falling demand — what does that do to output and jobs?",
    explanation: `<p>During a recession, people and businesses spend less due to uncertainty or falling incomes. This leads to <strong>reduced demand for goods and services</strong>, causing firms to cut production and lay off workers. As output and income fall, real GDP drops and unemployment rises. That’s why choice B is correct.</p>`
  },
  {
    question: `<p>Imagine that the government of Economica introduces a new welfare program that provides monthly payments to individuals who are not working and are not actively looking for work. As a result, some individuals stop applying for jobs. How will this affect the official unemployment rate, assuming all other factors remain constant?</p>`,
    choices: [
      "The unemployment rate will rise because more people are now not working.",
      "The unemployment rate will stay the same because the labor force remains constant.",
      "The unemployment rate will fall because those individuals are no longer counted in the labor force.",
      "The unemployment rate will fall because welfare payments are included in GDP."
    ],
    correctAnswer: 2,
    hint: "The unemployment rate only includes people actively seeking work.",
    explanation: `<p>To be considered unemployed, a person must be without a job <strong>and actively looking for work</strong>. If individuals stop job hunting due to a new welfare program, they are no longer counted as part of the labor force. This causes the <strong>unemployment rate to fall</strong> even though total employment hasn’t increased. Therefore, choice C is correct.</p>`
  },
  {
    question: `<p>In the economy of Bordonia, nominal GDP increased from \\$1.5 trillion to \\$1.8 trillion over the course of one year. During the same time, the GDP deflator rose from 120 to 135. What happened to real GDP, and what does that imply about economic growth?</p>`,
    choices: [
      "Real GDP increased, showing strong economic growth beyond inflation.",
      "Real GDP decreased, indicating that inflation outpaced output growth.",
      "Real GDP remained constant, so inflation fully offset nominal GDP gains.",
      "Real GDP increased, but at a slower rate than nominal GDP due to inflation.",
    ],
    correctAnswer: 3,
    hint: "Real GDP growth is slower when prices are rising quickly.",
    explanation: `<p>Real GDP is calculated by adjusting nominal GDP for inflation. Use the formula:<br>\\[\\text{Real GDP} = \\frac{\\text{Nominal GDP}}{\\text{GDP Deflator} / 100}\\]<br>Year 1: \\( \\frac{1{,}500}{1.20} = 1{,}250 \\)<br>Year 2: \\( \\frac{1{,}800}{1.35} \\approx 1{,}333 \\)<br>So, real GDP increased from \\$1.25 trillion to about \\$1.33 trillion, meaning output rose, but slower than the 20% nominal growth. Therefore, choice D is correct.</p>`
  },
  {
    question: `<p>Which of the following best explains why discouraged workers are not included in the official unemployment rate?</p>`,
    choices: [
      "They are considered employed because they previously held a job.",
      "They are not part of the labor force since they are not actively seeking work.",
      "They are excluded because they have no marketable skills.",
      "They are part of the labor force but are counted as underemployed."
    ],
    correctAnswer: 1,
    hint: "You must be both jobless and actively looking to count as unemployed.",
    explanation: `<p>The Bureau of Labor Statistics counts someone as unemployed only if they are <strong>actively seeking work</strong>. Discouraged workers have stopped searching due to lack of success or hope, so they are excluded from the labor force altogether. As a result, they are not included in the unemployment rate. That makes choice B correct.</p>`
  },
  {
    question: `<p>If inflation turns out to be higher than expected, which group is most likely to benefit from the unexpected inflation?</p>`,
    choices: [
      "Individuals living on fixed pensions with no cost-of-living adjustments",
      "Banks that issued long-term loans at fixed interest rates",
      "Borrowers who took out fixed-rate loans before the inflation occurred",
      "Workers whose wages are tied to changes in real GDP, not price levels"
    ],
    correctAnswer: 2,
    hint: "Think about who repays money with dollars that are worth less.",
    explanation: `<p>Unexpected inflation <strong>helps borrowers and hurts lenders</strong>. If you borrow money at a fixed interest rate and inflation rises, you repay the loan with dollars that have less purchasing power than expected. This means the real cost of borrowing was lower than the lender planned. Therefore, borrowers gain, and choice C is correct.</p>`
  },
  {
    question: `<p>When calculating GDP using the expenditure approach, which of the following would be included?</p>`,
    choices: [
      "A homemaker’s daily childcare provided for their own family",
      "A used car purchased from a friend through a private sale",
      "A brand new airplane manufactured and purchased by a foreign airline",
      "Stock purchases made by a mutual fund investor",
    ],
    correctAnswer: 2,
    hint: "GDP only includes newly produced goods and services within the country.",
    explanation: `<p>Gross Domestic Product (GDP) includes the market value of <strong>new final goods and services</strong> produced in a country in a given year. Used goods, unpaid household work, and financial asset trades (like stocks) are excluded. A newly produced airplane made domestically and sold to a foreign buyer is counted as an <strong>export</strong>, which adds to GDP. So choice C is correct.</p>`
  },
  {
    question: `<p>The business cycle describes fluctuations in economic activity over time. Which phase of the cycle is most associated with decreasing inflation and rising unemployment?</p>`,
    choices: [
      "Expansion",
      "Peak",
      "Contraction",
      "Recovery"
    ],
    correctAnswer: 2,
    hint: "Think about what happens right after a peak.",
    explanation: `<p>During the contraction phase of the business cycle (also called a recession), total output falls, unemployment rises, and inflation usually slows down. Firms reduce hiring, and consumers cut back spending. This contrasts with the expansion phase, where the opposite happens. So choice C is correct.</p>`
  },
  {
    question: `<p>If the GDP deflator rises from 115 to 120 over the course of one year, which of the following best describes the rate of inflation for that year?</p>`,
    choices: [
      "5%",
      "4.35%",
      "10%",
      "0.05%"
    ],
    correctAnswer: 1,
    hint: "Use percentage change: (new − old) / old × 100.",
    explanation: `<p>To calculate inflation using the GDP deflator:<br>\\[\\text{Inflation Rate} = \\frac{120 - 115}{115} \\times 100 = \\frac{5}{115} \\times 100 \\approx 4.35\\%\\]<br>This means the average price level rose by 4.35% over the year. Choice B is correct.</p>`
  },
  {
    question: `<p>Which of the following best explains why an increase in real GDP is not always associated with an improvement in economic well-being?</p>`,
    choices: [
      "Real GDP measures income distribution, so it decreases when inequality rises.",
      "Real GDP excludes exports, so it cannot reflect international trade performance.",
      "Real GDP only includes non-market transactions and household production.",
      "Real GDP does not account for environmental degradation or income inequality."
    ],
    correctAnswer: 3,
    hint: "GDP is about quantity of production, not quality of life.",
    explanation: `<p>Real GDP measures the market value of final goods and services produced, adjusted for inflation. However, it <strong>does not account for environmental damage, unpaid work, or how income is distributed</strong>. This means GDP can rise while pollution increases or most gains go to the wealthy. So choice D is correct; real GDP doesn’t capture everything about well-being.</p>`
  },
  {
    question: `<p>The country of Neverland produces two goods: puppy shampoo and butter sculptures. The table below shows the output and prices of the two goods over three years:<br><img src="https://i.ibb.co/WT37Nkv/Screen-Shot-2025-08-15-at-9-35-01-PM.png" width="400"><br>What is Neverland's real gross domestic product (GDP) in Year 2, assuming Year 1 is the base year?</p>`,
    choices: [
      "$230",
      "$161",
      "$180",
      "$200"
    ],
    correctAnswer: 2,
    hint: "Real GDP uses base year prices, not current year prices.",
    explanation: `<p>To calculate real GDP, we use the <strong>base year prices</strong> with the <strong>current year quantities</strong>. Year 1 is the base year, so use its prices:<br>Real GDP = (Quantity of Puppy Shampoo in Year 2 \\( \\times \\) Price in Year 1) + (Quantity of Butter Sculptures in Year 2 \\( \\times \\) Price in Year 1)<br>\\[\\text{Real GDP} = (10 \\times 3) + (30 \\times 5) = 30 + 150 = 180\\]<br>Therefore, the real GDP in Year 2 is $180.</p>`
  },
  {
    question: `<p>Suppose the unemployment rate falls, but at the same time the labor force participation rate also decreases. Which of the following best describes what likely happened?</p>`,
    choices: [
      "More discouraged workers stopped looking for jobs, leaving the labor force.",
      "Job creation surged, causing more people to enter the workforce.",
      "The total population shrank, making all rates increase proportionally.",
      "Inflation increased, reducing the real wage and causing more unemployment."
    ],
    correctAnswer: 0,
    hint: "Unemployment rate doesn’t include people who stop looking for work.",
    explanation: `<p>The unemployment rate only counts people actively seeking jobs. If discouraged workers give up and leave the labor force, they are no longer counted as unemployed, so the unemployment rate falls. But the labor force participation rate also drops, which is a sign that the improvement in unemployment may be misleading. Choice A is correct.</p>`
  },
  {
    question: `<p>If inflation is lower than expected, which group is most likely to be better off than they anticipated?</p>`,
    choices: [
      "Workers with fixed annual salaries",
      "Firms that owe long-term fixed interest debt",
      "Borrowers with variable-rate mortgages",
      "Banks that lent money at fixed interest rates"
    ],
    correctAnswer: 3,
    hint: "Who benefits when dollars paid back are worth more than expected?",
    explanation: `<p>When inflation is lower than expected, <strong>lenders benefit</strong> because the money they are repaid has more purchasing power than they anticipated. Borrowers, on the other hand, end up paying more in real terms. So banks that made fixed-rate loans are better off than expected, and choice D is correct.</p>`
  },
  {
    question: `<p>Which of the following best describes the relationship between frictional unemployment and the natural rate of unemployment?</p>`,
    choices: [
      "Frictional unemployment is the portion of cyclical unemployment that always exists.",
      "Frictional unemployment only occurs during recessions and depressions.",
      "Frictional unemployment is part of the natural rate and includes people between jobs.",
      "Frictional unemployment is the result of mismatches between job skills and job availability."
    ],
    correctAnswer: 2,
    hint: "Think about job search time and why even a healthy economy has some unemployment.",
    explanation: `<p>Frictional unemployment happens when people are <strong>temporarily between jobs</strong>. For example, new graduates or people switching careers. It is a normal part of the labor market and is included in the <strong>natural rate of unemployment</strong>, along with structural unemployment. It is not related to recessions. That makes choice C correct.</p>`
  },
  {
    question: `<p>Which of the following best explains how inflation affects purchasing power?</p>`,
    choices: [
      "Inflation causes the nominal value of income to rise, increasing purchasing power.",
      "Inflation decreases the real value of money, reducing what can be bought with each dollar.",
      "Inflation lowers all prices equally, making purchasing power unchanged.",
      "Inflation raises interest rates automatically, preserving purchasing power."
    ],
    correctAnswer: 1,
    hint: "Inflation is about what your money can buy — not just how much money you have.",
    explanation: `<p>When inflation occurs, <strong>prices of goods and services rise</strong>. If your income doesn’t increase at the same rate, your money buys less. This is a decrease in purchasing power. Even if you earn more nominally, it may not keep up with rising costs. So choice B is correct — inflation reduces the real value of money.</p>`
  },
  {
    question: `<p>Which of the following would cause both the unemployment rate and inflation rate to fall in the short run?</p>`,
    choices: [
      "A negative supply shock caused by rising oil prices",
      "A decrease in consumer demand due to falling confidence",
      "A central bank increasing the money supply rapidly",
      "A new technology making production more efficient across industries"
    ],
    correctAnswer: 3,
    hint: "Think about what happens when supply becomes cheaper and easier.",
    explanation: `<p>If a new technology boosts productivity, firms can produce more at lower cost. This leads to <strong>lower inflation</strong> because prices fall, and <strong>lower unemployment</strong> because firms hire more to expand output. This is a positive supply shock. That’s why choice D is correct.</p>`
  },
  {
    question: `<p>Which of the following is most likely to occur during the expansion phase of the business cycle?</p>`,
    choices: [
      "Rising unemployment and falling investment",
      "Falling GDP and disinflation",
      "Rising output, job creation, and demand-pull inflation",
      "Stable prices and a constant labor force participation rate"
    ],
    correctAnswer: 2,
    hint: "What happens when the economy is heating up?",
    explanation: `<p>During the expansion phase, real GDP rises, unemployment falls, and businesses invest more. Increased demand for goods and services may push prices up — this is <strong>demand-pull inflation</strong>. So choice C correctly describes an expansion.</p>`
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