const questions = [
  {
    question: `<p>An increase in government spending financed by borrowing will result in which of the following?</p>`,
    choices: [
      "Private savings will decrease in the short run.",
      "The real interest rate will decrease in the short run.",
      "Interest-sensitive private sector spending will increase in the short run.",
      "The rate of physical capital accumulation will decrease in the long run."
    ],
    correctAnswer: 3,
    hint: "Think about how government borrowing affects the loanable funds market over time.",
    explanation: `<p>When government borrows to finance spending, it increases demand for loanable funds. This tends to raise real interest rates. Higher interest rates crowd out private investment, slowing down the accumulation of physical capital in the long run. That means growth potential is reduced compared to what it could have been.<p>`
  },
  {
    question: `<p>Which of the following causes economic growth?</p>`,
    choices: [
      "A decrease in the money supply",
      "A decrease in the price level",
      "An increase in nominal output",
      "An increase in labor productivity"
    ],
    correctAnswer: 3,
    hint: "Economic growth means more goods and services can be produced over time, not just more money circulating.",
    explanation: `<p>Real economic growth occurs when an economy’s capacity to produce goods and services increases. This happens when productivity improves — for example, workers becoming more efficient or technology advancing. Changes in the money supply or prices only affect nominal values, not long-run growth potential.</p>`
  },
  {
    question: `<p>For a given population and a given quantity of labor employed, what will happen to aggregate production and income per capita if there is an increase in a nation’s capital stock?</p>`,
    choices: [
      "Aggregate production will increase, and income per capita will decrease.",
      "Aggregate production will increase, and income per capita will increase.",
      "Aggregate production will decrease, and income per capita will increase.",
      "Aggregate production will decrease, and income per capita will be indeterminate."
    ],
    correctAnswer: 1,
    hint: "More capital per worker means workers can produce more output with the same effort.",
    explanation: `<p>When the capital stock rises, each worker has more tools and machines to work with. This raises productivity, so total output increases. Since the population is fixed in this scenario, higher total output also raises output per person, or per capita income.</p>`
  },
  {
    question: `<p>If the actual inflation rate is less than the expected inflation rate, which of the following must be true?</p>`,
    choices: [
      "There is an inflationary gap.",
      "The economy is in long-run equilibrium.",
      "The cyclical rate of unemployment equals zero.",
      "The frictional rate of unemployment equals zero."
    ],
    correctAnswer: 1,
    hint: "Think about expectations — if inflation comes in lower than expected, what does that suggest about the economy’s balance?",
    explanation: `<p>If actual inflation is lower than expected, it means that the economy is not overheating but instead operating at its sustainable level. This situation lines up with long-run equilibrium, where output equals potential GDP and unemployment is at its natural rate. There is no guaranteed inflationary or recessionary gap.</p>`
  },
  {
    question: `<p>The table below provides the values, in billions of dollars, of selected macroeconomic variables for a nation at the current real interest rate. The nation is a closed economy with no international transactions.<br><img src="https://i.ibb.co/1t59BJ8g/Screen-Shot-2025-08-18-at-6-02-56-PM.png" width="400"><br><br>Based on the table above, which is most likely true?</p>`,
    choices: [
      "The government has a budget surplus.",
      "Consumer spending exceeds disposable income.",
      "The government is borrowing.",
      "National debt is decreasing."
    ],
    correctAnswer: 2,
    hint: "Compare government spending + transfers to tax revenues.",
    explanation: `<p>The government spends 200 on goods and services plus 100 on transfers, for a total of 300. But it only collects 200 in taxes. This creates a budget deficit of 100. To cover that shortfall, the government must borrow. Therefore, the government is borrowing is the correct conclusion.</p>`
  },
{
    question: `<p><img src="https://i.ibb.co/1t59BJ8g/Screen-Shot-2025-08-18-at-6-02-56-PM.png" width="400"><br>Based on the table above, what will most likely happen to the real interest rate in the loanable funds market and to private investment spending in plant and equipment?</p>`,
    choices: [
      "The real interest rate will increase, and private investment spending will increase.",
      "The real interest rate will increase, and private investment spending will decrease.",
      "The real interest rate will decrease, and private investment spending will decrease.",
      "The real interest rate will decrease, and private investment spending will increase."
    ],
    correctAnswer: 1,
    hint: "Government deficit = (G + transfers − T). Think crowding out.",
    explanation: `<p>Here, public saving is negative: \\(200 + 100 - 200 = 100\\) deficit. In a closed economy, the government’s borrowing pushes the demand for loanable funds up (or the supply of national saving down), which raises the real interest rate. Higher real interest rates make borrowing costlier for firms, so interest-sensitive private investment is crowded out. Thus rates rise and private investment falls.</p>`
  },
  {
    question: `<p>If an economy is in long-run equilibrium, which combination of policy actions will necessarily result in inflation in the short run?</p>`,
    choices: [
      "Decreasing administered (policy) interest rates and increasing government spending",
      "Increasing the discount rate and decreasing income taxes",
      "Increasing the required reserve ratio and increasing the discount rate",
      "Selling government bonds on the open market and decreasing government spending"
    ],
    correctAnswer: 0,
    hint: "You’re looking for expansionary monetary plus expansionary fiscal together.",
    explanation: `<p>Lower policy rates are expansionary monetary policy: they lower market interest rates and stimulate borrowing. Increasing government spending is expansionary fiscal policy. Doing both shifts aggregate demand strongly to the right when the economy is already at potential, so the short-run result is higher inflation (with little output gain). The other options each contain a contractionary element.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/KzSmgKw1/Screen-Shot-2025-08-18-at-5-29-23-PM.png" width="400"><br>Which conclusion is supported by the numbers provided?</p>`,
    choices: [
      "Country X’s real GDP per capita is $4,000.",
      "Country X’s economy grew at a faster rate than Country Y’s economy did.",
      "Income is more equally distributed in Country X than in Country Y.",
      "Country Y’s real GDP per capita is greater than Country X’s real GDP per capita."
    ],
    correctAnswer: 3,
    hint: "Compute per capita: divide real GDP by population for each country.",
    explanation: `<p>Per-capita output: Country X = \\(490{,}000/70 = 7{,}000\\). Country Y = \\(200{,}000/20 = 10{,}000\\). Since \\(10{,}000 &gt; 7{,}000\\), Y’s real GDP per capita exceeds X’s. The data say nothing about growth rates or income distribution, and the $4,000 figure for X is incorrect.</p>`
  },
  {
    question: `<p>Suppose that in 2017 government outlays exceeded tax revenues. If government purchases increase in 2018 with no other budgetary changes, what happens from 2017 to 2018?</p>`,
    choices: [
      "An increase in the government budget surplus",
      "A decrease in the government budget surplus",
      "An increase in the government budget deficit",
      "A decrease in the government budget deficit"
    ],
    correctAnswer: 2,
    hint: "Start from a deficit and raise G while keeping taxes the same.",
    explanation: `<p>Outlays &gt; taxes means there was already a deficit in 2017. Raising government purchases (with taxes unchanged) widens the gap between spending and revenue, so the deficit increases in 2018. Surplus changes are irrelevant because there is no surplus to begin with.</p>`
  },
  {
    question: `<p>If the total government spending plus government transfer payments is less than tax revenues, which of the following must be true?</p>`,
    choices: [
      "The national debt will increase.",
      "There is a recessionary gap.",
      "The government budget is in surplus.",
      "The money multiplier will increase."
    ],
    correctAnswer: 2,
    hint: "Compare \\(G + \\/\\text{transfers}\\) to \\(T\\).",
    explanation: `<p>When \\(T &gt; G + \\text{transfers}\\), the government is taking in more than it is paying out during the period—that’s a budget surplus by definition. A surplus does not automatically tell us the cyclical position (recessionary or inflationary) nor does it determine the multiplier, and it would tend to <em>reduce</em> debt rather than increase it.</p>`
  },
{
    question: `<p>If subsidies for research and development on new technologies lead to an increase in the average productivity of labor, what will most likely happen to real GDP per capita and long-run aggregate supply (LRAS) for a given population size?</p>`,
    choices: [
      "Real GDP per capita will decrease, and LRAS will increase.",
      "Real GDP per capita will decrease, and LRAS will decrease.",
      "Real GDP per capita will increase, and LRAS will increase.",
      "Real GDP per capita will increase, and LRAS will decrease."
    ],
    correctAnswer: 2,
    hint: "Think: higher productivity means each worker produces more output.",
    explanation: `<p>When labor productivity rises due to technology improvements, the economy’s capacity to produce grows. Real GDP per capita rises because output per person is higher. In the long run, the LRAS curve shifts right, representing a larger potential output at full employment.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/20XdPWfK/Screen-Shot-2025-08-18-at-5-29-42-PM.png" width="400"><br>Given the situation illustrated in the AD-AS graph (with SRAS intersecting AD at a point left of LRAS), and holding all other influences constant, which of the following policies will restore the macroeconomic equilibrium to full employment?</p>`,
    choices: [
      "A contractionary fiscal policy and an expansionary monetary policy",
      "A contractionary fiscal policy and a contractionary monetary policy",
      "An expansionary fiscal policy and a contractionary monetary policy",
      "An expansionary fiscal policy and an expansionary monetary policy"
    ],
    correctAnswer: 3,
    hint: "The economy is in a recessionary gap (output below LRAS).",
    explanation: `<p>When AD intersects SRAS to the left of LRAS, the economy is producing less than full-employment output. To close this recessionary gap, policymakers need to stimulate demand. Both expansionary fiscal policy (higher spending or lower taxes) and expansionary monetary policy (lower interest rates, more money supply) increase AD, shifting it right toward full-employment equilibrium.</p>`
  },
  {
    question: `<p>Country X’s banking system has limited reserves and its economy is in a recession. Which of the following combinations of fiscal and monetary policy actions would necessarily move the economy toward full employment in the short run?</p>`,
    choices: [
      "A decrease in government spending and an increase in the discount rate",
      "A decrease in income taxes and targeting a higher policy rate",
      "A decrease in income taxes and a sale of government bonds on the open market by the central bank",
      "An increase in government spending and a decrease in the required reserve ratio"
    ],
    correctAnswer: 3,
    hint: "Expansionary + expansionary is needed to fight recession.",
    explanation: `<p>In a recession, the goal is to increase aggregate demand. An increase in government spending is expansionary fiscal policy. A decrease in the required reserve ratio allows banks to lend more, which is expansionary monetary policy. Together, these policies raise demand and help restore full employment. The other choices include contractionary elements that would worsen recession.</p>`
  },
  {
    question: `<p>Country X’s economy is currently at full employment. Assume the central bank increases the money supply by 2 percent over a prolonged period. According to the quantity theory of money, what will happen in the long run if velocity is constant?</p>`,
    choices: [
      "Unemployment will increase by 2%.",
      "Real output will increase by 2%.",
      "Nominal output will increase by 2%.",
      "The price level will increase by 2%."
    ],
    correctAnswer: 2,
    hint: "Think of MV = PY in the long run with Y fixed at potential output.",
    explanation: `<p>According to the quantity theory of money, when the economy is at full employment, an increase in the money supply will only increase the price level proportionally in the long run. Therefore, the price level will increase by 2%, and the nominal output will increase by 2%. With a 2% increase in the money supply (M) and a constant velocity (V), this will affect the nominal output (PY).</p>`
  },
  {
    question: `<p>An economy is in long-run equilibrium. If the central bank reduces the growth rate of the money supply, which of the following must occur in the long run?</p>`,
    choices: [
      "The rate of inflation will decrease.",
      "The unemployment rate will decrease.",
      "The long-run aggregate supply curve will shift to the left.",
      "The long-run Phillips curve will shift to the left."
    ],
    correctAnswer: 0,
    hint: "Slower money growth reduces inflation in the long run.",
    explanation: `<p>In the long run, reducing the money growth rate slows inflation. Real variables such as unemployment and potential output are unaffected because of monetary neutrality. The long-run Phillips curve remains vertical at the natural rate of unemployment; only the inflation rate changes.</p>`
  },
{
    question: `<p>Which of the following policy changes will most likely shift the long-run aggregate supply (LRAS) curve to the right?</p>`,
    choices: [
      "An increase in income taxes",
      "An increase in the money supply",
      "An increase in the required reserve ratio",
      "An increase in government spending on public education"
    ],
    correctAnswer: 3,
    hint: "Think: LRAS shifts with changes in productivity and resources, not demand-side policies.",
    explanation: `<p>LRAS shifts when the productive capacity of the economy changes, such as through more education, better technology, or more resources. Government spending on public education improves human capital, increasing productivity and shifting LRAS to the right. The other options affect demand or monetary conditions but not long-run productive capacity.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/7tmWvQSb/Screen-Shot-2025-08-18-at-5-29-58-PM.png" width="400"><br>Which of the following will cause a movement from point X to point Y along the short-run Phillips curve (SRPC)?</p>`,
    choices: [
      "An increase in the expected inflation rate",
      "An increase in the policy rate",
      "An increase in government spending",
      "An increase in income taxes"
    ],
    correctAnswer: 2,
    hint: "Movement along the SRPC happens when AD changes in the short run.",
    explanation: `<p>Along the SRPC, there is a trade-off between unemployment and inflation caused by changes in aggregate demand. An increase in government spending raises AD, which lowers unemployment but increases inflation, causing a movement upward along the SRPC. A change in expected inflation would shift the entire curve, not cause a movement along it.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/jvWPNJt1/Screen-Shot-2025-08-18-at-5-30-14-PM.png" width="400"><br>Assume members of the Organization of the Petroleum Exporting Countries (OPEC) agree to a coordinated increase in oil production. If the economy is at equilibrium at point B in the Phillips curve model, what effect will this have in the long run?</p>`,
    choices: [
      "The SRPC will shift to the left.",
      "The SRPC will shift to the right.",
      "The LRPC will shift to the right.",
      "There will be a movement from point B to point C."
    ],
    correctAnswer: 0,
    hint: "Oil is a key input. If more is available, costs decrease, improving inflation-unemployment tradeoffs.",
    explanation: `<p>When oil supply increases, production costs fall, lowering inflation at every level of unemployment. This shifts the SRPC to the left. The natural rate of unemployment (LRPC) doesn’t change, but the short-run tradeoff improves. Movements along the curve are wrong here because the change is structural, not demand-driven.</p>`
  },
  {
    question: `<p>Which of the following is a supply-side fiscal policy that could stimulate long-run economic growth?</p>`,
    choices: [
      "A decrease in income tax credits",
      "A decrease in marginal income tax rates",
      "A decrease in the discount rate",
      "An increase in the money supply"
    ],
    correctAnswer: 1,
    hint: "Think: supply-side policies aim to increase incentives to work and produce.",
    explanation: `<p>Reducing marginal income tax rates gives workers and businesses stronger incentives to work, invest, and expand output. This boosts long-run growth by increasing labor supply and productivity. The other options are either unrelated to fiscal policy or affect demand rather than long-run supply-side growth.</p>`
  },
  {
    question: `<p>The national debt is equal to which of the following?</p>`,
    choices: [
      "The value of all government bonds held by the central bank",
      "The current government budget deficit",
      "The sum of all past government budget deficits and surpluses",
      "The interest payments on the previous year’s government debt"
    ],
    correctAnswer: 2,
    hint: "Debt is the accumulation over time, not just one year.",
    explanation: `<p>The national debt is the total accumulation of all past budget deficits (when government spending exceeds revenues) and surpluses (when revenues exceed spending). It is not just one year’s deficit, nor is it limited to bonds held by the central bank or interest payments.</p>`
  },
  {
    question: `<p>If the government implements a budget deficit during a period of full employment, what will most likely happen to the real interest rate and the level of private investment spending in the long run?</p>`,
    choices: [
      "The real interest rate will increase, and private investment will decrease.",
      "The real interest rate will increase, and private investment will increase.",
      "The real interest rate will decrease, and private investment will increase.",
      "The real interest rate will decrease, and private investment will decrease."
    ],
    correctAnswer: 0,
    hint: "Think of the loanable funds market when the government borrows heavily.",
    explanation: `<p>A budget deficit means the government must borrow funds, raising demand in the loanable funds market. This pushes real interest rates higher. With borrowing more expensive, private firms cut back on investment. This is the crowding-out effect, where government deficits reduce private investment in the long run.</p>`
  },
  {
    question: `<p>If workers and firms expect higher inflation in the future, how will this affect the short-run Phillips curve (SRPC)?</p>`,
    choices: [
      "The SRPC will shift to the left.",
      "The SRPC will shift to the right.",
      "There will be a movement along the SRPC downward.",
      "There will be a movement along the SRPC upward."
    ],
    correctAnswer: 1,
    hint: "Expected inflation changes the entire trade-off curve.",
    explanation: `<p>If expected inflation rises, workers demand higher wages and firms raise prices in anticipation. At every unemployment level, inflation is now higher. This shifts the entire SRPC to the right. It is not a movement along the curve, because expectations alter the baseline inflation-unemployment relationship.</p>`
  },
  {
    question: `<p>In the long run, expansionary monetary policy only leads to which of the following outcomes?</p>`,
    choices: [
      "Lower unemployment and higher real output",
      "Higher real output and lower inflation",
      "Higher inflation with no change in unemployment",
      "Lower inflation with no change in unemployment"
    ],
    correctAnswer: 2,
    hint: "Monetary policy is neutral in the long run.",
    explanation: `<p>In the long run, monetary policy cannot change real variables like unemployment or real GDP. Expansionary monetary policy just increases the money supply, leading to higher price levels (inflation). The unemployment rate returns to the natural rate, and real output remains at potential GDP. This is the principle of monetary neutrality.</p>`
  },
  {
    question: `<p>Suppose the government consistently runs budget deficits year after year without increasing taxes or cutting spending. Over time, what is the most likely long-run consequence of this policy?</p>`,
    choices: [
      "The national debt will decrease because deficits stimulate growth.",
      "The national debt will increase because deficits accumulate over time.",
      "The money supply will decrease because deficits reduce lending.",
      "The long-run aggregate supply curve will shift left because of deficits."
    ],
    correctAnswer: 1,
    hint: "Remember that debt is the sum of past deficits and surpluses.",
    explanation: `<p>When a government runs deficits each year, it must borrow to cover the gap. These annual deficits add up, increasing the national debt. Unless surpluses are later run, the debt will grow larger over time. Deficits do not automatically reduce LRAS or the money supply, but they do accumulate into higher national debt.</p>`
  },
  {
    question: `<p>Changes in which of the following factors would affect the growth of an economy?<br>
I. Quantity and quality of human and natural resources  <br>
II. Amount of capital goods available  <br>
III. Technology</p>`,
    choices: [
      "I only",
      "I and II only",
      "I and III only",
      "II and III only",
      "I, II, and III"
    ],
    correctAnswer: 4,
    hint: "Think about all the main drivers of long-run economic growth that increase productive capacity.",
    explanation: `<p>All three—resources, capital, and technology—contribute to long-run economic growth. More and better resources provide the foundation for production, capital allows workers to produce more, and technology makes processes more efficient. Leaving any of these out would ignore a key driver of growth. Therefore, the correct answer is E (I, II, and III).</p>`
  },
  {
    question: `<p>If the Federal Reserve wishes to use monetary policy to reinforce Congress' fiscal policy changes, it should</p>`,
    choices: [
      "Decrease its administered interest rates when government spending is increased",
      "Decrease its administered interest rates when government spending is decreased",
      "Increase its administered interest rates when government spending is increased",
      "Increase its administered interest rates when income taxes are decreased",
      "Decrease its administered interest rates when income taxes are increased"
    ],
    correctAnswer: 0,
    hint: "Think about how the Fed can make fiscal policy more powerful rather than canceling it out.",
    explanation: `<p>If Congress increases spending, this is expansionary fiscal policy. For the Fed to reinforce it, monetary policy also needs to be expansionary. Lowering administered interest rates encourages borrowing and investment, further boosting aggregate demand. That makes choice A correct.</p>`
  },
  {
    question: `<p>Suppose that the Federal Reserve is committed to keeping the nominal interest rate fixed. To maintain the interest rate target in the face of an expansionary fiscal policy, the Federal Reserve can do which of the following?</p>`,
    choices: [
      "Increase the prime rate",
      "Increase the discount rate",
      "Increase the federal funds rate",
      "Decrease its administered interest rates",
      "Decrease income tax rates"
    ],
    correctAnswer: 3,
    hint: "When fiscal expansion pushes interest rates up, how can the Fed step in to bring them back down?",
    explanation: `<p>Expansionary fiscal policy raises demand for loanable funds, which tends to increase interest rates. If the Fed wants to maintain a fixed rate, it must push interest rates down again. That means decreasing its administered interest rates. So the correct answer is D.</p>`
  },
{
    question: `<p>Which of the following will occur if the federal government runs a budget deficit?</p>`,
    choices: [
      "The expenditure multiplier will increase.",
      "The size of the national debt will increase.",
      "The economy's output will decrease.",
      "State governments will run a budget surplus to offset the federal deficit.",
      "Interest rates will tend to decline."
    ],
    correctAnswer: 1,
    hint: "A budget deficit means the government is spending more than it collects in revenue.",
    explanation: `<p>When the government runs a deficit, it borrows money to cover the gap. This adds to the existing national debt. It does not directly reduce output or raise multipliers. Therefore, the correct answer is B: the size of the national debt will increase.</p>`
  },
  {
    question: `<p>A leftward shift of the long-run aggregate supply curve is most likely consistent with an improvement in a country's standard of living if</p>`,
    choices: [
      "prices fall",
      "depreciation increases",
      "population decreases",
      "taxes decrease",
      "imports decline"
    ],
    correctAnswer: 2,
    hint: "Think about what could reduce potential output without necessarily meaning the standard of living is worse for everyone.",
    explanation: `<p>If population decreases, the LRAS shifts left because there are fewer workers. However, the smaller population could still enjoy the same or even higher standard of living if output per person is maintained. That makes C the correct answer.</p>`
  },
  {
    question: `<p>Which of the following is true of the long-run Phillips curve?</p>`,
    choices: [
      "It shows there is a trade-off between unemployment and inflation.",
      "It is positively sloped when the inflation rate exceeds the unemployment rate.",
      "It is vertical at the natural rate of unemployment.",
      "It shifts to the right if aggregate demand increases.",
      "It is created by an adverse supply shock."
    ],
    correctAnswer: 2,
    hint: "In the long run, inflation does not affect unemployment — unemployment returns to its natural rate.",
    explanation: `<p>The long-run Phillips curve is vertical at the natural rate of unemployment. This reflects that monetary policy cannot permanently trade off unemployment for inflation. Therefore, the correct answer is C.</p>`
  },
  {
    question: `<p>According to the long-run Phillips curve, which of the following is true?</p>`,
    choices: [
      "Unemployment increases with an increase in inflation.",
      "Unemployment decreases with an increase in inflation.",
      "Increased automation will lead to lower levels of structural unemployment in the long run.",
      "Changes in the composition of the overall demand for labor tend to be deflationary in the long run.",
      "The natural rate of unemployment is independent of monetary and fiscal policy changes that affect aggregate demand."
    ],
    correctAnswer: 4,
    hint: "The long-run Phillips curve says unemployment is determined by structural factors, not inflation.",
    explanation: `<p>The natural rate of unemployment is set by things like labor market policies and worker skills, not by demand-side changes. That means fiscal and monetary policy can’t permanently change it. So the correct answer is E.</p>`
  },
  {
    question: `<p>If the money stock decreases but nominal gross domestic product remains constant, which of the following has occurred?</p>`,
    choices: [
      "Income velocity of money has increased.",
      "Income velocity of money has decreased.",
      "Price level has increased.",
      "Price level has decreased.",
      "Real output has decreased."
    ],
    correctAnswer: 0,
    hint: "Remember MV = PY. If M falls but PY stays the same, something else must rise to balance it.",
    explanation: `<p>Using the equation of exchange (MV = PY): if M decreases while PY (nominal GDP) stays constant, V must increase to offset the fall in M. This means each dollar is circulating faster. Therefore, A is correct.</p>`
  },
  {
    question: `<p>If an economy experiences an improvement in technology, what will happen to its production possibilities curve (PPC) and its long-run aggregate supply (LRAS) curve?</p>`,
    choices: [
      "Both curves shift inward.",
      "Both curves shift outward.",
      "The PPC shifts outward and the LRAS curve shifts inward.",
      "The PPC stays the same and the LRAS curve shifts outward."
    ],
    correctAnswer: 1,
    hint: "Better technology lets the same resources make more output in both micro (PPC) and macro (LRAS).",
    explanation: `<p>Technology makes resources more productive. On the PPC, that means the economy can produce more of goods overall, so the frontier pushes <em>outward</em>. In macro, higher productivity raises potential output at full employment, so LRAS shifts <em>right</em> (outward). Thus, both curves move outward.</p>`
  },
  {
    question: `<p>If the velocity of money is stable, the quantity theory of money predicts that an increase in the money supply will lead to a proportional ________.</p>`,
    choices: [
      "increase in the nominal output",
      "decrease in the price level",
      "decrease in the nominal interest rate",
      "decrease in the real interest rate"
    ],
    correctAnswer: 0,
    hint: "Use \\(MV = PY\\). With \\(V\\) stable, a change in \\(M\\) shows up in \\(PY\\).",
    explanation: `<p>The equation of exchange is \\(MV = PY\\), where \\(PY\\) is nominal GDP. If velocity \\(V\\) is stable and real output doesn’t immediately change, a larger \\(M\\) must raise \\(PY\\) proportionally. That means nominal output rises one-for-one with the money supply in this framework.</p>`
  },
  {
    question: `<p>If the economy is operating at full employment and there is a substantial increase in the money supply, the quantity theory of money predicts an increase in</p>`,
    choices: [
      "the velocity of money",
      "real output",
      "interest rates",
      "the price level"
    ],
    correctAnswer: 3,
    hint: "At full employment, extra money can’t raise real output permanently.",
    explanation: `<p>With the economy at potential (full employment), real output \\(Y\\) is pinned by resources and technology. Adding money mainly bids up prices. In the quantity theory, more \\(M\\) leads to a higher \\(P\\) in the long run, not a lasting change in \\(Y\\), interest rates, or velocity.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/C5LCrF4b/Screen-Shot-2025-08-18-at-5-30-49-PM.png" width="400"><br>The diagram shows the short-run Phillips curve (SRPC) and a vertical long-run Phillips curve (LRPC) at an unemployment rate of 4%. If the inflation rate is currently 6%, which of the following is true about the current unemployment rate?</p>`,
    choices: [
      "The current unemployment rate is 1%.",
      "The current unemployment rate is 2%.",
      "The current unemployment rate is 3%.",
      "The current unemployment rate is 4%."
    ],
    correctAnswer: 1,
    hint: "Read the point on the downward-sloping SRPC where inflation equals 6%.",
    explanation: `<p>On the SRPC in the figure, 6% inflation corresponds to a low unemployment point left of the LRPC—about 2%. That’s a <em>movement along</em> the SRPC (higher inflation, lower unemployment) while the long-run natural rate remains at 4%.</p>`
  },
  {
    question: `<p>On a short-run Phillips curve, high rates of inflation coincide with</p>`,
    choices: [
      "high interest rates",
      "low interest rates",
      "high unemployment rates",
      "low unemployment rates"
    ],
    correctAnswer: 3,
    hint: "Think of the inflation–unemployment tradeoff in the short run.",
    explanation: `<p>The SRPC shows an inverse relationship between inflation and unemployment in the short run. When aggregate demand is strong, unemployment is low and inflation is high. Therefore, high inflation goes together with <em>low</em> unemployment along a given SRPC.</p>`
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