const questions = [
  {
    question: `<p><img src="https://i.ibb.co/XxVnhB4R/Screen-Shot-2025-08-18-at-4-04-25-PM.png" width="400"><br>Assume the economy is in a short-run equilibrium at point L. In the absence of any fiscal or monetary policy actions, what will happen in the long run?</p>`,
    choices: [
      "The SRAS curve will shift to the right, and the economy will be in long-run equilibrium at point K.",
      "The AD curve will shift to the right, and the economy will be in long-run equilibrium at point M.",
      "The AD curve will shift to the right, the SRAS curve will shift to the left, and the economy will be in long-run equilibrium at point M.",
      "The SRAS curve will shift to the left, and the economy will be in long-run equilibrium at point M."
    ],
    correctAnswer: 0,
    hint: "Consider how input prices adjust without policy when output is below full employment.",
    explanation: `<p>With the economy initially at point L (a recessionary gap to the left of \\(Y_f\\)), nominal wages and input costs tend to fall over time. This reduces production costs and shifts SRAS to the right until the new equilibrium occurs where AD intersects LRAS. On the standard diagram, that intersection at a lower price level corresponds to point K. The correct long-run outcome is SRAS shifting right to the LRAS at K.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/CpzZ3xCb/Screen-Shot-2025-08-18-at-3-48-17-PM.png" width="400"><br>Assume that the economy is at full-employment equilibrium in the diagram shown above. Which of the following would lead to stagflation?</p>`,
    choices: [
      "A leftward shift of the short-run aggregate supply curve only",
      "A rightward shift of the short-run aggregate supply curve only",
      "A leftward shift of the aggregate demand curve only",
      "A rightward shift of the aggregate demand curve only"
    ],
    correctAnswer: 0,
    hint: "Stagflation combines rising prices with falling output.",
    explanation: `<p>Stagflation is characterized by higher inflation and lower real output. A leftward shift of SRAS raises the price level while reducing real GDP and increasing unemployment. Demand shifts alone do not produce the simultaneous rise in prices and fall in output that defines stagflation. Therefore, a leftward shift of SRAS only is the cause.</p>`
  },

  {
    question: `<p>Which of the following describes the impact of an automatic stabilizer during an economic contraction?</p>`,
    choices: [
      "As incomes rise, more individuals move up to higher income tax brackets, causing an automatic tax increase and reducing consumption.",
      "As prices fall, workers accept lower wages, causing short-run aggregate supply to increase.",
      "As unemployment falls, fewer individuals receive unemployment benefits, reducing consumption.",
      "As unemployment rises, more individuals receive unemployment benefits, stimulating consumption."
    ],
    correctAnswer: 3,
    hint: "Think about built-in mechanisms that change spending without new laws during downturns.",
    explanation: `<p>Automatic stabilizers such as unemployment insurance expand during contractions. When unemployment rises, more people receive benefits, which maintains household spending and cushions the fall in aggregate demand. This occurs automatically by existing programs rather than discretionary policy changes, so increased benefits during a downturn help stabilize consumption.</p>`
  },

  {
    question: `<p>A change in which of the following will cause the short-run aggregate supply curve to shift?<br>I. The Price Leve<br>II. Government Spending<br>III. The Cost of All Inputs</p>`,
    choices: [
      "I only",
      "II only",
      "III only",
      "I and II only"
    ],
    correctAnswer: 2,
    hint: "Distinguish movements along SRAS from shifts of SRAS.",
    explanation: `<p>A change in the overall price level moves the economy along SRAS rather than shifting it, and government spending primarily shifts aggregate demand. In contrast, a broad change in input costs alters firms’ production costs at every price level, shifting SRAS. Therefore, only III causes SRAS to shift.</p>`
  },

  {
    question: `<p>Which of the following changes in aggregate demand and aggregate supply will cause an increase in both the price level and unemployment?</p>`,
    choices: [
      "An increase in aggregate demand, and an increase in aggregate supply",
      "An increase in aggregate demand, and no change in aggregate supply",
      "No change in aggregate demand, and a decrease in aggregate supply",
      "A decrease in aggregate demand, and no change in aggregate supply"
    ],
    correctAnswer: 2,
    hint: "Consider the effect of a negative supply shock on output and prices.",
    explanation: `<p>When SRAS decreases (shifts left) with no change in AD, real output falls and unemployment rises while the price level increases. This combination is stagflation. Demand increases would not raise unemployment, and demand decreases would not raise the price level. Hence the correct pairing is no change in AD and a decrease in AS.</p>`
  },

  {
    question: `<p>Which of the following changes would cause an economy’s aggregate demand curve to shift to the right?</p>`,
    choices: [
      "An increase in spending on imports",
      "An increase in autonomous consumption spending",
      "An increase in interest rates",
      "A decrease in the money supply"
    ],
    correctAnswer: 1,
    hint: "Think about components that directly raise planned spending at every price level.",
    explanation: `<p>Aggregate demand equals \\(C + I + G + (X - M)\\). A rise in autonomous consumption increases \\(C\\) at any interest rate or price level, shifting AD to the right. Higher interest rates or a lower money supply tend to reduce spending, and more imports reduce net exports, shifting AD left. A lower price level causes a movement along AD, not a shift.</p>`
  },

  {
    question: `<p>A contractionary supply shock would most likely result in?</p>`,
    choices: [
      "an increase in aggregate demand",
      "an increase in national income",
      "an increase in gross domestic product",
      "a decrease in employment"
    ],
    correctAnswer: 3,
    hint: "Link a leftward SRAS shift to output and labor demand.",
    explanation: `<p>A contractionary (negative) supply shock shifts SRAS left, reducing real output. With lower output, firms need fewer workers, so employment falls, while the price level typically rises. Therefore, the most likely result is a decrease in employment.</p>`
  },

  {
    question: `<p>Which of the following statements best describes the long-run aggregate supply curve?</p>`,
    choices: [
      "It is vertical because wages and input prices are fixed in the long run.",
      "It is vertical because wages and input prices are fully flexible in the long run.",
      "It is vertical because potential output is determined by a country’s central bank.",
      "It is upward sloping because wages and input prices are fixed in the long run."
    ],
    correctAnswer: 1,
    hint: "Relate long-run price flexibility to potential output.",
    explanation: `<p>In the long run, nominal wages and input prices are flexible, so changes in the overall price level do not alter real output. Real GDP at potential is determined by resources, technology, and institutions, not by the price level. Therefore, LRAS is vertical because wages and input prices fully adjust in the long run.</p>`
  },

  {
    question: `<p>Which of the following is an example of fiscal policy?</p>`,
    choices: [
      "Increasing government expenditures to build highways",
      "Increasing the money supply to increase income",
      "Decreasing the discount rate to lower unemployment and inflation",
      "Decreasing the policy rate to stimulate investment"
    ],
    correctAnswer: 0,
    hint: "Differentiate between changes in government spending/taxes and actions by the central bank.",
    explanation: `<p>Fiscal policy involves changes in government spending and taxation decided by the legislative and executive branches. Building highways increases \\(G\\) directly. The other options describe monetary policy tools used by the central bank, such as changing the money supply, the discount rate, or policy rates.</p>`
  },

  {
    question: `<p>Which of the following will most likely result from a decrease in government spending?</p>`,
    choices: [
      "An increase in output",
      "An increase in the price level",
      "An increase in employment",
      "A decrease in aggregate demand"
    ],
    correctAnswer: 3,
    hint: "Identify which curve \\(C + I + G + (X - M)\\) moves when \\(G\\) changes.",
    explanation: `<p>Government purchases are a direct component of aggregate demand. Reducing \\(G\\) shifts AD left, which tends to lower output and price level and increase unemployment in the short run. It does not shift aggregate supply. Therefore, the likely effect is a decrease in aggregate demand.</p>`
  },

  {
    question: `<p>Which of the following is a possible limitation of fiscal policy?</p>`,
    choices: [
      "It affects only interest-sensitive spending.",
      "Its outcome could be delayed because of implementation lags.",
      "It is more effective during inflationary periods than during recessionary periods.",
      "It is less effective in reducing the natural rate of unemployment than monetary policy."
    ],
    correctAnswer: 1,
    hint: "Think about recognition, decision, and implementation delays in government processes.",
    explanation: `<p>Fiscal policy often suffers from time lags: recognizing conditions, passing legislation, and implementing spending or tax changes can take months. These lags can delay the impact of policy. Options about interest-sensitive spending refer more to monetary policy, and the other statements are not standard limitations attributed to fiscal policy.</p>`
  },

  {
    question: `<p>The aggregate demand curve is downward sloping because as the price level increases the</p>`,
    choices: [
      "purchasing power of wealth decreases",
      "demand for imports decreases",
      "demand for interest-sensitive expenditures increases",
      "demand for domestically produced substitute goods increases"
    ],
    correctAnswer: 0,
    hint: "Use the wealth effect explanation for AD’s slope.",
    explanation: `<p>As the price level rises, the real value of money balances and other nominal assets falls, reducing households’ perceived wealth. Lower real wealth depresses consumption, contributing to the negative relationship between the price level and quantity of real GDP demanded. Hence the purchasing power of wealth decreases.</p>`
  },

  {
    question: `<p>Which of the following is true about both the long-run aggregate supply curve and the production possibilities curve?</p>`,
    choices: [
      "Both curves represent unemployment and inflation.",
      "Points to the left of either curve represent efficient use of resources.",
      "Points to the right of either curve represent inefficient use of resources.",
      "Both curves represent the maximum sustainable capacity given the economy’s resources."
    ],
    correctAnswer: 3,
    hint: "Think about how each curve depicts the economy’s limits with existing resources and technology.",
    explanation: `<p>LRAS shows potential output at full employment, while the PPC shows the maximum combinations of goods an economy can produce with its resources and technology. Both are capacity frontiers, not descriptions of inflation or cyclical fluctuations. Thus, each represents the economy’s maximum sustainable capacity.</p>`
  },

  {
    question: `<p>If the marginal propensity to consume is 0.8, an increase of $20,000 in government spending will change the real gross domestic product by a maximum of</p>`,
    choices: [
      "$16,000",
      "$20,000",
      "$80,000",
      "$100,000"
    ],
    correctAnswer: 3,
    hint: "Apply the spending multiplier \\(1/(1 - \\text{MPC})\\).",
    explanation: `<p>The spending multiplier is \\(1/(1 - 0.8) = 5\\). A $20,000 increase in government spending times the multiplier yields a maximum change in real GDP of $20,000 × 5 = $100,000. Therefore, $100,000 is correct.</p>`
  },

  {
    question: `<p><img src="https://i.ibb.co/nqcscdZX/Screen-Shot-2025-08-18-at-3-49-14-PM.png" width="400"><br>Based on the information in the table provided, what is the value of the tax multiplier?</p>`,
    choices: [
      "−0.25",
      "−0.75",
      "−3",
      "−4"
    ],
    correctAnswer: 2,
    hint: "Infer MPC from the consumption changes across income levels, then use the tax multiplier formula.",
    explanation: `<p>From the table, consumption rises by $7,500 when disposable income rises by $10,000, so \\(\\text{MPC} = 0.75\\). The tax multiplier equals \\(-\\text{MPC}/(1-\\text{MPC}) = -0.75/0.25 = -3\\). Thus, the correct value is −3.</p>`
  },

  {
    question: `<p>An economy is currently producing $250 billion of output. The full-employment output is $260 billion, and the marginal propensity to consume is 0.75. Assuming no crowding out and a horizontal aggregate supply curve, what level of additional spending is necessary to achieve full employment?</p>`,
    choices: [
      "$2.5 billion",
      "$5 billion",
      "$10 billion",
      "$25 billion"
    ],
    correctAnswer: 0,
    hint: "Use the spending gap divided by the multiplier.",
    explanation: `<p>The output gap is $260 − $250 = $10 billion. With \\(\\text{MPC} = 0.75\\), the spending multiplier is \\(1/(1 - 0.75) = 4\\). Required additional spending is $10/4 = $2.5 billion. Therefore, $2.5 billion achieves full employment given a flat AS.</p>`
  },

  {
    question: `<p>Which of the following explains why firms choose to produce more output in the short run as the price level increases?</p>`,
    choices: [
      "Flexible input prices",
      "Improved technology",
      "Decreased subsidies",
      "Sticky nominal wages"
    ],
    correctAnswer: 3,
    hint: "Consider how slower-moving wages affect real labor costs when prices rise.",
    explanation: `<p>In the short run, nominal wages are sticky. When the overall price level rises, firms’ output prices increase faster than their wage costs, lowering real wages and raising profit margins. This incentivizes firms to expand production. Flexible wages would eliminate this effect, and the other options are not the short-run mechanism.</p>`
  },

  {
    question: `<p>The intersection of the aggregate supply curve and the aggregate demand curve occurs at the economy's equilibrium level of</p>`,
    choices: [
      "real investment and the interest rate",
      "real disposable income and unemployment",
      "real national output and the price level",
      "government expenditures and taxes"
    ],
    correctAnswer: 2,
    hint: "Think about what the AS–AD model determines on its axes.",
    explanation: `<p>In the AS–AD framework, the horizontal axis measures real output (real GDP) and the vertical axis measures the overall price level. Their intersection indicates the equilibrium combination of these two variables. Therefore, it determines real national output and the price level.</p>`
  },

  {
    question: `<p>A decrease in the prices of inputs will cause which of the following to occur in the short run?</p>`,
    choices: [
      "An increase in the aggregate demand and an increase in the price level",
      "A decrease in the aggregate demand and an increase in the price level",
      "An increase in the short-run aggregate supply and a decrease in the price level",
      "An increase in the short-run aggregate supply and an increase in the price level"
    ],
    correctAnswer: 2,
    hint: "Lower input costs affect firms’ willingness to produce at each price level.",
    explanation: `<p>Lower input prices reduce production costs, shifting SRAS to the right. With AD unchanged, the rightward SRAS shift raises real output and lowers the equilibrium price level. Thus, SRAS increases and the price level decreases in the short run.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/F4KhCqdL/Screen-Shot-2025-08-18-at-3-47-36-PM.png" width="400"><br>The economy of a country is currently in equilibrium at point A in the diagram above. If the government does nothing and wages are flexible, which of the following will most likely occur in the long run?</p>`,
    choices: [
      "Falling wages will shift the aggregate demand curve to the right, producing full employment.",
      "Rising wages will shift the aggregate demand curve to the right, producing full employment.",
      "The economy will remain at point A.",
      "Falling wages will shift the aggregate supply curve to the right, producing full employment."
    ],
    correctAnswer: 3,
    hint: "Think about how flexible wages influence production costs in the long run.",
    explanation: `<p>At point A, output is below the full-employment level. Over time, with flexible wages, nominal wages fall, lowering production costs. This shifts the short-run aggregate supply curve to the right, moving the economy back to the long-run equilibrium at full employment. The change comes from SRAS shifting, not AD, so the correct outcome is that falling wages shift SRAS to the right until full-employment output is restored.</p>`
  },
  {
    question: `<p>A country’s government increases spending on new highways and bridges without raising taxes. In the short run, this spending increases total expenditures in the economy. At the same time, the economy is already close to its potential output. According to the aggregate demand and aggregate supply model, what will most likely happen to the price level and real output in the short run?</p>`,
    choices: [
      "The price level will increase, and real output will increase slightly.",
      "Real output will decrease, and the price level will decrease.",
      "The price level will decrease, while real output will increase significantly.",
      "Real output will increase significantly, and the price level will remain unchanged."
    ],
    correctAnswer: 3,
    hint: "Think about what happens when aggregate demand rises while the economy is already near full capacity.",
    explanation: `<p>When the economy is near potential output, an increase in government spending shifts the aggregate demand curve to the right. Because resources are already highly utilized, the economy cannot expand production by much, so real output increases only slightly. However, competition for scarce resources drives up wages and prices, causing the price level to increase. That is why the correct answer is that the price level rises while real output increases only slightly.</p>`
  },
  {
    question: `<p>Suppose the short-run aggregate supply curve is upward sloping and the government cuts income taxes significantly. Households now have higher disposable incomes and decide to spend more on consumption. What happens to aggregate demand, and what is the likely impact on the economy in the short run?</p>`,
    choices: [
      "Aggregate demand decreases, lowering both real GDP and the price level.",
      "Aggregate demand increases, raising both real GDP and the price level.",
      "Aggregate demand increases, but the price level decreases due to lower taxes.",
      "Aggregate demand remains unchanged because taxes do not affect spending."
    ],
    correctAnswer: 1,
    hint: "Tax cuts increase household disposable income, which affects consumer spending.",
    explanation: `<p>A cut in income taxes increases disposable income, which leads to higher consumer spending. Since consumption is a major component of aggregate demand, this shifts the AD curve to the right. In the short run, the upward-sloping SRAS curve means the new equilibrium involves both higher real output and a higher price level. This shows how fiscal policy affects the AD-AS model in the short run.</p>`
  },
  {
    question: `<p>Imagine an economy currently producing below its potential GDP due to a recession. Wages and input costs remain sticky in the short run, preventing the economy from self-correcting immediately. If the government does not intervene, what will eventually happen in the long run as wages adjust?</p>`,
    choices: [
      "The aggregate demand curve will shift rightward on its own, restoring full employment.",
      "The short-run aggregate supply curve will shift rightward as wages fall, restoring full employment.",
      "The aggregate demand curve will shift leftward, causing a deeper recession.",
      "The short-run aggregate supply curve will shift leftward as wages rise, restoring full employment."
    ],
    correctAnswer: 1,
    hint: "Think about what happens to costs of production when unemployment is high for a long time.",
    explanation: `<p>In a recession, unemployment is high, so workers are willing to accept lower wages over time. Lower wages reduce production costs for firms, which shifts the SRAS curve to the right. This movement eventually restores equilibrium at the full-employment level of GDP without government intervention, but the adjustment may take years. Thus, the correct answer is that SRAS shifts rightward as wages fall.</p>`
  },
  {
    question: `<p>A country is experiencing rapid economic growth fueled by increased consumer and business confidence. Aggregate demand has risen sharply, pushing output beyond potential GDP. What will most likely occur if no fiscal or monetary policy is used to slow down the economy?</p>`,
    choices: [
      "Wages and input prices will rise, shifting the SRAS curve leftward until output returns to potential GDP at a higher price level.",
      "Aggregate demand will fall on its own, bringing the economy back to full employment with no change in the price level.",
      "The long-run aggregate supply curve will shift leftward, permanently lowering potential output.",
      "The SRAS curve will shift rightward as costs fall, allowing output to remain above potential GDP."
    ],
    correctAnswer: 0,
    hint: "Think about inflationary gaps and how wages react when demand is too high.",
    explanation: `<p>When the economy is producing beyond its potential GDP, unemployment is very low and resources are stretched thin. Over time, workers demand higher wages and firms face higher input costs. This causes SRAS to shift leftward, reducing output back to potential GDP but at a higher price level. This is the self-correction mechanism for an inflationary gap in the AD-AS model.</p>`
  },
  {
    question: `<p>The government decides to increase infrastructure spending to fight a recession. The marginal propensity to consume (MPC) is high, so the spending multiplier is large. Which of the following best explains the short-run effects of this policy on the economy?</p>`,
    choices: [
      "The short-run aggregate supply curve shifts to the right, lowering unemployment and the price level.",
   "The aggregate demand curve shifts to the right, raising both real GDP and the price level.",
      "The aggregate demand curve shifts to the left, lowering both real GDP and the price level.",
      "The long-run aggregate supply curve shifts to the right, permanently increasing output."
    ],
    correctAnswer: 1,
    hint: "Government spending is a direct component of aggregate demand.",
    explanation: `<p>Infrastructure spending increases government expenditures, which directly raises aggregate demand. Because the MPC is high, the multiplier effect means total spending increases by much more than the initial investment. This shifts AD to the right, increasing real GDP and reducing unemployment, though it also raises the price level in the short run.</p>`
  },
  {
    question: `<p>Assume the economy is at full employment when the government introduces a major tax cut. In the short run, what happens to unemployment and inflation?</p>`,
    choices: [
      "Unemployment increases and inflation decreases.",
      "Unemployment decreases and inflation increases.",
      "Both unemployment and inflation increase.",
      "Both unemployment and inflation decrease."
    ],
    correctAnswer: 1,
    hint: "Think about what happens when demand rises in an economy already at full employment.",
    explanation: `<p>At full employment, a tax cut boosts disposable income and spending, shifting AD to the right. Because the economy is already at capacity, firms respond by raising prices instead of producing much more. Thus, inflation increases, while unemployment falls below its natural rate in the short run. This reflects the tradeoff in the Phillips Curve between unemployment and inflation.</p>`
  },
  {
    question: `<p>Suppose the government wants to reduce inflation without changing taxes. Which fiscal policy action would achieve this goal?</p>`,
    choices: [
      "Decrease government spending, which shifts aggregate demand to the left.",
      "Increase government spending, which shifts aggregate demand to the right.",
      "Hold government spending constant, which keeps aggregate demand unchanged.",
      "Decrease wages directly, which shifts aggregate supply to the right."
    ],
    correctAnswer: 0,
    hint: "Fiscal policy affects aggregate demand through changes in spending or taxation.",
    explanation: `<p>When the government decreases its spending, the aggregate demand curve shifts to the left. With lower demand, the price level falls and inflation is reduced. This may also lower output and increase unemployment, but it is an effective way to reduce inflation using fiscal policy.</p>`
  },
  {
    question: `<p>An economy is in equilibrium when the aggregate demand curve intersects the short-run aggregate supply curve below potential output. What term describes this situation, and what happens if no policy action is taken in the long run?</p>`,
    choices: [
      "An inflationary gap occurs, and SRAS shifts leftward until the economy returns to potential GDP.",
      "A recessionary gap occurs, and SRAS shifts rightward until the economy returns to potential GDP.",
      "An inflationary gap occurs, and AD shifts rightward until the economy returns to potential GDP.",
      "A recessionary gap occurs, and AD shifts leftward until the economy returns to potential GDP."
    ],
    correctAnswer: 1,
    hint: "Think about whether output is above or below potential GDP.",
    explanation: `<p>If equilibrium occurs below potential GDP, the economy faces a recessionary gap. High unemployment puts downward pressure on wages and input costs, which shifts SRAS rightward over time. This shift increases output back to potential GDP, eliminating the gap in the long run. Thus, the correct answer is a recessionary gap corrected by a rightward shift in SRAS.</p>`
  },
  {
    question: `<p>The economy is experiencing stagflation caused by an oil price shock that raises production costs. Which of the following is the best fiscal policy response to restore full employment without worsening inflation?</p>`,
    choices: [
      "Increase government spending, which shifts aggregate demand to the right.",
      "Decrease government spending, which shifts aggregate demand to the left.",
      "Do nothing, because the economy will self-correct through falling wages in the long run.",
      "Cut taxes sharply, which raises aggregate demand and increases inflation further."
    ],
    correctAnswer: 2,
    hint: "Consider how demand policies affect inflation when supply is the cause of the problem.",
    explanation: `<p>Stagflation occurs when SRAS shifts left, leading to higher prices and lower output. Demand-side fiscal policies such as tax cuts or higher spending would worsen inflation. The best response may be to wait for wages and input prices to fall, which will eventually shift SRAS back to the right. That is why the correct answer is to allow the economy to self-correct in the long run.</p>`
  },
  {
    question: `<p>If the government increases both spending and taxes by the same amount, what is the effect on aggregate demand?</p>`,
    choices: [
      "Aggregate demand increases because government spending directly raises demand more than taxes reduce it.",
      "Aggregate demand decreases because taxes reduce private consumption more than government spending increases it.",
      "Aggregate demand remains unchanged because the spending and taxes cancel each other exactly.",
      "Aggregate demand decreases only in the long run, not in the short run."
    ],
    correctAnswer: 0,
    hint: "Remember the balanced-budget multiplier effect.",
    explanation: `<p>When the government raises spending and taxes by the same amount, aggregate demand increases because the spending multiplier is larger than the tax multiplier. This is called the balanced-budget multiplier, which equals 1. Therefore, aggregate demand increases by exactly the amount of the spending change, even though taxes rise at the same time.</p>`
  },
  {
    question: `<p>A country is producing at its long-run potential output. The government decides to stimulate the economy with a tax cut. In the short run, how will this affect unemployment and inflation, and what will happen in the long run?</p>`,
    choices: [
      "Unemployment increases and inflation decreases in the short run, but the economy returns to full employment at a lower price level in the long run.",
      "Both unemployment and inflation decrease in the short run, and the economy remains permanently at a higher output level.",
  "Unemployment decreases and inflation increases in the short run, but the economy returns to full employment at a higher price level in the long run.",
      "Both unemployment and inflation increase in the short run, and the economy remains permanently at a lower output level."
    ],
    correctAnswer: 2,
    hint: "Think about how AD shifts at potential GDP and how wages adjust over time.",
    explanation: `<p>A tax cut raises disposable income and shifts AD rightward. In the short run, output rises slightly, unemployment falls below the natural rate, and inflation rises. In the long run, rising wages and input prices shift SRAS leftward, returning output to potential GDP but at a higher price level. This shows the difference between short-run and long-run effects of expansionary fiscal policy at full employment.</p>`
  },
  {
    question: `<p>Suppose the economy is in equilibrium where AD intersects SRAS at potential GDP. Suddenly, consumer confidence falls sharply, and households cut back on spending. What happens in the short run and in the long run if no fiscal policy is used?</p>`,
    choices: [
      "In the short run, output and prices rise; in the long run, rising wages shift SRAS leftward back to potential GDP.",
      "In the short run, output falls but prices rise; in the long run, SRAS shifts leftward, keeping unemployment high.",
      "In the short run, unemployment falls; in the long run, AD shifts rightward automatically.",
  "In the short run, output and prices fall; in the long run, falling wages shift SRAS rightward back to potential GDP."
    ],
    correctAnswer: 3,
    hint: "Consider how lower consumption shifts AD and how wages adjust later.",
    explanation: `<p>A drop in consumer spending shifts AD leftward, lowering both output and the price level in the short run. Unemployment rises above the natural rate. Over time, wages and input prices fall, reducing costs and shifting SRAS to the right. This restores full employment at potential GDP, though the long-run price level is lower.</p>`
  },
  {
    question: `<p>Which of the following best describes why the long-run aggregate supply curve is vertical?</p>`,
    choices: [
      "Because wages and input prices are fully flexible in the long run.",
      "Because demand shocks have permanent effects on output.",
      "Because unemployment can always remain above the natural rate.",
      "Because government policies prevent output from returning to potential GDP."
    ],
    correctAnswer: 0,
    hint: "Think about how prices and wages behave in the long run.",
    explanation: `<p>In the long run, wages and input prices are flexible, meaning that any change in the price level is offset by changes in costs. This keeps real output fixed at potential GDP regardless of the price level. That is why the long-run aggregate supply curve is vertical.</p>`
  },
  {
    question: `<p>During a period of demand-pull inflation, the government decides to use contractionary fiscal policy. Which of the following actions would best achieve this?</p>`,
    choices: [
      "Increasing government spending to support businesses",
      "Cutting taxes to increase disposable income",
      "Raising taxes to reduce consumer spending",
      "Increasing transfer payments to households"
    ],
    correctAnswer: 2,
    hint: "Contractionary policy reduces aggregate demand.",
    explanation: `<p>When inflation is caused by too much demand, contractionary fiscal policy reduces spending. Raising taxes decreases disposable income, which lowers consumption and shifts AD leftward. This reduces inflationary pressure, though it may also slow economic growth.</p>`
  },
  {
    question: `<p>The economy is in equilibrium where AD intersects SRAS below potential GDP. The government increases spending by $50 billion, and the marginal propensity to consume is 0.8. What is the total impact on GDP?</p>`,
    choices: [
      "$50 billion",
      "$100 billion",
      "$250 billion",
      "$400 billion"
    ],
    correctAnswer: 2,
    hint: "Use the spending multiplier formula.",
    explanation: `<p>The spending multiplier is \\(1/(1 - \\text{MPC}) = 1/(1 - 0.8) = 5\\). A $50 billion increase in spending times the multiplier of 5 equals a total impact of $250 billion. This is how fiscal policy amplifies its effects through the multiplier process.</p>`
  },
  {
    question: `<p>Suppose the government runs a budget deficit to increase spending during a recession. Which of the following is a potential long-run consequence of this fiscal policy?</p>`,
    choices: [
      "Crowding out of private investment due to higher interest rates",
      "A permanent increase in potential GDP",
      "A decrease in the marginal propensity to consume",
      "A permanent reduction in unemployment below the natural rate"
    ],
    correctAnswer: 0,
    hint: "Think about how government borrowing affects financial markets.",
    explanation: `<p>When the government borrows to finance a deficit, it competes with private borrowers for loanable funds. This can raise interest rates, reducing private investment — a phenomenon known as crowding out. While the fiscal stimulus may boost short-run GDP, crowding out can reduce long-run growth.</p>`
  },
  {
    question: `<p>Which of the following explains why expansionary fiscal policy is sometimes less effective than expected?</p>`,
    choices: [
      "Because people save part of the extra income, reducing the multiplier effect.",
      "Because wages never adjust downward in the long run.",
      "Because the aggregate demand curve is always vertical.",
      "Because government spending has no effect on consumption or investment."
    ],
    correctAnswer: 0,
    hint: "Think about leakage from the spending multiplier process.",
    explanation: `<p>Expansionary fiscal policy depends on the multiplier effect. If people save a portion of their additional income, the increase in spending is smaller than expected. This reduces the total impact on aggregate demand and GDP, making the policy less effective than predicted.</p>`
  },
  {
    question: `<p>Suppose the government wants to use fiscal policy to close an inflationary gap. Which of the following policies would work best?</p>`,
    choices: [
      "Increase government spending to raise demand.",
      "Decrease taxes to boost household income.",
      "Decrease transfer payments to reduce consumption.",
      "Increase subsidies to producers."
    ],
    correctAnswer: 2,
    hint: "Inflationary gaps require policies that reduce aggregate demand.",
    explanation: `<p>During an inflationary gap, aggregate demand is too high. Decreasing transfer payments reduces household disposable income and spending, which lowers consumption. This shifts aggregate demand leftward, reducing inflationary pressure and closing the gap.</p>`
  },
  {
    question: `<p>Which of the following would shift the long-run aggregate supply curve to the right?</p>`,
    choices: [
      "A permanent increase in productivity due to new technology",
      "A temporary increase in government spending",
      "A decrease in household savings",
      "A rise in the overall price level"
    ],
    correctAnswer: 0,
      hint: "Think about changes that affect potential output, not just short-run demand.",
    explanation: `<p>Long-run aggregate supply depends on resources, technology, and productivity. A permanent improvement in technology increases the economy’s potential output, shifting LRAS to the right. In contrast, changes in spending, savings, or prices only affect aggregate demand or short-run supply.</p>`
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