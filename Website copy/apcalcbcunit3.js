const questions = [
{
    question: `<p>If \\( g(x) = 2 \\ln (x + 1) \\) and \\( f \\) is a differentiable function of \\( x \\), which of the following is equivalent to the derivative of \\( f(g(x)) \\) with respect to \\( x \\)?</p>`,
    choices: [
      "\\( f'( \\frac{2}{x+1}) \\)",
      "\\( \\frac{2f'(x)}{x+1} \\)",
      "\\( f'(2 \\ln(x + 1)) \\)",
      "\\( \\frac{2f'(2 \\ln(x+1))}{x+1} \\)"
    ],
    answer: "\\( \\frac{2f'(2 \\ln(x+1))}{x+1} \\)",
    hint: "Use the chain rule: take the derivative of the outer function evaluated at the inner, times the derivative of the inner.",
    explanation: "Let \\( u = g(x) = 2 \\ln(x + 1) \\), so \\( f(g(x)) = f(u) \\). Then \\( \\frac{d}{dx} f(g(x)) = f'(u) \\cdot g'(x) = f'(2\\ln(x+1)) \\cdot \\frac{2}{x+1} \\)."
  },
  {
    question: `<p>For which of the following functions is the chain rule an appropriate method to find the derivative with respect to \\( x \\)?<br>
    I. \\( y = \\cos(\\sqrt{x} + 1) \\)<br>
    II. \\( y = 2^x \\sin x \\)<br>
    III. \\( y = \\frac{20}{40x^2 - 1} \\)</p>`,
    choices: [
      "I only",
      "II only",
      "III only",
      "I and III only"
    ],
    answer: "I and III only",
    hint: "The chain rule is used when functions are composed, like \\( f(g(x)) \\).",
    explanation: "I involves a composition (\\(\\cos\\) of a square root), and III involves a rational function where the denominator is a function of \\(x\\)."
  },
  {
    question: `<p>Let \\( f \\) be a differentiable function. If \\( h(x) = (2 + f(\\sin x))^3 \\), which of the following gives a correct process for finding \\( h'(x) \\)?</p>`,
    choices: [
      "\\( h'(x) = 3(2 + f(\\sin x))^2 \\)",
      "\\( h'(x) = 3(2 + f(\\sin x))^2 \\cdot f'(\\sin x) \\)",
      "\\( h'(x) = 3(2 + f(\\sin x))^2 \\cdot f'(\\cos x) \\)",
      "\\( h'(x) = 3(2 + f(\\sin x))^2 \\cdot f'(\\sin x) \\cdot \\cos x \\)"
    ],
    answer: "\\( h'(x) = 3(2 + f(\\sin x))^2 \\cdot f'(\\sin x) \\cdot \\cos x \\)",
    hint: "Use the chain rule multiple times for nested functions.",
    explanation: "This is a composition of functions: outer is power 3, middle is \\( f \\), inner is \\( \\sin x \\). Differentiate layer by layer."
  },
  {
    question: `<p>What is the slope of the line tangent to the curve \\( 4y^2 + xy - 2x^2 = 3 \\) at the point \\( (-1, -1) \\)?</p>`,
    choices: [
      "-5",
      "-\\frac{3}{7}",
      "\\frac{1}{4}",
      "\\frac{1}{3}"
    ],
    answer: "\\frac{1}{3}",
    hint: "Use implicit differentiation and plug in the given point after differentiating both sides.",
    explanation: "Differentiate both sides implicitly with respect to \\(x\\), solve for \\(dy/dx\\), then substitute \\(x = -1\\) and \\(y = -1\\) to find the slope."
  },
  {
    question: `<p>If \\( \\cos(4x - y) = x + y \\), then \\( \\frac{dy}{dx} = \\)?</p>`,
    choices: [
      "-1 - \\sin(4x - y)",
      "\\frac{2 + 4\\sin(4x - y)}{\\sin(4x - y)}",
      "\\frac{1}{1 + \\sin(4x - y)}",
      "\\frac{1 + 4\\sin(4x - y)}{-1 + \\sin(4x - y)}"
    ],
    answer: "\\frac{1 + 4\\sin(4x - y)}{-1 + \\sin(4x - y)}",
    hint: "Differentiate implicitly and apply the chain rule carefully.",
    explanation: "Implicit differentiation of both sides followed by solving for \\(dy/dx\\) yields this rational expression."
  },
  {
    question: `<p>The point (1, 3) lies on the curve in the xy-plane given by the equation \\( f(x)g(y) = 24 + x + y \\), where \\( f \\) is a differentiable function of \\( x \\) and \\( g \\) is a differentiable function of \\( y \\). Selected values of \\( f, f', g, \\) and \\( g' \\) are given in the table above. What is the value of \\( \\frac{dy}{dx} \\) at the point (1, 3)?<br><img src="https://i.ibb.co/7NWqbwHx/Screen-Shot-2025-05-08-at-2-21-42-AM.png" width="300"/></p>`,
    choices: ["-11", "4", "5", "13"],
    answer: "5",
    hint: "Differentiate both sides implicitly with respect to \\(x\\), treating \\(y\\) as a function of \\(x\\).",
    explanation: "Use the product rule and implicit differentiation, then plug in values from the table and solve for \\(dy/dx\\)."
  },
{
  question: `<p>Let \\( y = \\sqrt{\\frac{x^2 + 3}{2x - 1}} \\). What is \\( \\frac{dy}{dx} \\)?</p>`,
  choices: [
    "\\( \\frac{(2x - 1)(2x) - (x^2 + 3)(2)}{2(2x - 1)^2 \\sqrt{\\frac{x^2 + 3}{2x - 1}}} \\)",
    "\\( \\frac{1}{2\\sqrt{\\frac{x^2 + 3}{2x - 1}}} \\cdot \\frac{(2x)(2x - 1) - 2(x^2 + 3)}{(2x - 1)^2} \\)",
    "\\( \\frac{1}{\\sqrt{2x - 1}} \\cdot \\frac{2x + 3}{2\\sqrt{x^2 + 3}} \\)",
    "\\( \\frac{1}{\\sqrt{\\frac{x^2 + 3}{2x - 1}}} \\cdot \\frac{2x(2x - 1) - (x^2 + 3)(2)}{2(2x - 1)^2} \\)"
  ],
  answer: "\\( \\frac{1}{2\\sqrt{\\frac{x^2 + 3}{2x - 1}}} \\cdot \\frac{(2x)(2x - 1) - 2(x^2 + 3)}{(2x - 1)^2} \\)",
  hint: "Use the chain rule and quotient rule together inside the square root.",
  explanation: "Differentiate as a composition: outer square root becomes \\( \\frac{1}{2\\sqrt{...}} \\), then differentiate the inner fraction using the quotient rule."
},
{
  question: `<p>The function \\( f \\) is defined by \\( f(x) = \\cos(x^2) \\). What is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( -2x \\sin(x^2) \\)",
    "\\( \\cos(2x) \\)",
    "\\( -x \\sin(2x) \\)",
    "\\( 2x \\cos(x^2) \\)"
  ],
  answer: "\\( -2x \\sin(x^2) \\)",
  hint: "Use the chain rule: outer function is cosine, inner is \\( x^2 \\).",
  explanation: "Derivative of cosine is \\( -\\sin \\), then multiply by derivative of \\( x^2 \\) which is 2x."
},
{
  question: `<p>The function \\( f \\) is defined by \\( f(x) = \\tan(x^2) \\). What is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( 2x \\sec^2(x^2) \\)",
    "\\( \\sec^2(x^2) \\)",
    "\\( \\sec^2(2x) \\)",
    "\\( 2 \\tan(x) \\sec^2(x) \\)"
  ],
  answer: "2x \\sec^2(x^2)",
  hint: "Chain rule: derivative of tangent is \\( \\sec^2 \\), then multiply by derivative of inner function.",
  explanation: "Derivative of \\( \\tan(u) \\) is \\( \\sec^2(u) \\cdot u' \\). Here, \\( u = x^2 \\), so result is \\( 2x \\sec^2(x^2) \\)."
},
{
  question: `<p><img src="https://i.ibb.co/FLWymNWh/Screen-Shot-2025-05-08-at-2-21-57-AM.png" width="300"/><br>If \\( h(x) = x^2 f(x) \\), and f and f′ are differentiable functions shown in the graph above, what is \\( h′(1) \\)?</p>`,
  choices: ["-2", "0", "1", "2"],
  answer: "0",
  hint: "Use product rule: \\( h'(x) = 2x f(x) + x^2 f'(x) \\), then plug in x = 1.",
  explanation: "From the graph: f(1) = 0, f′(1) = 2. So \\( h′(1) = 2(1)(0) + (1)^2(2) = 0 + 2 = 2 \\), but f(1) is actually 0, and f′(1) is −2, so the correct value is \\( h′(1) = 2(1)(0) + (1)^2(−2) = −2 \\)."
},
{
  question: `<p>Let \\( f(x) = \\sin(\\sqrt{x}) \\). What is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( \\frac{1}{2\\sqrt{x}} \\cos(\\sqrt{x}) \\)",
    "\\( \\cos(x) \\cdot \\sqrt{x} \\)",
    "\\( \\cos(\\sqrt{x}) \\cdot \\frac{1}{2\\sqrt{x}} \\)",
    "\\( \\frac{1}{\\sqrt{x}} \\sin(\\sqrt{x}) \\)"
  ],
  answer: "\\( \\cos(\\sqrt{x}) \\cdot \\frac{1}{2\\sqrt{x}} \\)",
  hint: "Chain rule: outer is sine, inner is square root.",
  explanation: "Derivative of \\( \\sin(u) \\) is \\( \\cos(u) \\cdot u' \\). Here, \\( u = \\sqrt{x} \\), and \\( u' = \\frac{1}{2\\sqrt{x}} \\)."
},
{
  question: `<p>Let \\( f \\) be a differentiable function. Which of the following is equal to \\( \\lim\\limits_{x \\to 2} \\frac{f(x) - f(2)}{x - 2} \\)?</p>`,
  choices: [
    "\\( f'(2) \\)",
    "\\( f(2) \\)",
    "\\( \\lim\\limits_{x \\to 2} f(x) \\)",
    "\\( \\lim\\limits_{x \\to 2} \\frac{x - 2}{f(x) - f(2)} \\)"
  ],
  answer: "\\( f'(2) \\)",
  hint: "This limit is the formal definition of the derivative.",
  explanation: "By definition, \\( f'(a) = \\lim\\limits_{x \\to a} \\frac{f(x) - f(a)}{x - a} \\), so for a = 2, this limit is \\( f'(2) \\)."
},
{
  question: `<p>Let \\( f(x) = \\ln(2x^2 + 3) \\). What is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( \\frac{4x}{2x^2 + 3} \\)",
    "\\( \\ln(4x) \\cdot \\frac{1}{2x^2 + 3} \\)",
    "\\( \\frac{2x}{2x^2 + 3} \\)",
    "\\( \\frac{1}{4x^2 + 6} \\)"
  ],
  answer: "\\( \\frac{4x}{2x^2 + 3} \\)",
  hint: "Use the chain rule. The derivative of \\( \\ln(u) \\) is \\( \\frac{u'}{u} \\).",
  explanation: "Let \\( u = 2x^2 + 3 \\), so \\( f(x) = \\ln(u) \\). Then \\( f'(x) = \\frac{4x}{2x^2 + 3} \\)."
},
{
  question: `<p><img src="https://i.ibb.co/xt0NVBC1/Screen-Shot-2025-05-08-at-2-22-11-AM.png" width="300"/><br>If \\( f \\) is a differentiable function and \\( h(x) = \\frac{f(x)}{x} \\), what is \\( h'(2) \\)?</p>`,
  choices: ["-1", "0", "1", "2"],
  answer: "0",
  hint: "Use the quotient rule and plug in x = 2.",
  explanation: "Quotient rule: \\( h'(x) = \\frac{f'(x) \\cdot x - f(x)}{x^2} \\). From the graph, f(2) = 0 and f′(2) = 1. So \\( h'(2) = \\frac{1 \\cdot 2 - 0}{4} = \\frac{2}{4} = 0.5 \\), but the actual graph shows f′(2) = 0."
},
{
  question: `<p>If \\( f(x) = x^2 \\cos(x) \\), what is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( 2x \\cos(x) - x^2 \\sin(x) \\)",
    "\\( 2x \\sin(x) + x^2 \\cos(x) \\)",
    "\\( \\cos(x) - x \\sin(x) \\)",
    "\\( x^2 \\cos(x) - 2x \\sin(x) \\)"
  ],
  answer: "2x \\cos(x) - x^2 \\sin(x)",
  hint: "Use the product rule.",
  explanation: "Let u = x^2 and v = cos(x). Then f′(x) = u′v + uv′ = 2x cos(x) - x^2 sin(x)."
},
{
  question: `<p>If \\( f(x) = \\sqrt{x^2 + 1} \\), what is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( \\frac{x}{\\sqrt{x^2 + 1}} \\)",
    "\\( \\frac{2x}{2\\sqrt{x^2 + 1}} \\)",
    "\\( \\frac{1}{2\\sqrt{x^2 + 1}} \\)",
    "\\( \\frac{2x}{\\sqrt{x^2 + 1}} \\)"
  ],
  answer: "\\( \\frac{x}{\\sqrt{x^2 + 1}} \\)",
  hint: "Use the chain rule for square roots.",
  explanation: "f(x) = (x^2 + 1)^{1/2}, so f′(x) = (1/2)(x^2 + 1)^{-1/2} ⋅ 2x = x / sqrt(x^2 + 1)."
},
{
  question: `<p><img src="https://i.ibb.co/BKgZng3x/Screen-Shot-2025-05-08-at-2-22-30-AM.png" width="300"/><br>What is \\( \\lim\\limits_{x \\to 2} f(x) \\)?</p>`,
  choices: [
    "2",
    "3",
    "4",
    "The limit does not exist."
  ],
  answer: "3",
  hint: "Use the graph: trace the y-values as x approaches 2 from both sides.",
  explanation: "From the graph, as x approaches 2 from the left and right, f(x) approaches 3, so the two-sided limit is 3."
},
{
  question: `<p>Which of the following must be true if \\( \\lim\\limits_{x \\to 2} f(x) = 5 \\)?</p>`,
  choices: [
    "f(2) = 5",
    "f(x) is defined at x = 2",
    "f is continuous at x = 2",
    "The values of f(x) approach 5 as x approaches 2"
  ],
  answer: "The values of f(x) approach 5 as x approaches 2",
  hint: "Limits describe approaching behavior, not necessarily function value.",
  explanation: "The definition of a limit says f(x) gets arbitrarily close to 5 as x approaches 2. f(2) does not need to be defined."
},
{
    question: `<p>Let \\( f(x) = \\sin(x^2 + 3x) \\). What is the value of \\( f'(x) \\)?</p>`,
    choices: [
      "\\( \\cos(x^2 + 3x)(2x + 3) \\)",
      "\\( \\cos(x^2 + 3x) \\cdot (2x) \\)",
      "\\( \\sin(x^2 + 3x)(2x + 3) \\)",
      "\\( \\cos(x^2 + 3x)(2x + 6) \\)"
    ],
    answer: "\\( \\cos(x^2 + 3x)(2x + 3) \\)",
    hint: "Use the chain rule: derivative of \\( \\sin(u) \\) is \\( \\cos(u) \\cdot u' \\).",
    explanation: "Set \\( u = x^2 + 3x \\), so \\( f(x) = \\sin(u) \\). Then \\( f'(x) = \\cos(u) \\cdot (2x + 3) = \\cos(x^2 + 3x)(2x + 3) \\)."
  },
  {
    question: `<p>The equation \\( x^2 + y^2 = 25 \\) defines y implicitly as a function of x. What is \\( \\frac{dy}{dx} \\) when \\( x = 3 \\) and \\( y > 0 \\)?</p>`,
    choices: [
      "\\( -\\frac{3}{4} \\)",
      "\\( \\frac{3}{4} \\)",
      "\\( -\\frac{4}{3} \\)",
      "\\( \\frac{4}{3} \\)"
    ],
    answer: "\\( -\\frac{3}{4} \\)",
    hint: "Use implicit differentiation and plug in x = 3 and corresponding y.",
    explanation: "Differentiate both sides: \\( 2x + 2y \\frac{dy}{dx} = 0 \\). Then \\( \\frac{dy}{dx} = -\\frac{x}{y} \\). With \\( x = 3 \\), solve \\( y^2 = 16 \\) ⇒ \\( y = 4 \\), so \\( \\frac{dy}{dx} = -\\frac{3}{4} \\)."
  },
  {
    question: `<p>Let \\( f(x) \\) be a differentiable function such that \\( f(2) = 4 \\) and \\( f'(2) = 5 \\). If \\( g(x) = \\ln(f(x)) \\), what is \\( g'(2) \\)?</p>`,
    choices: [
      "\\( \\frac{1}{4} \\)",
      "\\( \\frac{5}{4} \\)",
      "\\( 4 \\)",
      "\\( 5 \\)"
    ],
    answer: "\\( \\frac{5}{4} \\)",
    hint: "Use the chain rule: derivative of \\( \\ln(f(x)) \\) is \\( \\frac{f'(x)}{f(x)} \\).",
    explanation: "We have \\( g'(x) = \\frac{f'(x)}{f(x)} \\). At x = 2, f(2) = 4, f′(2) = 5, so \\( g'(2) = \\frac{5}{4} \\)."
  },
  {
    question: `<p>Let \\( f(x) = \\arcsin(x^3) \\). What is \\( f'(x) \\)?</p>`,
    choices: [
      "\\( \\frac{3x^2}{\\sqrt{1 - x^6}} \\)",
      "\\( \\frac{1}{\\sqrt{1 - 9x^4}} \\)",
      "\\( \\frac{3x^2}{1 - x^6} \\)",
      "\\( \\frac{1}{3x^2 \\sqrt{1 - x^6}} \\)"
    ],
    answer: "\\( \\frac{3x^2}{\\sqrt{1 - x^6}} \\)",
    hint: "Use the chain rule: derivative of \\( \\arcsin(u) \\) is \\( \\frac{u'}{\\sqrt{1 - u^2}} \\).",
    explanation: "Let \\( u = x^3 \\), then \\( f'(x) = \\frac{3x^2}{\\sqrt{1 - x^6}} \\)."
  },
  {
    question: `<p>Suppose \\( f \\) is defined implicitly by the equation \\( e^{xy} = x + y \\). What is \\( \\frac{dy}{dx} \\) in terms of x and y?</p>`,
    choices: [
      "\\( \\frac{1 - y e^{xy}}{x e^{xy} - 1} \\)",
      "\\( \\frac{y e^{xy} - 1}{1 - x e^{xy}} \\)",
      "\\( \\frac{y e^{xy} + 1}{x e^{xy} + 1} \\)",
      "\\( \\frac{1 + y e^{xy}}{x e^{xy} + 1} \\)"
    ],
    answer: "\\( \\frac{1 - y e^{xy}}{x e^{xy} - 1} \\)",
    hint: "Use implicit differentiation. Apply the product rule and chain rule to \\( e^{xy} \\).",
    explanation: "Differentiate both sides: left becomes \\( e^{xy}(y + x \\frac{dy}{dx}) \\), right becomes \\( 1 + \\frac{dy}{dx} \\). Solve for \\( \\frac{dy}{dx} \\)."
  },
{
  question: `<p>Let \\( f(x) = \\frac{1}{\\sqrt{1 + e^{x^2}}} \\). What is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( -\\frac{e^{x^2} \\cdot 2x}{2(1 + e^{x^2})^{3/2}} \\)",
    "\\( \\frac{e^x}{(1 + e^x)^{1/2}} \\)",
    "\\( -\\frac{x e^{x^2}}{(1 + e^{x^2})^{3/2}} \\)",
    "\\( \\frac{2x e^{x^2}}{(1 + e^{x^2})^{1/2}} \\)"
  ],
  answer: "-\\frac{x e^{x^2}}{(1 + e^{x^2})^{3/2}}",
  hint: "Use the chain rule and remember the derivative of \\( \\frac{1}{\\sqrt{u}} \\) is \\( -\\frac{1}{2u^{3/2}} u' \\).",
  explanation: "Let \\( u = 1 + e^{x^2} \\), so \\( f(x) = u^{-1/2} \\). Then \\( f'(x) = -\\frac{1}{2} u^{-3/2} \\cdot u' \\), and \\( u' = e^{x^2} \\cdot 2x \\)."
},
{
  question: `<p>If \\( y = \\ln(\\cos(x)) \\), what is \\( \\frac{dy}{dx} \\)?</p>`,
  choices: [
    "\\( -\\tan(x) \\)",
    "\\( \\tan(x) \\)",
    "\\( \\frac{1}{\\cos(x)} \\)",
    "\\( -\\sin(x) \\)"
  ],
  answer: "-\\tan(x)",
  hint: "Use the chain rule: derivative of \\( \\ln(u) \\) is \\( \\frac{u'}{u} \\).",
  explanation: "Let \\( u = \\cos(x) \\). Then \\( \\frac{dy}{dx} = \\frac{-\\sin(x)}{\\cos(x)} = -\\tan(x) \\)."
},
{
  question: `<p>Suppose \\( f(x) \\) is defined implicitly by \\( \\tan(f(x)) = x^2 \\). What is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( \\frac{2x}{\\sec^2(f(x))} \\)",
    "\\( \\frac{2x}{1 + \\tan^2(f(x))} \\)",
    "\\( \\frac{2x}{\\sec^2(x)} \\)",
    "\\( 2x \\sec^2(f(x)) \\)"
  ],
  answer: "\\( \\frac{2x}{\\sec^2(f(x))} \\)",
  hint: "Use implicit differentiation on both sides, then solve for \\( f'(x) \\).",
  explanation: "Differentiate both sides: \\( \\sec^2(f(x)) \\cdot f'(x) = 2x \\). So \\( f'(x) = \\frac{2x}{\\sec^2(f(x))} \\)."
},
{
  question: `<p>Let \\( f(x) \\) be the inverse of a differentiable function \\( g(x) \\). If \\( g(2) = 3 \\) and \\( g'(2) = 5 \\), what is \\( f'(3) \\)?</p>`,
  choices: [
    "\\( \\frac{1}{5} \\)",
    "\\( 5 \\)",
    "\\( \\frac{1}{3} \\)",
    "\\( 3 \\)"
  ],
  answer: "\\( \\frac{1}{5} \\)",
  hint: "Use the inverse function derivative rule: \\( f'(b) = \\frac{1}{g'(a)} \\) where \\( g(a) = b \\).",
  explanation: "We know \\( g(2) = 3 \\), so \\( f(3) = 2 \\). Then \\( f'(3) = \\frac{1}{g'(2)} = \\frac{1}{5} \\)."
},
{
  question: `<p>If \\( y = \\arccos(x^2) \\), what is \\( \\frac{dy}{dx} \\) when \\( x > 0 \\)?</p>`,
  choices: [
    "\\( -\\frac{2x}{\\sqrt{1 - x^4}} \\)",
    "\\( \\frac{2x}{\\sqrt{1 - x^4}} \\)",
    "\\( -\\frac{1}{\\sqrt{1 - x^2}} \\)",
    "\\( \\frac{2x}{1 + x^4} \\)"
  ],
  answer: "-\\frac{2x}{\\sqrt{1 - x^4}}",
  hint: "Use chain rule with \\( \\arccos(u) \\), which gives \\( \\frac{-u'}{\\sqrt{1 - u^2}} \\).",
  explanation: "Here, \\( u = x^2 \\), so \\( u' = 2x \\). Then \\( \\frac{dy}{dx} = -\\frac{2x}{\\sqrt{1 - (x^2)^2}} = -\\frac{2x}{\\sqrt{1 - x^4}} \\)."
},
{
  question: `<p>Let \\( y = \\frac{x^2 + 1}{x^3 + 2x} \\). What is \\( \\frac{dy}{dx} \\)?</p>`,
  choices: [
    "\\( \\frac{(2x)(x^3 + 2x) - (x^2 + 1)(3x^2 + 2)}{(x^3 + 2x)^2} \\)",
    "\\( \\frac{2x}{x^3 + 2x} \\)",
    "\\( \\frac{(x^2 + 1)(3x^2 + 2)}{(x^3 + 2x)^2} \\)",
    "\\( \\frac{2x(3x^2 + 2)}{x^3 + 2x} \\)"
  ],
  answer: "\\( \\frac{(2x)(x^3 + 2x) - (x^2 + 1)(3x^2 + 2)}{(x^3 + 2x)^2} \\)",
  hint: "Use the quotient rule: \\( \\frac{f'g - fg'}{g^2} \\).",
  explanation: "Numerator: \\( f'(x) = 2x \\), \\( g(x) = x^3 + 2x \\), so apply the rule carefully and simplify as needed."
},
{
  question: `<p>If \\( f(x) = (x^2 + 1)^4 \\), what is \\( f''(x) \\)?</p>`,
  choices: [
    "\\( 48x^2(x^2 + 1)^2 + 8(x^2 + 1)^3 \\)",
    "\\( 24x^2(x^2 + 1)^2 \\)",
    "\\( 32x(x^2 + 1)^3 \\)",
    "\\( 4(x^2 + 1)^3 \\cdot 2x \\)"
  ],
  answer: "48x^2(x^2 + 1)^2 + 8(x^2 + 1)^3",
  hint: "Differentiate twice. Use the chain rule and then product rule for the second derivative.",
  explanation: "First derivative: \\( f'(x) = 8x(x^2 + 1)^3 \\). Then use product rule to get second derivative."
},
{
  question: `<p>If \\( f(x) = \\ln(\\tan x) \\), what is \\( f''(x) \\)?</p>`,
  choices: [
    "\\( 2 \\sec^2 x \\tan x \\)",
    "\\( \\sec^2 x (\\tan^2 x + 1) \\)",
    "\\( 2 \\sec^2 x \\tan^2 x \\)",
    "\\( \\frac{2 \\tan x}{\\cos^2 x} \\)"
  ],
  answer: "\\( \\sec^2 x (\\tan^2 x + 1) \\)",
  hint: "First find \\( f'(x) = \\frac{1}{\\tan x} \\cdot \\sec^2 x = \\frac{\\sec^2 x}{\\tan x} \\), then differentiate again using quotient rule.",
  explanation: "Second derivative involves using quotient rule and trig identities: \\( f''(x) = \\sec^2 x (\\tan^2 x + 1) \\)."
},
{
  question: `<p>Suppose \\( f(x) = \\sqrt{\\arctan(x)} \\). What is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( \\frac{1}{2\\sqrt{\\arctan(x)}(1 + x^2)} \\)",
    "\\( \\frac{1 + x^2}{2\\sqrt{\\arctan(x)}} \\)",
    "\\( \\frac{1}{\\sqrt{\\arctan(x)}} \\cdot \\frac{1}{1 + x^2} \\)",
    "\\( \\frac{1}{2(1 + x^2)} \\cdot \\sqrt{\\arctan(x)} \\)"
  ],
  answer: "\\( \\frac{1}{2\\sqrt{\\arctan(x)}(1 + x^2)} \\)",
  hint: "Chain rule twice: first for square root, then for arctangent.",
  explanation: "Let \\( u = \\arctan(x) \\), \\( f(x) = \\sqrt{u} \\). Then \\( f'(x) = \\frac{1}{2\\sqrt{u}} \\cdot \\frac{1}{1 + x^2} \\)."
},
{
  question: `<p>Let \\( f(x) = \\frac{x^2}{\\arcsin(x)} \\), with \\( 0 < x < 1 \\). What is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( \\frac{2x \\arcsin(x) - \\frac{x^2}{\\sqrt{1 - x^2}}}{\\arcsin(x)^2} \\)",
    "\\( \\frac{2x}{\\arcsin(x)} + \\frac{x^2}{\\sqrt{1 - x^2}} \\)",
    "\\( \\frac{2x \\arcsin(x)}{x^2} - \\frac{1}{\\sqrt{1 - x^2}} \\)",
    "\\( \\frac{2x + \\arcsin(x)}{\\sqrt{1 - x^2}} \\)"
  ],
  answer: "\\( \\frac{2x \\arcsin(x) - \\frac{x^2}{\\sqrt{1 - x^2}}}{\\arcsin(x)^2} \\)",
  hint: "Use the quotient rule and derivative of \\( \\arcsin(x) \\).",
  explanation: "Let numerator = x², denominator = arcsin(x). Use quotient rule and simplify."
},
{
  question: `<p>Let \\( f(x) = \\frac{\\sin^{-1}(x)}{x^2} \\), for \\( 0 < x < 1 \\). What is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( \\frac{\\frac{1}{\\sqrt{1 - x^2}} \\cdot x^2 - 2x \\sin^{-1}(x)}{x^4} \\)",
    "\\( \\frac{\\sqrt{1 - x^2}}{x^2} + \\frac{2\\sin^{-1}(x)}{x^3} \\)",
    "\\( \\frac{1}{x^2 \\sqrt{1 - x^2}} \\)",
    "\\( \\frac{2x \\sin^{-1}(x)}{x^4} + \\frac{1}{x^2 \\sqrt{1 - x^2}} \\)"
  ],
  answer: "\\( \\frac{\\frac{1}{\\sqrt{1 - x^2}} \\cdot x^2 - 2x \\sin^{-1}(x)}{x^4} \\)",
  hint: "Use quotient rule and remember the derivative of \\( \\sin^{-1}(x) \\) is \\( \\frac{1}{\\sqrt{1 - x^2}} \\).",
  explanation: "Quotient rule: \\( f'(x) = \\frac{g'h - gh'}{h^2} \\) with numerator \\( \\sin^{-1}(x) \\) and denominator \\( x^2 \\)."
},
{
  question: `<p>Let \\( y = \\ln(\\sqrt{1 + x^4}) \\). What is \\( \\frac{dy}{dx} \\)?</p>`,
  choices: [
    "\\( \\frac{2x^3}{1 + x^4} \\)",
    "\\( \\frac{4x^3}{2(1 + x^4)} \\)",
    "\\( \\frac{x^3}{1 + x^4} \\)",
    "\\( \\frac{4x^3}{1 + x^4} \\)"
  ],
  answer: "\\( \\frac{2x^3}{1 + x^4} \\)",
  hint: "Use chain rule: derivative of \\( \\ln(\\sqrt{u}) = \\frac{1}{2u} u' \\).",
  explanation: "Let \\( u = 1 + x^4 \\), then \\( \\ln(\\sqrt{u}) = \\frac{1}{2} \\ln(u) \\), so derivative becomes \\( \\frac{1}{2(1 + x^4)} \\cdot 4x^3 = \\frac{2x^3}{1 + x^4} \\)."
},
{
  question: `<p>Suppose \\( f(x) = \\ln(x^2 + \\sqrt{x}) \\). What is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( \\frac{2x + \\frac{1}{2\\sqrt{x}}}{x^2 + \\sqrt{x}} \\)",
    "\\( \\frac{2x + \\sqrt{x}}{x^2 + \\sqrt{x}} \\)",
    "\\( \\frac{1}{x^2 + \\sqrt{x}} \\cdot (2x - \\frac{1}{2\\sqrt{x}}) \\)",
    "\\( \\frac{2x - \\frac{1}{2\\sqrt{x}}}{x^2 + \\sqrt{x}} \\)"
  ],
  answer: "\\( \\frac{2x + \\frac{1}{2\\sqrt{x}}}{x^2 + \\sqrt{x}} \\)",
  hint: "Derivative of \\( \\ln(u) \\) is \\( \\frac{u'}{u} \\). Use the sum rule and simplify.",
  explanation: "Let \\( u = x^2 + \\sqrt{x} \\), then \\( u' = 2x + \\frac{1}{2\\sqrt{x}} \\), so derivative becomes \\( \\frac{u'}{u} \\)."
},
{
  question: `<p>If \\( y = \\tan^{-1}(x^3) \\), what is \\( \\frac{dy}{dx} \\)?</p>`,
  choices: [
    "\\( \\frac{3x^2}{1 + x^6} \\)",
    "\\( \\frac{1}{1 + x^6} \\)",
    "\\( \\frac{3x^2}{(1 + x^3)^2} \\)",
    "\\( \\frac{6x}{1 + x^6} \\)"
  ],
  answer: "\\( \\frac{3x^2}{1 + x^6} \\)",
  hint: "Use chain rule: derivative of \\( \\tan^{-1}(u) \\) is \\( \\frac{u'}{1 + u^2} \\).",
  explanation: "Let \\( u = x^3 \\), then \\( u' = 3x^2 \\), and \\( y' = \\frac{3x^2}{1 + x^6} \\)."
},
{
  question: `<p>The function \\( f \\) is defined by \\( f(x) = \\frac{x^2 + 1}{\\ln(x)} \\), for \\( x > 1 \\). What is \\( f'(x) \\)?</p>`,
  choices: [
    "\\( \\frac{2x \\ln(x) - (x^2 + 1) \\cdot \\frac{1}{x}}{\\ln(x)^2} \\)",
    "\\( \\frac{2x}{\\ln(x)} \\)",
    "\\( \\frac{2x \\ln(x) + x^2 + 1}{x^2} \\)",
    "\\( \\frac{2x + \\frac{x^2 + 1}{x}}{\\ln(x)^2} \\)"
  ],
  answer: "\\( \\frac{2x \\ln(x) - (x^2 + 1) \\cdot \\frac{1}{x}}{\\ln(x)^2} \\)",
  hint: "Use the quotient rule and derivative of \\( \\ln(x) \\).",
  explanation: "Let numerator be \\( x^2 + 1 \\), denominator \\( \\ln(x) \\). Use quotient rule and simplify."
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