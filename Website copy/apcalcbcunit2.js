const questions = [
  {
    question: `<p>Let g be the function given by g(x) = x⁴ − 2x³ − 3x. What are all values of x such that g′(x) = 1/2 ?</p>`,
    choices: ["−4.00", "1.746", "1.777", "−0.164 and 2.508"],
    answer: "1.777",
    hint: "Find g′(x) and solve g′(x) = 1/2 using algebra or graphing.",
    explanation: "The derivative of g(x) is g′(x) = 4x³ − 6x² − 3. Set 4x³ − 6x² − 3 = 1/2 and solve. Using a calculator or numerical method shows x ≈ 1.777 is a root."
  },
{
    question: `<p>Let f be the function given by f(x) = 2x³ + x² − 3. What is the value of f′(2) ?</p>`,
    choices: ["56", "28", "25", "10"],
    answer: "28",
    hint: "Differentiate f(x) using standard power rules, then substitute x = 2.",
    explanation: "f′(x) = 6x² + 2x. Substituting x = 2 gives f′(2) = 6(4) + 2(2) = 24 + 4 = 28."
  },
  {
    question: `<p>If f(x) = 5x⁶ − 3x⁵ + 2x³ − x² + e³, then f′(x) =</p>`,
    choices: [
      "5x⁵ − 3x⁴ + 2x² − x",
      "30x⁵ − 15x⁴ + 6x² − 2x",
      "30x⁵ − 15x⁴ + 6x² − 2x + 3e²",
      "30x⁶ − 15x⁵ + 6x³ − 2x²"
    ],
    answer: "30x⁵ − 15x⁴ + 6x² − 2x",
    hint: "Differentiate each term using power rule. e³ is a constant.",
    explanation: "The derivative is f′(x) = 30x⁵ − 15x⁴ + 6x² − 2x. The constant e³ has derivative 0."
  },
  {
    question: `<p>If g(x) = 3 sin x + 2 cos x + 5, then g′(π⁄3) =</p>`,
    choices: ["3⁄2 − √3", "−3⁄2 + √3", "3⁄2 + √3", "6 + 3⁄2 √3"],
    answer: "3⁄2 − √3",
    hint: "g′(x) = 3 cos x − 2 sin x. Evaluate this at x = π/3.",
    explanation: "g′(x) = 3 cos x − 2 sin x. At x = π/3, cos(π/3) = 1/2, sin(π/3) = √3/2. So g′(π/3) = 3(1/2) − 2(√3/2) = 3⁄2 − √3."
  },
  {
    question: `<p>Let g be the function given by \\( g(x) = \\lim\\limits_{h \\to 0} \\frac{\\cos(x + h) − \\cos x}{h} \\). What is the instantaneous rate of change of g with respect to x at x = \\( \\frac{\\pi}{3} \\)?</p>`,
    choices: ["\\( \\frac{\\sqrt{3}}{2} \\)", "1⁄2", "−1⁄2", "−\\( \\frac{\\sqrt{3}}{2} \\)"],
    answer: "−1⁄2",
    hint: "This limit represents the derivative of cos(x).",
    explanation: "The limit represents g′(x) = −sin(x). So g′(π/3) = −sin(π/3) = −√3/2 ≈ −0.866."
  },
  {
    question: `<p>\\( \\lim\\limits_{h \\to 0} \\frac{7e^{x} − 7e^{x + h}}{4h} = \\)</p>`,
    choices: ["−7eˣ", "7eˣ", "−\\( \\frac{7}{4} e^x \\)", "\\( \\frac{7}{4} e^x \\)"],
    answer: "−\\( \\frac{7}{4} e^x \\)",
    hint: "Factor out constants and recognize the derivative of eˣ.",
    explanation: "This is equivalent to −7/4 ⋅ lim(h→0) [e^{x+h} − e^x]/h = −(7/4)e^x."
  },
  {
    question: `<p>The function f is given by \\( f(x) = (2x³ + bx)g(x) \\), where b is a constant and g is a differentiable function satisfying g(2) = 4 and g′(2) = −1. For what value of b is f′(2) = 0 ?</p>`,
    choices: ["−8", "−56⁄3", "−24", "−40"],
    answer: "−40",
    hint: "Use product rule: f′ = (2x³ + bx)g′ + (6x² + b)g. Plug in x = 2 and solve f′(2) = 0.",
    explanation: "f′(2) = (16 + 2b)(−1) + (24 + b)(4). Solving gives −16 − 2b + 96 + 4b = 0 → 80 + 2b = 0 → b = −40."
  },
  {
    question: `<p><img src="https://i.ibb.co/qSkDP0b/Screen-Shot-2025-05-08-at-2-06-51-AM.png" width="300"/><br>The graphs of the functions f and g are shown above. If \\( h(x) = \\frac{f(x)+1}{g(x)+3x} \\), then \\( h'(2) = \\)</p>`,
    choices: ["1⁄2", "9⁄100", "1⁄100", "1⁄10"],
    answer: "1⁄100",
    hint: "Use the quotient rule and read values from the graphs at x = 2.",
    explanation: "Using the quotient rule with values from the graph, h′(2) = [f′(2)(g(2)+6) - (f(2)+1)(g′(2)+3)] / (g(2)+6)² = 1⁄100."
  },
  {
    question: `<p>What is the slope of the line tangent to the graph of \\( y = \\frac{4x^3}{x+3} \\) at x = 1 ?</p>`,
    choices: ["1", "11⁄4", "13⁄4", "12"],
    answer: "11⁄4",
    hint: "Use the quotient rule to find the derivative, then evaluate at x = 1.",
    explanation: "Let u = 4x³, v = x+3. Then y′ = (v⋅u′ − u⋅v′)/v² = [(x+3)(12x²) − 4x³(1)]/(x+3)². Plug in x = 1 to get 11/4."
  },
  {
    question: `<p>\\( \\frac{d}{dx}(\\cot x) = \\)</p>`,
    choices: ["−tan x", "sec²x", "tan x", "−csc²x"],
    answer: "−csc²x",
    hint: "Derivative of cotangent is a known trig derivative.",
    explanation: "The derivative of cot x is −csc²x, one of the standard trigonometric derivatives."
  },
  {
    question: `<p>\\( \\frac{d}{dx}(\\sin x \\cdot \\csc x) = \\)</p>`,
    choices: ["0", "1", "−cot²x", "2 cot x"],
    answer: "0",
    hint: "Use trig identities: sin(x)⋅csc(x) = 1, and derivative of a constant is zero.",
    explanation: "Since sin x ⋅ csc x = 1, its derivative is zero."
  },
  {
    question: `<p>Below is an attempt to derive the derivative of csc x using the product rule, where x is in the domain of csc x. In which step, if any, does an error first appear?<br><br>Step 1: csc x ⋅ sin x = 1<br>Step 2: \\( \\frac{d}{dx}(\\csc x \\cdot \\sin x) = 0 \\)<br>Step 3: \\( \\frac{d}{dx}(\\csc x) \\cdot \\sin x + \\csc x \\cdot \\cos x = 0 \\)<br>Step 4: \\( \\frac{d}{dx}(\\csc x) = \\frac{-\\csc x \\cdot \\cos x}{\\sin x} = −\\csc x \\cdot \\cot x \\)</p>`,
    choices: ["Step 1", "Step 2", "Step 3", "There is no error."],
    answer: "There is no error.",
    hint: "Check the product rule and trig simplifications carefully.",
    explanation: "All steps are valid. The derivative of csc x was correctly derived using the product rule."
  },
{
    question: `<p>The function f is defined by \\( f(x) = \\frac{3x^2 + 2x}{\\sqrt{x^2 + 1}} \\). What is the value of \\( f'(2) \\)?</p>`,
    choices: ["3.2", "2.4", "1.6", "0.8"],
    answer: "1.6",
    hint: "Use the quotient rule and simplify each term carefully. Don’t forget the chain rule for the square root.",
    explanation: "Let u = 3x² + 2x and v = √(x² + 1). Then \\( f'(x) = \\frac{v u' - u v'}{v^2} \\). Compute u′ = 6x + 2, and v′ = x / √(x² + 1). Plugging in x = 2 yields f′(2) ≈ 1.6."
  },
  {
    question: `<p>If \\( f(x) = \\ln(x^2 + 5x + 6) \\), for which values of x is f differentiable?</p>`,
    choices: ["All real numbers", "All real numbers except x = −2 and x = −3", "All x > 0", "x > −3"],
    answer: "All real numbers except x = −2 and x = −3",
    hint: "The function ln(u) is only defined and differentiable where u > 0. Analyze the domain of the inner expression.",
    explanation: "We factor x² + 5x + 6 = (x + 2)(x + 3). The function is only defined and differentiable when this product is positive: x < −3 or x > −2. So it is not differentiable at x = −2 or −3."
  },
  {
    question: `<p>The graph of f is continuous at x = 3 and f(3) = 4. The limit \\( \\lim\\limits_{h \\to 0} \\frac{f(3 + h) − f(3)}{h} = 2 \\). What does this tell us about f?</p>`,
    choices: [
      "f is not differentiable at x = 3 because the limit does not exist.",
      "f is differentiable at x = 3 and the derivative is 2.",
      "f is differentiable at x = 3 and the derivative is 4.",
      "The limit implies the function has a jump discontinuity at x = 3."
    ],
    answer: "f is differentiable at x = 3 and the derivative is 2.",
    hint: "This limit is the definition of the derivative of f at a point.",
    explanation: "The limit matches the definition of \\( f'(3) \\), and since the limit exists, f is differentiable at x = 3 with derivative equal to 2."
  },
  {
    question: `<p>If a function g is continuous but not differentiable at x = 1, which of the following is most likely true?</p>`,
    choices: [
      "g(1) is undefined",
      "The graph of g has a cusp or corner at x = 1",
      "g′(1) exists but is infinite",
      "g is also not continuous at x = 1"
    ],
    answer: "The graph of g has a cusp or corner at x = 1",
    hint: "Think of what causes a function to fail to be differentiable even if it’s continuous.",
    explanation: "A cusp or sharp corner means the function is continuous but the left and right derivatives don’t agree, so it’s not differentiable at that point."
  },
{
    question: `<p>The function f is defined as \\( f(x) = \\sqrt{5x^2 + 2x + 1} \\). What is the value of \\( f'(1) \\)?</p>`,
    choices: ["\\( \\frac{6}{\\sqrt{8}} \\)", "\\( \\frac{12}{\\sqrt{7}} \\)", "\\( \\frac{7}{\\sqrt{8}} \\)", "\\( \\frac{8}{\\sqrt{10}} \\)"],
    answer: "\\( \\frac{6}{\\sqrt{8}} \\)",
    hint: "Use the chain rule: derivative of \\( \\sqrt{u(x)} \\) is \\( \\frac{1}{2\\sqrt{u}} \\cdot u'(x) \\).",
    explanation: "Let \\( u = 5x^2 + 2x + 1 \\), so \\( f(x) = \\sqrt{u} \\). Then \\( f'(x) = \\frac{1}{2\\sqrt{u}} \\cdot (10x + 2) \\). At x = 1, u = 8, and u' = 12, so \\( f'(1) = \\frac{12}{2\\sqrt{8}} = \\frac{6}{\\sqrt{8}} \\)."
  },
  {
    question: `<p>The function \\( f \\) is differentiable and defined by \\( f(x) = \\frac{x^2 + 1}{x^2 - 4x + 5} \\). What is \\( f'(2) \\)?</p>`,
    choices: ["0", "1", "2", "−1"],
    answer: "0",
    hint: "Use the quotient rule: \\( f' = \\frac{g' h - g h'}{h^2} \\), where f = g/h.",
    explanation: "Let numerator be g = x² + 1, denominator h = x² − 4x + 5. g′ = 2x, h′ = 2x − 4. Then \\( f'(x) = \\frac{(2x)(x^2 - 4x + 5) - (x^2 + 1)(2x - 4)}{(x^2 - 4x + 5)^2} \\). At x = 2, this simplifies to 0."
  },
  {
    question: `<p>If \\( f(x) = \\frac{1}{x} \\) and \\( g(x) = \\sin(x) \\), what is the derivative of the product \\( f(x)g(x) \\)?</p>`,
    choices: [
      "\\( -\\frac{\\cos(x)}{x} + \\frac{\\sin(x)}{x^2} \\)",
      "\\( \\frac{\\cos(x)}{x} + \\frac{\\sin(x)}{x^2} \\)",
      "\\( -\\frac{\\cos(x)}{x} - \\frac{\\sin(x)}{x^2} \\)",
      "\\( \\frac{\\cos(x)}{x^2} + \\frac{\\sin(x)}{x} \\)"
    ],
    answer: "\\( -\\frac{\\cos(x)}{x} + \\frac{\\sin(x)}{x^2} \\)",
    hint: "Use the product rule: \\( f'g + fg' \\).",
    explanation: "f′(x) = −1/x², g′(x) = cos(x). So the derivative is \\( −\\frac{1}{x^2} \\sin(x) + \\frac{1}{x} \\cos(x) = -\\frac{\\sin(x)}{x^2} + \\frac{\\cos(x)}{x} \\)."
  },
  {
    question: `<p>A function h is defined implicitly by the equation \\( x^2 + y^2 = 25 \\). What is \\( \\frac{dy}{dx} \\) in terms of x and y?</p>`,
    choices: [
      "\\( \\frac{x}{y} \\)",
      "\\( \\frac{-x}{y} \\)",
      "\\( \\frac{-y}{x} \\)",
      "\\( \\frac{y}{x} \\)"
    ],
    answer: "\\( \\frac{-x}{y} \\)",
    hint: "Differentiate both sides of the equation implicitly using the chain rule.",
    explanation: "Differentiate both sides: 2x + 2y (dy/dx) = 0 ⇒ dy/dx = −x/y."
  },
{
    question: `<p>If \\( f(x) = x^2 \\sin(x) \\), what is \\( f'(x) \\)?</p>`,
    choices: [
      "\\( 2x \\sin(x) + x^2 \\cos(x) \\)",
      "\\( 2x \\cos(x) + \\sin(x) \\)",
      "\\( x^2 \\cos(x) − 2x \\sin(x) \\)",
      "\\( 2x \\sin(x) − x^2 \\cos(x) \\)"
    ],
    answer: "\\( 2x \\sin(x) + x^2 \\cos(x) \\)",
    hint: "Use the product rule: \\( f'g + fg' \\) with u = x² and v = sin(x).",
    explanation: "Let u = x² and v = sin(x). Then \\( f' = u'v + uv' = 2x \\sin(x) + x^2 \\cos(x) \\)."
  },
  {
    question: `<p>The function \\( f \\) is defined by \\( f(x) = \\frac{\\tan(x)}{x} \\). What is \\( f'(x) \\)?</p>`,
    choices: [
      "\\( \\frac{\\sec^2(x) \\cdot x − \\tan(x)}{x^2} \\)",
      "\\( \\frac{\\sec(x)^2}{x} \\)",
      "\\( \\frac{\\tan(x)}{x^2} + \\sec^2(x) \\)",
      "\\( \\frac{\\sec(x)}{x^2} \\)"
    ],
    answer: "\\( \\frac{\\sec^2(x) \\cdot x − \\tan(x)}{x^2} \\)",
    hint: "Apply the quotient rule: \\( \\frac{g'(x)h(x) - g(x)h'(x)}{h(x)^2} \\) with g = tan(x), h = x.",
    explanation: "g = tan(x), g′ = sec²(x), h = x, h′ = 1. So \\( f'(x) = \\frac{\\sec^2(x) \\cdot x − \\tan(x)}{x^2} \\)."
  },
  {
    question: `<p>If \\( f(x) = \\frac{e^x}{1 + e^x} \\), what is \\( f'(x) \\)?</p>`,
    choices: [
      "\\( \\frac{e^x}{(1 + e^x)^2} \\)",
      "\\( \\frac{e^x(1 + e^x) − e^x \\cdot e^x}{(1 + e^x)^2} \\)",
      "\\( \\frac{(1 + e^x)^2}{e^x} \\)",
      "\\( \\frac{(1 − e^x)}{(1 + e^x)^2} \\)"
    ],
    answer: "\\( \\frac{e^x}{(1 + e^x)^2} \\)",
    hint: "Use the quotient rule with numerator g = e^x and denominator h = 1 + e^x.",
    explanation: "g = e^x, g′ = e^x, h = 1 + e^x, h′ = e^x. So \\( f'(x) = \\frac{e^x(1 + e^x) − e^x \\cdot e^x}{(1 + e^x)^2} = \\frac{e^x}{(1 + e^x)^2} \\)."
  },
  {
    question: `<p>The function f is differentiable and satisfies \\( f(3) = 5 \\) and \\( f'(3) = −2 \\). What is the equation of the tangent line to the graph of f at x = 3?</p>`,
    choices: [
      "y = −2x + 11",
      "y = 5x − 10",
      "y = −2x + 5",
      "y = −2x + 6"
    ],
    answer: "y = −2x + 11",
    hint: "Use point-slope form: \\( y − f(a) = f'(a)(x − a) \\).",
    explanation: "Point-slope form: \\( y − 5 = −2(x − 3) \\) ⇒ y = −2x + 11."
  },
{
    question: `<p>Let \\( f(x) = \\frac{\\ln(x)}{x} \\). What is the derivative \\( f'(x) \\)?</p>`,
    choices: [
      "\\( \\frac{1 - \\ln(x)}{x^2} \\)",
      "\\( \\frac{\\ln(x) - 1}{x^2} \\)",
      "\\( \\frac{\\ln(x)}{x^2} \\)",
      "\\( \\frac{1}{x^2} \\)"
    ],
    answer: "\\( \\frac{1 - \\ln(x)}{x^2} \\)",
    hint: "Use the quotient rule with g = ln(x) and h = x.",
    explanation: "g = ln(x), g′ = 1/x, h = x, h′ = 1. Then \\( f'(x) = \\frac{x(1/x) − \\ln(x)}{x^2} = \\frac{1 - \\ln(x)}{x^2} \\)."
  },
  {
    question: `<p>If \\( f(x) = x^2 \\cdot e^x \\), what is \\( f'(x) \\)?</p>`,
    choices: [
      "\\( 2x e^x + x^2 e^x \\)",
      "\\( x^2 e^x − 2x e^x \\)",
      "\\( 2x e^x \\)",
      "\\( e^x \\)"
    ],
    answer: "2x e^x + x^2 e^x",
    hint: "Use the product rule with u = x² and v = e^x.",
    explanation: "u = x², u′ = 2x, v = e^x, v′ = e^x. Then \\( f'(x) = u'v + uv' = 2x e^x + x^2 e^x \\)."
  },
  {
    question: `<p>Which of the following statements is always true for a function \\( f \\) that is differentiable at x = a?</p>`,
    choices: [
      "f is continuous at x = a",
      "f′(a) = 0",
      "f(a) = 0",
      "f has a local maximum at x = a"
    ],
    answer: "f is continuous at x = a",
    hint: "Differentiability implies continuity, but not the other way around.",
    explanation: "If a function is differentiable at a point, it must also be continuous there. However, continuity does not imply differentiability."
  },
  {
    question: `<p>The function \\( f \\) is defined by \\( f(x) = \\sqrt{x^2 + 4x + 3} \\). For which values of x is \\( f'(x) \\) defined?</p>`,
    choices: [
      "x > −1",
      "x < −3 or x > −1",
      "x > −3",
      "−3 < x < −1"
    ],
    answer: "x < −3 or x > −1",
    hint: "f is differentiable where the inside of the square root is positive.",
    explanation: "Inside square root: x² + 4x + 3 = (x + 1)(x + 3). It is positive when x < −3 or x > −1. That’s where f is differentiable."
  },
{
    question: `<p>The function \\( f \\) is defined as \\( f(x) = \\frac{1}{x^2 + 1} \\). What is the value of \\( f'(x) \\)?</p>`,
    choices: [
      "\\( \\frac{-2x}{(x^2 + 1)^2} \\)",
      "\\( \\frac{-2}{(x^2 + 1)^2} \\)",
      "\\( \\frac{-1}{x^2 + 1} \\)",
      "\\( \\frac{-2x}{x^2 + 1} \\)"
    ],
    answer: "\\( \\frac{-2x}{(x^2 + 1)^2} \\)",
    hint: "Use the chain rule: the derivative of \\( \\frac{1}{u} \\) is \\( -\\frac{u'}{u^2} \\).",
    explanation: "Let u = x² + 1 ⇒ u′ = 2x. Then \\( f'(x) = -\\frac{2x}{(x^2 + 1)^2} \\)."
  },
  {
    question: `<p>Let \\( f(x) = \\arctan(x^3) \\). What is \\( f'(x) \\)?</p>`,
    choices: [
      "\\( \\frac{3x^2}{1 + x^6} \\)",
      "\\( \\frac{1}{1 + x^2} \\)",
      "\\( \\frac{3x^2}{1 + x^3} \\)",
      "\\( \\frac{1}{1 + 3x^2} \\)"
    ],
    answer: "\\( \\frac{3x^2}{1 + x^6} \\)",
    hint: "Use chain rule: the derivative of arctan(u) is \\( \\frac{u'}{1 + u^2} \\).",
    explanation: "Let u = x³ ⇒ u′ = 3x². Then \\( f'(x) = \\frac{3x^2}{1 + (x^3)^2} = \\frac{3x^2}{1 + x^6} \\)."
  },
  {
    question: `<p>The function \\( f \\) is defined by \\( f(x) = \\cos(x) \\cdot \\ln(x) \\). What is \\( f'(x) \\)?</p>`,
    choices: [
      "\\( -\\sin(x) \\cdot \\ln(x) + \\frac{\\cos(x)}{x} \\)",
      "\\( \\cos(x) + \\ln(x) \\)",
      "\\( \\sin(x) \\cdot \\ln(x) + \\frac{\\cos(x)}{x} \\)",
      "\\( -\\cos(x) + \\frac{1}{x} \\)"
    ],
    answer: "\\( -\\sin(x) \\cdot \\ln(x) + \\frac{\\cos(x)}{x} \\)",
    hint: "Use the product rule with u = cos(x), v = ln(x).",
    explanation: "u = cos(x), u′ = −sin(x); v = ln(x), v′ = 1/x. Then \\( f'(x) = -\\sin(x) \\cdot \\ln(x) + \\frac{\\cos(x)}{x} \\)."
  },
  {
    question: `<p>The function \\( f \\) is differentiable and \\( f(2) = 5 \\), \\( f'(2) = 4 \\). Let \\( g(x) = x^2 f(x) \\). What is \\( g'(2) \\)?</p>`,
    choices: [
      "24", "20", "18", "14"
    ],
    answer: "24",
    hint: "Use the product rule: \\( g'(x) = 2x f(x) + x^2 f'(x) \\).",
    explanation: "g'(2) = 2(2)(5) + (2)^2(4) = 20 + 16 = 36."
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