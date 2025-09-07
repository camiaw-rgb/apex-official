const questions = [
{
    question: `<p><img src="https://i.ibb.co/Z1dmdCD3/Screen-Shot-2025-08-18-at-4-45-57-PM.png" width="400"><br>The graph shows two aggregate demand curves, AD1 and AD2, and an aggregate supply curve, AS. The shift in the aggregate demand curve from AD1 to AD2 could be caused by:</p>`,
    choices: [
      "A decrease in taxes",
      "A decrease in the money supply",
      "An increase in government spending",
      "An increase in consumption spending"
    ],
    correctAnswer: 1,
    hint: "Think about whether the shift is to the left or to the right and how money supply affects spending.",
    explanation: `<p>A shift from AD1 to AD2 is a leftward shift, meaning demand has decreased. A decrease in the money supply contracts credit, raises interest rates, and reduces investment and consumption. That leads to a lower aggregate demand. Tax cuts or higher government spending would shift demand to the right instead, so the correct answer is a decrease in the money supply.</p>`
  },
  {
    question: `<p>Assume that Atlantic National Bank has demand deposits of $100,000 and no excess reserves, with a reserve requirement of 10 percent. A customer withdraws $5,000 from the bank. To meet the reserve requirement, the bank must increase its reserves by how much?</p>`,
    choices: ["$500", "$1,000", "$2,000", "$4,500"],
    correctAnswer: 2,
    hint: "Think about how much the required reserves change when deposits fall.",
    explanation: `<p>With $100,000 in deposits, required reserves are $10,000. Since it has no excess reserves, all deposits have been lent out after deducting the required reserves. If a customer withdraws $5,000 from the bank, the bank will be left with $5,000 in reserves. The withdrawal will reduce the demand deposits from $100,000 to $95,000. The required reserves after the withdrawal would be $9,500. Therefore, the bank must increase its reserves by $4,500 to meet the reserve requirement.</p>`
  },
  {
    question: `<p>Banks create money when:</p>`,
    choices: [
      "They make loans",
      "The loans they make are repaid",
      "They keep all excess reserves",
      "Customers increase their cash withdrawals from their savings accounts"
    ],
    correctAnswer: 0,
    hint: "Think about how money supply grows through fractional reserve banking.",
    explanation: `<p>Banks create money not by printing it, but by making loans. When banks lend out excess reserves, the borrower spends the money and it gets redeposited in the banking system, allowing further loans. This process multiplies the money supply. Repayment of loans does the opposite—it destroys money. That’s why banks create money when they make loans.</p>`
  },
  {
    question: `<p>Banks expand the money supply when:</p>`,
    choices: [
      "Issuing credit cards",
      "Printing money",
      "Cashing checks",
      "Making loans"
    ],
    correctAnswer: 3,
    hint: "Think about which activity increases checkable deposits in the system.",
    explanation: `<p>Banks expand the money supply when they make loans, because loans increase deposits in the economy. Issuing credit cards does not create new deposits—it is simply a line of credit. Printing money is done by the government, not commercial banks. Cashing checks and accepting deposits just move money around without increasing total supply. So, making loans expands the money supply.</p>`
  },
  {
    question: `<p>If businesses become optimistic about the profitability of investments in an economy, which of the following will happen in the loanable funds market in the short run?</p>`,
    choices: [
      "The supply and demand for loanable funds will increase",
      "The supply and demand for loanable funds will decrease",
      "The demand for loanable funds by the private sector will decrease",
      "The real interest rate will increase"
    ],
    correctAnswer: 3,
    hint: "Consider what happens when firms want to borrow more for new projects.",
    explanation: `<p>Optimism about investment means firms want to borrow more, shifting the demand for loanable funds to the right. With demand higher, the equilibrium interest rate rises. The supply side does not immediately change. Thus, in the short run, the real interest rate will increase.</p>`
  },
  {
    question: `<p>For a country with limited reserves, an open-market operation by the central bank to reduce unemployment would be to:</p>`,
    choices: [
      "Sell bonds to decrease the interest rate and increase aggregate demand",
      "Sell bonds to increase the interest rate and decrease aggregate demand",
      "Sell bonds to increase the interest rate and increase investment",
      "Buy bonds to decrease the interest rate and increase aggregate demand"
    ],
    correctAnswer: 3,
    hint: "Think about how bond purchases affect bank reserves and interest rates.",
    explanation: `<p>When the central bank buys bonds, it injects reserves into banks. With more reserves, banks can lend more, increasing the money supply. The increase in money supply lowers interest rates, which stimulates investment and aggregate demand. This boosts economic activity and reduces unemployment. That is why the correct policy is to buy bonds.</p>`
  },
  {
    question: `<p>If the expected inflation rate is 6%, the nominal interest rate is 2%, and the actual inflation rate is 4%, what is the actual real interest rate?</p>`,
    choices: ["-4%", "-2%", "2%", "4%"],
    correctAnswer: 1,
    hint: "Real interest rate = nominal interest rate − actual inflation rate.",
    explanation: `<p>The formula is: real interest rate = nominal rate − inflation rate. Here, nominal = 2% and inflation = 4%. So, real rate = 2 − 4 = -2%. Be careful: the question says actual inflation is 4%, so the real rate is 2% − 4% = -2%. That means the correct answer is -2%.</p>`
  },
  {
    question: `<p>If on receiving a checking deposit of $300, a bank’s excess reserves increased by $255, what must the required reserve ratio be?</p>`,
    choices: ["5%", "15%", "25%", "35%"],
    correctAnswer: 1,
    hint: "Required reserves + excess reserves must equal the total deposit.",
    explanation: `<p>With a $300 deposit, if $255 is excess reserves, then required reserves are $45. The reserve ratio is required ÷ deposit = 45 ÷ 300 = 0.15 = 15%. So, the correct reserve requirement is 15%.</p>`
  },
  {
    question: `<p>Assume a country’s banking system has limited reserves. Which of the following results when the central bank sells bonds to commercial banks?</p>`,
    choices: [
      "The total assets held by commercial banks will eventually increase",
      "The money supply decreases",
      "The discount rate increases",
      "The public increases its cash holdings"
    ],
    correctAnswer: 1,
    hint: "Think about what happens to bank reserves when bonds are sold.",
    explanation: `<p>When the central bank sells bonds, commercial banks use their reserves to buy them. This reduces reserves available for lending, which decreases the money supply. The discount rate is separate and doesn’t automatically change. The correct result is a decrease in the money supply.</p>`
  },
  {
    question: `<p>Assume a country’s banking system has limited reserves. Which policy action will directly increase the money supply?</p>`,
    choices: [
      "The central bank purchases government bonds on the open market",
      "The central bank sells government bonds on the open market",
      "The government increases taxes without changing spending",
      "The government decreases taxes without changing spending"
    ],
    correctAnswer: 0,
    hint: "Think about which action increases reserves in banks immediately.",
    explanation: `<p>Purchasing government bonds injects money directly into the banking system, increasing reserves and allowing banks to make more loans. Selling bonds does the opposite. Changes in taxes affect demand indirectly, but do not directly alter bank reserves. Thus, the correct answer is a central bank purchase of bonds.</p>`
  },
{
    question: `<p>Assume a country has limited reserves in its banking system. To decrease the money supply, the country’s central bank can do which of the following?</p>`,
    choices: [
      "Sell government bonds",
      "Decrease the discount rate",
      "Decrease the required reserve ratio",
      "Increase taxes"
    ],
    correctAnswer: 0,
    hint: "Think about which central bank action pulls reserves out of the banking system.",
    explanation: `<p>Selling government bonds removes reserves from banks because buyers pay the central bank. With fewer reserves, banks can lend less, decreasing the money supply. Lowering the discount rate or reserve ratio would increase lending, not decrease it. So, selling bonds is the correct choice.</p>`
  },
  {
    question: `<p>An increase in government spending with no change in taxes leads to which of the following?</p>`,
    choices: [
      "Lower income level",
      "Lower price level",
      "Smaller money supply",
      "Higher interest rate"
    ],
    correctAnswer: 3,
    hint: "Think about how greater demand for loanable funds affects borrowing costs.",
    explanation: `<p>When the government spends more without raising taxes, it borrows to finance spending. This raises demand for loanable funds, pushing interest rates up. Higher interest rates crowd out some private investment. The money supply itself does not shrink in this case. The correct answer is higher interest rate.</p>`
  },
  {
    question: `<p>If there is an increase in nominal income, which of the following will most likely occur in the short run?</p>`,
    choices: [
      "The supply of money will decrease",
      "The supply of money will increase",
      "The demand for money will increase",
      "The demand for money will decrease"
    ],
    correctAnswer: 2,
    hint: "Think about how people’s cash needs change when they earn and spend more.",
    explanation: `<p>When nominal income rises, people make more transactions. To support these extra purchases, households and businesses need more money balances. That shifts the demand for money curve to the right. The supply of money is controlled by the central bank and does not automatically change. So the correct answer is an increase in the demand for money.</p>`
  },
  {
    question: `<p>In the short run, government deficit spending will most likely:</p>`,
    choices: [
      "Raise the unemployment rate",
      "Lower the inflation rate",
      "Raise nominal interest rates",
      "Lower private savings"
    ],
    correctAnswer: 2,
    hint: "Think about how increased government borrowing affects the loanable funds market.",
    explanation: `<p>Government deficit spending means the government borrows money. This increases demand for loanable funds, which pushes up nominal interest rates. Unemployment usually falls, not rises, since demand is higher. Inflation tends to rise, not fall. The main short-run effect is higher nominal interest rates.</p>`
  },
  {
    question: `<p>Assume a banking system with limited reserves. During a recession, an increase in the money supply would result in which of the following?</p>`,
    choices: [
      "A decrease in inflationary expectations and higher interest rates",
      "A decrease in interest rates, more spending, and an increase in real output",
      "A decrease in stock prices, less wealth, and lower consumption",
      "An increase in interest rates and a fall in net exports"
    ],
    correctAnswer: 1,
    hint: "Think about how monetary expansion affects interest rates and output in a downturn.",
    explanation: `<p>When the central bank increases the money supply during a recession, reserves in banks rise. More reserves lower interest rates, making loans cheaper. Lower interest rates encourage investment and consumption (interest-sensitive spending). This boosts aggregate demand and increases real output. That’s why the correct answer is lower interest rates, more spending, and higher output.</p>`
  },
  {
    question: `<p>An increase in the price level will most likely cause which of the following?</p>`,
    choices: [
      "A leftward shift of the aggregate demand curve",
      "An increase in the demand for money",
      "An increase in the real interest rate",
      "A decrease in the nominal interest rate"
    ],
    correctAnswer: 1,
    hint: "Think about how higher prices affect how much cash people want to hold.",
    explanation: `<p>When prices rise, people need more money to carry out the same number of transactions. That increases the demand for money. The supply of money is set by the central bank and doesn’t change automatically. The aggregate demand curve doesn’t shift due to a change in price level; that’s just a movement along the curve. So, the correct answer is an increase in the demand for money.</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/0VMzFxTh/Screen-Shot-2025-08-18-at-4-46-35-PM.png" width="400"><br>The table shows a bank with $20,000 in required reserves, $10,000 in excess reserves, and $100,000 in demand deposits. What is the maximum amount of new loans the bank could make with the given reserves?</p>`,
    choices: ["$10,000", "$20,000", "$30,000", "$50,000"],
    correctAnswer: 0,
    hint: "Only excess reserves can be loaned out.",
    explanation: `<p>Required reserves are legally untouchable. Banks can only lend excess reserves. This bank has $10,000 in excess reserves, so it can lend out a maximum of $10,000 in new loans. Required reserves of $20,000 must be held against deposits, and cannot be used. Therefore, the answer is $10,000.</p>`
  },
  {
    question: `<p>Suppose the real interest rate is 7% and the expected inflation rate is 3%. If an oil crisis increases expected inflation to 4%, what is the new nominal interest rate?</p>`,
    choices: ["3%", "4%", "7%", "11%"],
    correctAnswer: 3,
    hint: "Use the Fisher equation: nominal = real + expected inflation.",
    explanation: `<p>The Fisher equation is: nominal interest rate = real rate + expected inflation. If real = 7% and expected inflation = 4%, then nominal = 7 + 4 = 11%. So, the correct new nominal rate is 11%.</p>`
  },
  {
    question: `<p>Which Federal Reserve action can shift the aggregate demand curve to the left?</p>`,
    choices: [
      "Lowering the federal funds rate",
      "Lowering income taxes",
      "Lowering reserve requirements",
      "Raising interest on reserves"
    ],
    correctAnswer: 3,
    hint: "Think about which policy makes banks less willing to lend.",
    explanation: `<p>When the Fed raises the interest it pays on reserves, banks find it more profitable to hold reserves instead of lending them. This reduces lending, contracts the money supply, raises interest rates, and decreases aggregate demand. That shifts the AD curve to the left. Lowering interest rates, taxes, or reserve requirements would all shift AD to the right, not left.</p>`
  },
{
    question: `<p>Suppose that in a small economy, the central bank announces that it will pursue a restrictive monetary policy to slow down inflation. The bank decides to sell government bonds to the public. If households and financial institutions purchase these bonds, what will most likely happen to the overall money supply in the banking system and to short-term interest rates in the financial markets?</p>`,
    choices: [
      "The money supply will decrease and interest rates will rise.",
      "The money supply will increase and interest rates will fall.",
      "The money supply will decrease and interest rates will also decrease.",
      "The money supply will increase and interest rates will rise."
    ],
    correctAnswer: 0,
    hint: "Think about what happens when the central bank pulls money out of circulation.",
    explanation: `<p>When the central bank sells government bonds, buyers pay for them with their money. This reduces bank reserves and shrinks the money supply. With less money available, banks charge higher rates for loans, so interest rates rise. That combination—smaller money supply and higher interest rates—is the hallmark of contractionary monetary policy.</p>`
  },
  {
    question: `<p>Imagine that an economy has experienced rapid growth in income levels, and households are making more transactions each day. People start holding more cash for purchases, while businesses increase their demand for funds to invest in expansion. If the central bank does not change the money supply, what is the most likely immediate effect on equilibrium interest rates in the money market?</p>`,
    choices: [
      "Interest rates will rise because money demand increased but supply stayed fixed.",
      "Interest rates will fall because higher income automatically increases the money supply.",
      "Interest rates will remain constant because the demand and supply of money always balance automatically.",
      "Interest rates will fall because households are saving less and spending more."
    ],
    correctAnswer: 0,
    hint: "Ask yourself: if demand for something rises but the supply is fixed, what usually happens to its price?",
    explanation: `<p>When people and firms need more money balances but the central bank keeps supply unchanged, the demand curve for money shifts right. With no additional reserves created, the "price" of money—interest rates—must rise. This is why higher income levels typically push up interest rates in the short run if the money supply does not expand.</p>`
  },
  {
    question: `<p>A commercial bank is required to hold 20% of all demand deposits as reserves. If a customer deposits $10,000 into this bank and the bank chooses not to keep any excess reserves, what is the maximum amount of loans the bank can create from this single deposit?</p>`,
    choices: [
      "$2,000",
      "$8,000",
      "$10,000",
      "$20,000"
    ],
    correctAnswer: 1,
    hint: "Remember that banks must keep part of the deposit but can lend the rest.",
    explanation: `<p>The required reserve ratio is 20%. That means the bank must keep $2,000 of the $10,000 as reserves. The rest—$8,000—can be loaned out. Required reserves are locked away, but excess reserves are free for lending, which is how banks create new money through loans.</p>`
  },
  {
    question: `<p>Consider an investor who buys a corporate bond that pays a fixed annual interest of $500. If the market price of the bond rises sharply from $5,000 to $10,000, how will this affect the bond’s effective yield, and how does this illustrate the relationship between bond prices and interest rates?</p>`,
    choices: [
      "The yield falls because interest payments are fixed but the price rose.",
      "The yield rises because investors now earn more per dollar invested.",
      "The yield stays the same because the interest payment never changes.",
      "The yield falls only if the government intervenes in the bond market."
    ],
    correctAnswer: 0,
    hint: "Think about dividing the fixed $500 by the new higher bond price.",
    explanation: `<p>The bond’s interest payment remains $500. At $5,000, the yield was 10% (500 ÷ 5,000). At $10,000, the yield drops to 5% (500 ÷ 10,000). This demonstrates the inverse relationship between bond prices and interest rates: when bond prices go up, the effective yield or rate of return goes down.</p>`
  },
  {
    question: `<p>Suppose the central bank lowers the reserve requirement ratio from 20% to 10% in an attempt to stimulate the economy. If commercial banks respond by lending out all possible excess reserves, what will happen to the potential money multiplier and to the maximum expansion of the money supply?</p>`,
    choices: [
      "The money multiplier will fall, reducing the ability of banks to expand credit.",
      "The money multiplier will stay the same, since banks cannot create new money.",
      "The money multiplier will fall but the money supply will still rise because demand deposits increase.",
  "The money multiplier will rise, allowing more total expansion of the money supply."
    ],
    correctAnswer: 3,
    hint: "Recall that the money multiplier is 1 ÷ reserve ratio.",
    explanation: `<p>The money multiplier equals 1 divided by the reserve ratio. At 20%, the multiplier was 5 (1 ÷ 0.20). At 10%, the multiplier increases to 10 (1 ÷ 0.10). This means the banking system can create a much larger expansion of the money supply for the same initial deposit. Therefore, lowering reserve requirements is expansionary monetary policy.</p>`
  },
  {
    question: `<p>Assume the economy is in a deep recession with very high unemployment. The central bank decides to buy government securities in the open market. How will this action influence bank reserves, lending activity, and aggregate demand in the short run?</p>`,
    choices: [
      "Bank reserves will increase, lending will expand, and aggregate demand will rise.",
      "Bank reserves will decrease, lending will shrink, and aggregate demand will fall.",
      "Bank reserves will not change, lending will remain constant, and aggregate demand will remain the same.",
      "Bank reserves will increase but lending will decrease because interest rates will rise."
    ],
    correctAnswer: 0,
    hint: "Think of what happens when the central bank gives banks new reserves.",
    explanation: `<p>When the central bank buys government bonds, it pays with money that becomes new reserves for banks. More reserves mean banks can lend more. As lending increases, businesses and consumers borrow more, which increases aggregate demand. This is why open-market purchases are expansionary tools used to fight recessions.</p>`
  },
  {
    question: `<p>A household decides to hold a greater portion of its wealth in the form of cash rather than keeping it in a savings account. If this behavior spreads throughout the economy, how might it affect the money multiplier and the banking system’s ability to expand the money supply?</p>`,
    choices: [
      "It will reduce the money multiplier and limit the banking system’s ability to expand the money supply.",
      "It will increase the money multiplier and allow banks to create more loans.",
      "It will not affect the multiplier because cash and deposits are the same form of money.",
      "It will increase both required reserves and excess reserves in the banking system."
    ],
    correctAnswer: 0,
    hint: "Remember that the multiplier depends on how much money is redeposited in banks.",
    explanation: `<p>If people hold more currency instead of keeping deposits in banks, there are fewer reserves for banks to lend out. This reduces the deposit expansion process and shrinks the effective money multiplier. The banking system’s ability to expand the money supply is limited when people prefer holding cash over deposits.</p>`
  },
  {
    question: `<p>Suppose the economy experiences an unexpected surge in inflation. Savers find that the real value of the money they are holding falls rapidly. How would this situation demonstrate the function of money as a store of value, and why might people switch to holding financial assets instead of cash?</p>`,
    choices: [
      "Because inflation raises money’s value, people use cash instead of assets.",
     "Because inflation erodes money’s store of value, people switch to assets that keep their value better.",
      "Because inflation does not affect the store of value, people keep holding cash.",
      "Because inflation makes money grow faster, people earn more by holding it."
    ],
    correctAnswer: 1,
    hint: "Think about whether money preserves purchasing power when prices rise quickly.",
    explanation: `<p>One of money’s roles is to serve as a store of value. But in times of inflation, the purchasing power of money falls rapidly. That makes money a poor store of value. To protect their wealth, people switch to financial assets like bonds, stocks, or real estate that hold value better over time. This is why inflation encourages people to move away from cash holdings.</p>`
  },
  {
    question: `<p>A central bank is worried about overheating in the economy and decides to raise the discount rate significantly. How does this action influence commercial banks’ willingness to borrow reserves from the central bank, and what chain reaction does this create in terms of lending and aggregate demand?</p>`,
    choices: [
      "Banks borrow more, lend more, and aggregate demand increases.",
  "Banks borrow less, lend less, and aggregate demand decreases.",
      "Banks borrow less, lend more, and aggregate demand increases.",
      "Banks borrow more, lend less, and aggregate demand decreases."
    ],
    correctAnswer: 1,
    hint: "Think about how raising the discount rate changes the cost of borrowing for banks.",
    explanation: `<p>The discount rate is the interest rate the central bank charges commercial banks for borrowing reserves. If the central bank raises it, borrowing becomes more expensive, so banks borrow less. With fewer reserves, they lend less, which reduces aggregate demand. This is a contractionary monetary policy tool designed to slow inflation.</p>`
  },
  {
    question: `<p>Imagine that the central bank increases the required reserve ratio in an economy where banks had been lending close to the maximum allowed. What immediate effect does this policy change have on bank lending and the money supply?</p>`,
    choices: [
      "Banks must cut lending, shrinking the money supply.",
      "Banks can lend more, expanding the money supply.",
      "Banks’ lending is unchanged, since required reserves do not matter.",
      "Banks lend less, but the money supply expands because deposits increase."
    ],
    correctAnswer: 0,
    hint: "Think about what happens when banks are forced to keep a larger fraction of deposits.",
    explanation: `<p>If the required reserve ratio rises, banks must keep more money locked in reserves. That leaves them with fewer excess reserves for lending. Lending contracts, which reduces the ability of the banking system to create new money. This policy shrinks the money supply and is contractionary.</p>`
  },
{
    question: `<p>Suppose a country’s central bank wants to directly inject more liquidity into the economy to encourage borrowing and investment. Which of the following open market operations would most effectively accomplish this goal, and why?</p>`,
    choices: [
      "The central bank sells government securities, which drains reserves from banks.",
      "The central bank raises the reserve requirement, which reduces excess reserves.",
      "The central bank raises the discount rate, which discourages bank borrowing.",
     "The central bank buys government securities, which adds reserves to banks."
    ],
    correctAnswer: 3,
    hint: "Think about which action actually gives banks more money to lend out.",
    explanation: `<p>When the central bank buys government securities, it pays banks or households with money that becomes new reserves. This increases excess reserves, letting banks lend more. That boosts credit creation, lowers interest rates, and encourages more investment. The other policies would contract the money supply, not expand it.</p>`
  },
  {
    question: `<p>Assume that households in an economy suddenly lose confidence in private banks and withdraw large amounts of their deposits to hold as cash. What will happen to the ability of the banking system to create money through the lending process?</p>`,
    choices: [
      "It will fall sharply because deposits are the basis for new loans.",
      "It will increase because households now have more money in circulation.",
      "It will remain unchanged because currency and deposits are equal parts of M1.",
      "It will increase because banks no longer need to hold required reserves."
    ],
    correctAnswer: 0,
    hint: "Ask yourself: if deposits vanish, do banks have reserves to make loans?",
    explanation: `<p>The banking system creates money by lending out excess reserves from deposits. If households withdraw their deposits, banks lose both reserves and liabilities. With fewer reserves, banks cannot lend as much. Even though people still hold currency, that cash is not multiplied through bank lending. Thus, money creation shrinks.</p>`
  },
  {
    question: `<p>Imagine that the nominal interest rate on a loan is 8% and lenders expected inflation to be 3%. If actual inflation turns out to be 6%, what is the real interest rate received by lenders, and who benefits from this situation?</p>`,
    choices: [
      "2%, and borrowers benefit because they repay with less valuable dollars.",
      "5%, and lenders benefit because they receive higher real returns.",
      "8%, and neither side benefits because inflation cancels out.",
      "11%, and borrowers benefit because inflation increases their income."
    ],
    correctAnswer: 0,
    hint: "Real interest rate = nominal rate – actual inflation rate.",
    explanation: `<p>Real interest rate = 8% nominal – 6% actual inflation = 2%. Lenders expected to earn 5% (8% – 3%), but inflation was higher than expected. That reduces lenders’ real return and benefits borrowers, who repay with money worth less than anticipated. This illustrates how unexpected inflation redistributes wealth between lenders and borrowers.</p>`
  },
  {
    question: `<p>A developing country’s central bank is worried about capital flight and decides to raise domestic interest rates sharply. How will this action affect domestic investment spending and the international value of the country’s currency?</p>`,
    choices: [
      "Domestic investment falls, but the currency appreciates as capital flows in.",
      "Domestic investment rises, and the currency depreciates as capital flows out.",
      "Domestic investment rises, and the currency appreciates.",
      "Domestic investment falls, and the currency depreciates as inflation increases."
    ],
    correctAnswer: 0,
    hint: "Think about how higher interest rates attract foreign capital but discourage borrowing at home.",
    explanation: `<p>When interest rates rise, borrowing for domestic investment becomes more expensive, so firms invest less. However, the higher returns attract foreign capital, increasing demand for the country’s currency. That causes appreciation of the currency. So the trade-off is less domestic investment but a stronger currency.</p>`
  },
  {
    question: `<p>If the central bank lowers the reserve requirement from 12% to 6%, and the banking system currently has $200 million in demand deposits, by how much could the theoretical maximum amount of new loans expand, assuming banks lend out all excess reserves?</p>`,
    choices: [
      "$200 million",
      "$400 million",
      "$600 million",
      "$800 million"
    ],
    correctAnswer: 1,
    hint: "Calculate the change in the money multiplier: 1 ÷ reserve ratio.",
    explanation: `<p>The money multiplier at 12% is about 8.3 (1 ÷ 0.12). At 6%, it doubles to 16.7 (1 ÷ 0.06). This big jump allows for a much larger expansion in loans. With $200 million in deposits, potential new lending doubles, allowing about $400 million of additional credit creation. Lowering the reserve ratio is strongly expansionary.</p>`
  },
  {
    question: `<p>Suppose consumers shift their portfolios away from holding bonds toward holding more money. In the money market, what happens to the equilibrium interest rate, and why?</p>`,
    choices: [
      "It rises because the demand for money has increased.",
      "It falls because the supply of money increased.",
      "It rises because the supply of bonds increases.",
      "It stays constant because money and bonds are substitutes."
    ],
    correctAnswer: 0,
    hint: "Think of a demand curve shifting right when more people want to hold money balances.",
    explanation: `<p>When people want to hold more money, the demand for money curve shifts right. With supply fixed, this increases the “price” of money, which is the interest rate. Therefore, equilibrium interest rates rise. This is how preferences for liquidity affect monetary conditions.</p>`
  },
  {
    question: `<p>A small open economy experiences a surge in foreign capital inflows after its central bank unexpectedly raises interest rates. How does this affect the domestic money supply if the central bank does not sterilize these inflows?</p>`,
    choices: [
      "The money supply increases as foreign currency is exchanged for domestic currency.",
      "The money supply decreases because the government sells foreign reserves.",
      "The money supply stays the same because capital flows do not affect reserves.",
      "The money supply decreases because domestic banks lend less."
    ],
    correctAnswer: 0,
    hint: "When foreign investors buy domestic assets, what happens to reserves?",
    explanation: `<p>Foreign investors exchange their currency for domestic currency to buy assets. The central bank supplies domestic currency, which increases bank reserves. Without sterilization (offsetting open-market sales), this leads to an expansion of the money supply. Higher reserves mean more lending potential for domestic banks.</p>`
  },
  {
    question: `<p>A government runs a large budget deficit, and to finance it, the central bank monetizes debt by directly purchasing new government bonds. What effect does this have on the money supply and on the risk of inflation?</p>`,
    choices: [
      "The money supply decreases, lowering the risk of inflation.",
      "The money supply remains constant, so there is no risk of inflation.",
      "The money supply decreases, but inflation rises anyway.",
      "The money supply increases, raising the risk of inflation."
    ],
    correctAnswer: 3,
    hint: "Think of what happens when the central bank directly creates money to buy bonds.",
    explanation: `<p>When the central bank buys government bonds directly, it essentially prints new money to finance government spending. This increases the money supply. With more money chasing the same goods and services, the risk of inflation rises. This is why debt monetization can be dangerous if overused.</p>`
  },
  {
    question: `<p>Consider that the central bank announces a target for the federal funds rate that is lower than the current market rate. What must the central bank do with open market operations to actually achieve this lower rate?</p>`,
    choices: [
      "Sell government securities to withdraw reserves from the banking system.",
      "Raise the discount rate to discourage borrowing from the central bank.",
      "Buy government securities to add reserves to the banking system.",
      "Raise the reserve requirement to shrink lending capacity."
    ],
    correctAnswer: 2,
    hint: "To lower interest rates, do banks need more or fewer reserves?",
    explanation: `<p>To push interest rates down, the central bank must inject more reserves into the system. This is done through buying government securities. More reserves increase the supply of loanable funds, which pushes the federal funds rate down. Selling securities would have the opposite effect, raising rates.</p>`
  },
  {
    question: `<p>Suppose the velocity of money in an economy is constant, but the central bank doubles the money supply while real GDP remains unchanged. According to the quantity theory of money (MV = PQ), what will happen to the price level in the long run?</p>`,
    choices: [
      "The price level will double because too much money is chasing the same goods.",
      "The price level will stay the same because GDP is unchanged.",
      "The price level will fall because real output did not increase.",
      "The price level will rise only if velocity also rises."
    ],
    correctAnswer: 0,
    hint: "Recall the equation MV = PQ and solve for P when M doubles.",
    explanation: `<p>MV = PQ means money supply × velocity = price level × real GDP. If V is constant and Q (real GDP) is unchanged, doubling M must double P to keep the equation balanced. This means the price level doubles. This is the foundation of the quantity theory of money: long-run inflation is caused by money supply growth.</p>`
  },
  {
    question: `<p>An economy faces a severe recession with very low inflation and high unemployment. The central bank lowers the interest rate to near zero, but investment spending still does not increase significantly. What situation is the economy most likely experiencing, and why might monetary policy be ineffective in this case?</p>`,
    choices: [
      "Hyperinflation, because prices are rising too quickly for policy to matter.",
      "Crowding out, because government borrowing prevents private borrowing.",
 "A liquidity trap, because people hoard money even at very low interest rates.",
      "Stagflation, because rising prices and unemployment occur together."
    ],
    correctAnswer: 2,
    hint: "Think of a case where lowering rates doesn’t help because money demand is perfectly elastic.",
    explanation: `<p>A liquidity trap occurs when interest rates are already so low that further cuts do not encourage investment. People prefer to hold cash instead of investing or lending. In this situation, monetary policy is ineffective because even with new reserves, banks cannot stimulate borrowing. This often requires fiscal policy instead.</p>`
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