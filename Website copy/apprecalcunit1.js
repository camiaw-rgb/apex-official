const questions = [
{
  question: `<p>The function \\( P \\) models the population of rabbits on a farm and is given by \\( P(t) = \\frac{200t}{1+5t} \\) for \\( t \\geq 0 \\), where \\( t \\) is measured in months since the start of the year. Which of the following describes the population of the rabbits as time increases?</p>`,
  choices: [
    "The population decreases and approaches a value of 0 rabbits.",
    "The population increases and approaches a value of 40 rabbits.",
    "The population increases and approaches a value of 200 rabbits.",
    "The rabbit population increases without bound."
  ],
  correctAnswer: 1,
  hint: "Consider what happens to \\( P(t) \\) as \\( t \\to \\infty \\).",
  explanation: "As \\( t \\to \\infty \\), the term \\( \\frac{200t}{1 + 5t} \\to \\frac{200}{5} = 40 \\). So the population approaches 40 rabbits."
},
{
  question: `<p>The function \\( r \\) is given by \\( r(x) = \\frac{x-3}{x+5} \\). What are all solutions to \\( r(x) > 0 \\) ?</p>`,
  choices: [
    "\\( -5 < x < 3 \\)",
    "\\( x > 3 \\) only",
    "\\( x > -\\frac{3}{5} \\)",
    "\\( x < -5 \\) and \\( x > 3 \\)"
  ],
  correctAnswer: 3,
  hint: "Think about the sign of the numerator and denominator.",
  explanation: "For \\( r(x) > 0 \\), numerator and denominator must have the same sign. This happens when \\( x < -5 \\) or \\( x > 3 \\)."
},
{
  question: `<p>The zeros of a rational function \\( g \\) are \\( -4 \\) and \\( 3 \\). Which of the following expressions could define \\( g(x) \\) ?</p>`,
  choices: [
    "\\( \\frac{(x-2)(x+5)}{(x-3)(x+4)} \\)",
    "\\( \\frac{(x-3)(x+4)}{(x-2)(x+5)} \\)",
    "\\( \\frac{(x-3)(x+4)}{(x-3)(x+5)} \\)",
    "\\( \\frac{(x-3)(x+5)}{(x-3)(x+4)} \\)"
  ],
  correctAnswer: 1,
  hint: "Zeros occur when numerator equals zero.",
  explanation: "The zeros occur where the numerator equals zero: \\( (x + 4)(x - 3) = 0 \\) gives \\( x = -4 \\) and \\( x = 3 \\), so this matches the given zeros."
},
{
  question: `<p>For the function \\( f \\), it is known that \\( f(3) = 0 \\) and \\( f(6) = -4 \\). The function \\( g \\) is given by \\( g(x) = f(x-4) \\). Which of the following must be a solution to \\( g(x) = 0 \\) ?</p>`,
  choices: [
    "\\( x = -1 \\)",
    "\\( x = 4 \\)",
    "\\( x = 6 \\)",
    "\\( x = 7 \\)"
  ],
  correctAnswer: 3,
  hint: "Use substitution to match \\( g(x) = 0 \\) with \\( f(t) = 0 \\).",
  explanation: "We need \\( g(x) = f(x - 4) = 0 \\). Since \\( f(3) = 0 \\), set \\( x - 4 = 3 \\), so \\( x = 7 \\)."
},
{
  question: `<p>Researchers are developing a mathematical function model \\( H \\) to estimate the height of any tree, in meters, based on the tree’s circumference \\( c \\), in meters, as measured at a height of one meter from base of the tree. Which of the following statements is an assumption about what is consistent in this context?</p>`,
  choices: [
    "Because the model applies to trees in general, trees should simultaneously grow in circumference and height across different tree species.",
    "Because the model should be used across different geographical environments, the domain of the function is limited by environmental factors.",
    "Because the model should be used across different geographical environments, the range of the function is limited by atmospheric conditions.",
    "Because the model should be as consistent as possible, the model must be limited to a single tree species to be valuable."
  ],
  correctAnswer: 0,
  hint: "Think about what must stay consistent when applying the model to many species.",
  explanation: "For the model to work across many tree species, there must be a consistent relationship between height and circumference across species."
},
{
  question: `<p>Which of the following functions has the same end behavior as the rational function \\( r \\) given by \\( r(x) = \\frac{x^2 - 5x + 3}{2x + 6} \\) ?</p>`,
  choices: [
    "\\( f(x) = \\frac{1}{2} \\)",
    "\\( g(x) = x \\)",
    "\\( h(x) = -x \\)",
    "\\( k(x) = x^2 \\)"
  ],
  correctAnswer: 1,
  hint: "Consider the dominant term in numerator and denominator as \\( x \\to \\infty \\).",
  explanation: "As \\( x \\to \\infty \\), \\( r(x) \\approx \\frac{x^2}{2x} = \\frac{x}{2} \\), which behaves like \\( g(x) = x \\)."
},
{
  question: `<p>The function \\( f \\) is given by \\( f(x) = \\frac{5x^3 - 9x + 4}{x^2 - 3x + 2} \\). At which of the following values of \\( x \\) does the graph of \\( f \\) have an \\( x \\)-intercept? *calculator required*</p>`,
  choices: [
    "\\( x = 1 \\) and \\( x = 2 \\) only",
    "\\( x = -1.525 \\) and \\( x = 0.525 \\) only",
    "\\( x = -1.525, x = 0.525, \\text{ and } x = 2 \\) only",
    "\\( x = -1.525, x = 0.525, x = 1, \\text{ and } x = 2 \\)"
  ],
  correctAnswer: 1,
  hint: "x-intercepts occur where the numerator equals zero.",
  explanation: "To find \\( x \\)-intercepts, set numerator = 0 and solve for \\( x \\). These solutions are approximately \\( x = -1.525 \\) and \\( x = 0.525 \\)."
},
{
  question: `<p>The rational function \\( r \\) is given by \\( r(x) = \\frac{(x+1)^2(x-2)(x-1)}{x(x+1)(x-2)^3} \\). For which of the following values of \\( x \\) does the graph of \\( r \\) have vertical asymptotes?</p>`,
  choices: [
    "\\( x = -1 \\) and \\( x = 2 \\) only",
    "\\( x = 0 \\) and \\( x = 2 \\) only",
    "\\( x = -1, x = 0, \\text{ and } x = 2 \\)",
    "\\( x = -1, x = 1, \\text{ and } x = 2 \\)"
  ],
  correctAnswer: 1,
  hint: "Vertical asymptotes occur when the denominator equals zero and the numerator doesn’t cancel.",
  explanation: "Set denominator equal to 0: \\( x = 0, x = -1, x = 2 \\). But the \\( x = -1 \\) factor cancels with the numerator, so vertical asymptotes occur at \\( x = 0 \\) and \\( x = 2 \\)."
},
{
  question: `<p>The graph of the rational function \\( f \\) has vertical asymptotes at \\( x = 2 \\) and \\( x = 4 \\). Which of the following could define \\( f(x) \\) ? *calculator required*</p>`,
  choices: [
    "\\( \\frac{x}{x^2 - 6x + 8} \\)",
    "\\( \\frac{x}{x^2 + 6x + 8} \\)",
    "\\( \\frac{x^2 - 6x + 8}{x} \\)",
    "\\( \\frac{x^2 + 6x + 8}{x} \\)"
  ],
  correctAnswer: 0,
  hint: "Vertical asymptotes occur where denominator = 0.",
  explanation: "Denominator \\( x^2 - 6x + 8 = (x - 2)(x - 4) \\), so this gives vertical asymptotes at \\( x = 2 \\) and \\( x = 4 \\)."
},
{
  question: `<p>The graph of the rational function \\( r \\) given by \\( r(x) = \\frac{4x^3 + 8x^2 + x - 3}{2x^2 + 3x - 2} \\) has one hole. What is the \\( y \\)-value of the location of the hole?</p>`,
  choices: [
    "-2.000",
    "-0.172",
    "1.500",
    "2.400"
  ],
  correctAnswer: 3,
  hint: "A hole occurs when a factor cancels between numerator and denominator.",
  explanation: "At the hole’s \\( x \\)-value (from a common factor), substitute into the simplified expression to find the \\( y \\)-value, which is \\( 2.400 \\)."
},
{
  question: `<p>The rational function \\( r \\) is given by \\( r(x) = \\frac{x^4 - x^2}{x^3 - 2x^2 + x} \\). Which of the following input values corresponds to a hole in the graph of \\( r \\) ?</p>`,
  choices: [
    "\\( x = 0 \\) only",
    "\\( x = 1 \\) only",
    "\\( x = 0 \\) and \\( x = 1 \\) only",
    "\\( x = -1, x = 0, \\text{ and } x = 1 \\)"
  ],
  correctAnswer: 0,
  hint: "A hole occurs where a factor cancels.",
  explanation: "At \\( x = 0 \\), both numerator and denominator share a factor of \\( x \\), causing a hole there."
},
{
  question: `<p>The function \\( f \\) is given by \\( f(x) = \\frac{2x^2 - 5x + 3}{x + 2} \\). In the \\( xy \\)-plane, the graph of \\( f \\) has a slant asymptote. Which of the following is an equation for the slant asymptote?</p>`,
  choices: [
    "\\( y = 2 \\)",
    "\\( y = x - 1 \\)",
    "\\( y = 2x - 1 \\)",
    "\\( y = 2x - 9 \\)"
  ],
  correctAnswer: 3,
  hint: "Use polynomial long division to find the slant asymptote.",
  explanation: "Dividing \\( 2x^2 - 5x + 3 \\) by \\( x + 2 \\) gives quotient \\( 2x - 9 \\), which is the slant asymptote."
},
{
  question: `<p>The function \\( f \\) is given by \\( f(x) = x^3 + 2x^2 - 8x \\). Which of the following is equivalent to \\( f \\) and displays values that are solutions to \\( f(x) = 0 \\) ?</p>`,
  choices: [
    "\\( (x - (0))(x - (2))(x - (4)) \\)",
    "\\( (x - (0))(x - (2))(x - (-4)) \\)",
    "\\( (x - (0))(x - (-2))(x - (4)) \\)",
    "\\( (x - (0))(x - (-2))(x - (-4)) \\)"
  ],
  correctAnswer: 1,
  hint: "Find the roots of \\( f(x) = 0 \\) by factoring.",
  explanation: "Factoring \\( f(x) = x(x^2 + 2x - 8) = x(x + 4)(x - 2) \\), so the solutions are \\( x = 0, -4, 2 \\)."
},
{
  question: `<p>A balanced coin with one side heads (\\( H \\)) and the other side tails (\\( T \\)) is repeatedly flipped, and the results are recorded. The coefficients in the expansion of \\( (H + T)^n \\) give the number of ways to get a particular combination of heads and tails for \\( n \\) flips of the coin. For example, in the expansion of \\( (H + T)^7 \\), the term \\( 21H^2T^5 \\) means there are 21 ways to get exactly 2 heads and 5 tails when flipping a coin 7 times. How many ways are there to get exactly 2 heads and 4 tails when flipping a balanced coin 6 times?</p>`,
  choices: [
    "6",
    "15",
    "20",
    "48"
  ],
  correctAnswer: 1,
  hint: "Use the binomial coefficient \\( C(n, k) \\).",
  explanation: "Number of ways = \\( C(6, 2) = \\frac{6!}{2! \\cdot 4!} = 15 \\)."
},
{
  question: `<p>The domain of the function \\( g \\) is \\( -6 \\leq x \\leq 12 \\). If the function \\( h \\) is given by \\( h(x) = 3g(\\frac{x}{2}) \\), what is the domain of \\( h \\) ?</p>`,
  choices: [
    "\\( -18 \\leq x \\leq 36 \\)",
    "\\( -12 \\leq x \\leq 24 \\)",
    "\\( -3 \\leq x \\leq 6 \\)",
    "\\( -2 \\leq x \\leq 4 \\)"
  ],
  correctAnswer: 1,
  hint: "Solve \\( \\frac{x}{2} = t \\) and match the domain of \\( g(t) \\).",
  explanation: "\\( -6 \\leq \\frac{x}{2} \\leq 12 \\) → multiply both sides by 2 → \\( -12 \\leq x \\leq 24 \\)."
},
{
  question: `<p>The table gives the cost per ton for a certain type of landscaping stone for orders from 0 to 10 tons. An order of 5 tons of stone would cost \\$40 each for the first and second tons, \\$39 each for the third and fourth tons, and \\$36 for the fifth ton. If the function \\( C \\) models the cost for an order of \\( x \\) tons of stone, which type of function is the best choice to describe \\( C(x) \\) ?</p><img src="https://i.ibb.co/hJ8KnpXV/Screen-Shot-2025-06-22-at-7-00-46-PM.png" width="300">`,
  choices: [
    "Piecewise linear",
    "Linear",
    "Quadratic",
    "Quartic"
  ],
  correctAnswer: 0,
  hint: "Look at how the price changes for each ton ordered.",
  explanation: "Since the cost changes in intervals (different prices for different quantities), the function must be piecewise linear."
},
{
  question: `<p>A model rocket is launched from a site on level ground. One second after the rocket is launched, it is at a height of 20.1 meters above the ground. One additional second later, it is at a height of 30.4 meters above the ground. A quadratic regression using the heights of the rocket at times \\( t = 0 \\), \\( t = 1 \\), and \\( t = 2 \\) seconds is calculated to model the rocket’s height above the ground, in meters, at time \\( t \\) seconds. At what time \\( t \\) seconds, does the model predict that the rocket will land back on the ground? *calculator required*</p>`,
  choices: [
    "\\( t = 2.551 \\)",
    "\\( t = 4.000 \\)",
    "\\( t = 5.000 \\)",
    "\\( t = 5.102 \\)"
  ],
  correctAnswer: 3,
  hint: "Solve for when height = 0 using the quadratic model.",
  explanation: "A quadratic model of height vs. time will have a zero at the landing time. Solving \\( h(t) = 0 \\) predicts \\( t = 5.102 \\text{ seconds} \\)."
},
{
  question: `<p>The rational function \\( r \\) is given by \\( r(x) = \\frac{x^4 - x^2}{x^3 - 2x^2 + x} \\). Which of the following input values corresponds to a hole in the graph of \\( r \\) ?</p>`,
  choices: [
    "\\( x = 0 \\) only",
    "\\( x = 1 \\) only",
    "\\( x = 0 \\) and \\( x = 1 \\) only",
    "\\( x = -1, x = 0, \\text{ and } x = 1 \\)"
  ],
  correctAnswer: 0,
  hint: "A hole occurs where a common factor cancels between numerator and denominator.",
  explanation: "Factoring numerator: \\( x^2(x^2 - 1) \\). Factoring denominator: \\( x(x^2 - 2x + 1) = x(x - 1)^2 \\). There is a factor of \\( x \\) that cancels, causing a hole at \\( x = 0 \\)."
},
{
  question: `<p>The function \\( f \\) is given by \\( f(x) = \\frac{2x^2 - 5x + 3}{x + 2} \\). In the \\( xy \\)-plane, the graph of \\( f \\) has a slant asymptote. Which of the following is an equation for the slant asymptote?</p>`,
  choices: [
    "\\( y = 2 \\)",
    "\\( y = x - 1 \\)",
    "\\( y = 2x - 1 \\)",
    "\\( y = 2x - 9 \\)"
  ],
  correctAnswer: 3,
  hint: "Perform polynomial long division to find the slant asymptote.",
  explanation: "Dividing \\( 2x^2 - 5x + 3 \\) by \\( x + 2 \\), the quotient is \\( 2x - 9 \\), which represents the slant asymptote."
},
{
  question: `<p>The graphs of the functions \\( f \\) and \\( g \\) are given. Which of the following defines \\( g \\) in terms of \\( f \\) ?</p><img src="https://i.ibb.co/7LgHZrZ/Screen-Shot-2025-06-22-at-7-01-21-PM.png" width="300">`,
  choices: [
    "\\( g(x) = \\frac{5}{2} f(2x) \\)",
    "\\( g(x) = \\frac{5}{2} f(\\frac{1}{2} x) \\)",
    "\\( g(x) = 3 f(2x) - 1 \\)",
    "\\( g(x) = 3 f(\\frac{1}{2} x) - 1 \\)"
  ],
  correctAnswer: 2,
  hint: "Look at the horizontal compression/stretch and vertical shift between \\( f \\) and \\( g \\).",
  explanation: "The graph of \\( g \\) is horizontally compressed (\\( 2x \\)) and vertically stretched by 3 with a downward shift of 1, so \\( g(x) = 3 f(2x) - 1 \\)."
},
{
  question: `<p>The first table gives the coordinates of four points in the \\( xy \\)-plane. The second table gives different function model types and the corresponding predicted value at \\( x = 2.5 \\) for a best-fit function of that type. The graph of one of the function models in the table passes through all four points. What is the predicted value at \\( x = 2.5 \\) for this function?</p><img src="https://i.ibb.co/JWHWwYpq/Screen-Shot-2025-06-22-at-7-02-29-PM.png" width="300">`,
  choices: [
    "9.125",
    "10.250",
    "10.636",
    "11.697"
  ],
  correctAnswer: 0,
  hint: "The function passes through all four points, suggesting a higher degree model fits.",
  explanation: "A cubic model \\( C(x) \\) is flexible enough to fit four points. The predicted value is \\( 9.125 \\)."
},
{
  question: `<p>100 liters of water and 5 kilograms of sugar were added to an empty mixing tank to make sugar water. Starting at time \\( t = 0 \\) minutes, additional water is added to the tank at a rate of 10 liters per minute, and additional sugar is added to the tank at a rate of 2 kilograms per minute. Which of the following gives an expression for \\( C(t) \\), the concentration of sugar water, in kilograms per liter, in the tank at time \\( t \\geq 0 \\) minutes?</p>`,
  choices: [
    "\\( \\frac{1}{20} + \\frac{1}{5} t \\)",
    "\\( \\frac{7}{110} t \\)",
    "\\( \\frac{5 + 2t}{100} \\)",
    "\\( \\frac{5 + 2t}{100 + 10t} \\)"
  ],
  correctAnswer: 3,
  hint: "Concentration is \\( \\frac{\\text{sugar}}{\\text{total liquid}} \\).",
  explanation: "At time \\( t \\), sugar mass = \\( 5 + 2t \\), total volume = \\( 100 + 10t \\), so \\( C(t) = \\frac{5 + 2t}{100 + 10t} \\)."
},
{
  question: `<p>The function \\( f \\) is a quartic polynomial of the form \\( f(x) = a(x - r_1)(x - r_2)(x - r_3)(x - r_4) \\), where \\( a \\) is a real number and the values of \\( r_i \\) are integers. It is known that the \\( x \\)-intercepts of \\( f \\) are \\( (-1, 0) \\) and \\( (2, 0) \\), the \\( y \\)-intercept of \\( f \\) is \\( (0, 24) \\), and \\( f \\) has two real zeros each with multiplicity 2. Which of the following statements is true?</p>`,
  choices: [
    "There is sufficient information to define \\( f(x) \\) because the \\( x \\)-intercepts and the multiplicity of zeros can be used to determine the \\( r_i \\) values, and the \\( y \\)-intercept can be used to find \\( a \\).",
    "There is sufficient information to define \\( f(x) \\) because the \\( y \\)-intercept value \\( 24 \\) can be factored into the product of at least \\( 4 \\) integers involving the \\( x \\)-intercepts, and the multiplicity of zeros is known.",
    "There is insufficient information to define \\( f(x) \\) because although the \\( x \\)-intercepts and the multiplicity of zeros can be used to determine the \\( r_i \\) values, the \\( y \\)-intercept can only be used to find \\( |a| \\) but not the sign of \\( a \\).",
    "There is insufficient information to define \\( f(x) \\) because only two of the \\( x \\)-intercepts are known, and the \\( y \\)-intercept and multiplicity of zeros do not provide enough information to determine the other two values of \\( r_i \\) or the value of \\( a \\)."
  ],
  correctAnswer: 0,
  hint: "Knowing intercepts, multiplicities, and \\( y \\)-intercept allows solving for \\( a \\).",
  explanation: "The two \\( x \\)-intercepts with multiplicity 2 account for all 4 factors. Using \\( y \\)-intercept \\( (0, 24) \\), we can solve for \\( a \\), so \\( f(x) \\) is fully determined."
},
{
  question: `<p>A company's profit \\( P(x) \\), in thousands of dollars, from producing \\( x \\) units of a product is modeled by \\( P(x) = -0.02x^3 + 0.5x^2 + 4x - 10 \\). What is the end behavior of \\( P(x) \\) as \\( x \\to \\infty \\)?</p>`,
  choices: [
    "The profit increases without bound.",
    "The profit decreases without bound.",
    "The profit approaches a constant value.",
    "The profit oscillates without bound."
  ],
  correctAnswer: 1,
  hint: "Focus on the term of highest degree.",
  explanation: "As \\( x \\to \\infty \\), the dominant term is \\( -0.02x^3 \\), which causes \\( P(x) \\to -\\infty \\)."
},
{
  question: `<p>The rational function \\( R(x) = \\frac{x^2 - 9}{x^2 - 4x + 3} \\) has which of the following characteristics?</p>`,
  choices: [
    "A horizontal asymptote at \\( y = 1 \\) and a hole at \\( x = 3 \\).",
    "A vertical asymptote at \\( x = 3 \\) and a horizontal asymptote at \\( y = 1 \\).",
    "A vertical asymptote at \\( x = 3 \\) and a hole at \\( x = 3 \\).",
    "A horizontal asymptote at \\( y = 0 \\) and a hole at \\( x = -3 \\)."
  ],
  correctAnswer: 1,
  hint: "Factor both numerator and denominator.",
  explanation: "Factoring: \\( R(x) = \\frac{(x-3)(x+3)}{(x-3)(x-1)} \\). \\( x = 3 \\) is a vertical asymptote since it remains in denominator. Degrees equal, so horizontal asymptote \\( y = 1 \\)."
},
{
  question: `<p>Evaluate \\( \\lim_{x \\to \\infty} \\frac{3x^4 + 5x^2 - 1}{6x^4 + 7x^3 + 2} \\).</p>`,
  choices: [
    "0",
    "\\( \\frac{1}{2} \\)",
    "\\( \\frac{3}{6} = \\frac{1}{2} \\)",
    "Infinity"
  ],
  correctAnswer: 2,
  hint: "Compare highest degree terms.",
  explanation: "Leading terms: \\( \\frac{3x^4}{6x^4} = \\frac{3}{6} = \\frac{1}{2} \\)."
},
{
  question: `<p>A model for the population of fish \\( P(t) \\), in hundreds, after \\( t \\) years is \\( P(t) = \\frac{500t}{t + 10} \\). What is the horizontal asymptote of this function, and what does it represent?</p>`,
  choices: [
    "Horizontal asymptote \\( y = 50 \\), the population approaches 5000 fish.",
    "Horizontal asymptote \\( y = 500 \\), population approaches 50 fish.",
    "Horizontal asymptote \\( y = 500 \\), population approaches 500 fish.",
    "No horizontal asymptote."
  ],
  correctAnswer: 0,
  hint: "Divide numerator and denominator by \\( t \\).",
  explanation: "\\( \\lim_{t \\to \\infty} \\frac{500t}{t + 10} = 500 \\), but in hundreds → population approaches 5000 fish."
},
{
  question: `<p>A cubic polynomial \\( f(x) = x^3 + ax^2 + bx + c \\) has a local maximum at \\( x = -2 \\) and a local minimum at \\( x = 1 \\). What is the value of \\( a \\)?</p>`,
  choices: [
    "-3",
    "1",
    "0",
    "3"
  ],
  correctAnswer: 3,
  hint: "Use derivative \\( f'(x) = 3x^2 + 2ax + b \\).",
  explanation: "Setting \\( f'(x) = 0 \\) at \\( x = -2 \\) and \\( x = 1 \\), solving the system gives \\( a = 3 \\)."
},
{
  question: `<p>Which of the following best describes the end behavior of \\( f(x) = -2x^5 + 4x^3 - x \\)?</p>`,
  choices: [
    "As \\( x \\to \\infty \\), \\( f(x) \\to -\\infty \\). As \\( x \\to -\\infty \\), \\( f(x) \\to \\infty \\).",
    "As \\( x \\to \\infty \\), \\( f(x) \\to \\infty \\). As \\( x \\to -\\infty \\), \\( f(x) \\to -\\infty \\).",
    "As \\( x \\to \\infty \\), \\( f(x) \\to 0 \\).",
    "As \\( x \\to -\\infty \\), \\( f(x) \\to 0 \\)."
  ],
  correctAnswer: 0,
  hint: "Odd degree, negative leading coefficient.",
  explanation: "Leading term \\( -2x^5 \\): negative odd-degree → left rises, right falls."
},
{
  question: `<p>The graph of \\( f(x) = \\frac{x^2 - 9}{x - 3} \\) has:</p>`,
  choices: [
    "a hole at \\( x = 3 \\)",
    "a vertical asymptote at \\( x = 3 \\)",
    "a horizontal asymptote at \\( y = 0 \\)",
    "no asymptotes or holes"
  ],
  correctAnswer: 0,
  hint: "Factor numerator.",
  explanation: "\\( f(x) = \\frac{(x-3)(x+3)}{x-3} \\), so hole at \\( x = 3 \\)."
},
{
  question: `<p>The rational function \\( g(x) = \\frac{4x^2 - 16}{x^2 - 9} \\) has how many vertical asymptotes and how many holes?</p>`,
  choices: [
    "2 asymptotes, 0 holes",
    "1 asymptote, 1 hole",
    "1 asymptote, 0 holes",
    "0 asymptotes, 1 hole"
  ],
  correctAnswer: 0,
  hint: "Factor numerator and denominator.",
  explanation: "\\( g(x) = \\frac{4(x - 2)(x + 2)}{(x - 3)(x + 3)} \\), 2 vertical asymptotes at \\( x = 3, -3 \\), no common factors → no holes."
},
{
  question: `<p>A model for the height \\( h(t) \\) of a ball thrown upward is \\( h(t) = -16t^2 + 64t + 80 \\). What is the maximum height the ball reaches?</p>`,
  choices: [
    "80 feet",
    "144 feet",
    "160 feet",
    "192 feet"
  ],
  correctAnswer: 2,
  hint: "Vertex of a quadratic gives max height.",
  explanation: "Vertex at \\( t = \\frac{-b}{2a} = 2 \\), so \\( h(2) = -16(4) + 64(2) + 80 = 160 \\text{ ft} \\)."
},
{
  question: `<p>Which of the following statements is an assumption when using a polynomial function to model the volume of water in a tank over time?</p>`,
  choices: [
    "The volume of water changes smoothly over time.",
    "The water is added in discrete amounts.",
    "The volume of water will eventually reach zero.",
    "The flow rate of water will remain constant."
  ],
  correctAnswer: 0,
  hint: "Think about the nature of polynomial functions.",
  explanation: "Polynomials model continuous, smooth change — assuming smooth change in water volume."
},
{
  question: `<p>Let \\( f(x) = \\frac{x^2 + x - 6}{x^2 - 4} \\). Which value of \\( x \\) corresponds to a hole in the graph of \\( f(x) \\)?</p>`,
  choices: [
    "\\( x = 2 \\)",
    "\\( x = -2 \\)",
    "\\( x = 3 \\)",
    "No hole exists"
  ],
  correctAnswer: 1,
  hint: "Factor numerator and denominator.",
  explanation: "\\( f(x) = \\frac{(x+3)(x-2)}{(x+2)(x-2)} \\). Canceling common factors would give a hole at \\( x = -2 \\)."
},
{
  question: `<p>The rational function \\( R(x) = \\frac{5x^3 - x}{x^2 + 1} \\) has end behavior that resembles which function as \\( x \\to \\infty \\)?</p>`,
  choices: [
    "\\( y = 5x \\)",
    "\\( y = 5x^2 \\)",
    "\\( y = 5x \\)",
    "\\( y = 5x^3 \\)"
  ],
  correctAnswer: 3,
  hint: "Compare degrees of numerator and denominator.",
  explanation: "Numerator degree 3 dominates; denominator degree 2 grows slower, so end behavior is \\( y \\sim 5x^3 \\)."
},
{
  question: `<p>Find \\( \\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} \\).</p>`,
  choices: [
    "0",
    "2",
    "4",
    "Infinity"
  ],
  correctAnswer: 3,
  hint: "Factor numerator, cancel common terms.",
  explanation: "\\( \\frac{(x - 2)(x + 2)}{x - 2} = x + 2 \\). Plugging in \\( x = 2 \\): \\( 4 \\)."
},
{
  question: `<p>The function \\( f(x) = -x^4 + 5x^2 - 1 \\) is used to model the height of a fountain spray. What is the maximum height?</p>`,
  choices: [
    "5 units",
    "6 units",
    "6.25 units",
    "Cannot be determined"
  ],
  correctAnswer: 2,
  hint: "Use derivative to find critical points.",
  explanation: "Setting \\( f'(x) = 0 \\), solve for \\( x \\), then evaluate \\( f(x) \\). Maximum height is \\( 6.25 \\)."
},
{
  question: `<p>Which of the following represents an assumption when modeling profit \\( P(t) \\) using a rational function?</p>`,
  choices: [
    "Profit decreases to zero as \\( t \\to \\infty \\).",
    "Profit increases linearly over time.",
    "Profit grows exponentially.",
    "Profit changes smoothly and asymptotically approaches a value."
  ],
  correctAnswer: 3,
  hint: "Think about behavior of rational functions at large \\( t \\).",
  explanation: "Rational functions tend to approach horizontal asymptotes at large \\( t \\)."
},
{
  question: `<p>The function \\( f(x) = \\frac{x^3 - x^2 - 6x}{x^2 - 9} \\) has how many vertical asymptotes?</p>`,
  choices: [
    "None",
    "One",
    "Two",
    "Three"
  ],
  correctAnswer: 2,
  hint: "Factor denominator.",
  explanation: "\\( x^2 - 9 = (x - 3)(x + 3) \\), two vertical asymptotes at \\( x = 3, -3 \\)."
},
{
  question: `<p>Which expression describes \\( \\lim_{x \\to \\infty} \\frac{4x^2 + x - 7}{2x^2 - 5} \\)?</p>`,
  choices: [
    "2",
    "\\( \\frac{4}{2} = 2 \\)",
    "Infinity",
    "Zero"
  ],
  correctAnswer: 1,
  hint: "Look at leading terms.",
  explanation: "Leading terms ratio \\( \\frac{4x^2}{2x^2} = 2 \\)."
},
{
  question: `<p>The function \\( P(x) = x^3 - 6x^2 + 9x \\) models production over time. What does the graph suggest about increasing production?</p>`,
  choices: [
    "Production will increase forever.",
    "Production will decrease forever.",
    "Production increases then decreases.",
    "Production oscillates."
  ],
  correctAnswer: 2,
  hint: "Cubic graph with critical points.",
  explanation: "This cubic has a local max and min: production increases then decreases."
},
{
  question: `<p>Which of the following limits is undefined?</p>`,
  choices: [
    "\\( \\lim_{x \\to 0} \\frac{1}{x} \\)",
    "\\( \\lim_{x \\to \\infty} \\frac{1}{x} \\)",
    "\\( \\lim_{x \\to 0^+} \\ln(x) \\)",
    "\\( \\lim_{x \\to \\infty} \\ln(x) \\)"
  ],
  correctAnswer: 0,
  hint: "Vertical asymptote behavior.",
  explanation: "\\( \\frac{1}{x} \\to \\infty \\) or \\( -\\infty \\) as \\( x \\to 0 \\): limit undefined."
},
{
  question: `<p>Given \\( f(x) = \\frac{3x + 5}{x - 2} \\), which of the following statements is true?</p>`,
  choices: [
    "There is a hole at \\( x = 2 \\).",
    "There is a vertical asymptote at \\( x = 2 \\).",
    "There is a horizontal asymptote at \\( y = 2 \\).",
    "There is a slant asymptote."
  ],
  correctAnswer: 1,
  hint: "Look at denominator.",
  explanation: "Denominator \\( x - 2 = 0 \\) at \\( x = 2 \\), so vertical asymptote."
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