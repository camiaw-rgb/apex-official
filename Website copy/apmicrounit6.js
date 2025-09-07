const questions = [
  {
    question: `<p>A small steel mill sells in competitive output and input markets. It chooses its private profit-maximizing quantity where its marginal private cost (MPC) of making the last ton of steel equals the market price of steel. However, each ton of steel creates airborne soot that nearby residents must clean up, and no one pays them back. Let the marginal external cost (MEC) of soot be positive and rising with output, so the marginal social cost (MSC) of steel is \\(\\text{MSC}=\\text{MPC}+\\text{MEC}\\). If nothing else changes and the firm keeps optimizing privately, how will the market outcome compare to the socially efficient outcome that a benevolent planner would pick?</p>`,
    choices: [
      "The market quantity is too high and the market price is too low, because producers ignore \\(\\text{MEC}\\) and therefore stop where \\(\\text{MPC}=P\\) rather than where \\(\\text{MSC}=\\text{MSB}\\).",
      "The market quantity is exactly efficient because the firm already set cost equal to price, which is the same as setting social cost equal to social benefit.",
      "The market quantity is too low and the market price is too high, because producers internalize more costs than society wants.",
      "Efficiency cannot be determined without a diagram; there is no way to compare private and social outcomes with words alone."
    ],
    correctAnswer: 0,
    hint: "Negative production externality means the private decision maker ignores part of the cost. Compare \\(\\text{MPC}\\) with \\(\\text{MSC}\\).",
    explanation: `<p>With a negative production externality, society's true cost of the last unit is \\(\\text{MSC}=\\text{MPC}+\\text{MEC}\\) which exceeds the firm’s private \\(\\text{MPC}\\). The firm hires inputs and produces until \\(\\text{MPC}=P\\), not until \\(\\text{MSC}=\\text{MSB}=P\\) (in perfect competition). So it produces <em>too much</em> at a <em>too low</em> price relative to the socially efficient point. That matches choice A.</p>`
  },

  // 2 — Interpreting externality wedges (conceptual)
  {
    question: `<p>Consider a market with linear demand that represents marginal social benefit \\(\\text{MSB}\\) and an upward-sloping private supply that represents marginal private cost \\(\\text{MPC}\\). Suppose a negative externality means \\(\\text{MSC}\\) lies above \\(\\text{MPC}\\) by the amount of \\(\\text{MEC}\\) at each quantity. If the competitive market is left alone, which statement correctly describes the relation among the privately chosen quantity \\(Q_p\\), the socially efficient quantity \\(Q_e\\), and the Pigovian per-unit tax \\(t^*\\) that would restore efficiency?</p>`,
    choices: [
      "We have \\(Q_p>Q_e\\), and a corrective tax set to \\(t^*=\\text{MEC}\\) evaluated at \\(Q_e\\) shifts the private supply up to coincide with \\(\\text{MSC}\\) so the market moves to \\(Q_e\\).",
      "We have \\(Q_p=Q_e\\), and any corrective tax would create deadweight loss because the market was already perfect.",
      "We have \\(Q_p<Q_e\\), and a corrective subsidy set to \\(t^*\\) pushes quantity down to \\(Q_e\\).",
      "We have \\(Q_p>Q_e\\), and a price floor achieves efficiency by keeping the price high without changing marginal conditions."
    ],
    correctAnswer: 0,
    hint: "A negative externality pushes \\(\\text{MSC}\\) above \\(\\text{MPC}\\). Efficiency requires equating \\(\\text{MSB}\\) and \\(\\text{MSC}\\).",
    explanation: `<p>With a negative externality, the unregulated market produces \\(Q_p\\) where \\(\\text{MSB}=\\text{MPC}\\), which is to the right of the efficient \\(Q_e\\) where \\(\\text{MSB}=\\text{MSC}\\). A per-unit Pigovian tax equal to \\(\\text{MEC}\\) at the efficient quantity shifts \\(\\text{MPC}\\) up to \\(\\text{MSC}\\) and moves the market to \\(Q_e\\). Choice A is correct.</p>`
  },

  // 3 — Positive externality and subsidies (conceptual)
  {
    question: `<p>A city is considering a per-unit subsidy for flu shots. Each shot provides a private marginal benefit to the vaccinated person, but also a spillover marginal external benefit \\(\\text{MEB}\\) to others (less spread). The clinic’s marginal cost equals marginal private cost. If the goal is the socially efficient number of shots today (not future R&D), which policy best targets the wedge between private and social benefit?</p>`,
    choices: [
      "Provide a per-unit subsidy equal to \\(\\text{MEB}\\) evaluated at the efficient quantity so that \\(\\text{MSB} = \\text{MB} + \\text{MEB}\\) is internalized.",
      "Impose a per-unit tax equal to \\(\\text{MEB}\\) to discourage overuse of shots.",
      "Set a binding price ceiling below marginal cost to ensure access.",
      "Do nothing because positive externalities never create inefficiency."
    ],
    correctAnswer: 0,
    hint: "Positive consumption externality means private demand is too low relative to social benefit.",
    explanation: `<p>When there is a positive externality, the unregulated market provides too few shots because private demand reflects only \\(\\text{MB}\\), not \\(\\text{MSB}=\\text{MB}+\\text{MEB}\\). A per-unit subsidy equal to \\(\\text{MEB}\\) at \\(Q_e\\) aligns private decisions with social benefits. Choice A is correct.</p>`
  },

  // 4 — Policy instruments for externalities (conceptual)
  {
    question: `<p>A regulator can choose between a per-unit Pigovian tax or a tradable-permit cap that fixes quantity at the efficient \\(Q_e\\) to correct a negative production externality. Assuming the regulator can measure \\(Q_e\\) accurately but faces uncertainty about firms’ marginal abatement costs, which general statement is most defensible for an AP Micro level analysis?</p>`,
    choices: [
      "Either instrument can achieve efficiency in principle: a tax targets prices to induce \\(Q_e\\), while a cap targets quantity directly; both internalize \\(\\text{MEC}\\) when correctly calibrated.",
      "Only taxes can ever work; quantity policies cannot address externalities.",
      "Only quantity caps can ever work; taxes cannot address externalities.",
      "Neither tool can work because private markets always defeat regulation."
    ],
    correctAnswer: 0,
    hint: "Both a price on the externality and a hard cap can line up \\(\\text{MSB}\\) and \\(\\text{MSC}\\) when set correctly.",
    explanation: `<p>In theory, a tax set at the right per-unit level or a cap set at the right total quantity can both reach \\(Q_e\\). AP students should recognize both tools as viable ways to internalize \\(\\text{MEC}\\) when properly designed. Choice A captures that idea.</p>`
  },

  // 5 — Public goods and vertical summation (conceptual)
  {
    question: `<p>A city considers funding a nonrival, nonexcludable fireworks show. Three residents value the same show. For public goods, society adds up individual marginal willingness to pay <em>vertically</em> at each quantity of the public good. Why do we vertically sum their marginal benefit curves to find \\(\\text{MSB}\\) for the single shared display?</p>`,
    choices: [
      "Because each resident consumes the <em>same</em> quantity of the public good, so marginal benefits at that single quantity add up across people.",
      "Because public goods are excludable so you must pay to enter.",
      "Because vertical addition is always used for any good, private or public.",
      "Because marginal cost is zero for public goods so summation choices do not matter."
    ],
    correctAnswer: 0,
    hint: "Think about everyone watching <em>the same</em> show: same Q, different valuations.",
    explanation: `<p>For a pure public good, everyone consumes the same quantity. Social marginal benefit at that common quantity equals the sum of individual marginal benefits, which is found by vertical addition. That is why we vertically sum for \\(\\text{MSB}\\). Choice A is correct.</p>`
  },

  // 6 — Public good: compute efficient quantity (math)
  {
    question: `<p>Two neighbors value neighborhood security patrols (a public good). Resident A’s marginal benefit is \\(\\text{MB}_A=100-2Q\\), resident B’s is \\(\\text{MB}_B=80-2Q\\), where \\(Q\\) is the number of patrol hours (same \\(Q\\) for everyone). The patrol provider’s marginal cost is constant at \\(\\text{MC}=120\\). What is the socially efficient \\(Q_e\\)?</p>`,
    choices: [
      "\\(Q_e=15\\)",
      "\\(Q_e=10\\)",
      "\\(Q_e=20\\)",
      "\\(Q_e=30\\)"
    ],
    correctAnswer: 0,
    hint: "For a public good, set \\(\\text{MSB}=\\text{MB}_A+\\text{MB}_B\\) equal to \\(\\text{MC}\\): \\((100-2Q)+(80-2Q)=120\\).",
    explanation: `<p>\\(\\text{MSB}=180-4Q\\). Set \\(180-4Q=120\\Rightarrow4Q=60\\Rightarrow Q=15\\). So \\(Q_e=15\\). Choice A is correct.</p>`
  },

  // 7 — Pigovian tax from linear curves (math)
  {
    question: `<p>Suppose demand is \\(P=100-2Q\\). Private supply (\\(\\text{MPC}\\)) is \\(P=20+Q\\). The marginal external cost is \\(\\text{MEC}=Q\\), so \\(\\text{MSC}=20+2Q\\). What per-unit Pigovian tax on sellers would lead the competitive market to produce the efficient quantity?</p>`,
    choices: [
      "\\(t^*=20\\)",
      "\\(t^*=10\\)",
      "\\(t^*=\\dfrac{80}{3}\\approx26.67\\)",
      "\\(t^*=Q_p\\) which is not a number"
    ],
    correctAnswer: 0,
    hint: "Compute \\(Q_e\\) from \\(100-2Q=20+2Q\\). Then \\(t^*\\) equals \\(\\text{MEC}\\) at \\(Q_e\\).",
    explanation: `<p>Efficient quantity: \\(100-2Q=20+2Q\\Rightarrow80=4Q\\Rightarrow Q_e=20\\). The corrective tax equals \\(\\text{MEC}\\) at \\(Q_e\\): \\(t^*=\\text{MEC}(20)=20\\). Choice A is correct.</p>`
  },

  // 8 — DWL after optimal Pigovian tax (math reasoning)
  {
    question: `<p>Using the same market as above, suppose the government imposes a per-unit tax \\(t=20\\) (exactly equal to \\(\\text{MEC}\\) at \\(Q_e\\)). After the tax, what is the deadweight loss <em>from the externality plus policy</em> relative to the socially efficient benchmark?</p>`,
    choices: [
      "Zero, because the tax aligns private incentives with social costs at \\(Q_e\\).",
      "Positive, because any tax creates a triangle loss in quantity.",
      "Negative, because taxes create extra surplus.",
      "Undefined without a diagram."
    ],
    correctAnswer: 0,
    hint: "If the tax exactly internalizes the externality, the market produces \\(Q_e\\).",
    explanation: `<p>A correctly calibrated Pigovian tax removes the externality’s distortion, making the new outcome efficient. There is tax revenue, but no deadweight loss relative to \\(Q_e\\). Choice A is correct.</p>`
  },

  // 9 — Price ceiling and efficiency (conceptual)
  {
    question: `<p>A city imposes a binding rent ceiling below the competitive equilibrium rent in a market with upward-sloping supply and downward-sloping demand for apartments. For simplicity, ignore quality changes and side payments. Which statement best describes the efficiency and distribution effects?</p>`,
    choices: [
      "There is a shortage and deadweight loss because mutually beneficial trades between the ceiling quantity and the original equilibrium are blocked; some renters who get apartments pay less, but some landlords and excluded renters lose.",
      "There is no shortage because landlords must still supply the same number of units and everyone pays less.",
      "There is a surplus of apartments because at lower prices sellers want to bring more units to market.",
      "Total surplus rises because consumers always win when prices fall."
    ],
    correctAnswer: 0,
    hint: "Think about quantity supplied vs quantity demanded at a price set <em>below</em> equilibrium.",
    explanation: `<p>A binding price ceiling keeps price below equilibrium. Quantity demanded rises, quantity supplied falls: a shortage results, and some mutually beneficial trades no longer occur. That creates deadweight loss even though some renters who obtain apartments pay less. Choice A is correct.</p>`
  },

  // 10 — Regulating a monopolist’s price (conceptual)
  {
    question: `<p>A regulator caps a monopolist’s price at the level where the firm’s marginal cost (MC) intersects the market demand curve (ignore fixed costs). Compared to the unregulated monopoly’s price and output, what happens to efficiency?</p>`,
    choices: [
      "Output increases toward the competitive/efficient level and deadweight loss shrinks or vanishes, because pricing at MC aligns price with marginal social cost.",
      "Output decreases and deadweight loss increases because regulation always makes things worse.",
      "Nothing changes because a monopolist will ignore any regulation.",
      "Producer surplus rises and consumer surplus falls unambiguously."
    ],
    correctAnswer: 0,
    hint: "At the efficient point in a simple model, \\(P=MC\\).",
    explanation: `<p>Monopoly sets \\(MR=MC\\) which yields \\(P&gt;MC\\) and underproduction. A cap at \\(P=MC\\) pushes output up to the efficient quantity (assuming no natural monopoly complications). Deadweight loss falls and may vanish. Choice A is correct.</p>`
  },

  // 11 — Tax incidence intuition (conceptual)
  {
    question: `<p>A per-unit tax is imposed in a competitive market. Demand is relatively inelastic and supply is relatively elastic. Without doing algebra, who bears more of the economic burden of the tax in the short run, and why?</p>`,
    choices: [
      "Buyers bear more because the side that is less elastic has fewer quantity adjustments available and so absorbs more of the price wedge.",
      "Sellers bear more because they collect the tax and send it to the government.",
      "Burden is always split 50–50 regardless of elasticities.",
      "Sellers bear more because they dislike taxes more than buyers do."
    ],
    correctAnswer: 0,
    hint: "Tax legal incidence (who remits) is not the same as economic incidence (who bears the burden).",
    explanation: `<p>With relatively inelastic demand, buyers reduce quantity little when price rises, so price paid by buyers rises more. The less elastic side bears more economic burden. Choice A is correct.</p>`
  },

  // 12 — Income vs wealth inequality (conceptual)
  {
    question: `<p>Policymakers debate inequality. Some measures track income (flows each year); others track wealth (accumulated assets). If a policy taxes large inheritances and uses the revenue for need-based scholarships, what is the most direct predicted effect on commonly used inequality measures?</p>`,
    choices: [
      "Wealth inequality tends to fall more directly, while income inequality may also fall if the scholarships increase future earnings of recipients.",
      "Income inequality rises because taxing inheritances discourages work.",
      "Neither measure changes because transfers do not affect inequality metrics.",
      "Both measures rise automatically because taxes reduce GDP."
    ],
    correctAnswer: 0,
    hint: "Think about what inheritance taxes target, and how education subsidies affect lifetime earnings.",
    explanation: `<p>Inheritance taxes target stock wealth at the top; scholarships can boost human capital and later incomes for recipients. That tends to reduce wealth inequality and may reduce income inequality over time. Choice A is best.</p>`
  },

  // 13 — Lorenz curve and Gini (conceptual)
  {
    question: `<p>Country X’s Lorenz curve shifts closer to the 45-degree line over a decade, while total income grows. What does this imply for the Gini coefficient and relative inequality, holding measurement methods constant?</p>`,
    choices: [
      "The Gini coefficient falls because the Lorenz curve closer to the line of equality means a more equal distribution of income shares.",
      "The Gini coefficient rises because total income grew.",
      "The Gini coefficient is unchanged because growth cancels distribution changes.",
      "Impossible to tell without exact numbers; the Lorenz curve is unrelated to Gini."
    ],
    correctAnswer: 0,
    hint: "Gini measures the area between the Lorenz curve and the 45-degree line.",
    explanation: `<p>When the Lorenz curve moves toward the line of equality, the area between them shrinks. That means the Gini coefficient falls, indicating less inequality by share. Choice A is correct.</p>`
  },

  // 14 — Classifying goods (conceptual)
  {
    question: `<p>A toll road during uncongested hours is excludable (you can be kept out without paying) but nonrival (your entry does not slow others). During rush hour, it becomes excludable and rival (your entry slows others). What are the correct classifications in these two cases?</p>`,
    choices: [
      "Uncongested: club good; congested: private good.",
      "Uncongested: public good; congested: common resource.",
      "Uncongested: private good; congested: public good.",
      "Uncongested: common resource; congested: club good."
    ],
    correctAnswer: 0,
    hint: "Excludability plus nonrivalry is a club good; excludable + rival is a private good.",
    explanation: `<p>Uncongested toll roads are excludable and nonrival → club goods. Congested toll roads are excludable and rival → private goods. Choice A is correct.</p>`
  },

  // 15 — Common access resources (conceptual)
  {
    question: `<p>An open-access fishery is nonexcludable in practice and rival in use. Each boat considers only its private catch cost, ignoring how its extra effort lowers the stock for others. Which intervention most directly addresses the “tragedy of the commons” while preserving production?</p>`,
    choices: [
      "Create property-like rights (e.g., tradable individual quotas) that cap total catch at the efficient level and allow fishermen to trade rights.",
      "Set a price ceiling on fish to make them affordable.",
      "Eliminate all fishing to avoid risk.",
      "Subsidize boat fuel to help workers compete."
    ],
    correctAnswer: 0,
    hint: "You want to align private choices with the social constraint on total catch.",
    explanation: `<p>Tradable catch shares or quotas internalize the shared-stock constraint by capping total catch at the efficient level and letting rights trade to the highest-value users. Choice A is correct.</p>`
  },

  // 16 — Club goods and pricing (conceptual)
  {
    question: `<p>A streaming platform is excludable and (up to server capacity) nonrival. If marginal cost of an extra viewer is near zero but fixed costs are large, which pricing/regulatory idea best promotes efficiency while covering costs?</p>`,
    choices: [
      "Allow two-part tariffs: a fixed access fee plus a near-zero per-unit price, which can mimic efficient marginal pricing while funding fixed costs.",
      "Force a high per-stream price equal to average cost to cover expenses on each view.",
      "Ban subscription fees and require per-view pricing only.",
      "Tax each additional stream heavily to prevent overuse."
    ],
    correctAnswer: 0,
    hint: "With high fixed cost and low marginal cost, efficient usage pricing is low at the margin.",
    explanation: `<p>Two-part tariffs let the firm set low marginal prices (efficient for nonrival use) and recover fixed costs through the access fee. Choice A is correct.</p>`
  },

  // 17 — Positive externality: compute needed subsidy (math)
  {
    question: `<p>Education has private demand \\(P=50-Q\\) and marginal external benefit \\(\\text{MEB}=0.5Q\\). The private supply (marginal private cost) is \\(P=10+Q\\). What per-unit subsidy \\(s\\) on buyers (a vertical upward shift of demand) would move the market to the efficient quantity?</p>`,
    choices: [
      "\\(s\\approx13.33\\)",
      "\\(s=10\\)",
      "\\(s=20\\)",
      "\\(s\\approx6.67\\)"
    ],
    correctAnswer: 0,
    hint: "Find \\(Q_e\\) where \\(\\text{MSB}=(50-Q)+0.5Q=50-0.5Q\\) equals \\(10+Q\\). Then \\(s=\\text{MEB}(Q_e)\\).",
    explanation: `<p>Efficient: \\(50-0.5Q=10+Q\\Rightarrow40=1.5Q\\Rightarrow Q_e=26.67\\). Then \\(s=\\text{MEB}(Q_e)=0.5(26.67)\\approx13.33\\). Choice A is correct.</p>`
  },

  // 18 — Coase theorem (conceptual)
  {
    question: `<p>A restaurant’s outdoor music bothers nearby residents. If property rights are clear (either the restaurant has the right to play, or residents have the right to quiet) and the number of parties is small with very low bargaining costs, what does the Coase theorem predict about the final outcome?</p>`,
    choices: [
      "The parties can bargain to an efficient level of music/noise regardless of who initially holds the right, though transfers may flow between them.",
      "Efficiency requires the government to set a command-and-control decibel limit; bargaining cannot help.",
      "The outcome will always be silence because externalities cannot be priced.",
      "The louder party always wins because they can threaten others."
    ],
    correctAnswer: 0,
    hint: "Low transaction costs + well-defined rights → private bargaining can internalize the externality.",
    explanation: `<p>Coase’s insight is that when bargaining is feasible and rights are clear, parties can negotiate to efficiency (set the marginal conditions right), with side payments redistributing but not changing the efficient level. Choice A is correct.</p>`
  },

  // 19 — Quantity target vs tax (conceptual)
  {
    question: `<p>A regulator knows the socially efficient quantity \\(Q_e\\) of a pollutant but is uncertain about firms’ exact abatement cost curves. Which statement is reasonable at the AP level when choosing a policy instrument?</p>`,
    choices: [
      "Setting a total cap of \\(Q_e\\) via tradable permits hits the quantity target directly; a per-unit tax can also work if calibrated, but missing the tax level risks missing \\(Q_e\\).",
      "A tax is the only tool that can ever achieve \\(Q_e\\).",
      "A quota is the only tool that can ever achieve \\(Q_e\\).",
      "Neither tool can work in the presence of uncertainty."
    ],
    correctAnswer: 0,
    hint: "Quantity instruments fix Q; price instruments fix price hoping Q lines up.",
    explanation: `<p>If \\(Q_e\\) is known with confidence, a cap at \\(Q_e\\) (tradable permits) ensures the aggregate quantity. A tax can also work, but only if it is set at the right level. Choice A fits.</p>`
  },

  // 20 — Government failure (conceptual)
  {
    question: `<p>Even when externalities or market power exist, government intervention can miss the target. Which example best matches the idea of “government failure”?</p>`,
    choices: [
      "A subsidy designed to expand training is captured by firms that would have trained workers anyway, creating little extra output but costing taxpayers.",
      "A Pigovian tax exactly equal to marginal external cost at \\(Q_e\\) eliminates deadweight loss.",
      "An information campaign reveals true product risks, improving consumer choices.",
      "A competitive market reaches \\(P=MC\\) without regulation."
    ],
    correctAnswer: 0,
    hint: "Think about misaligned incentives, poor information, or capture that wastes resources.",
    explanation: `<p>Government failure occurs when intervention produces little gain or creates extra distortions. A captured subsidy that pays for actions that would have happened anyway is a classic waste. Choice A is correct.</p>`
  },

  // 21 — Monopoly with a negative externality (conceptual nuance)
  {
    question: `<p>Suppose a firm has monopoly power <em>and</em> its production creates a negative externality. The unregulated monopoly already produces less than the competitive quantity. If a regulator wants the socially efficient quantity, how does the size of a corrective per-unit tax typically compare with the Pigovian tax that would be needed under perfect competition?</p>`,
    choices: [
      "It is typically smaller because monopoly underproduction partly offsets the overproduction from the externality.",
      "It is identical because externalities are independent of market structure.",
      "It is larger because you must fight both monopoly power and the externality with one tool.",
      "It cannot be determined at all; taxes never help monopolies."
    ],
    correctAnswer: 0,
    hint: "Combine two distortions: monopoly restricts output; negative externality pushes toward too much output.",
    explanation: `<p>Monopoly tends to underproduce relative to \\(P=MC\\). A negative externality pushes toward too much output relative to \\(\\text{MSC}=\\text{MSB}\\). Offsetting forces often imply a smaller corrective tax is needed than under perfect competition. Choice A is the AP-level intuition.</p>`
  },

  // 22 — Ceiling DWL with linear curves (math)
  {
    question: `<p>Demand: \\(P=80-2Q\\). Supply: \\(P=20+Q\\). Competitive equilibrium is \\(Q^*=20\\), \\(P^*=40\\). The city sets a price ceiling at \\(P_c=30\\) (binding). Quantity demanded is \\(Q_d=(80-30)/2=25\\). Quantity supplied is \\(Q_s=30-20=10\\). The market trades \\(Q=10\\). What is the deadweight loss (DWL) from the ceiling relative to \\(Q^*\\)?</p>`,
    choices: [
      "\\(\\text{DWL}=150\\)",
      "\\(\\text{DWL}=100\\)",
      "\\(\\text{DWL}=75\\)",
      "\\(\\text{DWL}=200\\)"
    ],
    correctAnswer: 0,
    hint: "Integrate the wedge between willingness to pay and marginal cost from \\(Q=10\\) to \\(Q=20\\): it’s a triangle.",
    explanation: `<p>At \\(Q=10\\), \\(P_d=80-2(10)=60\\) and \\(P_s=20+10=30\\). The wedge over the not-traded units shrinks linearly to 0 at \\(Q=20\\). Triangle area: \\(\\tfrac{1}{2}\\times(20-10)\\times(60-30)=\\tfrac{1}{2}\\times10\\times30=150\\). Choice A is correct.</p>`
  },

  // 23 — Numeric tax incidence (math)
  {
    question: `<p>Demand: \\(P=100-2Q\\). Supply: \\(P=20+Q\\). A per-unit tax \\(t=30\\) is levied on sellers. Find the new quantity \\(Q_t\\), the price buyers pay \\(P_b\\), and the price sellers keep \\(P_s\\).</p>`,
    choices: [
      "\\(Q_t\\approx16.67\\), \\(P_b\\approx66.67\\), \\(P_s\\approx36.67\\)",
      "\\(Q_t\\approx20.00\\), \\(P_b\\approx60.00\\), \\(P_s\\approx30.00\\)",
      "\\(Q_t\\approx16.67\\), \\(P_b\\approx46.67\\), \\(P_s\\approx16.67\\)",
      "\\(Q_t\\approx26.67\\), \\(P_b\\approx46.67\\), \\(P_s\\approx16.67\\)"
    ],
    correctAnswer: 0,
    hint: "Buyers face demand; sellers face \\(P_s=P_b-t\\). Solve \\(100-2Q=(20+Q)+30\\).",
    explanation: `<p>Set \\(100-2Q=50+Q\\Rightarrow50=3Q\\Rightarrow Q_t=16.67\\). Then \\(P_b=100-2(16.67)=66.67\\). Sellers keep \\(P_s=P_b-30=36.67\\). Choice A matches.</p>`
  },

  // 24 — Interpreting inequality evidence (conceptual)
  {
    question: `<p>Analysts report that median household income rose, but the top 1% share of total wealth also rose. Which interpretation best fits these facts?</p>`,
    choices: [
      "Typical (median) households are improving on income flow, while the wealth distribution may be becoming more top-heavy.",
      "Both income and wealth inequality must be falling.",
      "Both income and wealth inequality must be rising.",
      "Inequality measures say nothing about medians; the statements contradict and cannot both be true."
    ],
    correctAnswer: 0,
    hint: "Separate income flows from wealth stocks; both can move differently.",
    explanation: `<p>Median income rising says something about the middle of the income distribution, not about wealth. A higher top wealth share indicates more concentration at the top for assets. These can occur together. Choice A is correct.</p>`
  },

  // 25 — Means-tested transfers and incentives (conceptual)
  {
    question: `<p>A city expands a means-tested cash transfer that phases out as earnings rise, causing some low-income workers to face a high implicit marginal tax rate over a certain earnings range. Which labor-supply effect is a standard concern?</p>`,
    choices: [
      "Some recipients may work fewer hours in the phase-out range because the additional take-home pay from each extra dollar earned is small.",
      "Everyone will always work more because cash transfers make people richer.",
      "Labor supply is unaffected by after-tax wages.",
      "All recipients will immediately drop out of the labor force permanently."
    ],
    correctAnswer: 0,
    hint: "Focus on incentives at the margin: what happens to take-home pay when benefits phase out quickly?",
    explanation: `<p>High implicit marginal tax rates in the phase-out range reduce the return to extra work, potentially lowering hours for some recipients. Choice A states the standard concern.</p>`
  },

  // 26 — Natural monopoly regulation (conceptual)
  {
    question: `<p>A water utility has large fixed costs and declining average total cost over the relevant range (natural monopoly). Compare two regulatory rules: (i) marginal-cost pricing (\\(P=MC\\)) with a taxpayer-funded lump-sum subsidy to cover losses, and (ii) average-cost pricing (\\(P=ATC\\)) with no subsidy. Which is correct about efficiency and finances?</p>`,
    choices: [
      "Rule (i) is allocatively efficient (no DWL) but requires a subsidy; rule (ii) avoids subsidies but leaves some DWL.",
      "Both rules are allocatively efficient and require no subsidies.",
      "Rule (i) creates more DWL than (ii) because subsidies always distort.",
      "Neither rule can cover costs or address DWL."
    ],
    correctAnswer: 0,
    hint: "For a natural monopoly, \\(P=MC\\) is below \\(ATC\\).",
    explanation: `<p>With declining average cost, \\(P=MC\\) is efficient but below \\(ATC\\), so the firm loses money and needs a subsidy. \\(P=ATC\\) allows break-even but prices above MC, causing underconsumption and DWL. Choice A is correct.</p>`
  },

  // 27 — Public good preference revelation (conceptual)
  {
    question: `<p>Why might the market underprovide a pure public good such as flood levees even if everyone wants protection?</p>`,
    choices: [
      "Because individuals have an incentive to free-ride by understating their true willingness to pay, hoping others will fund it while they still benefit.",
      "Because the marginal cost of public goods is infinite.",
      "Because public goods yield no private benefit to anyone.",
      "Because governments are legally forbidden from providing nonrival goods."
    ],
    correctAnswer: 0,
    hint: "Nonexcludability creates a problem for voluntary payment.",
    explanation: `<p>With nonexcludability, people can benefit without paying, so they may understate value and free-ride. As a result, markets underprovide. Choice A is correct.</p>`
  },

  // 28 — Common resource with linear benefits and costs (math)
  {
    question: `<p>Fish demand (marginal private benefit to harvesters) is \\(P=50-Q\\). Private marginal cost of harvesting is constant at \\(\\text{MPC}=10\\). Each unit harvested imposes a constant marginal external cost of \\(\\text{MEC}=10\\) on future stocks/users, so \\(\\text{MSC}=20\\). What are the unregulated quantity \\(Q_p\\), the efficient quantity \\(Q_e\\), and one policy that achieves \\(Q_e\\)?</p>`,
    choices: [
      "\\(Q_p=40\\), \\(Q_e=30\\); a per-unit tax of 10 on harvesters achieves \\(Q_e\\).",
      "\\(Q_p=30\\), \\(Q_e=40\\); a per-unit subsidy of 10 achieves \\(Q_e\\).",
      "\\(Q_p=20\\), \\(Q_e=40\\); a price floor at 20 achieves \\(Q_e\\).",
      "\\(Q_p=40\\), \\(Q_e=20\\); a per-unit subsidy of 10 achieves \\(Q_e\\)."
    ],
    correctAnswer: 0,
    hint: "Unregulated sets \\(50-Q=10\\). Efficient sets \\(50-Q=20\\).",
    explanation: `<p>Unregulated: \\(50-Q=10\\Rightarrow Q_p=40\\). Efficient: \\(50-Q=20\\Rightarrow Q_e=30\\). A tax equal to \\(\\text{MEC}=10\\) shifts private cost up to \\(\\text{MSC}\\) and yields \\(Q_e\\). Choice A is correct.</p>`
  },

  // 29 — Positive externality with constant MEB (math)
  {
    question: `<p>Tutoring has demand \\(P=60-Q\\) and supply \\(P=20+0.5Q\\). Each hour generates a constant \\(\\text{MEB}=10\\). What are the market quantity \\(Q_m\\), the efficient quantity \\(Q_e\\), and the per-unit subsidy that would implement \\(Q_e\\)?</p>`,
    choices: [
      "\\(Q_m\\approx26.67\\), \\(Q_e\\approx33.33\\), subsidy \\(=10\\)",
      "\\(Q_m\\approx33.33\\), \\(Q_e\\approx26.67\\), subsidy \\(=10\\)",
      "\\(Q_m\\approx26.67\\), \\(Q_e\\approx33.33\\), subsidy \\(=5\\)",
      "\\(Q_m\\approx20.00\\), \\(Q_e\\approx40.00\\), subsidy \\(=20\\)"
    ],
    correctAnswer: 0,
    hint: "Market: set \\(60-Q=20+0.5Q\\). Efficient: set \\((60-Q)+10=20+0.5Q\\).",
    explanation: `<p>Market: \\(40=1.5Q\\Rightarrow Q_m=26.67\\). Efficient: \\(70=20+0.5Q\\Rightarrow Q_e=33.33\\). A subsidy equal to \\(\\text{MEB}=10\\) implements \\(Q_e\\). Choice A is correct.</p>`
  },

  // 30 — DWL: tax in monopoly vs competition (conceptual)
  {
    question: `<p>A per-unit tax of the same size is imposed in (i) a perfectly competitive market and (ii) a monopoly market with the same linear demand and cost conditions. Ignoring externalities, which is generally true about deadweight loss from the tax?</p>`,
    choices: [
      "DWL can be larger under monopoly because the pre-tax quantity is already below the competitive level, so an additional wedge can create a proportionally large reduction in quantity.",
      "DWL is always zero under monopoly because quantity was already restricted.",
      "DWL is always identical in the two market structures for a given tax size.",
      "DWL is always larger under competition because there are more firms."
    ],
    correctAnswer: 0,
    hint: "Think in terms of how far quantity moves from the efficient \\(P=MC\\) point in each case.",
    explanation: `<p>Monopoly starts with underproduction relative to \\(P=MC\\). A tax can push quantity even farther from the efficient level, potentially generating substantial DWL. Choice A is the best AP-level answer.</p>`
  },

  // 31 — Minimum wage vs EITC (conceptual policy comparison)
  {
    question: `<p>Two anti-poverty tools are considered: a higher minimum wage versus an earned income tax credit (EITC) that raises after-tax income for low-wage workers through the tax system. Which statement highlights a standard AP Micro comparison?</p>`,
    choices: [
      "An EITC can increase employment by raising the return to work for eligible workers, while a binding minimum wage can reduce employment in competitive markets by pricing some jobs out.",
      "Both tools always increase employment because workers have more money.",
      "Only the minimum wage helps because it doesn’t use taxes.",
      "Only the EITC helps because minimum wages are unconstitutional."
    ],
    correctAnswer: 0,
    hint: "Focus on incentives at the margin and the cost to employers.",
    explanation: `<p>A binding minimum wage can reduce quantity of labor demanded in a competitive market; an EITC subsidizes earnings and can raise labor-force participation and employment among eligible workers. Choice A is correct.</p>`
  },

  // 32 — Price controls and black markets (conceptual)
  {
    question: `<p>A city fixes taxi fares below the market-clearing level to “help riders.” Lines grow, and some drivers start offering rides only for cash “tips” far above the legal fare. What AP Micro lesson does this illustrate?</p>`,
    choices: [
      "Binding price controls can create shortages and incentives for black markets, where trades occur off the books at prices closer to equilibrium.",
      "Price controls guarantee fairness and eliminate inefficiency.",
      "Black markets prove demand and supply are irrelevant.",
      "Taxes cause the shortage in this example."
    ],
    correctAnswer: 0,
    hint: "Think about excess demand and how people try to get around it.",
    explanation: `<p>A binding price ceiling generates excess demand and rationing. People try to circumvent the control by paying unofficial prices, creating black markets. Choice A is correct.</p>`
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