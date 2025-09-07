const questions = [
{
    question: `<p>Which of the following is recorded in a country's balance of payments (BOP) accounts?</p>`,
    choices: [
      "The monthly payments by the country’s residents on domestic loans",
      "Financial capital flows between the country and the rest of the world",
      "The value added by each industry in the country at each stage of production",
      "Changes in the required reserve ratio determined by the country’s central bank"
    ],
    correctAnswer: 1,
    hint: "Think about transactions with foreigners, not purely domestic activity or policy settings.",
    explanation: `<p>The balance of payments records a nation’s transactions with the rest of the world. That includes trade in goods and services (current account) and <em>financial capital flows</em> like asset purchases and loans (financial account). Domestic loan payments, industry value added, or the central bank’s reserve requirement are not BOP entries because they are not cross-border transactions.</p>`
  },
  {
    question: `<p>Which of the following transactions is recorded as a <em>credit</em> entry in the country’s current account?</p>`,
    choices: [
      "Imports of capital goods",
      "Exports of consumer goods",
      "Purchases of foreign government bonds",
      "Income transfers from the country’s residents to recipients abroad"
    ],
    correctAnswer: 1,
    hint: "A current-account credit is money flowing <em>in</em> from the sale of goods/services to foreigners.",
    explanation: `<p>Exports of goods or services bring foreign money into the country, so they are <strong>credits</strong> in the current account. Imports are debits (money flows out). Buying foreign bonds belongs in the financial account, not the current account. Transfers paid to foreigners are current-account debits because the money leaves the country.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/VWz594nv/Screen-Shot-2025-08-18-at-6-39-52-PM.png" width="400"><br>The table shows Country X's balance of payments for 2018. Which of the following is true about Country X’s current account and financial capital flows?</p>`,
    choices: [
      "Country X has a current account deficit of −$65 million and has net financial capital inflows.",
      "Country X has a current account surplus of $65 million and has net financial capital outflows.",
      "Country X has a current account deficit of −$60 million and has net financial capital inflows.",
      "Country X has a current account surplus of $60 million and has net financial capital outflows."
    ],
    correctAnswer: 2,
    hint: "Add exports, net income, and transfers, then subtract imports. The BOP must balance.",
    explanation: `<p>Current account balance = \\($235 − 300 + 20 − 15 = −60\\) million, a deficit of $60 million. Because the overall balance of payments must sum to zero, a current account deficit is matched by <em>net financial capital inflows</em> (foreigners finance the deficit by buying domestic assets). Thus the −$60 million deficit with capital inflows is correct.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/1YnyK2YC/Screen-Shot-2025-08-18-at-6-40-11-PM.png" width="400"><br>The table shows the exchange rate for the British pound (\\u00A3) against the dollar ($) and the euro (\\u20AC) in 2015 and 2018. Which of the following is true?</p>`,
    choices: [
      "The dollar has depreciated against the British pound.",
      "The British pound has depreciated against the dollar.",
      "The British pound has appreciated against the dollar.",
      "The euro has appreciated against the British pound."
    ],
    correctAnswer: 1,
    hint: "If it takes <em>fewer</em> dollars per pound over time, the pound is weaker versus the dollar.",
    explanation: `<p>From 1.52 to 1.36 dollars per pound means fewer dollars are needed for £1, which indicates the <em>dollar appreciated</em> and the <em>pound depreciated</em> versus the dollar. (Separately, \\u20AC/£ rose from 0.72 to 0.87, so the pound <em>appreciated</em> versus the euro.)</p>`
  },
  {
    question: `<p>The exchange rate for one Qatari riyal was 0.5 Turkish lira in 2012, and it increased to 1.25 Turkish lira in 2018. Which statement about the value of the Turkish lira in 2018 is true?</p>`,
    choices: [
      "1 Turkish lira = 2 Qatari riyal, and the Turkish lira appreciated.",
      "1 Turkish lira = 1.75 Qatari riyal, and the Turkish lira appreciated.",
      "1 Turkish lira = 1.25 Qatari riyal, and the Turkish lira depreciated.",
      "1 Turkish lira = 0.8 Qatari riyal, and the Turkish lira depreciated."
    ],
    correctAnswer: 3,
    hint: "Invert the 2018 quote (1 QAR = 1.25 TRY) to express 1 TRY in QAR, then compare to 2012.",
    explanation: `<p>If 1 QAR = 1.25 TRY in 2018, then 1 TRY = 0.8 QAR (the reciprocal). In 2012, 1 QAR = 0.5 TRY so 1 TRY = 2 QAR. Because 1 TRY now buys fewer riyals (0.8 vs. 2), the Turkish lira has <em>depreciated</em>. Thus, “1 TRY = 0.8 QAR and the lira depreciated” is correct.</p>`
  },
 {
    question: `<p>If the current exchange rate for one Swiss franc is 0.84 euro while the equilibrium exchange rate for one Swiss franc is 0.88 euro, what will occur in the flexible exchange market for the Swiss franc?</p>`,
    choices: [
      "There will be a shortage of euros.",
      "There will be a surplus of Swiss francs.",
      "The euro will appreciate.",
      "The Swiss franc will appreciate."
    ],
    correctAnswer: 3,
    hint: "Price is quoted in euros per franc. If the market price is set below equilibrium, the underpriced currency tends to rise.",
    explanation: `<p>The price (\\u20AC per CHF) is below equilibrium (0.84 &lt; 0.88). At a price below equilibrium, quantity demanded of francs exceeds quantity supplied—there’s excess demand for CHF. Competitive pressures bid the franc’s price up toward equilibrium, i.e., the Swiss franc <em>appreciates</em>. A surplus of francs or an appreciation of the euro would require the price to be above equilibrium instead.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/4ZT3jRNg/Screen-Shot-2025-08-18-at-6-40-37-PM.png" width="400"><br>The graph shows the foreign exchange market for British pounds (GBP). If the exchange rate is $1.70, which of the following is true?</p>`,
    choices: [
      "The British pound is in equilibrium.",
      "A surplus of British pounds will cause the exchange rate to depreciate.",
      "A shortage of British pounds will cause the exchange rate to depreciate.",
      "A surplus of British pounds will cause the exchange rate to appreciate."
    ],
    correctAnswer: 1,
    hint: "If the price is set above equilibrium, quantity supplied exceeds quantity demanded.",
    explanation: `<p>At $1.70, which is above the $1.50 equilibrium, more pounds are offered than demanded—there’s a <em>surplus</em> of GBP. Surpluses put downward pressure on price, so the dollar price of GBP falls (the pound <em>depreciates</em> toward $1.50). Therefore, a surplus leading to depreciation is correct.</p>`
  },
  {
    question: `<p>Assume a country imposes a tariff on its imports of foreign goods. What is the most likely effect on that country’s currency in foreign exchange markets?</p>`,
    choices: [
      "The supply of the currency will increase and the currency will depreciate.",
      "The demand for the currency will decrease and the currency will appreciate.",
      "The supply of the currency will decrease and the currency will appreciate.",
      "The demand for the currency will increase and the currency will depreciate."
    ],
    correctAnswer: 2,
    hint: "Tariffs reduce imports; fewer imports mean fewer domestic-currency sales for foreign exchange.",
    explanation: `<p>With fewer imports, residents need to exchange <em>less</em> domestic currency for foreign currency, so the <em>supply</em> of domestic currency in the forex market <em>decreases</em>. At the same time, foreign demand for the domestic currency doesn’t rise. A leftward shift in supply (with demand unchanged) raises the price of the domestic currency—it <em>appreciates</em>.</p>`
  },
  {
    question: `<p>Country X is experiencing high inflation. Which policy will control inflation, and what is the expected effect on Country X’s currency?</p>`,
    choices: [
      "A contractionary monetary policy will increase interest rates and cause the currency to depreciate.",
      "A contractionary monetary policy will increase interest rates and cause the currency to appreciate.",
      "An expansionary monetary policy will decrease interest rates and cause the currency to appreciate.",
      "An expansionary monetary policy will decrease interest rates and cause the currency to depreciate."
    ],
    correctAnswer: 1,
    hint: "Higher domestic interest rates attract foreign buyers of financial assets.",
    explanation: `<p>To fight inflation, the central bank tightens policy, reducing money growth and <em>raising</em> interest rates. Higher returns attract foreign capital, increasing demand for the domestic currency and leading it to <em>appreciate</em>. Expansionary policy would worsen inflation and typically weaken the currency.</p>`
  },
  {
    question: `<p>A nation uses expansionary fiscal policy to restore full employment, raising its domestic price level. What is the most likely effect on the nation’s currency in the foreign exchange market?</p>`,
    choices: [
      "The supply and demand for the currency will both increase.",
      "The supply and demand for the currency will both decrease.",
      "The supply of the currency will increase and the demand for the currency will decrease.",
      "The supply of the currency will decrease and the demand for the currency will increase."
    ],
    correctAnswer: 2,
    hint: "Higher domestic prices make imports more attractive to residents and exports less attractive to foreigners.",
    explanation: `<p>With a higher domestic price level, residents buy more foreign goods, so they supply <em>more</em> of their currency to obtain foreign currency (supply shifts right). Foreigners buy fewer of the nation’s now-pricier goods, so their <em>demand</em> for the nation’s currency <em>falls</em> (demand shifts left). Hence, supply increases while demand decreases.</p>`
  },
{
    question: `<p>Assume Country X’s economy is experiencing high rates of inflation. Which of the following policies will control the problem of inflation, and what is the consequent effect on the value of Country X’s currency in foreign exchange markets?</p>`,
    choices: [
      "A contractionary monetary policy will increase interest rates, which will cause the currency to depreciate.",
      "A contractionary monetary policy will increase interest rates, which will cause the currency to appreciate.",
      "An expansionary monetary policy will decrease interest rates, which will cause the currency to appreciate.",
      "An expansionary monetary policy will decrease interest rates, which will cause the currency to depreciate."
    ],
    correctAnswer: 1,
    hint: "Tight money raises domestic interest rates and tends to pull in foreign capital.",
    explanation: `<p>To fight inflation, the central bank pursues <em>contractionary</em> monetary policy (sell bonds, raise policy rates, etc.). Higher domestic interest rates attract foreign investors seeking higher returns, increasing demand for the domestic currency and causing it to <strong>appreciate</strong>. Thus contractionary policy + appreciation is correct.</p>`
  },
  {
    question: `<p>Assume that a nation’s government uses an expansionary fiscal policy to restore full employment. What effect will the resulting increase in the domestic price level have on the supply and demand of the nation’s currency in the foreign exchange market?</p>`,
    choices: [
      "The supply and demand will both increase.",
      "The supply and demand will both decrease.",
      "The supply will increase and the demand will decrease.",
      "The supply will decrease and the demand will increase."
    ],
    correctAnswer: 2,
    hint: "Higher home prices make imports more attractive to residents and exports less attractive to foreigners.",
    explanation: `<p>With a higher domestic price level, residents buy more imports and therefore offer <em>more</em> of their currency to get foreign currency (supply shifts right). Foreigners buy fewer now-pricier domestic goods, so their <em>demand</em> for the domestic currency falls (demand shifts left). Hence: supply ↑, demand ↓.</p>`
  },
  {
    question: `<p>Which of the following will happen to aggregate demand in the United States if the United States dollar appreciates in foreign exchange markets?</p>`,
    choices: [
      "Aggregate demand will decrease because net exports will decrease.",
      "Aggregate demand will decrease because imports will decrease.",
      "Aggregate demand will increase because exports will increase.",
      "Aggregate demand will increase because imports will decrease."
    ],
    correctAnswer: 0,
    hint: "A stronger dollar makes U.S. goods relatively expensive to foreigners and foreign goods cheaper to Americans.",
    explanation: `<p>Dollar appreciation reduces exports and increases imports. Net exports (\\(X - M\\)) fall, which lowers aggregate demand. Therefore AD decreases <em>because</em> net exports decrease.</p>`
  },
  {
    question: `<p>Which of the following changes in the United States will most likely increase aggregate demand in Japan?</p>`,
    choices: [
      "A decrease in the United States real gross domestic product",
      "A quota imposed by the United States on goods imported from Japan",
      "An appreciation of the United States dollar relative to the yen",
      "An increase in the demand for Japanese financial assets by American investors"
    ],
    correctAnswer: 2,
    hint: "Think about what makes Americans able to buy <em>more</em> Japanese goods.",
    explanation: `<p>If the U.S. dollar appreciates relative to the yen, Americans can buy more Japanese goods and services. Japan’s exports rise, so its net exports and aggregate demand increase. A U.S. quota would restrict Japanese sales; a fall in U.S. real GDP would reduce U.S. spending on Japan; buying Japanese financial assets affects capital flows more than current demand for goods.</p>`
  },
  {
    question: `<p>Suppose that Angola’s economy is booming, resulting in higher domestic income. How will this increase in income most likely affect the foreign exchange value of the Angolan currency, the kwanza, and Angola’s net exports?</p>`,
    choices: [
      "The kwanza will appreciate and net exports will increase.",
      "The kwanza will depreciate and net exports will increase.",
      "The kwanza will depreciate and net exports will decrease.",
      "The kwanza will depreciate and net exports will not change."
    ],
    correctAnswer: 2,
    hint: "Higher income typically raises imports.",
    explanation: `<p>When national income rises, residents demand more goods overall, including <em>imports</em>. To buy more foreign goods, they supply more kwanza in the forex market, which puts downward pressure on its value (the kwanza <strong>depreciates</strong>). Higher imports reduce net exports, so NX decreases.</p>`
  },
 {
    question: `<p>How will an increase in private savings in the United States most likely affect financial capital flows and the value of the dollar in foreign exchange markets?</p>`,
    choices: [
      "The United States will experience financial capital inflows, and the dollar will appreciate.",
      "The United States will experience financial capital inflows, and the dollar will depreciate.",
      "The United States will experience financial capital outflows, and the dollar will appreciate.",
      "The United States will experience financial capital outflows, and the dollar will depreciate."
    ],
    correctAnswer: 3,
    hint: "More private saving shifts the supply of loanable funds right and lowers the real interest rate.",
    explanation: `<p>Higher private saving increases the supply of loanable funds, pushing the <em>real</em> interest rate in the United States down. Lower returns make U.S. financial assets relatively less attractive to both domestic and foreign investors. U.S. savers seek higher yields abroad—this is a rise in <strong>financial capital outflows</strong>. To buy foreign assets, investors exchange dollars for foreign currency, increasing the market supply of dollars and causing the dollar to <strong>depreciate</strong>. Thus, capital outflows rise and the dollar depreciates.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/jPjcVgj7/Screen-Shot-2025-08-18-at-6-41-06-PM.png" width="400"><br>The loanable funds markets in Japan and Australia are in equilibrium, as shown in the graphs above. Which of the following is most likely to happen?</p>`,
    choices: [
      "There will be financial capital outflows from Australia to Japan, and the Japanese yen will depreciate.",
      "There will be financial capital outflows from Australia to Japan, and the Japanese yen will appreciate.",
      "There will be financial capital outflows from Japan to Australia, and the Australian dollar will depreciate.",
      "There will be financial capital outflows from Japan to Australia, and the Australian dollar will appreciate."
    ],
    correctAnswer: 3,
    hint: "Compare the equilibrium <em>real</em> interest rates shown for Japan and Australia; funds seek the higher real return.",
    explanation: `<p>The graphs show a lower equilibrium real interest rate in Japan (about 2%) than in Australia (about 6%). International investors chase higher real returns, so funds flow <strong>from Japan to Australia</strong>. To buy Australian assets, investors demand Australian dollars, putting upward pressure on its value; therefore the Australian dollar <strong>appreciates</strong>. That corresponds to capital outflows from Japan to Australia with an appreciating AUD.</p>`
  },
{
    question: `<p>If the real interest rate in the United States increases relative to the real interest rate in other countries, what will happen to international capital flows and the international value of the United States dollar?</p>`,
    choices: [
      "Capital inflows will increase and the dollar will appreciate.",
      "Capital inflows will decrease and the dollar will depreciate.",
      "Capital outflows will increase and the dollar will appreciate.",
      "Capital outflows will increase and the dollar will depreciate."
    ],
    correctAnswer: 0,
    hint: "Higher relative returns attract foreign savings.",
    explanation: `<p>If real interest rates rise in the U.S. relative to other countries, foreign investors want to buy U.S. financial assets. That means more capital <strong>flows in</strong>. To buy these assets, foreigners demand more dollars, so the dollar <strong>appreciates</strong>.</p>`
  },
  {
    question: `<p>If the government of Country Z reduces its budget deficit, what will most likely happen to real interest rates and the international value of Country Z’s currency?</p>`,
    choices: [
      "Real interest rates will rise and the currency will appreciate.",
      "Real interest rates will fall and the currency will appreciate.",
      "Real interest rates will rise and the currency will depreciate.",
      "Real interest rates will fall and the currency will depreciate."
    ],
    correctAnswer: 1,
    hint: "Think about the effect of less government borrowing on loanable funds.",
    explanation: `<p>A smaller budget deficit reduces the government's demand for loanable funds. That shifts the demand curve for loanable funds left, lowering the equilibrium real interest rate. Lower interest rates reduce capital inflows, but the improved fiscal situation often strengthens investor confidence, so the currency tends to <strong>appreciate</strong>.</p>`
  },
  {
    question: `<p>If the United States imposes trade restrictions on imported steel, what will most likely happen to the international value of the United States dollar and the United States balance of trade?</p>`,
    choices: [
      "The dollar will appreciate and the trade balance will move toward deficit.",
      "The dollar will appreciate and the trade balance will move toward surplus.",
      "The dollar will depreciate and the trade balance will move toward deficit.",
      "The dollar will depreciate and the trade balance will move toward surplus."
    ],
    correctAnswer: 1,
    hint: "Think carefully about the initial reduction in imports and the knock-on effect on demand for U.S. goods.",
    explanation: `<p>Trade restrictions reduce imports, which improves the trade balance (toward surplus). Fewer imports mean less supply of dollars in the forex market, which makes the dollar <strong>appreciate</strong>. So: dollar appreciates, trade balance moves toward surplus.</p>`
  },
  {
    question: `<p>An increase in the United States government’s budget deficit will most likely cause which of the following in the loanable funds market and in the foreign exchange market?</p>`,
    choices: [
      "An increase in demand for loanable funds and an appreciation of the dollar",
      "An increase in demand for loanable funds and a depreciation of the dollar",
      "A decrease in demand for loanable funds and an appreciation of the dollar",
      "A decrease in demand for loanable funds and a depreciation of the dollar"
    ],
    correctAnswer: 0,
    hint: "Larger deficits require more borrowing.",
    explanation: `<p>A larger deficit means the government borrows more, shifting demand for loanable funds to the right, raising real interest rates. Higher rates attract foreign capital, boosting demand for dollars, so the dollar <strong>appreciates</strong>.</p>`
  },
  {
    question: `<p>Suppose the United States dollar depreciates in the international foreign exchange market. Which of the following will occur in the short run?</p>`,
    choices: [
      "United States imports will increase and exports will decrease.",
      "United States imports will decrease and exports will increase.",
      "Both United States imports and exports will increase.",
      "Both United States imports and exports will decrease."
    ],
    correctAnswer: 1,
    hint: "A weaker dollar changes relative prices.",
    explanation: `<p>A weaker dollar makes foreign goods more expensive to Americans, so <strong>imports decrease</strong>. U.S. goods become cheaper for foreigners, so <strong>exports increase</strong>. The net effect is an increase in net exports.</p>`
  },
  {
    question: `<p>A statistics agency is compiling the nation's balance of payments (BOP) for the year. During the year, residents sold software services to foreign firms, a domestic pension fund purchased newly issued foreign government bonds, tourists from abroad spent heavily in local hotels, and the central bank did not intervene in currency markets. If the agency wants to decide which transaction is recorded as a <em>credit</em> in the <strong>current account</strong>, which one should it select and why?</p>`,
    choices: [
      "The domestic pension fund’s purchase of newly issued foreign government bonds",
      "Foreign tourists’ spending on hotel rooms located inside the country",
      "The central bank’s nonintervention in the foreign exchange market",
      "The domestic purchase of foreign stocks by local households"
    ],
    correctAnswer: 1,
    hint: "Credits are inflows; the current account tracks trade in goods/services, primary income, and transfers.",
    explanation: `<p>Foreign tourists buying hotel nights inside the country are purchasing a domestic service; the payment flows <em>in</em> from abroad. That is a <strong>current-account credit</strong>. Security purchases (bonds or stocks) are <em>financial-account</em> transactions, and central bank nonintervention is not a transaction at all. Therefore, foreign tourists’ hotel spending is the correct current-account credit.</p>`
  },
  {
    question: `<p>Country X posts the following for the year: a goods-and-services trade deficit, a positive net income from abroad (citizens earn more dividends and interest from foreign assets than they pay out), negative net unilateral transfers (more remittances sent out than received), and a large positive private capital inflow as foreign investors buy domestic bonds. The central bank does not change official reserves. Which statement best describes the required relationship between the current account and the financial account in this case?</p>`,
    choices: [
      "A current-account deficit must be matched by a financial-account surplus of the same size.",
      "A current-account surplus must be matched by a financial-account surplus of the same size.",
      "A current-account deficit must be matched by a financial-account deficit of the same size.",
      "The current and financial accounts can both be in surplus without any offset if reserves are fixed."
    ],
    correctAnswer: 0,
    hint: "Use the accounting identity that the overall BOP sums to zero when official reserves do not change.",
    explanation: `<p>With no change in official reserves, the balance of payments identity implies that the <strong>current account (CA)</strong> plus the <strong>financial account (FA)</strong> must sum to zero: \\( \\text{CA} + \\text{FA} = 0 \\). A current-account deficit (negative CA) must be offset by a financial-account surplus (positive FA) of equal magnitude. Therefore, the correct statement is that a CA deficit is matched by an FA surplus of the same size.</p>`
  },
  {
    question: `<p>Over six months, the dollar price of the euro rises from $1.10 per euro to $1.25 per euro. At the same time, domestic inflation remains low while the Eurozone experiences higher inflation driven by rising wages. Considering relative price movements and the foreign exchange change, which outcome is most consistent with standard open-economy logic for the United States in the short run?</p>`,
    choices: [
      "The euro appreciates; U.S. net exports fall because imports from Europe become cheaper.",
      "The euro depreciates; U.S. net exports fall because exports become more expensive to Europeans.",
      "The euro appreciates; U.S. net exports rise because U.S. goods become relatively cheaper to Europeans.",
      "The euro appreciates; U.S. net exports fall because the U.S. dollar becomes stronger."
    ],
    correctAnswer: 2,
    hint: "If $/€ rises, the euro buys more dollars; think about relative prices faced by European buyers.",
    explanation: `<p>When the quote moves from $1.10/€ to $1.25/€, the <strong>euro appreciates</strong> and the dollar <strong>depreciates</strong>. A weaker dollar makes U.S. exports <em>cheaper</em> to Europeans and European imports <em>more expensive</em> to Americans. Combined with higher Eurozone inflation (making European goods relatively pricier), U.S. net exports tend to <strong>rise</strong> in the short run. Thus, euro appreciation is associated with an increase in U.S. net exports.</p>`
  },
  {
    question: `<p>The central bank of Country A raises its policy rate sharply relative to the rest of the world to fight persistent inflation. Capital is highly mobile internationally. In the weeks following the hike, which chain of events is most likely in Country A, holding other policies constant?</p>`,
    choices: [
      "Capital inflows rise, the currency appreciates, and net exports decrease",
      "Capital inflows fall, the currency depreciates, and net exports increase",
      "Capital outflows rise, the currency appreciates, and net exports increase",
      "Capital inflows rise, the currency depreciates, and net exports decrease"
    ],
    correctAnswer: 0,
    hint: "Think ‘higher relative real return’ → direction of capital flows → currency value → net exports.",
    explanation: `<p>Higher interest rates in Country A attract foreign investors seeking better returns, producing <strong>capital inflows</strong>. To buy A’s assets, investors demand A’s currency, which <strong>appreciates</strong>. A stronger currency makes exports dearer to foreigners and imports cheaper to residents, so <strong>net exports decrease</strong>.</p>`
  },
  {
    question: `<p>Lawmakers in Country B enact a large expansionary fiscal package (higher spending with no immediate tax increase) while the central bank keeps money growth unchanged. Private saving does not rise enough to offset the new borrowing. In the short run with high capital mobility, what is the most likely combined effect on domestic interest rates, the currency, and net exports?</p>`,
    choices: [
      "Interest rates fall, the currency depreciates, and net exports rise",
      "Interest rates rise, the currency appreciates, and net exports fall",
      "Interest rates rise, the currency depreciates, and net exports rise",
      "Interest rates fall, the currency appreciates, and net exports fall"
    ],
    correctAnswer: 1,
    hint: "Crowding out in loanable funds tends to raise rates; then follow the FX logic.",
    explanation: `<p>With fiscal expansion financed by borrowing, government demand for loanable funds increases, pushing <strong>interest rates up</strong>. Higher rates attract foreign capital, which increases demand for the currency and causes it to <strong>appreciate</strong>. Appreciation makes exports less competitive and imports cheaper, so <strong>net exports fall</strong>.</p>`
  },
  {
    question: `<p>Country C imposes a tariff on a broad set of imports. In the near term in the foreign exchange market (assuming no monetary policy change), which shift best captures the immediate effect on the currency and why?</p>`,
    choices: [
      "Supply of domestic currency increases; the currency depreciates because residents buy more foreign goods",
      "Demand for domestic currency increases; the currency appreciates because foreigners buy more exports",
      "Supply of domestic currency decreases; the currency appreciates because residents need fewer foreign currencies for imports",
      "Demand for domestic currency decreases; the currency depreciates because foreigners are shut out of domestic bond markets"
    ],
    correctAnswer: 2,
    hint: "Tariffs usually reduce import purchases by residents.",
    explanation: `<p>With a tariff, residents buy fewer imports and thus need to exchange <em>less</em> domestic currency for foreign currency. In the FX market that looks like a <strong>leftward shift of the supply of domestic currency</strong>. With demand unchanged initially, the domestic currency tends to <strong>appreciate</strong>. Longer-run effects on net exports can be offset by that appreciation, but the immediate FX supply effect points to appreciation.</p>`
  },
  {
    question: `<p>Country D operates a fixed exchange rate against the dollar. Strong foreign demand for D’s goods puts upward pressure on its currency (it wants to appreciate). To maintain the peg <em>today</em>, what must D’s central bank do, and what is the immediate implication for D’s domestic money supply if the operation is not sterilized?</p>`,
    choices: [
      "Sell domestic currency and buy dollars; domestic money supply increases",
      "Buy domestic currency and sell dollars; domestic money supply increases",
      "Sell domestic currency and buy dollars; domestic money supply decreases",
      "Buy domestic currency and sell dollars; domestic money supply decreases"
    ],
    correctAnswer: 0,
    hint: "To prevent appreciation, the bank must add to the market supply of its own currency.",
    explanation: `<p>Upward pressure means the market wants more of D’s currency. To stop appreciation under a fixed rate, the central bank must <strong>sell domestic currency</strong> and <strong>buy foreign reserves (dollars)</strong>, increasing the private sector’s holdings of domestic currency. If the bank does not sterilize (i.e., does not offset with open-market sales), this action <strong>increases</strong> the domestic money supply.</p>`
  },
  {
    question: `<p>Japan’s real interest rate rises relative to Australia’s due to a credible disinflation policy that does not change long-run growth expectations. International investors quickly rebalance their portfolios. In the short run, what happens to the yen, Australia’s net exports, and the direction of capital flows?</p>`,
    choices: [
      "Yen appreciates; Australia’s net exports rise; capital flows from Australia to Japan",
      "Yen depreciates; Australia’s net exports rise; capital flows from Japan to Australia",
      "Yen appreciates; Australia’s net exports fall; capital flows from Japan to Australia",
      "Yen appreciates; Australia’s net exports rise; capital flows from Japan to Australia"
    ],
    correctAnswer: 0,
    hint: "Higher relative real returns → where do funds go? Then follow FX and NX.",
    explanation: `<p>Higher Japanese real rates attract capital, so funds flow <strong>from Australia to Japan</strong>. To buy Japanese assets, investors demand yen; the <strong>yen appreciates</strong>. A stronger yen implies a relatively weaker Australian dollar, which makes Australian exports cheaper abroad; Australia’s <strong>net exports rise</strong> in the short run.</p>`
  },
  {
    question: `<p>Country E experiences a sustained inflation rate markedly above that of its trading partners while its central bank holds nominal interest rates unchanged. Over the year, what is the most likely direction of its nominal exchange rate under purchasing power considerations, and how will that direction affect net exports in the short run?</p>`,
    choices: [
      "Depreciation; net exports tend to rise because exports become cheaper and imports dearer",
      "Appreciation; net exports tend to rise because exports become cheaper and imports dearer",
      "Depreciation; net exports tend to fall because exports become dearer and imports cheaper",
      "Appreciation; net exports tend to fall because exports become dearer and imports cheaper"
    ],
    correctAnswer: 0,
    hint: "Relatively higher inflation usually erodes a currency’s external value over time.",
    explanation: `<p>When domestic prices rise faster than foreign prices, the currency typically <strong>depreciates</strong> to keep international purchasing power in line. A weaker currency makes exports cheaper to foreigners and imports more expensive to residents, so <strong>net exports tend to rise</strong> in the short run, other things equal.</p>`
  },
  {
    question: `<p>Households in Country F suddenly expect the domestic currency to depreciate next quarter. Capital is free to move internationally, and the central bank does not initially react. In the FX market today, which immediate combination of shifts and outcomes is most consistent with these expectations?</p>`,
    choices: [
      "Demand for domestic currency rises; currency appreciates; current account moves toward deficit",
      "Supply of domestic currency rises; currency depreciates; current account moves toward surplus",
      "Supply of domestic currency falls; currency appreciates; current account moves toward surplus",
      "Demand for domestic currency falls; currency depreciates; current account moves toward deficit"
    ],
    correctAnswer: 1,
    hint: "If people fear depreciation, they try to hold fewer home-currency assets now.",
    explanation: `<p>Expecting depreciation, investors try to swap domestic currency for foreign currencies today, which raises the <strong>supply</strong> of domestic currency in the FX market and pushes the currency <strong>down</strong> (depreciation). A weaker currency tends to make exports cheaper and imports costlier, so the <strong>current account moves toward surplus</strong> in the short run.</p>`
  },
  {
    question: `<p>The central bank of Country G conducts a large <em>open-market purchase</em> of government bonds, lowering domestic interest rates. With perfect capital mobility and flexible exchange rates, which path is most likely in the short run for the currency and net exports?</p>`,
    choices: [
      "Currency appreciates and net exports rise",
      "Currency depreciates and net exports rise",
      "Currency appreciates and net exports fall",
      "Currency depreciates and net exports fall"
    ],
    correctAnswer: 1,
    hint: "Lower rates make home assets less attractive to global investors.",
    explanation: `<p>An open-market purchase increases bank reserves and pushes interest rates lower. Lower relative returns reduce foreign demand for home-currency assets, so the currency tends to <strong>depreciate</strong>. Depreciation makes exports cheaper and imports pricier, so <strong>net exports rise</strong> in the short run.</p>`
  },
  {
    question: `<p>Country H intervenes to <em>buy</em> foreign currency and <em>sell</em> its own currency to prevent appreciation. Immediately afterward, it performs a domestic open-market <em>sale</em> of government bonds (sterilization). What is the purpose of the second step, and what happens to the money supply as a result?</p>`,
    choices: [
      "Neutralize the reserve increase; money supply remains roughly unchanged",
      "Amplify the reserve increase; money supply rises further",
      "Neutralize the reserve increase; money supply falls below its initial level",
      "Amplify the reserve increase; money supply remains unchanged"
    ],
    correctAnswer: 0,
    hint: "Sterilization is designed to offset FX intervention’s impact on domestic liquidity.",
    explanation: `<p>Buying foreign currency and selling domestic currency increases bank reserves and the <strong>money supply</strong>. A subsequent open-market <strong>sale</strong> withdraws reserves, <strong>offsetting</strong> (sterilizing) the liquidity effect. The goal is to keep the money supply roughly unchanged while still managing the exchange rate.</p>`
  },
  {
    question: `<p>Country J runs a current-account deficit even though private capital inflows are small. The exchange rate is flexible. To clear the foreign exchange market, the statistical discrepancy must be minimal. What must be happening with <em>official reserves</em> if the BOP identity holds exactly?</p>`,
    choices: [
      "Official reserves are increasing because the central bank is buying domestic currency",
      "Official reserves are decreasing because the central bank is selling foreign currency",
      "Official reserves are unchanged because the central bank is pegging the currency",
      "Official reserves are decreasing because the central bank is buying foreign currency"
    ],
    correctAnswer: 2,
    hint: "Under a pure float with no intervention, official reserve changes are typically zero.",
    explanation: `<p>With a flexible (floating) exchange rate and <em>no significant</em> capital inflows, the market exchange rate adjusts so that the BOP clears without central bank action. If the bank does not intervene, <strong>official reserves do not change</strong>. The current-account deficit is offset by other private financial flows and exchange-rate movement, not by reserve transactions.</p>`
  },
  {
    question: `<p>In Country K the dollar price of one peso falls from $0.050 to $0.040 over the quarter. At the same time, foreign income growth is unchanged and home inflation is steady. Which statement best describes what happened to the peso and the most likely short-run effect on Country K’s trade balance?</p>`,
    choices: [
      "The peso appreciated; the trade balance moves toward surplus as exports rise",
      "The peso depreciated; the trade balance moves toward surplus as exports rise",
      "The peso depreciated; the trade balance moves toward deficit as imports rise",
      "The peso appreciated; the trade balance moves toward deficit as exports fall"
    ],
    correctAnswer: 1,
    hint: "If each peso buys fewer dollars, the peso is weaker.",
    explanation: `<p>Falling from $0.050 to $0.040 per peso means a peso buys <em>fewer</em> dollars; the peso has <strong>depreciated</strong>. A weaker peso makes Country K’s exports cheaper to foreigners and imports more expensive to residents, so the trade balance tends to move toward <strong>surplus</strong> in the short run.</p>`
  },
  {
    question: `<p>Country L’s income rises rapidly during a domestic expansion while trading partners’ incomes are flat. Monetary and fiscal policies are unchanged. In the foreign exchange market, which immediate change and its effect on net exports are most consistent with this income shock?</p>`,
    choices: [
      "Supply of domestic currency increases; currency depreciates; net exports fall",
      "Supply of domestic currency increases; currency depreciates; net exports fall or rise depending on the interest rate",
      "Supply of domestic currency increases; currency depreciates; net exports tend to fall as imports grow",
      "Demand for domestic currency increases; currency appreciates; net exports tend to rise as exports grow"
    ],
    correctAnswer: 2,
    hint: "Higher home income pushes up <em>imports</em> even if foreign income is flat.",
    explanation: `<p>When domestic income rises, residents buy more of everything, including <strong>imports</strong>. To purchase foreign goods, they supply more domestic currency in the FX market, which tends to make the currency <strong>depreciate</strong>. Although depreciation helps exports, the dominant near-term effect of higher imports typically pushes <strong>net exports down</strong>.</p>`
  },
  {
    question: `<p>Trading partners of Country M experience a boom that raises foreign incomes, while Country M’s policies and prices are stable. In the short run, how do the foreign exchange market and Country M’s net exports respond, holding interest rates equalized across countries?</p>`,
    choices: [
      "Foreign demand for M’s currency rises; M’s currency appreciates; M’s net exports rise",
      "Foreign demand for M’s currency rises; M’s currency appreciates; M’s net exports fall",
      "Supply of M’s currency rises; M’s currency depreciates; M’s net exports rise",
      "Demand for M’s currency falls; M’s currency depreciates; M’s net exports fall"
    ],
    correctAnswer: 0,
    hint: "Foreigners with higher incomes buy more imports from M.",
    explanation: `<p>Higher foreign income increases foreigners’ purchases of Country M’s goods. To pay, foreigners demand more of M’s currency, which tends to make it <strong>appreciate</strong>. Even with some appreciation, the initial effect of stronger foreign demand typically raises M’s <strong>net exports</strong> in the short run.</p>`
  },
  {
    question: `<p>Country N’s private saving rate jumps unexpectedly. Its government budget is balanced and investment demand is unchanged. With high capital mobility and a flexible exchange rate, what is the most likely short-run effect on the real interest rate, international capital flows, and the currency?</p>`,
    choices: [
      "Real interest rate falls; capital outflows increase; currency depreciates",
      "Real interest rate falls; capital inflows increase; currency appreciates",
 "Real interest rate rises; capital inflows increase; currency appreciates",
      "Real interest rate rises; capital outflows increase; currency depreciates"
    ],
    correctAnswer: 2,
    hint: "More saving shifts the supply of loanable funds right.",
    explanation: `<p>A higher saving rate increases the <strong>supply</strong> of loanable funds, pushing the <strong>real interest rate down</strong>. Lower relative returns encourage residents to invest more abroad (capital <strong>outflows</strong>), increasing the market supply of the home currency and contributing to a <strong>depreciation</strong>.</p>`
  },
  {
    question: `<p>Investors learn that Country P’s central bank will <em>persistently</em> grow the money supply faster than trading partners’ central banks over the next several years, while real growth prospects are unchanged. Under standard monetary models, what happens in the long run to Country P’s currency and why?</p>`,
    choices: [
      "It appreciates because higher money growth boosts nominal GDP",
      "It depreciates because sustained higher inflation erodes purchasing power",
      "It is unchanged because exchange rates only reflect real growth differences",
      "It first appreciates then returns permanently to its initial value"
    ],
    correctAnswer: 1,
    hint: "Link long-run money growth to inflation differentials and purchasing power.",
    explanation: `<p>Faster sustained money growth typically yields <strong>higher inflation</strong> in the long run. With higher relative inflation, Country P’s currency tends to <strong>depreciate</strong> to maintain parity in purchasing power against trading partners’ currencies. Real growth prospects being unchanged does not prevent nominal depreciation driven by the inflation differential.</p>`
  },
  {
    question: `<p>Country Q faces a large current-account deficit. Policymakers contemplate two options: (i) raise interest rates to attract capital inflows, or (ii) allow the currency to depreciate under a free float. Which immediate combination of effects on the currency and net exports is most consistent with option (ii)?</p>`,
    choices: [
      "Currency appreciates; net exports fall",
      "Currency depreciates; net exports rise",
      "Currency depreciates; net exports fall",
      "Currency appreciates; net exports rise"
    ],
    correctAnswer: 1,
    hint: "Under a float with no offsetting measures, market forces move the currency to clear external imbalances.",
    explanation: `<p>Allowing the currency to <strong>depreciate</strong> makes domestic goods cheaper to foreigners and foreign goods dearer to residents. This tends to raise <strong>net exports</strong> in the short run, helping to narrow the current-account deficit. By contrast, raising interest rates would likely appreciate the currency and reduce net exports.</p>`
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