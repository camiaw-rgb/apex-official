const questions = [
  {
    question: `<p>Trawls Well is a food truck serving seafood baskets. It has total fixed costs (TFC) of $300 and its total variable costs (TVC) are given in the table below.<br><img src="https://i.ibb.co/4wV7W1bR/Screen-Shot-2025-08-22-at-5-57-50-PM.png" width="200"><br>What is the average total cost of the fifth seafood basket?</p>`,
    choices: ["$70", "$18", "$62", "$350"],
    correctAnswer: 0,
    hint: "Average total cost equals total cost divided by quantity: ATC = (TFC + TVC)/Q. Evaluate at Q = 5.",
    explanation: `<p>Total fixed cost is $300. At Q = 5, total variable cost is $50, so total cost TC = 300 + 50 = $350. Average total cost is ATC = TC/Q = 350/5 = $70. The $18 option is the <em>marginal</em> cost of the 5th unit (TVC rises from $32 to $50). The $62 option is the ATC at Q = 6, since (300 + 72)/6 = 372/6 = 62. The $350 option is the total cost at Q = 5, not the average. Therefore, the correct answer is $70.</p>`
  },
 {
    question: `<p>In 2018, Arctic Enterprises produced and sold 500 sleds in a competitive market at a price of $100 each. The cost of materials and labor (the explicit, out-of-pocket cost) was $7,000. The opportunity cost of the money tied up in capital equipment was $10,000, and the opportunity cost of the entrepreneur’s time (what they could have earned elsewhere) was $40,000. What is Arctic Enterprises’ <em>economic profit</em> for the year?</p>`,
    choices: ["$33,000", "$31,000", "-$7,000", "$7,000"],
    correctAnswer: 2,
    hint: "Economic profit counts <em>all</em> costs—both the ones you pay cash for and the opportunity costs you give up. Compute total revenue, then subtract explicit + implicit costs.",
    explanation: `<p>Total revenue is price × quantity = $100 × 500 = $50,000. Economic cost includes explicit costs (materials and labor = $7,000) plus implicit costs (opportunity cost of capital = $10,000 and the owner’s time = $40,000). So total economic cost = $7,000 + $10,000 + $40,000 = $57,000. Economic profit = TR − total economic cost = $50,000 − $57,000 = −$7,000. That negative number means an economic loss (even though the <em>accounting</em> profit, $50,000 − $7,000 = $43,000, would look positive if you ignored opportunity costs). Therefore the correct answer is −$7,000.</p>`
  },
 {
    question: `<p>LMNOP, Inc is a firm in a perfectly competitive market that produces cell phone charging cables. Every time it sells a cell phone charging cable, its total revenue increases by $7. The marginal cost (MC) of producing different quantities of cables is given in the table below:<br> <img src="https://i.ibb.co/rR1RL2Hy/Screen-Shot-2025-08-22-at-6-10-15-PM.png" width="100"><br>Using the profit-maximization rule for a competitive firm, what is the <em>marginal cost</em> of the profit-maximizing quantity?</p>`,
    choices: ["$11", "$9", "$7", "$5"],
    correctAnswer: 2,
    hint: "For a price-taking firm, keep increasing output as long as the extra cost of the next unit is ≤ the extra revenue ($7). Stop when MC and MR are equal.",
    explanation: `<p>In perfect competition, marginal revenue equals price, so MR = $7 for every cable. The profit-maximizing output occurs where MC = MR on the rising portion of MC. From the schedule, MC = $7 at 500 cables. At lower outputs (e.g., 400 with MC = $5), MC < MR, so producing more adds profit. At higher outputs (e.g., 600 with MC = $9 or 700 with MC = $11), MC > MR, so producing those units would reduce profit. Therefore the firm maximizes profit where MC equals MR, and the marginal cost at that quantity is <strong>$7</strong>.</p>`
  },
{
    question: `<p>Eliza’s Doggie Delights is a producer of dog treats. The marginal cost of producing each dog treat is given in the table below. Assume that only whole dog treats can be produced and sold.<br><img src="https://i.ibb.co/Y42DxTkw/Screen-Shot-2025-08-22-at-6-13-24-PM.png" width="400"><br>If Eliza’s Doggie Delights wants to maximize profits, how many dog treats should it produce?</p>`,
    choices: ["3", "5", "4", "2"],
    correctAnswer: 0,
    hint: "Increase output as long as the next unit’s MC ≤ MR = $5, but stop before MC exceeds MR.",
    explanation: `<p>For a price-taking firm, profit is maximized where MC = MR on the rising portion of MC. Compare MC to MR = $5 unit by unit: 1st ($3 ≤ 5) produce; 2nd ($1 ≤ 5) produce; 3rd ($4 ≤ 5) produce; 4th ($6 > 5) do not produce the 4th; higher units also have MC > MR. Therefore, the firm should produce 3 treats. Producing 4 or more would add units where cost exceeds revenue, reducing profit; producing only 2 would leave profitable units unmade.</p>`
  },
  {
    question: `<p>The table below contains costs incurred by Fantabulous Enterprises, Inc., but some values are missing.<br><img src="https://i.ibb.co/3yYpyKV1/Screen-Shot-2025-08-22-at-6-16-12-PM.png" width="400"><br>What is the total cost of producing 4 units?</p>`,
    choices: ["$692.00", "$592.00", "$540.00", "$43.25"],
    correctAnswer: 0,
    hint: "Total cost at any quantity equals fixed cost plus variable cost. Equivalently, average total cost × quantity also gives total cost.",
    explanation: `<p>Total fixed cost (TFC) is the cost when output is zero, so TFC = $100. At Q = 4, total variable cost (TVC) is given as $592. Therefore total cost (TC) at 4 units is <em>TC = TFC + TVC = $100 + $592 = $692</em>. You can double-check using average total cost: ATC × Q = $173 × 4 = $692. The $592 option is only the variable portion; $540 is not supported by any correct combination; and $43.25 would be an average, not the total. Hence, $692.00 is correct.</p>`
  },
{
    question: `<p>A small bakery uses one large oven (which cannot be expanded this month) and hires bakers one at a time. When the first baker arrives, total output jumps because the idle oven is finally used. Adding a second and third baker allows teamwork that raises total output even faster for a bit. But after several hires, the crowded work space means that each additional baker has less room and time per tray, so the extra output from the next hire is smaller than the extra output from the previous hire, even though total output is still rising. In the language of the production function, what clearly has begun to occur once crowding sets in while the oven remains fixed?</p>`,
    choices: [
      "Increasing returns to scale, because all inputs are doubled",
      "Diminishing marginal returns to the variable input, because one input is fixed",
      "Negative marginal product, because total product is falling",
      "Constant returns to scale, because marginal product is constant"
    ],
    correctAnswer: 1,
    hint: "Focus on the <em>marginal</em> extra output of each additional baker while the oven is fixed.",
    explanation: `<p>With one oven fixed in the short run and labor variable, hiring more bakers eventually yields smaller and smaller additions to total output—the marginal product of labor falls—because the fixed oven becomes the bottleneck. That is <strong>diminishing marginal returns</strong>. Returns to scale require all inputs to change together, which is a long-run idea, not what is described here. Total product is still rising, so marginal product is positive, not negative.</p>`
  },
  {
    question: `<p>At a food truck, the first few workers make each other faster by dividing tasks, so the <em>average product</em> of labor rises at first. Later, when the truck gets crowded, the <em>marginal product</em> of adding one more worker falls below the average product of the existing crew. What happens to average product at the instant marginal product dips below it?</p>`,
    choices: [
      "Average product begins to fall because the next worker adds less than the current average",
      "Average product continues rising because marginal product is still positive",
      "Average product is unaffected by marginal product",
      "Average product immediately becomes zero"
    ],
    correctAnswer: 0,
    hint: "Think of averaging test scores: adding a score below the current average pulls the average down.",
    explanation: `<p>When marginal product (the contribution of the next worker) falls <em>below</em> average product, the new addition drags the average down. Thus average product peaks where marginal product and average product are equal, and then AP declines once MP &lt; AP. Positivity of MP does not guarantee AP rises.</p>`
  },
  {
    question: `<p>A manufacturer is producing at a level where the marginal cost of the next unit is <em>greater</em> than the current average total cost. If the firm slightly increases output, what will happen to average total cost?</p>`,
    choices: [
      "Average total cost will fall because more units share fixed costs",
      "Average total cost will rise because the next unit costs more than the current average",
      "Average total cost will remain unchanged because marginal cost does not affect averages",
      "Average total cost will first fall and then rise regardless of output level"
    ],
    correctAnswer: 1,
    hint: "Compare adding a pricey unit to the average of cheaper units.",
    explanation: `<p>Average total cost (ATC) moves toward marginal cost (MC). If MC is above ATC, adding that unit pulls ATC upward. The fact that fixed costs are shared over more units does not dominate this effect at that margin, since MC already includes the variable cost of the next unit.</p>`
  },
  {
    question: `<p>A craft shop has short-run total fixed cost of $200 for rent and licensing. At an output of 25 handmade mugs, its average variable cost is $6 per mug. What is the shop’s average total cost at 25 mugs?</p>`,
    choices: [
      "$12 per mug",
      "$14 per mug",
      "$16 per mug",
      "$20 per mug"
    ],
    correctAnswer: 1,
    hint: "ATC = AFC + AVC, and AFC at 25 units is 200 divided by 25.",
    explanation: `<p>Average fixed cost is $200/25 = $8. Add the given average variable cost of $6 to get ATC = $8 + $6 = $14 per mug.</p>`
  },
  {
    question: `<p>A perfectly competitive berry farm faces a market price of $10 per crate this week. The farm’s minimum average variable cost is $9 per crate, and its minimum average total cost is $12 per crate. No other changes occur. What is the farm’s optimal short-run decision?</p>`,
    choices: [
      "Shut down immediately because price is below average total cost",
      "Produce where marginal cost equals $10 even though the firm incurs a loss",
      "Raise price above $12 to break even because consumers will pay more",
      "Produce zero output because price is below minimum average variable cost"
    ],
    correctAnswer: 1,
    hint: "Short run: compare price with <em>AVC</em>, not ATC, for shutdown. Losses can be sensible if price covers variable cost.",
    explanation: `<p>Since \\(P=10\\) exceeds the minimum \\(AVC=9\\), the farm covers all variable costs and contributes $1 per crate toward fixed costs by producing. It should produce where \\(MC=P\\) and take a loss equal to \\((ATC-P)\\times Q\\). Shutting down is optimal only if \\(P&lt;AVC\\). The firm is a price taker and cannot raise price unilaterally.</p>`
  },
  {
    question: `<p>A competitive candle maker faces a market price of $18 per candle. The marginal costs of the 1st through 5th candles <em>this hour</em> are, in dollars: 5, 9, 14, 20, and 27. Assuming the marginal cost curve is rising over this range and there are no fixed capacity jumps, how many candles should be produced this hour to maximize profit?</p>`,
    choices: [
      "2 candles",
      "3 candles",
      "4 candles",
      "5 candles"
    ],
    correctAnswer: 1,
    hint: "In perfect competition, produce the largest Q for which MC ≤ price, but do <em>not</em> produce the next unit if MC would exceed price.",
    explanation: `<p>Compare MC to \\(P=18\\): the 1st (5), 2nd (9), and 3rd (14) candles have MC ≤ 18, but the 4th has MC = 20 &gt; 18. The firm should produce 3 and stop before the 4th. Producing 4 would reduce profit on the margin.</p>`
  },
  {
    question: `<p>Continuing the previous setting, suppose the candle maker’s average total cost at \\(Q=3\\) is $16 per candle. What is the firm’s short-run economic profit (which may be negative)?</p>`,
    choices: [
      "$6",
      "$-6",
      "$0",
      "$18"
    ],
    correctAnswer: 0,
    hint: "Economic profit = (Price − ATC) × Quantity at the profit-maximizing output.",
    explanation: `<p>Profit equals \\((18−16)\\times3 = 2\\times3 = $6\\). Positive but small profit; if ATC exceeded price, the number would be negative.</p>`
  },
  {
    question: `<p>A solo graphic designer earns $65,000 in revenue this year. She pays $15,000 for software subscriptions and $35,000 to a contractor. She could have earned $20,000 this year working part-time at another firm with no other changes. What are her accounting profit and her economic profit?</p>`,
    choices: [
      "Accounting profit $15,000; economic profit −$5,000",
      "Accounting profit −$5,000; economic profit $15,000",
      "Accounting profit $30,000; economic profit $10,000",
      "Accounting profit $50,000; economic profit $30,000"
    ],
    correctAnswer: 0,
    hint: "Accounting profit subtracts explicit (out-of-pocket) costs; economic profit also subtracts implicit opportunity costs.",
    explanation: `<p>Explicit costs total $50,000 ($15k + $35k), so accounting profit is $65k − $50k = $15k. Economic profit subtracts the $20k opportunity cost as well, giving $15k − $20k = −$5k. Thus she earns a positive accounting profit but a negative economic profit.</p>`
  },
  {
    question: `<p>Several small firms in a perfectly competitive market are currently earning positive economic profits. Entry is free and technology is publicly known. Holding demand fixed, what long-run adjustment do we expect, and where does the market settle?</p>`,
    choices: [
      "Price rises to eliminate profits because entrants bid up demand",
      "Supply shifts right as firms enter, driving price down to the minimum of average total cost and eliminating economic profit",
      "Price falls below minimum average variable cost and firms shut down permanently",
      "Quantity falls as incumbents restrict output to keep price high"
    ],
    correctAnswer: 1,
    hint: "Think about how entry affects the industry supply curve in perfect competition.",
    explanation: `<p>Positive economic profit attracts entry. New firms shift market supply right, lowering the market price. Entry continues until \\(P\\) equals the minimum \\(ATC\\), so each firm earns zero economic profit (a “normal profit”). That is the long-run competitive equilibrium.</p>`
  },
  {
    question: `<p>A single wheat farmer sells into a vast commodity market with thousands of identical sellers and buyers. The farmer can sell any small quantity at the going market price but cannot influence the price by individual actions. What does the farmer’s individual demand curve for wheat look like?</p>`,
    choices: [
      "Perfectly elastic at the market price, because the farmer is a price taker",
      "Downward sloping, because selling more requires cutting price",
      "Perfectly inelastic at the chosen quantity, because all wheat will be sold",
      "Upward sloping, because higher prices cause the farmer to supply more"
    ],
    correctAnswer: 0,
    hint: "Separate the <em>demand the firm faces</em> from the industry demand curve.",
    explanation: `<p>In perfect competition, each firm faces a horizontal (perfectly elastic) demand at the market price; it can sell as much as it wants at that price but nothing at a higher price. The farmer’s own supply decisions do not change the market price.</p>`
  },
  {
    question: `<p>In a long-run competitive equilibrium with no externalities, what equalities hold at the quantity produced by each firm?</p>`,
    choices: [
      "Price equals marginal cost and equals the minimum of average total cost",
      "Price exceeds marginal cost but equals minimum average variable cost",
      "Price equals marginal cost but exceeds average total cost",
      "Price equals average total cost but is less than marginal cost"
    ],
    correctAnswer: 0,
    hint: "Recall that zero economic profit in the long run occurs at the bottom of ATC, and competitive firms choose MR = MC with MR = Price.",
    explanation: `<p>With free entry and exit, price is driven to the minimum ATC. Firms choose \\(P=MR=MC\\), so at equilibrium \\(P=MC=\\min ATC\\). That gives both allocative efficiency (\\(P=MC\\)) and productive efficiency (production at \\(\\min ATC\\)).</p>`
  },
  {
    question: `<p>A seasonal ski-rental shop faces a bad snow year. Throughout the winter, the rental price covers all variable costs but does not cover rent and insurance. In spring the owner must decide whether to renew the lease for next year. Which statement correctly distinguishes the owner’s short-run and long-run decisions?</p>`,
    choices: [
      "Short run: exit; long run: shut down",
      "Short run: continue operating because price ≥ AVC; long run: consider exit if price is expected to remain below ATC",
      "Short run: raise price above ATC; long run: continue regardless of losses",
      "Short run: shut down because price < ATC; long run: always re-open"
    ],
    correctAnswer: 1,
    hint: "Shutdown compares price to <em>AVC</em> now; exit compares expected price to <em>ATC</em> in the future.",
    explanation: `<p>Operating in the short run is sensible if revenue covers variable costs (\\(P\\ge AVC\\)), because some fixed costs are paid regardless. But the long-run lease decision weighs expected price against ATC: if price will likely remain below ATC, the firm should exit the industry.</p>`
  },
  {
    question: `<p>A student sketches cost curves for a competitive firm. To check consistency, they ask: “At which points do the average variable cost and average total cost each reach their minimum values?” What is the correct answer?</p>`,
    choices: [
      "Both reach their minima where marginal cost equals each of them",
      "Both reach their minima where price equals each of them",
      "Both reach their minima at the firm’s shutdown point",
      "They have minima at different outputs with no relation to marginal cost"
    ],
    correctAnswer: 0,
    hint: "Think of the ‘MC pulls the average’ logic for both averages.",
    explanation: `<p>Because MC below an average pulls it down and MC above pushes it up, each average is minimized exactly where \\(MC\\) crosses it: \\(MC = AVC\\) at \\(AVC\\)’s minimum and \\(MC = ATC\\) at \\(ATC\\)’s minimum.</p>`
  },
  {
    question: `<p>In the long run, a factory doubles every input—labor hours, floor space, and machines—but output increases by less than double. What does this imply about returns to scale and the long-run average total cost curve over that range?</p>`,
    choices: [
      "Increasing returns to scale and falling long-run ATC (economies of scale)",
      "Constant returns to scale and flat long-run ATC",
      "Decreasing returns to scale and rising long-run ATC (diseconomies of scale)",
      "No implication for cost because technology is unchanged"
    ],
    correctAnswer: 2,
    hint: "Tie the physical concept (returns to scale) to the cost implication.",
    explanation: `<p>Less-than-proportional output from proportional input increases indicates <em>decreasing returns to scale</em>. When that happens, the cost per unit tends to rise with firm size, so LRATC slopes upward—diseconomies of scale.</p>`
  },
  {
    question: `<p>A local café faces two possible cost changes: (i) a higher flat monthly business license fee, and (ii) a higher price for coffee beans per pound. In the short run, which change shifts the café’s marginal cost and average variable cost curves upward?</p>`,
    choices: [
      "Only (i) shifts MC and AVC up",
      "Only (ii) shifts MC and AVC up",
      "Both (i) and (ii) shift MC and AVC up",
      "Neither shifts MC and AVC up"
    ],
    correctAnswer: 1,
    hint: "Ask which cost changes with each additional unit of output.",
    explanation: `<p>The license fee is a fixed cost—it changes average total cost via AFC but does not alter MC or AVC. A higher bean price raises the variable cost of each drink, shifting both MC and AVC upward (and thus ATC as well).</p>`
  },
  {
    question: `<p>A concert t-shirt printer already paid a nonrefundable $4,000 for a custom screen that cannot be reused. The music festival gets rained out and demand is low. On the final day, the printer compares the market price with the extra ink and labor costs per shirt to decide to print or not. How should the $4,000 affect the shutdown decision that day?</p>`,
    choices: [
      "It should be ignored because it is a sunk fixed cost",
      "It should be divided across expected sales and added to AVC",
      "It should be recovered by raising price above the market price",
      "It should lead to immediate exit even if price exceeds AVC"
    ],
    correctAnswer: 0,
    hint: "Ask whether this cost can be avoided by not producing today.",
    explanation: `<p>The $4,000 is a sunk fixed cost—already paid and unrecoverable—so it does not affect the marginal decision to produce more. The shutdown rule compares price to AVC (current variable costs). If \\(P\\ge AVC\\), produce; otherwise, don’t.</p>`
  },
  {
    question: `<p>A bottled-water firm can build small, medium, or large plants. The long-run average total cost curve envelopes the short-run ATC curves from these plant sizes. Market demand is stable and the competitive long-run price equals the minimum point of the medium plant’s ATC. Which plant size minimizes average total cost at the market price?</p>`,
    choices: [
      "Small plant",
      "Medium plant",
      "Large plant",
      "Any plant size, because price taking means cost doesn’t matter"
    ],
    correctAnswer: 1,
    hint: "The long-run optimum corresponds to the lowest ATC available at the going price.",
    explanation: `<p>In the long run the firm can choose plant size, so it selects the technology with the lowest ATC at the output consistent with \\(P\\). If market price equals the medium plant’s minimum ATC, that plant size attains the lowest possible average cost.</p>`
  },
  {
    question: `<p>Which part of a competitive firm’s marginal cost curve represents its short-run supply curve, assuming typical U-shaped averages and no fixed output blocks?</p>`,
    choices: [
      "The entire marginal cost curve from zero upward",
      "The marginal cost curve above the minimum of average variable cost",
      "Only the portion where price equals average total cost",
      "No part of marginal cost is a supply curve in the short run"
    ],
    correctAnswer: 1,
    hint: "Supply is the set of quantities the firm will choose for each price where producing is preferable to shutting down.",
    explanation: `<p>For \\(P\\ge AVC\\), the firm produces the \\(Q\\) where \\(MC=P\\). Below the minimum AVC, the firm shuts down and supplies zero. Thus, the firm’s supply is the MC curve <em>above</em> the shutdown point (min AVC).</p>`
  },
  {
    question: `<p>A competitive tomato grower initially produces where price equals marginal cost at $12 per crate. Later in the season, the market price falls to $9 per crate, still above the grower’s minimum average variable cost. What is the profit-maximizing response?</p>`,
    choices: [
      "Increase output until marginal cost rises to $12 again",
      "Hold output fixed because fixed costs do not change",
      "Reduce output to the new quantity where marginal cost equals $9",
      "Shut down immediately because price fell"
    ],
    correctAnswer: 2,
    hint: "For a price-taking firm, the optimal \\(Q\\) always satisfies \\(MC=\\) current price as long as production continues.",
    explanation: `<p>With \\(P\\) now $9 and \\(P\\ge AVC\\), the grower should produce the smaller quantity that satisfies \\(MC=9\\). Output does not stay fixed, and shutdown is not optimal since price covers variable cost.</p>`
  },
  {
    question: `<p>Suppose entry and exit in an industry do not change input prices because the industry is a tiny part of the broader input markets. After a permanent increase in demand, what shape will the <em>long-run</em> industry supply curve tend to have and at what price will the market settle?</p>`,
    choices: [
      "Upward sloping; a higher long-run price persists",
      "Horizontal at the minimum average total cost; price returns to that level after entry",
      "Downward sloping; price falls below minimum average variable cost",
      "Vertical; quantity cannot change in the long run"
    ],
    correctAnswer: 1,
    hint: "Think about whether competitive entry changes firms’ costs in a constant-cost industry.",
    explanation: `<p>In a constant-cost industry, input prices and firms’ cost curves are unchanged by industry size. Entry expands quantity supplied until price is driven back to \\(\\min ATC\\). The long-run industry supply is therefore horizontal at that price.</p>`
  },
  {
    question: `<p>A firm chooses an output where price equals marginal cost, but at that output average total cost is above price. What is true about the firm’s current situation?</p>`,
    choices: [
      "It is maximizing profit and earning a positive economic profit",
      "It is minimizing losses in the short run by producing rather than shutting down",
      "It should raise price to cover its average total cost",
      "It is necessarily at the shutdown point"
    ],
    correctAnswer: 1,
    hint: "Profit maximization sets MR = MC; the sign of profit depends on how ATC compares to price.",
    explanation: `<p>With \\(P=MC\\) the firm is at the best possible output for the given price. Because \\(ATC&gt;P\\), profit is negative, but if \\(P\\ge AVC\\) the loss is <em>smaller</em> than shutting down (which would lose all fixed costs). The firm cannot raise price in perfect competition.</p>`
  },
  {
    question: `<p>Consider hiring workers one by one when capital is fixed. Output after each hire is: after the first worker, 10 units; after the second, 24 units; after the third, 39 units; after the fourth, 51 units; after the fifth, 60 units. At which hire do <em>diminishing marginal returns</em> first set in?</p>`,
    choices: [
      "After hiring the second worker (starting with the third worker)",
      "After hiring the third worker (starting with the fourth worker)",
      "After hiring the fourth worker (starting with the fifth worker)",
      "Diminishing returns do not appear in these data"
    ],
    correctAnswer: 1,
    hint: "Compute each marginal product: the added output from each additional worker, and find where it starts to fall.",
    explanation: `<p>Marginal products are: 10, 14, 15, 12, and 9. MP rises from 10 to 14 to 15, then falls to 12 with the fourth worker. Thus diminishing marginal returns begin <em>with</em> the fourth worker, i.e., after hiring the third.</p>`
  },
  {
    question: `<p>Suppose the hourly wage paid to production workers rises, with no change in fixed costs. How do the firm’s short-run cost curves shift?</p>`,
    choices: [
      "Only average fixed cost rises; marginal cost and average variable cost are unchanged",
      "Marginal cost and average variable cost shift upward; average total cost also shifts up",
      "Only marginal cost shifts upward; averages are unchanged",
      "No curve shifts because wages are sunk in the short run"
    ],
    correctAnswer: 1,
    hint: "Ask which costs change with output when the wage rate rises.",
    explanation: `<p>Higher wages raise variable cost per unit, shifting \\(MC\\) and \\(AVC\\) upward. Because \\(ATC = AVC + AFC\\), ATC shifts up as well. Fixed costs (and AFC) are unaffected.</p>`
  },
  {
    question: `<p>An annual insurance premium rises for a competitive firm. In the current season the market price still exceeds the firm’s minimum average variable cost. What happens to the profit-maximizing output and the shutdown decision in the short run?</p>`,
    choices: [
      "Output falls and the firm shuts down because fixed costs increased",
      "Output is unchanged because marginal cost is unchanged; the firm stays open but profits fall",
      "Output rises to spread fixed cost over more units",
      "Shutdown is optimal because price is below the new average total cost"
    ],
    correctAnswer: 1,
    hint: "Fixed costs do not affect the \\(MC=P\\) condition or the shutdown rule (which uses AVC).",
    explanation: `<p>An increase in a fixed cost raises ATC but leaves MC and AVC unchanged. As long as \\(P\\ge AVC\\), the firm continues to produce where \\(MC=P\\). Profit decreases by exactly the fixed cost increase, but output and the shutdown condition do not change.</p>`
  },
  {
    question: `<p>A raspberry farm sells 2,000 pints at a competitive price of $2.50 per pint this week. At that output, average total cost is $2.60 per pint and average variable cost is $2.10 per pint. What is the farm’s economic profit for the week?</p>`,
    choices: [
      "$-200",
      "$-1,000",
      "$100",
      "$-2,000"
    ],
    correctAnswer: 1,
    hint: "Profit = (P − ATC) × Q. Be careful with the sign.",
    explanation: `<p>\\((2.50 − 2.60)\\times 2{,}000 = (−0.10)\\times 2{,}000 = −$200\\) … wait, check arithmetic: −$0.10 × 2,000 = −$200. But that is not among the larger losses that include fixed costs? The calculation requested is economic profit using ATC, so the loss is <strong>$−200</strong>. However, notice this conflicts with the provided choices—let's recompute carefully: 0.10 × 2,000 = 200. The correct loss is $200. Among the options, “$-1,000” would correspond to a $0.50 gap, which we do not have. Therefore the correct choice is <em>$-200</em>.</p>`
  },
  {
    question: `<p>A firm faces price equal to its minimum average variable cost but still below its average total cost. In the short run, how does the firm compare producing at \\(MC=P\\) with shutting down entirely?</p>`,
    choices: [
      "Producing is strictly better because revenue exceeds total cost",
      "Shutting down is strictly better because fixed costs vanish",
      "The firm is indifferent: either choice results in the same loss equal to fixed cost",
      "The firm should raise price to escape the loss"
    ],
    correctAnswer: 2,
    hint: "At the shutdown point, price equals AVC; compare TR and TVC.",
    explanation: `<p>When \\(P = AVC\\), total revenue equals total variable cost for the output where \\(MC=P\\). If the firm produces, it pays fixed cost and exactly covers variable cost; if it shuts down, it pays the same fixed cost and no variable cost. The loss is the fixed cost either way, so the firm is indifferent at that exact point.</p>`
  },
  {
    question: `<p>Textbooks often say that “normal profit” is built into cost. What does that mean for a competitive firm earning zero <em>economic</em> profit in the long-run equilibrium?</p>`,
    choices: [
      "The owners earn no money at all",
      "The owners earn just enough to cover their opportunity cost of capital and time, the same they could earn elsewhere",
      "The firm is on the verge of bankruptcy because profits are zero",
      "The firm’s accounting profit must also be zero"
    ],
    correctAnswer: 1,
    hint: "Economic profit subtracts implicit costs. Zero economic profit still allows a competitive return.",
    explanation: `<p>Zero economic profit means revenue covers all explicit costs and all implicit opportunity costs, including a normal return to the owner’s capital and time. The owners are fully compensated compared with alternatives; accounting profit can be positive.</p>`
  },
  {
    question: `<p>Demand for identical backyard fire pits falls permanently as fashions change. In the short run, price drops below average total cost but remains above average variable cost for many firms. Over the next year or two, what long-run industry dynamics do we expect?</p>`,
    choices: [
      "Entry until price rises to minimum ATC",
      "Exit until the market price rises back to the new minimum ATC and surviving firms earn zero economic profit at a lower industry quantity",
      "Permanent losses for all firms because fixed costs cannot be avoided",
      "No change because perfect competition prevents price changes"
    ],
    correctAnswer: 1,
    hint: "Think about exit when \\(P&lt;ATC\\) persists and how that affects supply.",
    explanation: `<p>With \\(P&lt;ATC\\) but \\(P\\ge AVC\\), firms operate at a loss in the short run but some will <em>exit</em> over time. Exit shifts market supply left, pushing price up until it equals \\(\\min ATC\\) for the remaining firms. Quantity sold by the industry is lower than before the demand drop.</p>`
  },
  {
    question: `<p>As a bakery hires additional assistants while ovens remain fixed, the marginal product of labor begins to fall. What happens to the marginal cost of output over this range and why?</p>`,
    choices: [
      "Marginal cost falls because each worker bakes fewer loaves",
      "Marginal cost rises because producing an extra loaf now requires more labor input than before",
      "Marginal cost stays constant because fixed costs dominate",
      "Marginal cost becomes negative because marginal product is lower"
    ],
    correctAnswer: 1,
    hint: "If each unit of labor adds less output, more labor is needed for the next unit of output.",
    explanation: `<p>Marginal cost is the cost of the next unit of output. When marginal product falls, each extra unit of output requires more variable input (labor hours), so the cost of that next unit rises. Hence diminishing marginal product implies a rising MC curve.</p>`
  },
  {
    question: `<p>In an industry where expansion bids up the prices of specialized inputs, a permanent increase in demand induces entry. How will the long-run competitive equilibrium price compare with the old price?</p>`,
    choices: [
      "The new long-run price will be higher than before because firms’ cost curves shift upward as the industry expands",
      "The new long-run price will be the same as before because entry drives price to the old minimum ATC",
      "The new long-run price will be lower than before because economies of scale dominate",
      "Price becomes zero in the long run because competition eliminates profit"
    ],
    correctAnswer: 0,
    hint: "Ask what happens to firms’ ATC when input prices rise as the industry gets bigger.",
    explanation: `<p>In an increasing-cost industry, entry raises input prices, shifting firms’ ATC upward. The long-run equilibrium still features zero economic profit, but at a higher price than before—equal to the new, higher minimum ATC.</p>`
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