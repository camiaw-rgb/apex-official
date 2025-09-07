const questions = [
  {
    question: `<p>The demand for Good X is shown shifting to the right from D1 to D2. Which of the following could cause the increase in demand depicted?<br><img src="https://i.ibb.co/jPrRV7S1/Screen-Shot-2025-08-22-at-5-31-10-PM.png" width="400"></p>`,
    choices: [
      "An increase in income if Good X is an inferior good",
      "An increase in the number of buyers of a good",
      "Buyers of Good X expect the price of Good X to decrease in the future",
      "An increase in the price of Good Y, which is a complement to Good X"
    ],
    correctAnswer: 1,
    hint: "Focus on demand shifters that raise the quantity demanded at every price level rather than a movement along the curve.",
    explanation: `<p>A rightward shift of the demand curve indicates that at every price, consumers now wish to purchase more units. An increase in the number of buyers raises market demand, so it shifts demand right. If income rises for an <em>inferior</em> good, demand falls (left shift). If consumers expect the price to fall in the future, they delay purchases now (left shift). If the price of a complement increases, the paired goods are used together less, so demand for Good X decreases (left shift). Therefore, only an increase in the number of buyers explains the shift to D2.</p>`
  },
  {
    question: `<p>Jeff is a rational consumer who spends his entire income on food and vacations. The table below describes his marginal utility and the prices of food and vacations. <br><img src="https://i.ibb.co/93zm5qRZ/Screen-Shot-2025-08-22-at-5-32-12-PM.png" width="400"><br> If the price of a vacation decreases to $300, which of the following best describes the <em>income effect</em> of this price change?</p>`,
    choices: [
      "The price of a vacation relative to food has decreased, so he will buy more vacations.",
      "He will purchase more of both goods because his total income has increased.",
      "He will purchase less food because the marginal utility per dollar spent on food has decreased.",
      "He now effectively has more disposable income, which he can spend on more vacations, more food, or both."
    ],
    correctAnswer: 3,
    hint: "Separate the purchasing power change from the relative price change; focus on how a lower price for one good affects real income.",
    explanation: `<p>The income effect refers to how a price change alters <em>purchasing power</em>, as if income changed. When the price of vacations falls from $500 to $300, Jeff's budget now stretches further; his real income has effectively increased. With higher purchasing power, he can afford more total goods—potentially more vacations, more food, or both—depending on preferences and normal/inferior status. By contrast, the statement about buying more vacations because they are relatively cheaper describes the <em>substitution effect</em>, not the income effect. The notion that his “total income has increased” is inaccurate—money income is the same; it is purchasing power that rises. Nothing in the problem implies that MU per dollar for food falls; before the change MU/$ was 20/5 = 4 for food and 2000/500 = 4 for vacations; after the change MU/$ for vacations becomes 2000/300 ≈ 6.67. That change drives substitution toward vacations, but the income effect is correctly captured by the idea that Jeff can now buy more overall, making choice D correct.</p>`
  },
 {
    question: `<p>The price elasticity of demand for a brand of breakfast cereal is 5. Based on this elasticity, what will be the percentage change in the quantity of breakfast cereal bought as a result of a 5% decrease in the cereal's price?</p>`,
    choices: ["+1%", "+25%", "5%", "-25%"],
    correctAnswer: 1,
    hint: "Use the definition: elasticity equals the percentage change in quantity demanded divided by the percentage change in price (in magnitude).",
    explanation: `<p>Price elasticity of demand is |%ΔQ| ÷ |%ΔP|. The elasticity is 5 and the price change is a 5% decrease, so |%ΔQ| = 5 × 5% = 25%. Because price falls, quantity demanded moves in the opposite direction and rises. Therefore the quantity demanded increases by 25%, which matches +25%.</p>`
  },
{
    question: `<p>Burgin's income elasticity of demand for gizmos is −5. If Burgin's income increases by 10%, what is the predicted change in the quantity of gizmos he purchases?</p>`,
    choices: [
      "He will buy 5 more gizmos.",
      "He will buy 50% fewer gizmos.",
      "He will buy 50% more gizmos.",
      "He will buy $50 worth of gizmos more."
    ],
    correctAnswer: 1,
    hint: "Income elasticity measures the percentage response of quantity demanded to a percentage change in income, including the direction indicated by the sign.",
    explanation: `<p>Income elasticity of demand is defined as %ΔQ ÷ %ΔIncome. With an elasticity of −5 and a +10% change in income, the predicted %ΔQ is −5 × 10% = −50%. The negative sign indicates gizmos are an inferior good for Burgin, so higher income reduces his purchases by 50%. Therefore, he will buy 50% fewer gizmos.</p>`
  },
  {
    question: `<p>The cross-price elasticity of demand for coffee made at home in response to changes in the prices of five different products is given in the table below: <br><img src="https://i.ibb.co/dstTjhyB/Screen-Shot-2025-08-22-at-5-37-55-PM.png" width="400"><br>Which good is the most substitutable for coffee made at home?</p>`,
    choices: ["Product A", "Product C", "Product D", "Product E"],
    correctAnswer: 1,
    hint: "A larger positive cross-price elasticity indicates a stronger substitute; negative values indicate complements and zero indicates no relationship.",
    explanation: `<p>Cross-price elasticity measures how the quantity demanded of one good responds to a price change in another good. Positive values imply substitutes, negative imply complements, and zero implies the goods are unrelated. Among the values given, Product C has a cross-price elasticity of +∞, which represents a perfect substitute: any tiny fall in the price of Product C would drive consumers to buy only Product C instead of coffee. Product D (0.5) is a weak substitute, Products A (−50) and B (−∞) are complements, and Product E (0) is unrelated. Therefore, Product C is the most substitutable for coffee made at home.</p>`
  },
{
    question: `<p><img src="https://i.ibb.co/8nc94KfD/Screen-Shot-2025-08-22-at-5-41-17-PM.png" width="400"><br> Which area represents <em>consumer surplus</em> in the graph shown above if the market is in equilibrium?</p>`,
    choices: ["\\(P_0P_4ZX\\)", "\\(P_0YP_2\\)", "\\(P_2YP_4\\)", "\\(XYZ\\)"],
    correctAnswer: 1,
    hint: "Consumer surplus is the area under the demand curve and above the market price for all units actually purchased.",
    explanation: `<p>At equilibrium, consumers pay \\(P_2\\) and purchase \\(Q_2\\) units. Consumer surplus is the area between the demand curve and the price line up to the traded quantity. On the labeled graph, that region is the triangle bounded by the demand curve and price \\(P_2\\), with vertices \\(P_0\\) (the demand intercept), \\(Y\\) (the equilibrium point), and \\(P_2\\) on the price axis—i.e., \\(P_0YP_2\\). The area \\(P_2YP_4\\) lies below price and above supply (producer surplus). The region \\(P_0P_4ZX\\) corresponds to total surplus if quantity \\(Q_1\\) were sold rather than \\(Q_2\\). The area \\(XYZ\\) would be deadweight loss only if output were restricted to \\(Q_1\\). Therefore, \\(P_0YP_2\\) is consumer surplus at equilibrium.</p>`
  },
{
    question: `<p>When Pam's income increased by 10%, she bought 5% fewer containers of yogurt. What kind of good does Pam consider yogurt?</p>`,
    choices: [
      "Substitute for eggs",
      "A normal necessity",
      "An inferior good",
      "A normal luxury"
    ],
    correctAnswer: 2,
    hint: "Focus on how quantity demanded changes when income rises; ignore relationships with other goods.",
    explanation: `<p>When income rises and the quantity demanded of a good falls, the good is classified as <em>inferior</em>. This corresponds to a negative income elasticity of demand (here, −0.5 since quantity fell 5% when income rose 10%). Normal goods—both necessities and luxuries—have positive income elasticity, meaning demand increases when income rises. The information given does not address substitution with eggs, so the only classification supported by the data is that yogurt is an inferior good for Pam.</p>`
  },
  {
    question: `<p>A popular streaming influencer posts a weeklong series glamorizing at-home espresso making with a specific brand of refillable pods. During the same week, the price of the pods does not change, but the number of followers who want the pods at every possible price clearly rises, as evidenced by longer shipping delays and preorder lists. In a standard competitive market model with no price controls and no supply change yet, which statement best characterizes what has happened in the market for these pods?</p>`,
    choices: [
      "Quantity demanded increased because of a movement down along the existing demand curve.",
      "Demand increased because a nonprice determinant shifted the entire demand curve to the right.",
      "Demand decreased because some consumers will wait until reviews appear before buying.",
      "Neither demand nor quantity demanded changed because the price stayed constant."
    ],
    correctAnswer: 1,
    hint: "Separate a movement along a curve (caused by the good’s own price) from a shift of the curve (caused by other determinants).",
    explanation: `<p>Nothing in the stem indicates a change in the price of the pods, so a movement along the demand curve is not the story. Instead, a change in tastes and preferences (influencer promotion) makes consumers willing to buy more at every price, which is a rightward shift of the demand curve—an increase in demand. Option B correctly identifies the determinant and the type of change. Options A and D confuse a change in quantity demanded with a change in demand, and C gets the direction wrong.</p>`
  },
  {
    question: `<p>As a city raises its minimum wage, data show that purchases of generic instant noodles fall even though the price of noodles and the prices of close substitutes remain unchanged. Assuming no other confounding shocks, how should economists classify generic instant noodles for this set of consumers?</p>`,
    choices: [
      "A normal good, because higher income leads to higher demand",
      "An inferior good, because higher income leads to lower demand",
      "A Giffen good, because demand fell when the price fell",
      "A complement to income, because income and demand move together"
    ],
    correctAnswer: 1,
    hint: "Think about the sign of income elasticity when income rises but quantity demanded falls.",
    explanation: `<p>Demand decreased when income rose and prices were unchanged. That behavior is the definition of an inferior good: it has negative income elasticity of demand, so consumers buy less as their income rises. Normal goods would show increased demand; Giffen behavior concerns a price change, not an income change; “complement to income” is not a standard category.</p>`
  },
  {
    question: `<p>A firm that manufactures tennis balls negotiates a long-term contract that locks in a 30% lower price for natural rubber, its key input. No technology changes are adopted and output can be scaled immediately using existing machines. At the initial market price, warehouses begin to fill with extra inventory. Which effect on the market’s supply curve for tennis balls is most consistent with this description?</p>`,
    choices: [
      "A leftward shift of supply because input prices fell",
      "A rightward shift of supply because input prices fell",
      "A movement up along an unchanged supply curve because firms are charging more",
      "No change in supply because demand, not supply, determines inventories"
    ],
    correctAnswer: 1,
    hint: "Input prices are one of the canonical determinants of the supply curve’s position.",
    explanation: `<p>Lower input costs reduce marginal costs at every output level, so producers are willing to supply more units at any given market price. That is a rightward (outward) shift of the supply curve. A leftward shift would require higher input costs; a movement along the curve happens when the good’s own price changes; inventories respond to the mismatch created by the supply shift at the old price.</p>`
  },
  {
    question: `<p>In the same month, a health study praises the benefits of blueberries for the heart (affecting consumers) while a late frost destroys part of the blueberry crop (affecting producers). In a standard supply-and-demand framework with competitive pricing, what prediction is robust about the new equilibrium compared with the old one?</p>`,
    choices: [
      "Equilibrium quantity will definitely rise and equilibrium price will definitely fall.",
      "Equilibrium quantity will definitely fall and equilibrium price will definitely rise.",
      "Equilibrium price will definitely rise, while the change in equilibrium quantity is ambiguous.",
      "Both equilibrium price and quantity are ambiguous."
    ],
    correctAnswer: 2,
    hint: "Demand shifts right; supply shifts left. Think about the direction each shock pushes price and quantity.",
    explanation: `<p>The health study increases demand (right shift), which tends to raise both price and quantity. The frost reduces supply (left shift), which tends to raise price and reduce quantity. Both shocks raise price, so price must increase. Quantity is pulled in opposite directions, so its net change is ambiguous without relative magnitudes. Hence, price up, quantity uncertain.</p>`
  },
  {
    question: `<p>A boutique perfume brand faces an own-price elasticity of demand with magnitude \\(|E_d|=2.5\\) around the current price. If the firm runs a weekend promotion that lowers the price by 8% and nothing else changes, what is the expected percentage change in quantity demanded, and what happens to total revenue in this range?</p>`,
    choices: [
      "Quantity rises by 8%; total revenue is unchanged because demand is unit elastic.",
      "Quantity rises by 20%; total revenue rises because demand is elastic.",
      "Quantity rises by 3.2%; total revenue falls because demand is inelastic.",
      "Quantity falls by 20%; total revenue rises because of the price cut."
    ],
    correctAnswer: 1,
    hint: "Use \\(|E_d|=|%\\Delta Q|/|%\\Delta P|\\) and the total revenue test.",
    explanation: `<p>With \\(|E_d|=2.5\\) and a price cut of 8%, \\(|%\\Delta Q| = 2.5\\times8\\% = 20\\%\\). Because price and quantity move in opposite directions, quantity demanded increases by 20%. When demand is elastic (magnitude greater than one), price and total revenue move in opposite directions, so a price decrease raises total revenue. Thus quantity +20% and revenue increases.</p>`
  },
  {
    question: `<p>An online textbook provider reduces its monthly subscription price by 10%. After the change, the firm observes that the number of subscribers increases by only 6%, holding all else equal. What does this imply about demand in that price range, and how will the firm’s total revenue change?</p>`,
    choices: [
      "Demand is elastic; total revenue will rise after the price cut.",
      "Demand is inelastic; total revenue will fall after the price cut.",
      "Demand is unit elastic; total revenue will stay the same after the price cut.",
      "Demand is perfectly elastic; total revenue is maximized at any price."
    ],
    correctAnswer: 1,
    hint: "Compare the percentage change in quantity with the percentage change in price in absolute value.",
    explanation: `<p>Because \\(|%\\Delta Q| = 6\\%\\) is less than \\(|%\\Delta P| = 10\\%\\), the elasticity magnitude is 0.6, which is inelastic. With inelastic demand, price and total revenue move in the same direction, so cutting price lowers total revenue. Therefore, demand is inelastic and revenue falls.</p>`
  },
  {
    question: `<p>After a large streaming service raises the monthly price of its premium plan, analysts notice that purchases of new DVD players increase measurably, even though DVD player prices did not change. If the calculated cross-price elasticity of demand between DVD players and premium streaming is +0.4, what relationship do the two goods have, and why?</p>`,
    choices: [
      "They are complements, because the cross-price elasticity is positive.",
      "They are substitutes, because the cross-price elasticity is positive.",
      "They are unrelated, because the elasticity magnitude is less than one.",
      "They are inferior goods, because the elasticity is not defined with respect to income."
    ],
    correctAnswer: 1,
    hint: "Focus on the sign, not the magnitude, of the cross-price elasticity.",
    explanation: `<p>Cross-price elasticity compares the percentage change in demand for one good to the percentage change in the price of another good. A positive value indicates substitutes: when the other good’s price rises, consumers switch toward this good. A negative value indicates complements. The size tells how strong the relationship is, but the positive sign alone classifies them as substitutes.</p>`
  },
  {
    question: `<p>Right after a city imposes a congestion fee on downtown driving, weekday car trips fall modestly. A year later, after more commuters have moved closer to work or switched to transit, the number of weekday car trips is far lower at the same fee. What does this pattern tell you about the price elasticity of demand for downtown trips over time?</p>`,
    choices: [
      "Demand is more elastic in the long run because consumers have more time to adjust.",
      "Demand is more elastic in the short run because consumers initially react strongly.",
      "Demand elasticity does not depend on the time horizon in transport markets.",
      "Demand becomes perfectly inelastic in the long run because commuting is necessary."
    ],
    correctAnswer: 0,
    hint: "Think about adjustment possibilities and the availability of substitutes over different horizons.",
    explanation: `<p>Elasticity tends to be larger in magnitude in the long run because consumers can change habits, relocate, or adopt substitutes that were not immediately available. The stronger drop in trips a year later indicates demand became more elastic over time. Necessity does not imply perfect inelasticity, and transport markets still exhibit time-dependent elasticities.</p>`
  },
  {
    question: `<p>Suppose market demand for a product is \\(Q_d=500-2P\\) and market supply is \\(Q_s=-100+P\\), where \\(Q\\) is units per week and \\(P\\) is dollars per unit. With no government intervention, what are the competitive equilibrium price and quantity?</p>`,
    choices: [
      "Price $150 and quantity 200",
      "Price $200 and quantity 100",
      "Price $100 and quantity 300",
      "Price $250 and quantity 50"
    ],
    correctAnswer: 1,
    hint: "Set \\(Q_d=Q_s\\) and solve for \\(P\\); then substitute back to get \\(Q\\).",
    explanation: `<p>Equilibrium requires \\(500-2P=-100+P\\). Adding \\(2P\\) and \\(100\\) to both sides gives \\(600=3P\\), so \\(P=200\\). Substituting into either schedule, \\(Q=500-2(200)=500-400=100\\). Thus, the competitive equilibrium is price $200 and quantity 100.</p>`
  },
  {
    question: `<p>Using the same market with \\(Q_d=500-2P\\) and \\(Q_s=-100+P\\), suppose the current price is $150. Is there a shortage or surplus, of what size, and what price tendency should we expect in a competitive market?</p>`,
    choices: [
      "Shortage of 150 units; price tends to rise.",
      "Surplus of 150 units; price tends to fall.",
      "Shortage of 50 units; price tends to fall.",
      "Surplus of 50 units; price tends to rise."
    ],
    correctAnswer: 0,
    hint: "Compute \\(Q_d\\) and \\(Q_s\\) at $150 and compare them.",
    explanation: `<p>At \\(P=150\\), \\(Q_d=500-2(150)=200\\) and \\(Q_s=-100+150=50\\). Demand exceeds supply by 150 units, a shortage, so buyers bid the price up toward equilibrium. Therefore a 150-unit shortage with upward price pressure.</p>`
  },
  {
    question: `<p>A city considers capping monthly rents at $2,500 for a particular apartment size. Current competitive equilibrium rent for that size is $2,100, and nothing else changes. What are the immediate competitive effects of imposing the cap?</p>`,
    choices: [
      "No shortage or surplus because the ceiling is nonbinding at the outset.",
      "A shortage because the ceiling is below equilibrium price.",
      "A surplus because suppliers will add more units at the capped price.",
      "Deadweight loss because any ceiling always distorts the market."
    ],
    correctAnswer: 0,
    hint: "A price control only bites if it is set on the ‘wrong’ side of equilibrium.",
    explanation: `<p>A price ceiling matters only if it is set below the current equilibrium price. Here the cap ($2,500) exceeds the market rent ($2,100), so it does not constrain price—nonbinding. There is no induced shortage or DWL at the moment of implementation (though future shocks could change that). Option B reverses the inequality.</p>`
  },
  {
    question: `<p>A national policy mandates a minimum price for milk of $4 per gallon. In competitive equilibrium before the policy, milk sold for $3.40 per gallon. Farmers and retailers are required by law not to sell below the minimum. Absent government purchases, which outcome is most consistent with the standard model?</p>`,
    choices: [
      "A shortage forms because quantity demanded exceeds quantity supplied at $4.",
      "A surplus forms because quantity supplied exceeds quantity demanded at $4.",
      "Neither shortage nor surplus arises because sellers can ignore the law.",
      "The floor lowers the market price to clear the market more quickly."
    ],
    correctAnswer: 1,
    hint: "Think about the side of the market that wants to expand when price is forced above equilibrium.",
    explanation: `<p>Setting a price floor above the market-clearing price raises the transaction price. At the higher price, producers want to sell more while consumers want to buy less, creating excess supply: a surplus. Unless the government buys the surplus or restricts production, unsold inventories accumulate. A shortage would require a ceiling below equilibrium.</p>`
  },
  {
    question: `<p>Lawmakers levy a per-unit tax on a beverage. In the relevant price range, demand is much less elastic than supply. The tax is imposed on sellers, but the legal incidence can be shifted through prices. Who will bear the larger economic burden of the tax in equilibrium?</p>`,
    choices: [
      "Consumers, because the side of the market that is less elastic bears more of the burden",
      "Producers, because the tax is legally levied on sellers",
      "Both sides equally, because every tax is split 50–50 regardless of elasticities",
      "The government, because tax revenue comes from the collected payments"
    ],
    correctAnswer: 0,
    hint: "Burden follows relative inability to escape the tax by changing behavior.",
    explanation: `<p>Statutory incidence (who writes the check) is irrelevant; economic incidence (who bears the burden) depends on elasticities. The less elastic side has fewer alternatives and thus absorbs more of the price wedge. With inelastic demand relative to supply, consumers bear a larger share via higher prices.</p>`
  },
  {
    question: `<p>In the market \\(Q_d=500-2P\\) and \\(Q_s=-100+P\\), a $30 per-unit excise tax is imposed on sellers. After the tax, the price paid by consumers is \\(P_c\\) and the price received by producers net of tax is \\(P_p=P_c-30\\). Solve for \\(P_c\\) and \\(P_p\\) and determine who bears the larger dollar share of the tax relative to the pre-tax equilibrium.</p>`,
    choices: [
      "Consumers pay $210 and producers receive $180; producers bear a larger share.",
      "Consumers pay $210 and producers receive $190; consumers bear a larger share.",
      "Consumers pay $205 and producers receive $175; producers bear a larger share.",
      "Consumers pay $195 and producers receive $165; consumers bear a larger share."
    ],
    correctAnswer: 0,
    hint: "Write supply in terms of \\(P_c\\): \\(Q_s=-100+P_p=-100+(P_c-30)\\). Then set \\(Q_d=Q_s\\).",
    explanation: `<p>With the tax, \\(Q_s=-100+(P_c-30)=-130+P_c\\). Equating to demand: \\(500-2P_c=-130+P_c\\Rightarrow630=3P_c\\Rightarrow P_c=210\\). Then \\(P_p=210-30=180\\). Before the tax the price was $200, so consumers’ price rose by $10 while producers’ net price fell by $20. Producers bear the larger dollar share (two-thirds) of the $30 tax.</p>`
  },
  {
    question: `<p>In the same market \\(Q_d=500-2P\\) and \\(Q_s=-100+P\\), the government offers a $15 per-unit subsidy to buyers, so buyers pay \\(P_b=P-15\\) while sellers receive \\(P\\). In terms of the market price \\(P\\), demand becomes \\(Q_d=500-2(P-15)\\). What are the new market price, the buyer’s out-of-pocket price, and the new equilibrium quantity?</p>`,
    choices: [
      "Market price $210, buyers pay $195, quantity 110",
      "Market price $195, buyers pay $180, quantity 140",
      "Market price $190, buyers pay $175, quantity 120",
      "Market price $205, buyers pay $190, quantity 105"
    ],
    correctAnswer: 0,
    hint: "Set \\(530-2P=-100+P\\) and solve; then compute \\(P_b=P-15\\) and \\(Q\\).",
    explanation: `<p>With the subsidy, \\(Q_d=500-2(P-15)=530-2P\\). Setting \\(530-2P=-100+P\\) gives \\(630=3P\\Rightarrow P=210\\). Buyers pay \\(P_b=210-15=195\\). Quantity is \\(Q=-100+210=110\\) (or \\(530-2\\cdot210\\)). So the correct tuple is market price $210, buyer price $195, and quantity 110.</p>`
  },
  {
    question: `<p>In a small country whose domestic demand and supply for shoes intersect at a price above the world price, the market opens to free trade with no tariffs or quotas. Which distributional effect is predicted by the standard model?</p>`,
    choices: [
      "Consumer surplus rises, producer surplus falls, and total surplus rises relative to autarky.",
      "Consumer surplus falls, producer surplus rises, and total surplus falls relative to autarky.",
      "Both consumer and producer surplus rise because consumers import at a lower price.",
      "Total surplus is unchanged because imports replace domestic production one-for-one."
    ],
    correctAnswer: 0,
    hint: "Compare the domestic equilibrium price with the world price and recall who benefits from cheaper imports.",
    explanation: `<p>When the world price is below domestic equilibrium, the country imports. Domestic consumers pay the lower world price, so consumer surplus increases. Domestic producers receive a lower price and sell fewer units, so producer surplus decreases. The gains to consumers exceed the losses to producers, so total surplus rises. Hence option A.</p>`
  },
  {
    question: `<p>Suppose the same country later imposes a small per-unit tariff on imported shoes while the world price remains below the domestic autarky price. Ignoring retaliation, which combination of effects is implied by the standard partial-equilibrium analysis?</p>`,
    choices: [
      "Domestic price rises by less than the tariff, imports fall, consumer surplus falls, producer surplus rises, government collects revenue, and there is deadweight loss.",
      "Domestic price stays at the world price because the tariff is paid only by foreign sellers; there is no welfare change.",
      "Domestic price rises by more than the tariff; consumer and producer surplus both rise because foreign sellers absorb all the tariff.",
      "Imports and welfare are unchanged because a tariff differs from a quota."
    ],
    correctAnswer: 0,
    hint: "Remember the wedge: the domestic price rises above the world price by the tariff; triangles of lost gains from trade appear.",
    explanation: `<p>A tariff raises the domestic price above the world price, reducing the quantity imported. Consumers lose surplus from higher price and lower consumption; domestic producers gain somewhat; the government collects tariff revenue on imports at the new quantity. The net effect is a deadweight loss equal to the two standard triangles. The price does not remain at the old world price, nor does it overshoot the tariff.</p>`
  },
  {
    question: `<p>The government replaces a previously revenue-raising tariff on sugar with an import quota set to permit exactly the same volume of imports as occurred under the tariff. Licenses are handed free to a small number of politically connected importers who then resell quota rights. Holding everything else the same, how do national welfare components change relative to the tariff outcome?</p>`,
    choices: [
      "Consumer surplus rises and producer surplus falls because quotas always lower price relative to tariffs.",
      "Total surplus is the same, but tariff revenue is replaced by quota rents that accrue to license holders.",
      "Total surplus rises because quotas eliminate deadweight loss triangles.",
      "Producer surplus falls because domestic firms now face more foreign competition."
    ],
    correctAnswer: 1,
    hint: "Compare where the money goes: to the treasury under a tariff vs to private holders under a quota at the same quantity.",
    explanation: `<p>With the quota sized to replicate the tariff’s import quantity, the domestic price and quantities are the same. Consumer and producer surplus are unchanged relative to the tariff. The difference is fiscal: tariff revenue that previously went to the government is now captured as quota rents by license holders. Thus total surplus is unchanged if licenses go to domestic residents; the distribution shifts from the treasury to private rent recipients.</p>`
  },
  {
    question: `<p>Local artisans sell hand-thrown pottery. In the week after a sudden tourist surge, output rises only modestly because kilns and trained labor are fixed. Six months later, after new kilns arrive and apprentices are trained, output responds strongly to the same price. What does this indicate about the price elasticity of supply in the short run versus the long run?</p>`,
    choices: [
      "Supply is relatively inelastic in the short run and more elastic in the long run.",
      "Supply is equally elastic in both horizons because technology does not change.",
      "Supply is more elastic in the short run because producers can instantly expand capacity.",
      "Supply becomes perfectly elastic in the long run for any artisanal good."
    ],
    correctAnswer: 0,
    hint: "Capacity constraints bind in the short run; adjustment increases responsiveness over time.",
    explanation: `<p>With fixed kilns and limited skilled labor, quantity supplied cannot rise much immediately, so short-run supply is relatively inelastic. Over time, producers can add capital and train workers, making quantity more responsive to price—greater elasticity in the long run. Perfect elasticity is not implied.</p>`
  },
  {
    question: `<p>In a well-functioning competitive market with no externalities, price controls, or information failures, what allocation property does the equilibrium exhibit with respect to total surplus?</p>`,
    choices: [
      "It maximizes total surplus because marginal benefit equals marginal cost at the equilibrium quantity.",
      "It minimizes total surplus by driving price to marginal cost.",
      "It makes consumer and producer surplus equal in size.",
      "It eliminates producer surplus entirely because competition is intense."
    ],
    correctAnswer: 0,
    hint: "Recall how the intersection of demand and supply relates to marginal values on both sides of the market.",
    explanation: `<p>Demand reflects marginal willingness to pay (marginal benefit) and supply reflects marginal opportunity cost (marginal cost). At competitive equilibrium, these are equal at the traded quantity, so all units with MB ≥ MC are produced and none with MB < MC are produced. This maximizes the sum of consumer and producer surplus. Equality of the two surpluses is not required.</p>`
  },
  {
    question: `<p>A smartphone company cuts the list price of its current model by 15% to clear inventory before launching a new model. Over the next week, sales per day increase substantially, holding consumer incomes and tastes fixed. Which description matches what changed on the demand diagram?</p>`,
    choices: [
      "A movement along the demand curve to a higher quantity demanded at a lower price",
      "A rightward shift of demand due to higher incomes",
      "A leftward shift of demand because expectations about the new model lowered preferences",
      "A rightward shift of demand due to a larger number of buyers"
    ],
    correctAnswer: 0,
    hint: "When the good’s own price changes (with all else constant), the curve does not shift.",
    explanation: `<p>The firm cut the price of the smartphone itself; other determinants stayed fixed. That creates a movement along the existing demand curve (from a higher price–lower quantity point to a lower price–higher quantity point). No shift is implied by the information provided.</p>`
  },
  {
    question: `<p>Which scenario would tend to make the price elasticity of demand for a particular brand of sparkling water <em>larger</em> in magnitude?</p>`,
    choices: [
      "Fewer close substitutes are available and the purchase is a tiny share of income.",
      "More time passes after a price change and many close substitutes exist.",
      "The brand is addictive and habit-forming, reducing response to price.",
      "The product is a small, routine purchase that consumers do not track."
    ],
    correctAnswer: 1,
    hint: "Think about substitutes, time horizon, and budget share as classic drivers of elasticity.",
    explanation: `<p>Elasticity is larger when consumers can switch to close substitutes and when they have more time to adjust. If the item takes a big budget share, consumers also tend to be more responsive. The other options describe conditions that make demand less elastic.</p>`
  },
  {
    question: `<p>A binding price ceiling is imposed below the previous competitive equilibrium price in the market for a common antibiotic. Ignoring black markets and rationing costs, which distributional and efficiency effects follow immediately?</p>`,
    choices: [
      "Consumer surplus necessarily rises for all consumers and total surplus rises.",
      "Consumer surplus may rise for consumers who obtain the good at the lower price, producer surplus falls, and total surplus falls due to deadweight loss.",
      "Producer surplus rises because producers sell out quickly at the lower price.",
      "Total surplus is unchanged because the quantity traded is unchanged."
    ],
    correctAnswer: 1,
    hint: "Consider both the lower price and the lower quantity traded under a binding ceiling.",
    explanation: `<p>A binding ceiling lowers the price but also restricts the quantity traded below the efficient level. Some consumers who obtain the good benefit from the lower price, but others are rationed out entirely; producer surplus falls. The reduction in mutually beneficial trades creates deadweight loss, so total surplus declines relative to the competitive benchmark.</p>`
  },
  {
    question: `<p>The government imposes a binding quantity quota below the competitive equilibrium quantity in the ride-sharing market, limiting the number of rides per night. Fares are allowed to adjust freely within the quota. What happens to the market price and welfare components relative to the no-quota equilibrium?</p>`,
    choices: [
      "Price falls and total surplus rises because rides are safer.",
      "Price rises to clear the lower quantity; consumer surplus falls, producer surplus may rise or fall for remaining firms, and total surplus falls due to deadweight loss.",
      "Price is unchanged because quantity, not price, is controlled; welfare is unchanged.",
      "Price rises and total surplus rises because producers earn more per ride."
    ],
    correctAnswer: 1,
    hint: "With a quota below \\(Q^*\\), the price must adjust so that quantity demanded equals the capped quantity.",
    explanation: `<p>A binding quota restricts quantity below the efficient level. To ration the scarce rides, the market price rises. Consumers lose surplus from both higher price and fewer rides; producers that receive permits may earn more per ride, but the total number of trades is smaller, creating deadweight loss. Therefore, total surplus falls compared with the competitive outcome.</p>`
  },
  {
    question: `<p>For high-quality wheat, the small open economy’s autarky price is below the world price. After opening to free trade, what pattern of trade and welfare changes will occur under the standard model?</p>`,
    choices: [
      "The country imports wheat; consumer surplus rises and producer surplus falls.",
      "The country exports wheat; producer surplus rises and consumer surplus falls; total surplus rises.",
      "No trade occurs because the world price is higher than at home.",
      "Both consumer and producer surplus rise since the world price is above the domestic price."
    ],
    correctAnswer: 1,
    hint: "Compare domestic autarky price with world price to infer import vs export status.",
    explanation: `<p>With a world price above the domestic autarky price, domestic producers can sell at a higher price abroad, so the country exports. Domestic consumers now face a higher price, so their surplus falls; producers gain; the gains to trade exceed the losses, so total surplus rises overall.</p>`
  },
  {
    question: `<p>City officials consider a per-ride tax on ride-share trips. Pilot data show riders are very sensitive to price changes when late-night transit is available (many substitutes), while drivers can reallocate their time to other gigs only gradually. If the tax is implemented immediately, which group will bear more of the economic burden in the short run?</p>`,
    choices: [
      "Riders, because demand is more elastic than supply",
      "Drivers, because supply is less elastic than demand",
      "Both equally, because statutory incidence determines burden",
      "Neither, because companies will absorb the tax entirely"
    ],
    correctAnswer: 1,
    hint: "Burden falls more on the side that is less able to adjust quantity in response to the tax wedge.",
    explanation: `<p>Short-run rider demand is relatively elastic (many substitutes late at night), while driver supply is relatively inelastic (limited near-term alternatives). The less elastic side bears more of the burden, so drivers absorb a larger share through lower net earnings per ride. Statutory incidence is not decisive.</p>`
  },
  {
    question: `<p>Along a straight-line (linear) demand curve from intercept to intercept, how does the price elasticity of demand change as price falls and quantity increases?</p>`,
    choices: [
      "Elasticity is constant at every point because the curve is linear.",
      "Elasticity falls in magnitude from elastic at high prices to inelastic at low prices, equaling one at the midpoint.",
      "Elasticity rises in magnitude as price falls because consumers buy more.",
      "Elasticity equals zero at every point because slope is constant."
    ],
    correctAnswer: 1,
    hint: "Recall the relationship between elasticity and the ratio of price to quantity, not just slope.",
    explanation: `<p>Elasticity on a linear demand curve varies because it depends on \\((P/Q)\\times\\)slope. At high prices and low quantities the ratio \\(P/Q\\) is large, making demand elastic in magnitude; at low prices and high quantities, \\(P/Q\\) is small, making demand inelastic. The midpoint has unit elasticity. Linearity of slope does not make elasticity constant.</p>`
  },
  {
    question: `<p>Suppose a new cultivation method reduces the cost of producing avocados (affecting supply) just as a dietary trend increases consumer willingness to pay for avocado toast (affecting demand). In the short run with competitive pricing, which outcome is guaranteed?</p>`,
    choices: [
      "Equilibrium quantity rises, while the effect on equilibrium price is ambiguous.",
      "Equilibrium price rises, while the effect on equilibrium quantity is ambiguous.",
      "Both equilibrium price and quantity fall because producers flood the market.",
      "Both equilibrium price and quantity rise with certainty."
    ],
    correctAnswer: 0,
    hint: "Ask how each shock affects quantity and whether their effects on price reinforce or offset each other.",
    explanation: `<p>A supply increase (right shift) and a demand increase (right shift) both raise equilibrium quantity, so quantity must rise. Price is pushed down by the supply increase and up by the demand increase, so the net price effect is ambiguous without relative magnitudes. Hence only the quantity prediction is certain.</p>`
  },
  {
    question: `<p>A student allocates a snack budget between energy bars and fruit cups. At the current bundle, the next energy bar would add 18 utils and costs $3, while the next fruit cup would add 14 utils and costs $2. The student is buying positive amounts of both goods. According to the utility-maximizing rule, what adjustment raises total utility?</p>`,
    choices: [
      "Buy more energy bars and fewer fruit cups because energy bars have higher marginal utility per dollar.",
      "Buy more fruit cups and fewer energy bars because fruit cups have higher marginal utility per dollar.",
      "No change is needed because marginal utilities are positive for both goods.",
      "Split the budget evenly across goods because that is always optimal."
    ],
    correctAnswer: 1,
    hint: "Compute \\(MU/P\\) for each good; reallocate toward the higher figure.",
    explanation: `<p>\\(MU/P\\) for energy bars is \\(18/3=6\\) utils per dollar; for fruit cups it is \\(14/2=7\\) utils per dollar. Because the next dollar spent on fruit cups yields more utility, the student should buy more fruit cups and fewer energy bars until \\(MU/P\\) equalizes across goods at the optimum.</p>`
  },
  {
    question: `<p>A new environmental standard requires breweries to install a filtration device that increases the per-unit cost of each batch. The technology does not change demand for beer. In the standard model, what immediate market effects should be expected once the regulation is enforced in a competitive industry?</p>`,
    choices: [
      "Supply shifts left, equilibrium price rises, equilibrium quantity falls, and there is no deadweight loss if the regulation corrects an externality equal to its marginal cost.",
      "Demand shifts left, equilibrium price and quantity both fall, and producer surplus rises.",
      "Supply shifts right because filtration improves quality, price falls, and quantity rises.",
      "Neither curve shifts because regulations are nonmarket phenomena."
    ],
    correctAnswer: 0,
    hint: "Treat the rule as a per-unit cost increase; then consider efficiency only relative to external benefits.",
    explanation: `<p>Requiring cost-raising equipment acts like an increase in marginal cost, shifting supply left (up). With demand unchanged, the new competitive equilibrium has a higher price and lower quantity. Whether there is a deadweight loss depends on externalities: if the regulation internalizes a marginal harm exactly equal to its cost, the allocation can be efficient despite lower private surplus; otherwise, a wedge can create DWL. The immediate competitive effects are the standard left shift of supply.</p>`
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